#!/usr/bin/env node
/**
 * Guard: 見出し役の行間は、本文用の比率ではなく見出し用のトークンで決める（T208）。
 *
 * `line-height` は単位なし＝比率なので、宣言が無ければ子孫が自分の font-size に掛ける。
 * `lang.scss` は `body` に `--wim-line-height-normal`（1.4 / ja は 1.6）を配っており、
 * **素の見出しは何もしないと本文の比率のまま**になる ── 実測で `<h1>`（UA 既定 2em＝32px）は
 * 行送り 45px / ja 51px、字の見た目の高さ約 22px の 2 倍以上まで開いていた（T208 の起票）。
 *
 * 直し方は 2 層に分かれ、**どちらの層で解くかは要素で決まる**:
 *
 *   ① 素の `<h1>`〜`<h6>` は `@layer base`（`src/styles/_element-rules.scss`）の規則が面倒を見る。
 *      → クラス側は **何も宣言しないのが正しい**。継承はその要素に宣言が無いときだけ
 *        働くので、base の宣言がそのまま効く。
 *      → ただし **クラスが自前で `line-height` を宣言すると base は届かない**
 *        （`component` 層のクラス > `base` 層の要素）。宣言するなら見出し用トークンで。
 *
 *   ② `role="heading"` を載せた `div` / `button` には base の規則が**構造的に届かない**
 *      （セレクタが要素名なので）。→ 自分で見出し用トークンを宣言する義務がある。
 *
 * 検出するもの:
 *   A. 素の `<h1>`〜`<h6>` に付いたクラスが、**本文用トークンやトークン外の値**で
 *      `line-height` を宣言している（base を上書きして間延びを温存する）
 *   B. `role="heading"` の非見出し要素のクラスが、見出し用の `line-height` を持たない
 *      （base が届かないので本文比率のまま残る）
 *   C. `src/styles/_element-rules.scss` から素の見出しの規則そのものが消えている（①の土台が抜ける）
 *
 * 見出し用トークンは欧文 `snug` / 和文 `snug-jp` が既定、`tight` 系は大きい表示用。
 * `Title` 自身は 2026-10-30 から段ごとの比率（`title.module.scss` の `$line-heights`）を
 * 持ち、トークンを使わない。このガードが見るのは `Title` 以外の見出し役なので、許す値は
 * トークンのまま（`Title` の小さい段の比率は `snug` / `snug-jp` とほぼ同じ）。
 *
 * **見えない範囲（既知）**: 別コンポーネントが描く見出しへ `className` を渡す書き方
 * （`<Drawer.Title className={styles.title}>` は `Drawer` 側で `<h2>` になる）は、
 * 1 ファイルの走査では要素が分からないので追えていない。現状こういう外側のクラスは
 * どれも `line-height` を宣言しておらず実害は無いが、**このガードが緑でも
 * その経路は保証していない**。追うならコンポーネント間の解決が要る。
 *
 * 引数は取らず常に全量を読む（lint-staged からファイル名を渡されても無視する）。
 * ── 部分集合だけを見るガードは、全体を突き合わせる種類だと常に素通りする（T164 / 型 2）。
 *
 * Usage: node scripts/check-heading-line-height.js
 */
import fs from "fs";
import path from "path";
import ts from "typescript";
import { fileURLToPath } from "url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(__dirname, "..");
const COMPONENTS = path.join(root, "src", "components");
const BASE_SCSS = path.join(root, "src", "styles", "_element-rules.scss");

/** 見出し役として許す `line-height` の値。`Title` の語彙と揃える。 */
const HEADING_TOKENS = new Set([
  "var(--wim-line-height-snug)",
  "var(--wim-line-height-snug-jp)",
  "var(--wim-line-height-tight)",
  "var(--wim-line-height-tight-jp)",
]);

function walk(dir, out = []) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const p = path.join(dir, entry.name);
    if (entry.isDirectory()) walk(p, out);
    else out.push(p);
  }
  return out;
}

/**
 * SCSS から「クラス名 `cls` で始まる最上位ブロック」を波括弧の釣り合いで切り出し、
 * その中の `line-height` 宣言を返す。ネスト（`&:hover` / `&:lang(ja)`）の中も拾う。
 */
