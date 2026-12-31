/**
 * stories/ の i18n-ignore を、付けてある場所ごとに凍結する。
 * 意図的な英語（固有名詞・デモ）用の escape hatch は残しつつ、無視範囲の増加を防ぐ。
 *
 * 場所の名前は「ファイル :: 除外している最初の行」。`-start` 〜 `-end` は行数も入れる
 * （印の数だけ見ると、範囲の中に英語を足しても気づけない）。
 *
 * Usage: node scripts/check-i18n-ignore.js [--update]
 */
import fs from "fs";
import { globSync } from "glob";
import { comparePlaces } from "./lib/place-baseline.js";

const files = globSync("stories/**/*.{tsx,ts,mdx}", { posix: true }).sort();
if (files.length < 100) {
  console.error(`✗ stories/ のファイルが ${files.length} 件しか見つからない。走査の範囲が壊れています。`);
  process.exit(1);
}

const places = [];
const unclosed = [];
for (const file of files) {
  const lines = fs.readFileSync(file, "utf8").split(/\r?\n/);
  const add = (from, text) => places.push({ key: `${file} :: ${text}`, where: `${from + 1} 行目` });
  const first = (i) => (lines[i] ?? "").trim();
  for (let i = 0; i < lines.length; i++) {
    if (!lines[i].includes("i18n-ignore")) continue;
    if (lines[i].includes("i18n-ignore-start")) {
      let end = i + 1;
      while (end < lines.length && !lines[end].includes("i18n-ignore-end")) end++;
      if (end === lines.length) unclosed.push(`${file}:${i + 1}`);
      add(i, `${first(i + 1)} （${end - i - 1} 行）`);
      i = end;
    } else if (lines[i].includes("i18n-ignore-next-line")) {
      add(i, first(i + 1));
    } else {
      add(i, first(i));
    }
  }
}

console.log(`i18n-ignore を付けた場所（stories/）: ${places.length} 件`);

if (unclosed.length) {
  console.error("\n✗ i18n-ignore-end が無く、ファイルの終わりまで除外されている:");
  for (const u of unclosed) console.error(`  ${u}`);
  process.exit(1);
}

const ok = comparePlaces({
  places,
  baseline: "scripts/i18n-ignore-baseline.json",
  updateCommand: "npm run i18n:check:ignore:update",
  advice:
    "  除外せず <T /> / t() を通すこと。固有名詞・トークン名など意図的な英語なら、理由をコメントに書いて一覧に足す。",
});
process.exit(ok ? 0 : 1);
