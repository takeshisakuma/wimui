/**
 * VRT / a11y のトリガー `paths` が腐っていないかを見張る（T92）。
 *
 * この 2 つのワークフローは `paths` フィルタを持つ。フィルタが実態から漏れると
 * **「対象なのに 1 本も起動しない」** という形で壊れ、しかもその場では何も起きない。
 * 影響が出るのは次に VRT を走らせた無関係な PR が落ちたときで、落ちた側は自分の
 * 変更を疑うため原因にたどり着けない。同じ形で 3 度再発している:
 *
 *   #185 — `threshold` を変えた PR が **main で VRT を 1 本も起動しなかった**
 *          （`push` 側の paths だけ漏れていた）
 *   #219 — `sandbox/**` が漏れており、レシピを足しても VRT が走らず、
 *          **次の無関係な PR #220 が自分と関係ない差分で落ちた**
 *   #250 / #272 — `package.json` / `package-lock.json` が漏れており、
 *          **`playwright` と Storybook を同時に上げても VRT も a11y も走らない**
 *
 * 根本は「**2 ファイル × 2 トリガー = 4 箇所が独立に腐る**」こと。人が 4 箇所を
 * 手で同期し続ける限り再発するので、機械に見張らせる。
 *
 * 見るのは 4 点:
 *   1. `pull_request.paths` と `push.paths` が**完全に一致**すること（#185 の形）
 *   2. 自分自身のワークフローファイル・`package.json` / `package-lock.json` を
 *      含むこと（#250 / #272 と、#9 / #10 / #19 の actions 差し替えの形）
 *   3. `workflow_dispatch` を持つこと ── `paths` をどれだけ揃えても漏れは残るので、
 *      **確かめたいときに手で起動できる**逃げ道を必ず持たせる（a11y には無かった）
 *   4. 流す spec と、それが相対 import するファイル・読む JSON、ストーリーの材料（`STORY_SOURCES`）を
 *      含むこと（2026-12-31。`vrt/nondeterministic-stories.js` ＝撮らないストーリーの一覧を変えても VRT が
 *      起動せず、`sandbox/**` は VRT だけにあって a11y ほか 3 本に無かった）
 */

import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const root = path.join(__dirname, "..");

// 撮影・検査の道具が変われば結果が変わる。どちらのワークフローにも必須。
const REQUIRED_PATHS = ["package.json", "package-lock.json"];

// 2026-08-22: `narrow-overflow.yml` と `tap-target.yml` も同じ形（全ストーリーを
// ブラウザで測るゲート）なので、同じ規約で見張る。
const TARGETS = ["vrt.yml", "a11y.yml", "tap-target.yml", "narrow-overflow.yml"];

/** 全ストーリーを開く検査が描く材料。`stories/` は `sandbox/` の画面と `public/locales/` の文言を読む。 */
const STORY_SOURCES = ["src/**", "stories/**", "sandbox/**", "public/locales/**", ".storybook/**", "playwright.config.ts"];

