#!/usr/bin/env node
/**
 * Guard: `src/components/**` に UI テキストを直書きしない（T40）。
 *
 * **既存の 2 つのガードの間に穴があった**:
 *   - `check-stories-hardcoded` は `stories/**` しか見ない
 *   - `check-i18n-components` は「src は型付きキー（`WimI18nKey`）で守る」として
 *     **意図的に src を走査しない**
 *
 * しかし型が守るのは**キーの間違い**であって、**`t()` を呼ばない生文字列**は
 * 誰の網にもかからない。起票時（2026-07-27）は `DataGrid` のページャ文言と
 * aria-label / alt が計 11 件漏れていた。
 *
 * **2026-08-01 の実測は 27 件**（`QueryBuilder` 20 / `PhoneInput` 4 /
 * `Carousel` 2 / `GanttChart` 1）。起票時の 11 件は `DataGrid` の分で、
 * そこは解消済みだが**別のコンポーネントに同じ形が残っていた**。
 * 起票時の設計どおり、残っている場所を一覧に凍結して増加だけを止める。
 *
 * **受け入れ条件は過去のコミットで実証した**: T40 起票時の `DataGrid.tsx`
 * （`c1be9254`）の 353 行目 `{infiniteScroll.hasMore && "Loading more..."}` を
 * 検出できることを確認している（`--probe <file>` で任意のファイルを走査できる）。
 *
 * 検出するもの（構文木で見る。1 語でも、行をまたいでも拾う）:
 *   1. テキスト系 prop の生文字列（`aria-label` / `alt` / `placeholder` …）と、同名のオブジェクトの項目
 *   2. JSX の子に置いた文字（素の文字・`&&` / `?:` / `||` の枝・テンプレート文字列）
 *   3. `…Label` などの分割代入の既定値と、`DEFAULT_LABELS` のような表の値
 *
 * 逃がし: `i18n-ignore`（同一行）/ `i18n-ignore-next-line` /
 * `i18n-ignore-start` 〜 `i18n-ignore-end`。**固有名詞やトークン名にだけ使う。**
 *
 * Usage:
 *   node scripts/check-src-hardcoded.js
 *   node scripts/check-src-hardcoded.js --update   # 一覧（src-hardcoded-baseline.json）を書き直す
 *   node scripts/check-src-hardcoded.js --probe path/to/file.tsx
 */
import fs from "fs";
import path from "path";
import { globSync } from "glob";
import ts from "typescript";
import { comparePlaces } from "./lib/place-baseline.js";

const argv = process.argv.slice(2);
const probeIdx = argv.indexOf("--probe");
const probeFiles = probeIdx >= 0 ? argv.slice(probeIdx + 1) : [];

const files =
  probeFiles.length > 0
    ? probeFiles
    : globSync("src/components/**/*.{ts,tsx}", { posix: true }).filter(
        (f) => !/\.(test|stories|d)\.tsx?$/.test(f),
      );

/** 画面か読み上げに出る属性。オブジェクトの同名の項目（`{ label: "AND" }`）にも使う。 */
const TEXT_PROPS =
  /^(aria-label|aria-roledescription|aria-valuetext|aria-description|alt|placeholder|title|label|description|content|caption|message|helperText|emptyText|loadingText|emptyMessage)$/;

/** 分割代入の既定値（`sleepTimer: sleepTimerLabel = "…"`）と `labels` の表（`ariaChart: "…"`）の名前。 */
const TEXT_NAMES = /(label|text|title|placeholder|message|description|caption|alt)$/i;
const LABEL_TABLE = /labels$/i;

const hasWord = (s) => /\p{L}{2,}/u.test(s);
/** 大文字で始まる語か、2 語以上。`"primary"` のような値と区別する（JSX の子には使わない）。 */
const looksWritten = (s) => /^[\s\p{P}\p{S}\d]*\p{Lu}/u.test(s) || /\p{L}{2,}\s+\p{L}{2,}/u.test(s);

/**
 * **行ごとの正規表現をやめて構文木で見る**（2026-12-31）。以前の形は「1 行に収まる・2 語以上・`&&` か `?:` の
 * 右」しか見ておらず、`Value: {d.value}`・`>NOT</Switch>`・`{ label: "AND" }`・`` `Track ${i}` ``・既定値の
 * `"Sleep Timer (15m)"` の 6 件が緑のまま出荷されていた。しかも AND / OR / NOT は訳が 3 言語とも用意してあった。
 */