function lineHeightsFor(scssPath, cls) {
  if (!fs.existsSync(scssPath)) return null;
  const lines = fs.readFileSync(scssPath, "utf8").split(/\r?\n/);
  const needle = "." + cls;
  const found = [];
  for (let i = 0; i < lines.length; i++) {
    const at = lines[i].indexOf(needle);
    if (at < 0) continue;
    // 前後が識別子文字なら別のクラス（`.title` に対する `.titleRow` / `.subtitle`）
    const before = at > 0 ? lines[i][at - 1] : " ";
    if (/[A-Za-z0-9_-]/.test(before)) continue;
    const after = lines[i][at + needle.length];
    if (after !== undefined && /[A-Za-z0-9_-]/.test(after)) continue;

    let depth = 0;
    let started = false;
    let j = i;
    for (; j < lines.length; j++) {
      const cur = lines[j];
      if (cur.includes("line-height:") && started) {
        found.push({
          line: j + 1,
          value: cur.split("line-height:")[1].split(";")[0].trim(),
        });
      }
      for (const ch of cur) {
        if (ch === "{") {
          depth++;
          started = true;
        } else if (ch === "}") depth--;
      }
      if (started && depth <= 0) break;
    }
    if (started) i = j;
  }
  return found;
}

/**
 * TSX の見出し役の開始タグを、構文木から集める。
 *
 * 以前は 1 行ずつ正規表現で読んでいて、属性を改行して書いた `<h3⏎ className=…>` を見ていなかった
 * （2026-12-31）。素の見出しとして数えるのは次の 3 つ ── どれも DOM に出るのは素の見出しで、
 * `@layer base` の規則の対象:
 *
 *   - `<h1>`〜`<h6>`
 *   - 動的なタグ（`const Heading = \`h${titleLevel}\`` を `<Heading>` と書く。`Dashboard`）
 *   - `Title` 系に `tag="hN"` / `as="hN"` を渡す書き方
 */
