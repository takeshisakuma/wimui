#!/usr/bin/env node
/**
 * prove:scan-guards — 2026-12-31 に見る範囲を広げたガードが、鳴るべきときに鳴り、
 * 鳴ってはいけないときに鳴らないことを、故意の違反を差し込んで確かめる。差し込みは必ず元に戻す。
 *
 * 対象: check:ci-paths / check:scss-layer / check:src-hardcoded / check:doc-token-refs /
 * check:shrinkable / check:heading-lh / check:color-values / check:mdx-hardcoded / audit:hardcoded /
 * check:intent-text / check:choice-matrix / i18n:check:ignore（この 3 つと check:src-hardcoded は、件数が同じでも場所が替われば鳴るか）。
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
const SCSS = "src/components/layout/Divider/divider.module.scss";
const RATING = "src/components/form/Rating/rating.module.scss";
const ACTIONS = "public/locales/en/docs_actions.json";
const TAGINPUT = "stories/form/TagInput/TagInput.stories.tsx";
const CODE = "stories/typography/Code/Code.stories.tsx";
const NEWS = "stories/Patterns/Newsroom/Newsroom.stories.tsx";
const CHOICE = "scripts/choice-matrix-baseline.json";
// 「直した 1 件」は、一覧に済んだ名前を 1 つ足して作る。実在の決まり文句を目印にすると、
// 文を書き直すたびに目印が消えてこの実証が落ちる（2026-12-31、CopyButton の文を直して落ちた）。一覧が空でも効く
const CHOICE_GHOST = '"docs_actions.json :: doc.prove_temp_choice_self_when"';
const choiceIsEmpty = JSON.parse(fs.readFileSync(CHOICE, "utf8")).known.length === 0;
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
  {
    guard: "check-src-hardcoded.js",
    // 一覧は空（最後の 1 件だった GanttChart の "Gantt Chart" は T489 で訳した）。残してある 1 件は、ここで足して作る
    name: "残してある 1 件を、別の直書きに替える（件数は同じ）",
    file: QB,
    find: "{notLabel}</Switch>",
    put: "NOT</Switch>",
    also: ["scripts/src-hardcoded-baseline.json", '"known": []', '"known": ["src/prove-temp.tsx :: [object] Ghost Label"]'],
    match: /\+ .*NOT[\s\S]*- .*Ghost Label/,
  },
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
  { guard: "check-shrinkable-roots.js" },
  {
    guard: "check-shrinkable-roots.js",
    name: "2 つの宣言のあいだに入れ子を挟む",
    file: SCSS,
    find: "@layer component {",
    put: "@layer component {\n  .proveTemp {\n    width: 100%;\n\n    &:hover {\n      color: inherit;\n    }\n\n    min-width: 0;\n  }\n",
    match: /divider\.module\.scss:\d+/,
  },
  {
    guard: "check-shrinkable-roots.js",
    name: "container の一括指定",
    file: SCSS,
    find: "@layer component {",
    put: "@layer component {\n  .proveTemp {\n    container: prove / inline-size;\n  }\n",
    match: /下限の無い containment: 1 件/,
  },
  {
    guard: "check-shrinkable-roots.js",
    name: "入れ子の中だけの min-width: 0 と、下限のある container は鳴らない",
    file: SCSS,
    find: "@layer component {",
    put: "@layer component {\n  .proveTemp {\n    container: prove / inline-size;\n    min-width: 10rem;\n    width: 100%;\n\n    .inner {\n      min-width: 0;\n    }\n  }\n",
    quiet: true,
  },
  { guard: "check-heading-line-height.js" },
  {
    guard: "check-heading-line-height.js",
    name: "属性を改行した <h3>",
    file: "src/components/layout/Divider/Divider.tsx",
    find: "export const Divider",
    put: 'export const ProveTemp = () => (\n  <h3\n    id="x"\n    className={styles.proveTemp}\n  >\n    x\n  </h3>\n);\n\nexport const Divider',
    also: [SCSS, "@layer component {", "@layer component {\n  .proveTemp {\n    line-height: 1.6;\n  }\n"],
    match: /divider\.module\.scss:\d+.*\.proveTemp/,
  },
  { guard: "check-color-values.js" },
  { guard: "check-color-values.js", name: "三項で渡した、色にならない値", file: NEWS, find: '"secondary" : "text-tertiary"', put: '"secondary" : "tertiary"', match: /"tertiary" {2}1 件/ },
  { guard: "check-color-values.js", name: "比較の右辺は色ではないので鳴らない", file: NEWS, find: 'article.reporter ? "secondary"', put: 'String(article.reporter) === "tertiary" ? "secondary"', quiet: true },
  { guard: "check-hardcoded-values.js" },
  { guard: "check-hardcoded-values.js", name: "SCSS の oklch() の直書き", file: SCSS, find: "@layer component {", put: "@layer component {\n  .probe {\n    color: oklch(78% 0.17 85deg);\n  }\n", match: /divider\.module\.scss:\d+/ },
  { guard: "check-hardcoded-values.js", name: "SCSS の hsl() の直書き", file: SCSS, find: "@layer component {", put: "@layer component {\n  .probe {\n    color: hsl(210deg 50% 40%);\n  }\n", match: /divider\.module\.scss:\d+/ },
  { guard: "check-hardcoded-values.js", name: "SCSS の color() の直書き", file: SCSS, find: "@layer component {", put: "@layer component {\n  .probe {\n    color: color(display-p3 1 0 0);\n  }\n", match: /divider\.module\.scss:\d+/ },
  { guard: "check-hardcoded-values.js", name: "トークンから作る oklch() は鳴らない", file: SCSS, find: "@layer component {", put: "@layer component {\n  .probe {\n    color: oklch(from var(--wim-color-primary) l c h / 0.2);\n  }\n", quiet: true },
  { guard: "check-hardcoded-values.js", name: "color-mix() は鳴らない", file: SCSS, find: "@layer component {", put: "@layer component {\n  .probe {\n    color: color-mix(in oklch, var(--wim-color-primary) 20%, transparent);\n  }\n", quiet: true },
  { guard: "check-hardcoded-values.js", name: "TSX の style の oklch()", file: QB, find: '<Switch\n              size="md"', put: '<Switch\n              style={{ color: "oklch(50% 0.1 20)" }}\n              size="md"', match: /QueryBuilder\.tsx:\d+/ },
  { guard: "audit-mdx.js" },
  { guard: "audit-mdx.js", name: "見出しのすぐ下の Docgen", file: "stories/form/Button/Button.mdx", find: '<Docgen componentName="Button" section="tokens" />', put: '## <T k="doc.tokens_title" />\n\n<Docgen componentName="Button" section="tokens" />', match: /Button\.mdx:\d+ has a heading directly above <Docgen>/ },
  { guard: "audit-mdx.js", name: "間に文がある Docgen は鳴らない", file: "stories/form/Button/Button.mdx", find: '<Docgen componentName="Button" section="tokens" />', put: '## <T k="doc.usage" />\n\n<p><T k="doc.button_design_intent" /></p>\n\n<Docgen componentName="Button" section="tokens" />', quiet: true },
  { guard: "audit-mdx.js", name: "コード例のあとの Docgen は鳴らない", file: "stories/form/Button/Button.mdx", find: '<Docgen componentName="Button" section="tokens" />', put: '## <T k="doc.usage" />\n\n```tsx\nconst proveTemp = 1;\n```\n\n<Docgen componentName="Button" section="tokens" />', quiet: true },
  { guard: "check-mdx-hardcoded.js" },
  { guard: "check-mdx-hardcoded.js", name: "太字の中の直書き", file: "docs/Density.mdx", find: "\n<h2>", put: "\n**Handwritten sentence**\n\n<h2>", match: /Handwritten sentence/ },
  { guard: "check-mdx-hardcoded.js", name: "リンクの文字の直書き", file: "docs/Density.mdx", find: "\n<h2>", put: "\n[Handwritten sentence](https://example.com)\n\n<h2>", match: /Handwritten sentence/ },
  { guard: "check-intent-text-color.js" },
  {
    guard: "check-intent-text-color.js",
    name: "1 か所直して、別の 1 か所を足す（件数は同じ）",
    file: RATING,
    find: "color: var(--wim-color-warning);",
    put: "color: var(--wim-color-text-warning);",
    also: [SCSS, "@layer component {", "@layer component {\n  .proveTemp {\n    color: var(--wim-color-danger);\n  }\n"],
    match: /\+ .*divider\.module\.scss :: @layer component > \.proveTemp :: danger[\s\S]*- .*rating\.module\.scss/,
  },
  {
    guard: "check-intent-text-color.js",
    name: "直したのに一覧に残っている",
    file: RATING,
    find: "color: var(--wim-color-warning);",
    put: "color: var(--wim-color-text-warning);",
    match: /もう当てはまらない場所が 1 件/,
  },
  {
    guard: "check-intent-text-color.js",
    name: "上に行が増えただけでは鳴らない",
    file: RATING,
    find: "@layer component {",
    put: "// 1\n// 2\n@layer component {",
    quiet: true,
  },
  { guard: "check-choice-matrix.js" },
  {
    guard: "check-choice-matrix.js",
    name: "1 件書き直して、別の 1 件を同語反復にする（件数は同じ）",
    file: CHOICE,
    find: '"known": [',
    put: `"known": [${CHOICE_GHOST}${choiceIsEmpty ? "" : ","}`,
    also: [ACTIONS, "One action dominates and the rest are variations of it.", "When SplitButton functionality with standard options is required."],
    match: /\+ .*splitbutton_choice_self_when[\s\S]*- .*prove_temp_choice_self_when/,
  },
  { guard: "check-i18n-ignore.js" },
  {
    guard: "check-i18n-ignore.js",
    name: "印を別の行へ移す（件数は同じ）",
    file: TAGINPUT,
    find: "kept verbatim. i18n-ignore-next-line",
    put: "kept verbatim.",
    also: [CODE, "// i18n-ignore-start", "// i18n-ignore-next-line\n    // proveTemp\n    // i18n-ignore-start"],
    match: /\+ .*Code\.stories\.tsx :: \/\/ proveTemp[\s\S]*- .*TagInput/,
  },
  {
    guard: "check-i18n-ignore.js",
    name: "印はそのままで、除外の範囲だけ広げる",
    file: CODE,
    find: "// i18n-ignore-end",
    put: "// proveTemp\n    // i18n-ignore-end",
    match: /\+ .*Code\.stories\.tsx .*（13 行）/,
  },
  {
    guard: "check-i18n-ignore.js",
    name: "end を消す",
    file: CODE,
    find: "// i18n-ignore-end",
    put: "// proveTemp",
    match: /ファイルの終わりまで除外されている/,
  },
  {
    guard: "check-i18n-ignore.js",
    name: "上に行が増えただけでは鳴らない",
    file: CODE,
    find: "// i18n-ignore-start",
    put: "// proveTemp\n    // i18n-ignore-start",
    quiet: true,
  },
];

/** 目印を差し替えて、元の中身を返す。目印が無ければ null。 */
const patch = (file, find, put) => {
  const before = fs.readFileSync(file, "utf8");
  // Windows の作業ツリーは CRLF のことがある
  const eol = before.includes("\r\n") ? "\r\n" : "\n";
  const at = find.replaceAll("\n", eol);
  if (!before.includes(at)) return null;
  fs.writeFileSync(file, before.replace(at, () => put.replaceAll("\n", eol)));
  return before;
};

let allOk = true;
for (const c of CASES) {
  const edits = c.file ? [[c.file, c.find, c.put], ...(c.also ? [c.also] : [])] : [];
  const restore = [];
  let result;
  try {
    for (const [file, find, put] of edits) {
      const before = patch(file, find, put);
      if (before === null) {
        console.error(`NG  ${c.guard} / ${c.name}: ${file} に目印がありません。移動したら直してください。`);
        break;
      }
      restore.push([file, before]);
    }
    if (restore.length === edits.length) result = run(c.guard);
  } finally {
    for (const [file, before] of restore.reverse()) fs.writeFileSync(file, before);
  }
  if (!result) {
    allOk = false;
    continue;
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
