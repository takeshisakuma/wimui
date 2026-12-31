#!/usr/bin/env node
/**
 * prove:scan-guards — 2026-12-31 に見る範囲を広げた 4 本のガードが、鳴るべきときに鳴り、
 * 鳴ってはいけないときに鳴らないことを、故意の違反を差し込んで確かめる。差し込みは必ず元に戻す。
 *
 * 対象: check:ci-paths / check:scss-layer / check:src-hardcoded / check:doc-token-refs。
 * どれも「緑だったのに、見ていない形の違反が出荷されていた」もの。違反は、実際に見落としていた形で作る。
 *
 * Usage: npm run prove:scan-guards
 */
import fs from "node:fs";
import { spawnSync } from "node:child_process";

const run = (script) => {
  const r = spawnSync("node", [`scripts/${script}`], { encoding: "utf8" });
  return { code: r.status ?? 1, out: `${r.stdout}${r.stderr}` };
};

const QB = "src/components/form/QueryBuilder/QueryBuilder.tsx";
const CASES = [
  { guard: "check-ci-paths.js" },
  {
    guard: "check-ci-paths.js",
    name: "spec が import する一覧を paths から外す",
    file: ".github/workflows/vrt.yml",
    find: '      - "vrt/nondeterministic-stories.js"\n',
    put: "",
    match: /pull_request\.paths` に "vrt\/nondeterministic-stories\.js" が無い/,
  },
  {
    guard: "check-ci-paths.js",
    name: "a11y の材料から sandbox を外す",
    file: ".github/workflows/a11y.yml",
    find: '      - "sandbox/**"\n',
    put: "",
    match: /a11y\.yml: `pull_request\.paths` に、ストーリーの材料 "sandbox/,
  },
  {
    guard: "check-ci-paths.js",
    name: "spec が新しいファイルを import する",
    file: "vrt/tap-target.spec.ts",
    find: 'import { waitForStoryReady } from "./story-ready";',
    put: 'import { waitForStoryReady } from "./story-ready";\nimport "./narrow-overflow.js";',
    match: /tap-target\.yml: .*"vrt\/narrow-overflow\.js" が無い/,
  },
  { guard: "check-scss-layer.js" },
  {
    guard: "check-scss-layer.js",
    name: "層を持つ file の、層の外に規則を足す",
    file: "src/components/navigation/Tabs/tabs.module.scss",
    find: "@layer component {",
    put: ".container {\n  width: 100%;\n}\n\n@layer component {",
    match: /tabs\.module\.scss:\d+ {2}\.container/,
  },
  {
    guard: "check-scss-layer.js",
    name: "層の外の @media の中の規則",
    file: "src/components/navigation/Tabs/tabs.module.scss",
    find: "@layer component {",
    put: "@media (width <= 600px) {\n  .root {\n    width: 100%;\n  }\n}\n\n@layer component {",
    match: /tabs\.module\.scss:\d+ {2}\.root/,
  },
  { guard: "check-src-hardcoded.js" },
  { guard: "check-src-hardcoded.js", name: "1 語だけの JSX の子", file: QB, find: "{notLabel}</Switch>", put: "NOT</Switch>", match: /\[child\] {2}NOT/ },
  { guard: "check-src-hardcoded.js", name: "オブジェクトの label", file: QB, find: "label: andLabel", put: 'label: "AND"', match: /\[object\] {2}AND/ },
  { guard: "check-src-hardcoded.js", name: "分割代入の既定値", file: QB, find: 'orLabel = t("query.builder.or")', put: 'orLabel = "OR"', match: /\[default\] {2}OR/ },
  { guard: "check-src-hardcoded.js", name: "テンプレート文字列", file: QB, find: "{notLabel}</Switch>", put: "{`Group ${depth}`}</Switch>", match: /\[expr\] {2}Group/ },
  { guard: "check-src-hardcoded.js", name: "値の文字列は鳴らない", file: QB, find: '<Switch\n              size="md"', put: '<Switch\n              data-kind="Not"\n              size="md"', quiet: true },
  { guard: "check-doc-token-refs.js" },
  {
    guard: "check-doc-token-refs.js",
    name: "接頭辞の無い var()",
    file: "public/locales/en/docs_guide_effects.json",
    find: "var(--wim-transition-base)",
    put: "var(--transition-base)",
    match: /--transition-base/,
  },
  {
    guard: "check-doc-token-refs.js",
    name: "実在しない名前の例示は鳴らない",
    file: "public/locales/en/docs_guide_effects.json",
    find: "var(--wim-transition-base)",
    put: "var(--your-token)",
    quiet: true,
  },
];

let allOk = true;
for (const c of CASES) {
  let before = null;
  if (c.file) {
    before = fs.readFileSync(c.file, "utf8");
    // Windows の作業ツリーは CRLF のことがある
    const eol = before.includes("\r\n") ? "\r\n" : "\n";
    const find = c.find.replaceAll("\n", eol);
    if (!before.includes(find)) {
      console.error(`NG  ${c.guard} / ${c.name}: ${c.file} に目印がありません。移動したら直してください。`);
      allOk = false;
      continue;
    }
    fs.writeFileSync(c.file, before.replace(find, () => c.put.replaceAll("\n", eol)));
  }
  let result;
  try {
    result = run(c.guard);
  } finally {
    if (before !== null) fs.writeFileSync(c.file, before);
  }
  const expectRing = Boolean(c.file) && !c.quiet;
  const rang = result.code !== 0;
  const ok = rang === expectRing && (!expectRing || c.match.test(result.out));
  if (!ok) allOk = false;
  console.log(`${ok ? "OK " : "NG "} ${c.guard} / ${c.name ?? "何も触らない"} → ${rang ? "鳴った" : "鳴らない"}（期待: ${expectRing ? "鳴る" : "鳴らない"}）`);
  if (!ok) console.log(result.out.slice(-800));
}
console.log(allOk ? "\n✓ prove:scan-guards — 全ケース期待どおり。" : "\n✗ prove:scan-guards — 期待と違うケースがあります。");
process.exit(allOk ? 0 : 1);
