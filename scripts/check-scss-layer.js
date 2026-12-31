/**
 * check:scss-layer — すべての `module.scss` が `@layer component` を持つか（T243）。
 *
 * **レイヤーの外の宣言はレイヤーの中より常に強い。詳細度は比較にすら入らない。**
 * 1 file でも外にあると、その file のクラス 1 つが、他のどんな指定にも勝つ。
 * 実際に T240 がそれで出た ── `datagrid.module.scss` の `.cellFixed`（クラス 1・
 * layer の外）が `table.module.scss` の `.scope .root.mobileCard tbody tr
 * td.stickyLeft`（クラス 4 + 要素 3・layer の中）に勝ち、カード表示の固定列の解除が
 * 効かないまま出荷されていた。**表側からはどう書いても直せない。**
 *
 * 2026-08-30 に 32 file を層へ入れて 212/212 にした。**この検査はその状態を保つためだけ
 * にある** ── 入れた直後は当然 0 件で通るので、**「0 件」を成果として受け取らないこと。**
 * 完成の判定は「故意に 1 file を層の外へ出して鳴ること」で行った。
 *
 * **サードパーティ向けの上書きは層の外に置くのが正しい**（React Flow / FullCalendar の
 * CSS はどのレイヤーにも属さないので、層の中からでは詳細度に関わらず負ける）。
 * それらの file も `@layer component` のブロック自体は持っているので、この検査は通る。
 *
 * **層を持つ file の中に、層の外へこぼれた規則が無いかも見る**（2026-12-31）。以前は「層が 1 つも
 * 無い file」しか見ておらず、`Tabs` の `.container` と `Lightbox` の 5 つの規則が、閉じ括弧の外に
 * 残ったまま緑だった。わざと外に置くものは下の `UNLAYERED_OK` に理由を書く。
 *
 * **もう 1 つ、`reset.css` の材料を `@use` していないかも見る（T471）。** 4 file が
 * `@use "../../../base" as *` と書いていて、`body` や見出しに当たる規則が、部品の CSS に
 * 丸ごと入って `styles.css` で配られていた。できあがった CSS の側は build-style-entries が見る。
 *
 * 使い方: node scripts/check-scss-layer.js
 */
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import scss from "postcss-scss";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, "..");
const TARGET = path.join(ROOT, "src", "components");

const walk = (dir, out = []) => {
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    const p = path.join(dir, e.name);
    if (e.isDirectory()) walk(p, out);
    else if (e.name.endsWith(".module.scss")) out.push(p);
  }
  return out;
};

/**
 * **BOM とコメントで両方向に間違えたことがある（記録）。**
 * `grep -L "@layer"` で数えたとき、①`Carousel` ほか 4 file は**先頭に BOM が付いた
 * 状態で 1 行目に `@layer component {`** があり「外」と数えられ、
 * ②`datagrid.module.scss` は**コメントに `@layer` と書いてあるだけ**で「中」と
 * 数えられていた。BOM を落としてから、**ブロックを開いている形**だけを見る。
 */
