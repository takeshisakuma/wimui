/**
 * check:licenses — 出荷物に同梱している第三者コードが NOTICE に載っているか。
 *
 * **同梱していない依存（peer / external）には表記の義務がない。** 義務が生じるのは
 * **こちらがコードを再配布したとき**だけで、その境目は `dist/node_modules/` に
 * 実体が出るかどうかで機械的に決まる。2026-08-30 の実測では 3 パッケージが
 * そこに出ていて、NOTICE にはアイコンとフォントしか書かれていなかった。
 *
 * **`dist` が無いときに「合格」を返さないこと。** このリポジトリは同じ形の穴を
 * 何度も踏んでいる（`check:consistency` が exit 0 で終わる／`check:slop` の
 * ラチェットが lint-staged で素通りする）。ここでは **`dist` が無ければ即エラー**に
 * して、素通りを構造的に不可能にしてある。呼ぶ側は必ずビルドの後に置くこと。
 *
 * 両方向を見る:
 *   ①同梱しているのに NOTICE に無い  → 表記漏れ
 *   ②NOTICE にあるのに同梱していない  → 古い記載（依存を外したあと）
 *
 * 同梱の経路は 2 つある:
 *   - `dist/node_modules/` に JS の実体が出る
 *   - 部品が import した第三者の CSS が、`dist/styles.css` に入る（2026-12-18 に追加。
 *     `@xyflow/react/dist/style.css` が 0.93.0 まで NOTICE に載らずに出荷されていた。
 *     `dist/node_modules/` だけを見ていたので、この経路は検査の外だった）
 * CSS の方は「import している」ではなく「出力に入っている」で決める: 元の CSS の
 * クラス名の半分以上が `dist/styles.css` にあれば同梱と数える（external にした CSS や、
 * こちらの上書きが数個あるだけのものは数えない）。
 *
 * 使い方: node scripts/check-bundled-licenses.js
 */
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, "..");
const DIST_NM = path.join(ROOT, "dist", "node_modules");
const NOTICE = path.join(ROOT, "NOTICE");
const SRC = path.join(ROOT, "src");
const DIST_CSS = path.join(ROOT, "dist", "styles.css");

/** NOTICE の中で同梱コードを列挙している節。ここだけを突き合わせる。 */
const SECTION_START = "Bundled third-party code";
const SECTION_END = "Peer dependencies with conditions beyond attribution";

const fail = (lines) => {
  console.error(`\n--- check:licenses（同梱コードの表記） ---\n`);
  for (const l of lines) console.error(l);
  console.error("");
  process.exit(1);
};

if (!fs.existsSync(path.join(ROOT, "dist"))) {
  fail([
    "✗ dist/ が無いので検査できない。",
    "",
    "  これは**合格ではない**。この検査は出荷物そのものを見るので、",
    "  必ず `npm run build` の後に走らせること（CI では Bundle Size Check の",
    "  ビルド直後に置いてある）。",
  ]);
}

/** `dist/node_modules/` にあるパッケージ名を集める（scope 付きに対応）。 */
const bundled = [];
if (fs.existsSync(DIST_NM)) {
  for (const entry of fs.readdirSync(DIST_NM, { withFileTypes: true })) {
    if (!entry.isDirectory()) continue;
    if (entry.name.startsWith("@")) {
      for (const sub of fs.readdirSync(path.join(DIST_NM, entry.name), { withFileTypes: true })) {
        if (sub.isDirectory()) bundled.push(`${entry.name}/${sub.name}`);
      }
    } else {
      bundled.push(entry.name);
    }
  }
}

/** 部品のコード（テストとストーリーを除く）が import している第三者の CSS。 */
const cssImportRE = /\bimport\s+["']((?:@[\w.-]+\/)?[\w.-]+\/[^"']+\.css)["']/g;
const walkSrc = (dir) =>
  fs.readdirSync(dir, { withFileTypes: true }).flatMap((e) => {
    const p = path.join(dir, e.name);
    if (e.isDirectory()) return walkSrc(p);
    return /\.(?:[cm]?[jt]sx?)$/.test(e.name) && !/\.(?:test|stories)\.[jt]sx?$/.test(e.name) ? [p] : [];
  });
