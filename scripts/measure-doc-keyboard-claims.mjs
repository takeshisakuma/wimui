/**
 * docs のキー操作の説明（「矢印キーで移動」「Escape で閉じる」）のうち、部品のソースに
 * そのキーを受ける処理が見つからないものを並べる。**ガードではない**（常に exit 0）。
 *
 * ブラウザや外部ライブラリが受けるキー（ラジオの矢印・recharts・React Flow）はソースに出ないので、
 * 候補には正しい説明も混ざる。読んで、怪しいものは Storybook で実際に押して確かめる。
 *
 * 2026-12-19 に作った。最初の 1 回で、38 部品の説明が実際の動作と違うと分かった
 * （`check:doc-drift` は名前しか見ず、`measure:doc-aria-claims` は role と aria-* しか見ない）。
 *
 * 実行: npm run measure:doc-keyboard-claims
 */
import fs from "node:fs";
import path from "node:path";
import { globSync } from "glob";

const posix = (p) => p.split(path.sep).join("/");
const flatten = (o, prefix = "") =>
  Object.entries(o).flatMap(([k, v]) => (v && typeof v === "object" ? flatten(v, `${prefix}${k}.`) : [[prefix + k, v]]));

const locale = {};
for (const file of fs.readdirSync("public/locales/en").filter((f) => f.endsWith(".json"))) {
  locale[file.slice(0, -5)] = new Map(flatten(JSON.parse(fs.readFileSync(`public/locales/en/${file}`, "utf8"))));
}

const sources = globSync("src/components/**/*.tsx").map(posix).filter((f) => !f.includes(".test."));

const resolveImport = (from, spec) => {
  const base = spec.startsWith("@/") ? path.join("src", spec.slice(2)) : path.join(path.dirname(from), spec);
  return ["", ".tsx", ".ts", "/index.ts", "/index.tsx"]
    .map((ext) => base + ext)
    .find((p) => fs.existsSync(p) && fs.statSync(p).isFile());
};

/** 部品と、そこから相対 import でたどれるファイル全部。外部の依存の名前も集める。 */
const closure = (file, seen = new Set(), external = new Set()) => {
  if (!file || seen.has(file) || /\.(scss|json)$|generated/.test(file)) return { seen, external };
  seen.add(file);
  for (const [, spec] of fs.readFileSync(file, "utf8").matchAll(/(?:from|import)\s+["']([^"']+)["']/g)) {
    if (/^(\.|@\/)/.test(spec)) closure(resolveImport(file, spec), seen, external);
    else if (!/^(react|react-dom|classnames)$/.test(spec)) external.add(spec);
  }
  return { seen, external };
};

// [説明に出る書き方, 受ける側の書き方]
const KEYS = {
  Arrow: [/\barrows?\b|[←→↑↓]/i, /Arrow(Up|Down|Left|Right)|isRovingKey|useListNavigation/],
  Home: [/\bHome\b/, /["']Home["']|isRovingKey/],
  End: [/\bEnd\b(?! of)/, /["']End["']|isRovingKey/],
  Escape: [/\bEsc(ape)?\b/, /["']Escape["']|useDismiss|useEscapeLayer/],
  Delete: [/\bDelete (or|key|removes)\b|\bBackspace\b/, /["'](Delete|Backspace)["']/],
  Page: [/Page ?(Up|Down)/, /Page(Up|Down)/],
  trap: [/\btrap(s|ped)?\b/i, /FocusTrap|FloatingFocusManager|\binert\b/],
};

let components = 0;
let candidates = 0;
for (const mdx of globSync("stories/**/*.mdx").map(posix).sort()) {
  const name = path.basename(mdx, ".mdx");
  const component = sources.find((f) => path.basename(f, ".tsx") === name);
  if (!component) continue;
  components++;

  const { seen, external } = closure(component);
  const code = [...seen]
    .map((f) => fs.readFileSync(f, "utf8").replace(/\/\*[\s\S]*?\*\//g, "").replace(/^\s*\/\/.*$/gm, ""))
    .join("\n");

  const keys = new Set([...fs.readFileSync(mdx, "utf8").matchAll(/["'](?:(\w+):)?(\w+(?:\.\w+)+)["']/g)].map((m) => `${m[1] ?? ""}:${m[2]}`));
  for (const entry of keys) {
    const [ns, key] = entry.split(":");
    if (!/keyboard|a11y|_kb_|_key_/.test(key)) continue;
    const value = (ns ? [locale[ns]] : Object.values(locale)).find((m) => m?.has(key))?.get(key);
    if (typeof value !== "string") continue;
    // 「Escape では閉じない」のような否定の文は、動作の主張ではないので外す
    const claims = value.split(/(?<=[.;])\s+/).filter((s) => !/\b(not|no|never|cannot)\b/i.test(s)).join(" ");
    const missing = Object.entries(KEYS).filter(([, [said, handled]]) => said.test(claims) && !handled.test(code)).map(([k]) => k);
    if (!missing.length) continue;
    candidates++;
    console.log(`${name} [${missing.join(", ")}]${external.size ? ` ext=[${[...external].slice(0, 4).join(", ")}]` : ""}\n    ${key} = ${value}`);
  }
}
console.log(`\n部品 ${components} 件のうち、キーを受ける処理が見つからない説明 ${candidates} 件（読んで判断する。ガードではない）`);