const opensLayer = (src) => /@layer\s+component\s*\{/.test(src.replace(/^﻿/, ""));

const files = walk(TARGET);
const missing = files.filter((f) => !opensLayer(fs.readFileSync(f, "utf8")));

if (missing.length) {
  console.error("\n--- check:scss-layer（カスケードレイヤー） ---\n");
  console.error("✗ `@layer component` を持たない module.scss:");
  for (const f of missing) console.error(`  - ${path.relative(ROOT, f)}`);
  console.error("");
  console.error("  レイヤーの外の宣言は、レイヤーの中のどんな詳細度にも勝つ。");
  console.error("  1 file 外にあるだけで、他の部品からは上書きできなくなる（T240）。");
  console.error("");
  console.error("  直し方: `@use` の後ろで `@layer component {` を開き、本文を包む。");
  console.error("  サードパーティ（React Flow / FullCalendar）向けの上書きだけは");
  console.error("  層の外に残してよい ── 相手の CSS が層の外にいるため。");
  console.error("");
  process.exit(1);
}

/** 層の外に置く理由がある file と、そこで外に置いてよいセレクタの先頭のクラス。 */
const UNLAYERED_OK = {
  "ScheduleView/schedule-view.module.scss": [":global(:root)", ".root"], // FullCalendar の CSS は層の外にいる
  "NodeGraph/node-graph.module.scss": [".root", ".flow", ".background", ".controls", ".miniMap"], // React Flow へ渡すクラス
  "InteractiveGraph/interactive-graph.module.scss": [".root", ".minimap", ".controls"], // 同上
  "Snackbar/snackbar.module.scss": [".actionButton"], // Button 自身の規則（同じ層）に、並びによらず勝つため
};
const usedExceptions = new Set();
const spilled = [];
let ruleCount = 0;
for (const f of files) {
  const rel = path.relative(ROOT, f).split(path.sep).join("/");
  const key = rel.split("/").slice(-2).join("/");
  const visit = (node) =>
    node.each((child) => {
      if (child.type === "atrule") {
        // 層の中・定義だけで CSS を直接出さないもの・キーフレームは対象外
        if (["layer", "keyframes", "mixin", "function", "font-face"].includes(child.name)) {
          if (child.name === "layer") child.walkRules(() => void (ruleCount += 1));
          return;
        }
        if (child.nodes) visit(child);
      } else if (child.type === "rule") {
        ruleCount += 1;
        const allowed = UNLAYERED_OK[key]?.find((sel) => {
          const rest = child.selector.startsWith(sel) ? child.selector.slice(sel.length) : null;
          return rest !== null && !/^[\w-]/.test(rest);
        });
        if (allowed) usedExceptions.add(`${key} ${allowed}`);
        else spilled.push(`${rel}:${child.source.start.line}  ${child.selector.replace(/\s+/g, " ")}`);
      }
    });
  visit(scss.parse(fs.readFileSync(f, "utf8").replace(/^\uFEFF/, "")));
}
const staleExceptions = Object.entries(UNLAYERED_OK).flatMap(([key, sels]) =>
  sels.map((sel) => `${key} ${sel}`).filter((id) => !usedExceptions.has(id)),
);
if (spilled.length || staleExceptions.length) {
  console.error("\n--- check:scss-layer（カスケードレイヤー） ---\n");
  if (spilled.length) {
    console.error("✗ `@layer component` の外にある規則:");
    for (const l of spilled) console.error(`  - ${l}`);
    console.error("  層の中のどんな詳細度にも勝つので、ほかの部品や利用者の層から上書きできない。");
    console.error("  層の中へ入れる。わざと外に置くなら `UNLAYERED_OK` に理由を書く。");
  }
  if (staleExceptions.length) {
    console.error("✗ もう層の外に無い例外（`UNLAYERED_OK` から外す）:");
    for (const l of staleExceptions) console.error(`  - ${l}`);
  }
  process.exit(1);
}

const GLOBALS = ["base", "reset", "utilities", "lang"].map((n) => path.join(ROOT, "src", n));
const leaks = files.flatMap((f) =>
  [...fs.readFileSync(f, "utf8").matchAll(/^\s*@(?:use|forward|import)\s+["']([^"']+)["']/gm)]
    .filter((m) => GLOBALS.includes(path.resolve(path.dirname(f), m[1].replace(/\.scss$/, "")).replace(/([\\/])_([^\\/]+)$/, "$1$2")))
    .map((m) => `${path.relative(ROOT, f)}  @use "${m[1]}"`),
);
if (leaks.length) {
  console.error("✗ `reset.css` の材料を読み込んでいる module.scss:");
  for (const l of leaks) console.error(`  - ${l}`);
  console.error("  ページ全体に当たる規則が styles.css に入る（T471）。@use を外す。");
  process.exit(1);
}

console.log(`✓ module.scss ${files.length} file （規則 ${ruleCount}）すべてが @layer component の中か、理由を書いた例外で、reset.css の材料を読み込んでいない。`);
