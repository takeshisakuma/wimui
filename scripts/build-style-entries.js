// 公開 CSS 成果物を組み立てる。
//
// メインの Vite ライブラリビルドは cssCodeSplit=false のため、抽出される CSS は
// styles.css（コンポーネント専用）の 1 ファイルのみ。ここにデザイントークンを
// 前置し、必須 CSS を 1 本にまとめる。リセット/base は分離する（アプリ側の判断で外せるように）:
//   tokens.entry.scss + vite styles.css → dist/styles.css（必須）
//   src/styles/reset.entry.scss         → dist/reset.css （任意）
//
// 消費側:
//   import "wimui/styles.css";  // 必須（:root{--wim-*} + コンポーネント）
//   import "wimui/reset.css";   // 任意（ページ全体のリセット）
//
// 実装メモ: SCSS に U+FFFD（文字化けの跡）が在ると、正当な UTF-8 でも、Dart 実装の
// sass.compile(path) はファイルリーダーで拒否する（base.scss に在った。T471 で直した）。
// Vite と同様に「ファイルを JS 文字列として読み込んでから compileString へ渡す」
// カスタム importer を用いることで、この差異と将来の文字コード問題を回避する。
import * as sass from "sass";
import fs from "fs";
import path from "path";
import { fileURLToPath, pathToFileURL } from "url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(__dirname, "..");
const distDir = path.join(root, "dist");

// @use "x" を実ファイルへ解決する（partial / 拡張子 / index を考慮）。
function resolveScss(target) {
  const dir = path.dirname(target);
  const base = path.basename(target);
  const candidates = [
    target,
    `${target}.scss`,
    `${target}.sass`,
    path.join(dir, `_${base}.scss`),
    path.join(dir, `_${base}.sass`),
    path.join(target, "_index.scss"),
    path.join(target, "index.scss"),
  ];
  for (const c of candidates) {
    if (fs.existsSync(c) && fs.statSync(c).isFile()) return c;
  }
  return null;
}

// 依存を Node（utf8 文字列）で読み込む importer。
// エントリの url を渡すと Sass が暗黙のファイルシステム importer を追加し、
// そちらが Dart のファイルリーダーで読む（上の実装メモの差異が出る）。
// そのため url は渡さず、トップレベル（containingUrl 不在）の相対解決は
// エントリのディレクトリを基準にする。
function makeNodeStringImporter(entryDir) {
  return {
    canonicalize(url, context) {
      const baseDir = context.containingUrl
        ? path.dirname(fileURLToPath(context.containingUrl))
        : entryDir;
      const resolved = resolveScss(path.resolve(baseDir, url));
      return resolved ? pathToFileURL(resolved) : null;
    },
    load(canonicalUrl) {
      const filePath = fileURLToPath(canonicalUrl);
      return {
        contents: fs.readFileSync(filePath, "utf8"),
        syntax: filePath.endsWith(".sass") ? "indented" : "scss",
      };
    },
  };
}

function compileEntry(srcRel) {
  const srcPath = path.join(root, srcRel);
  const { css } = sass.compileString(fs.readFileSync(srcPath, "utf8"), {
    importers: [makeNodeStringImporter(path.dirname(srcPath))],
    style: "compressed",
  });
  return css;
}

function writeCss(outName, css) {
  const outPath = path.join(distDir, outName);
  fs.writeFileSync(outPath, css, "utf8");
  const kb = (Buffer.byteLength(css, "utf8") / 1024).toFixed(1);
  console.log(`[build-style-entries] wrote dist/${outName} (${kb} kB)`);
}

if (!fs.existsSync(distDir)) {
  console.error(
    "[build-style-entries] dist/ が存在しません。先に vite build を実行してください。",
  );
  process.exit(1);
}

const stylesPath = path.join(distDir, "styles.css");
if (!fs.existsSync(stylesPath)) {
  console.error(
    "[build-style-entries] dist/styles.css がありません。vite build の CSS 抽出を確認してください。",
  );
  process.exit(1);
}

const tokensCss = compileEntry("src/styles/tokens.entry.scss");
const componentCss = fs.readFileSync(stylesPath, "utf8");
writeCss("styles.css", `${tokensCss}\n${componentCss}`);

const resetCss = compileEntry("src/styles/reset.entry.scss");
writeCss("reset.css", resetCss);

// T471: styles.css の約束を、できあがった実物で確かめる。
//   ① 層の順番の宣言が、ほかのどの @layer よりも先に在る（無いと、あとから読む reset.css が部品に勝つ）
//   ② reset / base / utilities の層に、部品の外まで当たる規則が無い（部品の SCSS が base.scss などを
//      @use すると入る。部品の中だけの初期化は、必ず `[class^="wim-"]` で範囲を絞っている。
//      `[class*="wim-"]` は、`swim-lane` のようなアプリのクラスにも当たるので認めない）
{
  const css = fs.readFileSync(stylesPath, "utf8").replace(/\/\*[\s\S]*?\*\//g, "");
  const first = /@layer\s+([^{;]+)([{;])/.exec(css);
  const order = first?.[2] === ";" ? first[1].replace(/\s/g, "") : null;
  const leaked = new Set();
  for (const m of css.matchAll(/@layer\s+(?:reset|base|utilities)\s*\{/g)) {
    let depth = 1;
    let start = m.index + m[0].length;
    for (let i = start; depth > 0 && i < css.length; i++) {
      if (css[i] === "{") {
        const head = css.slice(start, i).trim();
        if (!head.startsWith("@") && !/\[class\^=["']?wim-/.test(head)) leaked.add(head.slice(0, 60));
        depth++;
      } else if (css[i] === "}") depth--;
      if ("{};".includes(css[i])) start = i + 1;
    }
  }
  const problems = [];
  if (order !== "reset,base,component,utilities") problems.push("先頭に `@layer reset, base, component, utilities;` が無い");
  if (leaked.size) problems.push(`部品の外まで当たる規則が混じっている（${[...leaked].slice(0, 5).join(" / ")}）。module.scss が base.scss などを @use していないか見る`);
  if (problems.length) {
    console.error(`[build-style-entries] dist/styles.css: ${problems.join("。")}`);
    process.exit(1);
  }
}

// 旧分割成果物が残っていれば削除（exports から廃止済み）
const legacyTokens = path.join(distDir, "tokens.css");
if (fs.existsSync(legacyTokens)) {
  fs.unlinkSync(legacyTokens);
  console.log("[build-style-entries] removed dist/tokens.css (merged into styles.css)");
}

console.log("[build-style-entries] done");