/** spec と、それが相対 import するファイル・同じ場所の JSON を、たどれるだけ集める。 */
function specDependencies(entry, seen = new Set()) {
  if (seen.has(entry)) return seen;
  seen.add(entry);
  const src = fs.readFileSync(path.join(root, entry), "utf8");
  const dir = path.posix.dirname(entry);
  const add = (rel) => {
    const base = path.posix.normalize(path.posix.join(dir, rel));
    const hit = [base, `${base}.ts`, `${base}.js`].find((c) => {
      const abs = path.join(root, c);
      return fs.existsSync(abs) && fs.statSync(abs).isFile();
    });
    // ビルドの出力（storybook-static）は材料ではない
    if (hit && !hit.startsWith("storybook-static/")) specDependencies(hit, seen);
  };
  for (const m of src.matchAll(/(?:from|import)\s*\(?\s*["'](\.[^"']+)["']/g)) add(m[1]);
  for (const m of src.matchAll(/["']((?:\.\.?\/)?[\w./-]+\.json)["']/g)) add(m[1]);
  return seen;
}
const covers = (paths, file) =>
  paths.some((p) => p === file || (p.endsWith("/**") && file.startsWith(p.slice(0, -2))));

/**
 * **main の必須チェックを持つワークフローは、`pull_request` を paths で絞らない**（CI-13・2026-10-03）。
 *
 * 必須チェックは「起動しなかった」と「まだ終わっていない」を区別しない。paths で絞ると、
 * 絞りから外れた PR（docs だけの PR など）ではチェックが永久に「待ち」のままになり、
 * マージできなくなる。上の TARGETS とは逆向きの規約（あちらは「絞るなら漏らすな」）。
 *
 * この一覧は、リポジトリ設定（branch protection の required checks）の写し。設定は API でしか
 * 読めないので、ここでは突き合わせない。**必須チェックを足したら、ここにも足すこと。**
 * いまの必須: `Lint & Type Check`（lint.yml）/ `Vitest`（unit-test.yml）/ `E2E`（e2e.yml）。
 */
const REQUIRED_CHECK_WORKFLOWS = ["lint.yml", "unit-test.yml", "e2e.yml"];

/**
 * `on:` 直下のトリガーごとに `paths:` の配列を拾う、用途を絞った読み取り。
 *
 * 汎用 YAML パーサは引かない（この 2 ファイルのために依存を増やすと、その依存の
 * 更新自体がまさにこのガードの対象になる）。代わりに**読めなかったら落ちる**形に
 * して、書式が変わったまま黙って素通りすることを防ぐ。
 */
function readTriggerPaths(file) {
  const lines = fs.readFileSync(file, "utf8").split(/\r?\n/);
  const triggers = {};
  let trigger = null;
  let pathsIndent = null;

  for (const line of lines) {
    if (!line.trim() || line.trim().startsWith("#")) continue;
    const indent = line.length - line.trimStart().length;

    // `paths:` の項目を集めている最中か
    if (pathsIndent !== null) {
      const item = line.trim().match(/^-\s+"?([^"]+)"?\s*$/);
      if (indent > pathsIndent && item) {
        triggers[trigger].push(item[1]);
        continue;
      }
      pathsIndent = null; // 配列の終わり
    }

    if (indent === 0) {
      trigger = null; // `on:` を抜けた（jobs: など）
      continue;
    }
    if (indent === 2 && line.trim().endsWith(":")) {
      trigger = line.trim().slice(0, -1);
      if (!(trigger in triggers)) triggers[trigger] = null;
      continue;
    }
    if (trigger && line.trim() === "paths:") {
      triggers[trigger] = [];
      pathsIndent = indent;
    }
  }
  return triggers;
}

const errors = [];
let checked = 0;
let dependencyCount = 0;

for (const name of TARGETS) {
  const file = path.join(root, ".github", "workflows", name);
  if (!fs.existsSync(file)) {
    errors.push(`${name}: ファイルが見つからない（TARGETS の指定が古い）`);
    continue;
  }
  checked++;
  const triggers = readTriggerPaths(file);
  const self = `.github/workflows/${name}`;
  const specs = [
    ...new Set([...fs.readFileSync(file, "utf8").matchAll(/playwright test (vrt\/[\w.-]+\.spec\.ts)/g)].map((m) => m[1])),
  ];
  if (!specs.length) errors.push(`${name}: 流している spec を読み取れなかった（書式が変わった可能性）`);
  const dependencies = [...new Set(specs.flatMap((s) => [...specDependencies(s)]))];
  dependencyCount += dependencies.length;

  for (const t of ["pull_request", "push"]) {
    if (!(t in triggers)) {
      errors.push(`${name}: \`${t}\` トリガーが無い`);
      continue;
    }
    if (triggers[t] === null || triggers[t].length === 0) {
      errors.push(
        `${name}: \`${t}.paths\` を読み取れなかった（書式が変わった可能性。` +
          `フィルタ自体を外したのなら TARGETS から外すこと）`,
      );
      continue;
    }
    for (const required of [...REQUIRED_PATHS, self]) {
      if (!triggers[t].includes(required)) {
        errors.push(`${name}: \`${t}.paths\` に "${required}" が無い`);
      }
    }
    for (const needed of STORY_SOURCES) {
      if (!triggers[t].includes(needed)) errors.push(`${name}: \`${t}.paths\` に、ストーリーの材料 "${needed}" が無い`);
    }
    for (const dep of dependencies) {
      if (!covers(triggers[t], dep)) {
        errors.push(`${name}: \`${t}.paths\` に "${dep}" が無い（${specs.join(" / ")} が読む）`);
      }
    }
  }

  // #185 の形。2 つのリストが独立に腐るのを禁じる。
  if (Array.isArray(triggers.pull_request) && Array.isArray(triggers.push)) {
    const onlyPr = triggers.pull_request.filter((p) => !triggers.push.includes(p));
    const onlyPush = triggers.push.filter((p) => !triggers.pull_request.includes(p));
    if (onlyPr.length || onlyPush.length) {
      errors.push(
        `${name}: \`pull_request.paths\` と \`push.paths\` が食い違っている` +
          (onlyPr.length ? `\n    pull_request にだけある: ${onlyPr.join(", ")}` : "") +
          (onlyPush.length ? `\n    push にだけある: ${onlyPush.join(", ")}` : ""),
      );
    }
  }

  if (!("workflow_dispatch" in triggers)) {
    errors.push(
      `${name}: \`workflow_dispatch\` が無い ── \`paths\` の漏れは必ず残るので、` +
        `手で起動して確かめる逃げ道を持たせること`,
    );
  }
}

let checkedRequired = 0;
for (const name of REQUIRED_CHECK_WORKFLOWS) {
  const file = path.join(root, ".github", "workflows", name);
  if (!fs.existsSync(file)) {
    errors.push(`${name}: ファイルが見つからない（REQUIRED_CHECK_WORKFLOWS の指定が古い）`);
    continue;
  }
  checkedRequired++;
  const triggers = readTriggerPaths(file);
  if (!("pull_request" in triggers)) {
    errors.push(`${name}: \`pull_request\` トリガーが無い（必須チェックが PR で起動しない）`);
    continue;
  }
  // `paths-ignore` / `branches` などの絞りも同じ結果になる。`pull_request:` の下に何か書いて
  // あれば落とす（読み取りは `paths:` しか拾わないので、ここは行で見る）
  const lines = fs.readFileSync(file, "utf8").split(/\r?\n/);
  const start = lines.findIndex((l) => /^ {2}pull_request:\s*$/.test(l));
  const filters = [];
  for (let i = start + 1; i < lines.length; i++) {
    const line = lines[i];
    if (!line.trim() || line.trim().startsWith("#")) continue;
    if (line.length - line.trimStart().length <= 2) break;
    filters.push(line.trim());
  }
  if (start < 0 || filters.length) {
    errors.push(
      `${name}: \`pull_request\` を絞っている（${filters[0] ?? "書式を読めない"}）── 必須チェックの` +
        `ワークフローは全 PR で起動させること。絞りから外れた PR がマージできなくなる`,
    );
  }
}

console.log("--- Checking VRT / a11y trigger paths (T92) ---");
// 母数を出す。「0 件」がガードの緑なのか走査対象が空なのかを出力で見分けられるように
// する（T84 / T89 と同じ）。
console.log(
  `走査: paths を持つワークフロー ${checked} / ${TARGETS.length} ファイル（spec と読むファイル ${dependencyCount}）、` +
    `必須チェックのワークフロー ${checkedRequired} / ${REQUIRED_CHECK_WORKFLOWS.length} ファイル`,
);

if (checked !== TARGETS.length || checkedRequired !== REQUIRED_CHECK_WORKFLOWS.length || errors.length) {
  console.error("\n✗ トリガーの paths に穴がある:\n");
  for (const e of errors) console.error(`  - ${e}`);
  console.error(
    "\n`paths` の漏れは「その場では何も起きず、次の無関係な PR が落ちる」形で出る。",
  );
  process.exit(1);
}

console.log("✓ pull_request / push の paths は一致し、道具の更新も dispatch も揃っている。");