const cssImports = new Map(); // specifier -> 最初に見つけたファイル
for (const file of walkSrc(SRC)) {
  for (const m of fs.readFileSync(file, "utf8").matchAll(cssImportRE)) {
    const spec = m[1];
    if (spec === "wimui" || spec.startsWith("wimui/")) continue;
    if (!cssImports.has(spec)) cssImports.set(spec, path.relative(ROOT, file));
  }
}
const pkgOf = (spec) => spec.split("/").slice(0, spec.startsWith("@") ? 2 : 1).join("/");
const resolveCss = (spec) => {
  const pkg = pkgOf(spec);
  const sub = spec.slice(pkg.length + 1);
  const pkgDir = path.join(ROOT, "node_modules", ...pkg.split("/"));
  const direct = path.join(pkgDir, sub);
  if (fs.existsSync(direct)) return direct;
  // exports で別の場所を指すもの（"./skeleton.css": "./dist/skeleton.css" など）
  try {
    const exp = JSON.parse(fs.readFileSync(path.join(pkgDir, "package.json"), "utf8")).exports ?? {};
    const target = exp[`./${sub}`];
    const file = typeof target === "string" ? target : target?.default ?? target?.import;
    if (file && fs.existsSync(path.join(pkgDir, file))) return path.join(pkgDir, file);
  } catch {}
  return null;
};
const classNamesOf = (css) =>
  new Set(Array.from(css.replace(/\/\*[\s\S]*?\*\//g, "").matchAll(/\.(-?[_a-zA-Z][\w-]*)/g), (m) => m[1]).filter((n) => !/^\d/.test(n)));

const distCss = fs.existsSync(DIST_CSS) ? fs.readFileSync(DIST_CSS, "utf8") : null;
if (cssImports.size && distCss === null) {
  fail(["✗ dist/styles.css が無いので、同梱した CSS を確かめられない（合格ではない）。"]);
}
const distClasses = distCss === null ? new Set() : classNamesOf(distCss);
const bundledCss = new Map(); // パッケージ名 -> 説明
const unresolved = [];
for (const [spec, from] of cssImports) {
  const file = resolveCss(spec);
  if (!file) {
    unresolved.push(`${spec}（${from}）`);
    continue;
  }
  const own = classNamesOf(fs.readFileSync(file, "utf8"));
  const hit = [...own].filter((n) => distClasses.has(n)).length;
  if (own.size && hit / own.size >= 0.5) {
    const pkg = pkgOf(spec);
    bundledCss.set(pkg, [bundledCss.get(pkg), `${spec}: クラス名 ${hit}/${own.size}`].filter(Boolean).join("、"));
  }
}
if (unresolved.length) {
  fail([
    "✗ import している第三者の CSS の元のファイルが見つからない（同梱かどうかを決められない）:",
    ...unresolved.map((u) => `  - ${u}`),
  ]);
}
for (const pkg of bundledCss.keys()) if (!bundled.includes(pkg)) bundled.push(pkg);
bundled.sort();

const noticeText = fs.readFileSync(NOTICE, "utf8");
const startIdx = noticeText.indexOf(SECTION_START);
if (startIdx < 0) {
  fail([
    `✗ NOTICE に「${SECTION_START}」の節が無い。`,
    "",
    "  同梱コードの表記はこの節にまとめること（この検査はそこだけを見る）。",
  ]);
}
const endIdx = noticeText.indexOf(SECTION_END, startIdx);
const section = noticeText.slice(startIdx, endIdx < 0 ? undefined : endIdx);

/**
 * 節に書かれているパッケージ名。**箇条書きの行だけ**を拾う。
 *
 * **最初は節の全文に対する `includes` で見ていて、対照が鳴らなかった。** 一覧から
 * `@radix-ui/react-slot` の行を消しても、下のライセンス本文にある
 * 「(applies to @radix-ui/react-slot …)」が引っかかって合格していた。
 * **名前がどこかに出ていることと、一覧に載っていることは別。**
 */
const declared = Array.from(section.matchAll(/^\s*-\s+(@[\w.-]+\/[\w.-]+|[\w.-]+)\s/gm)).map(
  (m) => m[1],
);

const missing = bundled.filter((n) => !declared.includes(n));
const stale = declared.filter((n) => !bundled.includes(n));

if (missing.length || stale.length) {
  const lines = [];
  if (missing.length) {
    lines.push("✗ 出荷物に同梱しているのに NOTICE に載っていない:");
    for (const n of missing) lines.push(`  - ${n}`);
    lines.push("");
    lines.push("  これらは `dist/node_modules/` にソースごと、または `dist/styles.css` に CSS が入っている＝再配布している。");
    for (const n of missing) if (bundledCss.has(n)) lines.push(`  （${n} は dist/styles.css に入っている ── ${bundledCss.get(n)}）`);
    lines.push("  MIT / BSD などは複製物に著作権表示を含めることを条件にしている。");
  }
  if (stale.length) {
    if (missing.length) lines.push("");
    lines.push("✗ NOTICE にあるのに、もう同梱していない:");
    for (const n of stale) lines.push(`  - ${n}`);
    lines.push("");
    lines.push("  依存を外したか external にした場合は、NOTICE からも消すこと。");
  }
  fail(lines);
}

console.log(
  `✓ 同梱している第三者コード ${bundled.length} 件はすべて NOTICE に載っている` +
    `（${bundled.join(", ") || "なし"}。うち dist/styles.css の CSS: ${[...bundledCss.keys()].join(", ") || "なし"}）。`,
);