function headingTags(file, src) {
  const sf = ts.createSourceFile(file, src, ts.ScriptTarget.Latest, true, ts.ScriptKind.TSX);
  const dynamic = new Set(
    [...src.matchAll(/const\s+([A-Z][A-Za-z0-9_]*)\s*=\s*[^;]*?`h\$\{/g)].map((m) => m[1]),
  );
  const styles = new Map(); // import した名前 → SCSS のパス
  const out = [];
  const visit = (n) => {
    if (ts.isImportDeclaration(n) && n.importClause?.name && /\.module\.scss$/.test(n.moduleSpecifier.text)) {
      styles.set(n.importClause.name.text, path.resolve(path.dirname(file), n.moduleSpecifier.text));
    }
    if (ts.isJsxOpeningElement(n) || ts.isJsxSelfClosingElement(n)) {
      const tag = n.tagName.getText(sf);
      const attr = (name) =>
        n.attributes.properties.find((a) => ts.isJsxAttribute(a) && a.name.getText(sf) === name)?.initializer?.getText(sf) ?? "";
      const isHeading = (v) => /^\{?["']h[1-6]["']\}?$/.test(v);
      const bare = /^h[1-6]$/.test(tag) || dynamic.has(tag) || isHeading(attr("tag")) || isHeading(attr("as"));
      const role = /^\{?["']heading["']\}?$/.test(attr("role"));
      if (bare || role) {
        const classes = [...attr("className").matchAll(/\b([A-Za-z_$][\w$]*)\.([A-Za-z][\w]*)/g)]
          .filter((m) => styles.has(m[1]))
          .map((m) => ({ cls: m[2], scss: styles.get(m[1]) }));
        out.push({ bare, classes, line: sf.getLineAndCharacterOfPosition(n.getStart(sf)).line + 1 });
      }
    }
    ts.forEachChild(n, visit);
  };
  visit(sf);
  return out;
}

function main() {
  const violations = [];
  let headingElements = 0;
  let roleHeadings = 0;

  // --- C: base 層の土台が残っているか ------------------------------------
  const baseSrc = fs.existsSync(BASE_SCSS) ? fs.readFileSync(BASE_SCSS, "utf8") : "";
  const hasBareRule =
    /h1,\s*\n?\s*h2,\s*\n?\s*h3,\s*\n?\s*h4,\s*\n?\s*h5,\s*\n?\s*h6"\)\}\s*\{[^}]*line-height:\s*var\(--wim-line-height-(snug|tight)\)/m.test(
      baseSrc,
    );
  const hasJaRule =
    /h6:lang\(ja\)"\)\}\s*\{[^}]*line-height:\s*var\(--wim-line-height-(snug|tight)-jp\)/m.test(
      baseSrc,
    );
  if (!hasBareRule) {
    violations.push({
      rel: "src/styles/_element-rules.scss",
      line: 0,
      why: "素の `h1`〜`h6` の行間規則が無い（宣言の無い見出しクラスが全部本文比率に戻る）",
      text: "@layer base の h1〜h6 { line-height: var(--wim-line-height-snug) } が見つからない",
    });
  }
  if (!hasJaRule) {
    violations.push({
      rel: "src/styles/_element-rules.scss",
      line: 0,
      why: "素の見出しの和文用の行間規則が無い（ja だけ本文比率 1.6 のまま残る）",
      text: 'h1:lang(ja)〜h6:lang(ja) { line-height: var(--wim-line-height-snug-jp) } が見つからない',
    });
  }

  // --- A / B: コンポーネントの見出し役 ------------------------------------
  const tsxFiles = walk(COMPONENTS).filter(
    (f) => f.endsWith(".tsx") && !f.endsWith(".test.tsx"),
  );

  for (const tsx of tsxFiles) {
    const src = fs.readFileSync(tsx, "utf8");
    const rel = path.relative(root, tsx).replace(/\\/g, "/");
    for (const { bare, classes, line } of headingTags(tsx, src)) {
      if (bare) {
        // A: 素の見出し
        headingElements++;
        for (const { cls, scss } of classes) {
          for (const d of lineHeightsFor(scss, cls) || []) {
            if (HEADING_TOKENS.has(d.value)) continue;
            violations.push({
              rel: `${path.relative(root, scss).replace(/\\/g, "/")}:${d.line}`,
              line: d.line,
              why: `素の見出しに付く \`.${cls}\` が見出し用でない行間を宣言している（\`@layer base\` の規則が届かなくなる）`,
              text: `line-height: ${d.value};   ← ${rel}:${line} の <h*> に付く`,
            });
          }
        }
        continue;
      }
      // B: role="heading" の非見出し要素
      roleHeadings++;
      if (classes.length === 0) continue;
      if (classes.some(({ cls, scss }) => (lineHeightsFor(scss, cls) || []).some((d) => HEADING_TOKENS.has(d.value)))) continue;
      const names = classes.map(({ cls }) => `.${cls}`).join(" / ");
      violations.push({
        rel: path.relative(root, classes[0].scss).replace(/\\/g, "/"),
        line,
        why: `\`role="heading"\` だが要素が見出しではないため \`@layer base\` の規則が届かない。\`${names}\` が見出し用の行間を宣言していない`,
        text: `${rel}:${line}  role="heading" / ${names}`,
      });
    }
  }

  if (headingElements === 0) {
    console.error("✗ heading-line-height: 見出しを 1 つも読めませんでした。読み方が実態とずれています。");
    process.exit(1);
  }

  if (violations.length) {
    console.error("✗ heading-line-height: 見出し役の行間が本文比率のまま:");
    for (const v of violations) {
      console.error(`  - ${v.rel}  ${v.why}`);
      console.error(`      ${v.text}`);
    }
    console.error(
      "\n  見出し役の `line-height` は `Title` の語彙に揃える:\n" +
        "    欧文 var(--wim-line-height-snug) / 和文 var(--wim-line-height-snug-jp)\n" +
        "    ディスプレイ段のみ var(--wim-line-height-tight) / -tight-jp\n" +
        "  素の <h1>〜<h6> なら、**クラス側で宣言しない**のがいちばん安い（base が面倒を見る）。\n" +
        "  `role=\"heading\"` を div/button に載せている場合だけ、自分で宣言する義務がある。",
    );
    process.exit(1);
  }

  console.log(
    `✓ heading-line-height OK (素の見出し ${headingElements} 箇所、role="heading" ${roleHeadings} 箇所、base の土台あり)。`,
  );
}

main();
