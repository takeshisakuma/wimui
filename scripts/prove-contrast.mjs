#!/usr/bin/env node
/**
 * prove:contrast — `check:contrast` が、プリセットの色で割れる式を拾い、通るべき形では鳴らないことを
 * 実証する（T486。AGENTS.md 委任時の約束 1）。
 *
 * あわせて、相対色の計算（scripts/lib）が本物と合っているかを、**Chromium に計算させた値**と比べる。
 * 測り方: `color: oklch(from <primary> …)` を canvas に塗り、画素を読む（2027-01-02 実測）。
 *
 * このチェックは引数を取らず、常に生成物を全部読む（lint-staged でも判定は同じ）。
 * 生成物を書き換えて試し、終わったら必ず戻す。
 *
 * Usage: npm run prove:contrast
 */
import fs from 'node:fs';
import { execFileSync } from 'node:child_process';
import { resolveColorToken } from './lib/design-tokens.js';

const LIGHT = 'src/tokens/generated/_css-vars.scss';
const DARK = 'src/tokens/generated/_css-vars-dark.scss';
const PRESETS = 'src/tokens/generated/_presets.scss';
const COMPONENT = 'src/styles/_component-colors.scss';
const original = Object.fromEntries([LIGHT, DARK, PRESETS, COMPONENT].map((f) => [f, fs.readFileSync(f, 'utf8')]));
const restore = () => Object.entries(original).forEach(([f, s]) => fs.writeFileSync(f, s));

let failed = 0;
const check = (name, ok, detail = '') => {
  console.log(`${ok ? 'ok  ' : 'NG  '} ${name}`);
  if (!ok) {
    failed += 1;
    console.log(detail);
  }
};
const run = (args = []) => {
  try {
    return { code: 0, out: execFileSync('node', ['scripts/check-contrast.js', ...args], { encoding: 'utf8', stdio: 'pipe' }) };
  } catch (e) {
    return { code: e.status ?? 1, out: (e.stdout ?? '') + (e.stderr ?? '') };
  }
};
/** 置き換えが当たらなければ、実証そのものを失敗にする。 */
const edit = (file, re, to) => {
  const next = original[file].replace(re, to);
  if (next === original[file]) throw new Error(`${file} に ${re} が無い`);
  fs.writeFileSync(file, next);
};

const accent = /(--wim-color-text-accent: )[^;]+;/g;
const CASES = [
  ['今の状態は通る', () => {}, 0],
  ['lint-staged の形（引数つき）でも通る', () => {}, 0, null, [LIGHT]],
  ['dark の明るさが足りないと、既定は通っても Bold で鳴る', () => edit(DARK, accent, '$1oklch(from var(--wim-color-primary) max(l, 0.81) calc(c * 0.62) h);'), 1, 'dark+bold'],
  ['light で primary をそのまま使うと鳴る（T45 の形）', () => edit(LIGHT, accent, '$1var(--wim-color-primary);'), 1, 'light'],
  ['ghost の文字を primary そのままに戻すと、Bold で鳴る（4.23 で出荷していた形）', () => edit(COMPONENT, /(--wim-comp-control-default-fg: )oklch[^;]+;/, '$1var(--wim-color-primary);'), 1, 'light+bold ghost ボタンの文字（静止） on surface-app'],
  ['ghost の文字の宣言を読めないと落とす', () => edit(COMPONENT, /--wim-comp-control-default-fg:/g, '--wim-comp-x:'), 1, '読めませんでした'],
  ['解釈できない式は、黙って通さずに落とす', () => edit(LIGHT, accent, '$1oklch(from var(--wim-color-primary) pow(l, 2) c h);'), 1, '解釈できません'],
  ['dark の進み具合の塗りを primary に戻すと鳴る（1.14 で出荷していた形）', () => edit(COMPONENT, /(--wim-comp-progress-fill: )var\(--wim-color-text-accent\)/g, '$1var(--wim-color-primary)'), 1, 'dark progress-fill と surface-variant'],
  ['light の警告の塗りを元の橙に戻すと鳴る（2.32 で出荷していた形）', () => edit(COMPONENT, /(--wim-comp-progress-fill-warning: )oklch[^;]+/, '$1var(--wim-color-warning)'), 1, 'light progress-fill-warning と surface-variant'],
  ['neutral の塗りを残りの部分と同じ色に戻すと鳴る（1.00 で出荷していた形）', () => edit(COMPONENT, /(--wim-comp-progress-fill-neutral: )[^;]+/g, '$1var(--wim-color-disabled)'), 1, 'dark progress-fill-neutral と surface-variant'],
  ['進み具合の塗りの宣言を読めないと落とす', () => edit(COMPONENT, /--wim-comp-progress-fill/g, '--wim-comp-x'), 1, '進み具合の塗り'],
  ['プリセットを読めないと落とす', () => edit(PRESETS, /data-wim-preset=/g, 'data-x='), 1, '読めませんでした'],
];

try {
  for (const [name, apply, code, match, args] of CASES) {
    restore();
    apply();
    const r = run(args);
    check(name, r.code === code && (!match || r.out.includes(match)), r.out.split('\n').slice(-12).join('\n'));
  }
} finally {
  restore();
}

const CHROMIUM = [
  ['min(l, 0.47) c h', { '#055d87': '055d87', '#ca1028': 'b30012', '#5c5791': '57528c', '#ffd400': '7c5300' }],
  ['min(l, 0.37) c h', { '#055d87': '00456d', '#ca1028': '8f0000', '#5c5791': '3d366d', '#ffd400': '5f3600', '#111111': '111111' }],
  ['max(l, 0.84) calc(c * 0.55) h', { '#055d87': 'aad0eb', '#ca1028': 'ffaca6', '#5c5791': 'c7c6eb', '#ffd400': 'edd78a', '#111111': 'cacaca' }],
  ['calc(l * 0.9) c h', { '#ca1028': 'b70016', '#055d87': '005079' }],
];
for (const [spec, expected] of CHROMIUM) {
  for (const [primary, hex] of Object.entries(expected)) {
    const c = resolveColorToken({ '--wim-color-primary': primary, '--wim-color-x': `oklch(from var(--wim-color-primary) ${spec})` }, 'x');
    const want = [0, 2, 4].map((i) => parseInt(hex.slice(i, i + 2), 16));
    const off = Math.max(...[c.r, c.g, c.b].map((v, i) => Math.abs(Math.round(v) - want[i])));
    check(`Chromium と一致: ${primary} ${spec}`, off <= 1, `      差 ${off}`);
  }
}

console.log(failed === 0 ? '\n✓ prove:contrast passed' : `\n✗ ${failed} 件が期待どおりでない`);
process.exit(failed === 0 ? 0 : 1);