function scan(file) {
  const src = fs.readFileSync(file, "utf8");
  const lines = src.split("\n");
  const ignored = new Set();
  let block = false;
  lines.forEach((line, i) => {
    if (line.includes("i18n-ignore-start")) block = true;
    if (block || line.includes("i18n-ignore")) ignored.add(i);
    if (line.includes("i18n-ignore-next-line")) ignored.add(i + 1);
    if (line.includes("i18n-ignore-end")) block = false;
  });
  const kind = file.endsWith("x") ? ts.ScriptKind.TSX : ts.ScriptKind.TS;
  const sf = ts.createSourceFile(file, src, ts.ScriptTarget.Latest, true, kind);

  const report = (node, how, text) => {
    // JSX の子は改行から始まるので、文字が始まる行で数える
    const start = node.getStart() + (ts.isJsxText(node) ? text.length - text.trimStart().length : 0);
    const line = sf.getLineAndCharacterOfPosition(start).line;
    if (!ignored.has(line)) results.push({ file, line: line + 1, kind: how, text: text.trim().slice(0, 80) });
  };
  const strings = (e, how, strict) => {
    if (!e) return;
    const check = (text) => {
      if (hasWord(text) && (!strict || looksWritten(text))) report(e, how, text);
    };
    if (ts.isStringLiteralLike(e)) check(e.text);
    else if (ts.isTemplateExpression(e)) check([e.head.text, ...e.templateSpans.map((s) => s.literal.text)].join("…"));
    else if (ts.isParenthesizedExpression(e) || ts.isAsExpression(e)) strings(e.expression, how, strict);
    else if (ts.isConditionalExpression(e)) {
      strings(e.whenTrue, how, strict);
      strings(e.whenFalse, how, strict);
    } else if (ts.isBinaryExpression(e)) {
      if (e.operatorToken.kind !== ts.SyntaxKind.AmpersandAmpersandToken) strings(e.left, how, strict);
      strings(e.right, how, strict);
    }
  };
  const isLabelTable = (node) =>
    ts.isObjectLiteralExpression(node.parent) &&
    ts.isVariableDeclaration(node.parent.parent) &&
    LABEL_TABLE.test(node.parent.parent.name.getText());
  const visit = (node) => {
    if (ts.isJsxText(node)) {
      if (hasWord(node.text)) report(node, "child", node.text);
    } else if (ts.isJsxExpression(node) && !ts.isJsxAttribute(node.parent)) {
      strings(node.expression, "expr", false);
    } else if (ts.isJsxAttribute(node) && TEXT_PROPS.test(node.name.getText()) && node.initializer) {
      strings(ts.isJsxExpression(node.initializer) ? node.initializer.expression : node.initializer, "prop", true);
    } else if (ts.isBindingElement(node) && TEXT_NAMES.test(node.name.getText())) {
      strings(node.initializer, "default", true);
    } else if (ts.isPropertyAssignment(node)) {
      if (TEXT_PROPS.test(node.name.getText().replace(/["']/g, "")) || isLabelTable(node)) {
        strings(node.initializer, "object", true);
      }
    }
    ts.forEachChild(node, visit);
  };
  visit(sf);
}

const results = [];
for (const file of files) if (fs.existsSync(file)) scan(file);

/**
 * 残っている場所の一覧。**増やすことは許さない。**
 * 内訳（2026-08-01）: QueryBuilder 20（演算子ラベル）/ PhoneInput 4（国名と
 * "Select country"）/ Carousel 2（DEFAULT_LABELS）/ GanttChart 1。
 * 2026-10-04: PhoneInput の "Select country" を翻訳キー（form:phone.select_country）へ移して 26（T295）。
 * いずれも**英語のフォールバックが UI に出る**形なので、本来は t() に通したい。
 * 2026-10-04: 残りを翻訳キーへ移して 1（QueryBuilder の演算子 → components:query.builder.operators.* /
 * PhoneInput の国名 → form:phone.countries.* / Carousel → components:carousel.*）。
 * **残る 1 件は GanttChart の "Gantt Chart" で、意図して残した。** charts は翻訳を 1 つも読んでおらず、読ませると
 * 翻訳の塊が丸ごと入って `wimui/charts` が 12.5 → 21.84 kB になる（docs/rules/build.md の 2026-10-04 の見直し）。
 */
const BASELINE = "scripts/src-hardcoded-baseline.json";

const scope = probeFiles.length > 0 ? `${probeFiles.length} probe file(s)` : `${files.length} files`;
console.log(`--- src の生 UI 文字列 (${scope}) ---\n`);

for (const r of results) {
  console.log(`  ${path.relative(".", r.file).replace(/\\/g, "/")}:${r.line}  [${r.kind}]  ${r.text}`);
}

// probe（過去のコミットを流し込む受け入れ条件の検証）は 1 件でも鳴らす。
if (probeFiles.length > 0) {
  console.log(`\n${results.length} 件検出。`);
  process.exit(results.length > 0 ? 1 : 0);
}

console.log(`\nsrc の生 UI 文字列: ${results.length} 件`);

const ok = comparePlaces({
  places: results.map((r) => ({
    key: `${r.file} :: [${r.kind}] ${r.text.replace(/\s+/g, " ")}`,
    where: `${r.line} 行目`,
  })),
  baseline: BASELINE,
  updateCommand: "npm run audit:src-i18n:update",
  advice:
    "  `useWimTranslation()` の `t()` と型付きキー（`WimI18nKey`）に通すこと。" +
    "\n  固有名詞・トークン名など意図的な英語なら `i18n-ignore-next-line` で逃がす（理由をコメントに書く）。",
});
process.exit(ok ? 0 : 1);
