import fs from 'node:fs';

import { parseColor, fromOklch, toOklch } from './color.js';

/**
 * 生成済み CSS 変数の読み出しと解決。
 *
 * `check-contrast.js` が持っていたものをここへ出した。**同じ処理を 2 度書くと、
 * 片方だけが実物とずれても双方が緑を返す**（片方がもう片方の答え合わせにならない）。
 * 実際 2026-08-09 に、この解決処理を別スクリプトで書き直したところ最小コントラストが
 * 4.62 のはずのところ 1.01 と出て、**再実装のほうが壊れていた**。以後、トークンを
 * 読む処理はここだけに置くこと。
 */

/** テーマ名 → 生成済み CSS 変数ファイル。 */
export const THEME_VAR_FILES = [
  ['light', 'src/tokens/generated/_css-vars.scss'],
  ['dark', 'src/tokens/generated/_css-vars-dark.scss'],
];

/**
 * 生成済み CSS 変数の中身。ダークのファイルには**ダークで変わるものしか無い**（残りは `:root` の値がそのまま効く）
 * ので、後ろに light を足して返す。読む側はどれも「最初に出た宣言」を採るので、ダークにあるものはダークが勝つ。
 */
export function readThemeSource(file) {
  const src = fs.readFileSync(file, 'utf8');
  return file.endsWith('_css-vars-dark.scss')
    ? `${src}\n${fs.readFileSync(file.replace('_css-vars-dark.scss', '_css-vars.scss'), 'utf8')}`
    : src;
}

/** `--wim-*` の宣言を集める。同名が複数回出る場合は最初（`:root`）を採る。 */
export function readVars(file) {
  const src = readThemeSource(file);
  const map = {};
  for (const m of src.matchAll(/^\s*(--wim-[a-z0-9-]+):\s*([^;]+);/gim)) {
    if (!(m[1] in map)) map[m[1]] = m[2].trim();
  }
  return map;
}

/**
 * `oklch(from var(--wim-color-X) <channels>)` の相対色。
 * モデル化できるのは、**アルファの差し替え**（`l c h / <a>`）と、**明るさと彩度の簡単な式**
 * （`min(l, 0.37)` / `max(l, 0.84)` / `calc(l * 0.9)` / `calc(c * 0.6)`。T486 の text-accent）に限る。
 * 色相は `h` のまま。式の値は Chromium の計算と突き合わせてある（prove:contrast）。
 *
 * それ以外の式は扱えない。そこは
 * 推測せず投げる ── 黙って null を返すと `composite(null, surface)` が
 * サーフェスをそのまま返し、**「解決できなかった」が「サーフェスと同じ色」に化ける**。
 * 実際 2026-08-09 に `neutral-fill-subtle` を足したとき、この経路で
 * 知覚距離 0.0000 が出た（値が読めていないだけなのに、面が消えているように見えた）。
 */
// チャンネル部は `.*` で貪欲に取る。`[^)]*` だと `calc(c * 0.5)` の閉じ括弧で
// マッチが切れ、**判定に到達しないまま `parseColor` へ落ちて null になる**
// ＝ 解釈できない式ほど黙って通ってしまう。実際その形で書いて試すまで
// 気付かなかった（2026-08-09）。
const RELATIVE = /^oklch\(\s*from\s+var\(\s*--wim-color-([a-z0-9-]+)\s*\)\s*(.*)\)\s*$/i;

/** `l` / `min(l, n)` / `max(l, n)` / `calc(l * n)` を、元の値から計算する。 */
function channel(expr, value) {
  const n = Number(expr.match(/[0-9.]+/)?.[0]);
  if (expr.startsWith('min')) return Math.min(value, n);
  if (expr.startsWith('max')) return Math.max(value, n);
  if (expr.startsWith('calc')) return value * n;
  return value;
}

function applyRelative(baseColor, channels, token) {
  const spec = channels.trim();
  const m = spec.match(
    /^(l|(?:min|max)\(\s*l\s*,\s*[0-9.]+\s*\)|calc\(\s*l\s*\*\s*[0-9.]+\s*\))\s+(c|calc\(\s*c\s*\*\s*[0-9.]+\s*\))\s+h(?:\s*\/\s*([0-9.]+))?$/i,
  );
  if (!m) {
    throw new Error(
      `--wim-color-${token} の相対色 "oklch(from … ${spec})" は解釈できません。` +
        ' アルファの差し替えと、明るさ・彩度の min / max / 掛け算以外はモデル化していないので、' +
        ' scripts/lib/design-tokens.js を追随させてください。',
    );
  }
  const a = m[3] === undefined ? baseColor.a : Number(m[3]);
  if (m[1] === 'l' && m[2] === 'c') return { ...baseColor, a };
  const base = toOklch(baseColor);
  return fromOklch({ L: channel(m[1], base.L), C: channel(m[2], base.C), H: base.H }, a);
}

/**
 * `--wim-color-<token>` を実際の色まで解決する。
 * `var(--wim-color-X)` の別名と、アルファ差し替えの相対色を辿る。
 * トークンが存在しなければ null、**存在するが解釈できない**なら例外。
 */
export function resolveColorToken(vars, token, depth = 0) {
  if (depth > 10) return null;
  const raw = vars[`--wim-color-${token}`];
  if (!raw) return null;

  const ref = raw.match(/^var\(\s*--wim-color-([a-z0-9-]+)/i);
  if (ref) return resolveColorToken(vars, ref[1], depth + 1);

  const rel = raw.match(RELATIVE);
  if (rel) {
    const base = resolveColorToken(vars, rel[1], depth + 1);
    if (!base) return null;
    return applyRelative(base, rel[2], token);
  }

  return parseColor(raw);
}

/** テーマ名 → 解決済み変数マップの配列。 */
export function readThemes() {
  return THEME_VAR_FILES.map(([name, file]) => [name, readVars(file)]);
}
