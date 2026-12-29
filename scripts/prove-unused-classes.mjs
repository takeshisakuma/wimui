#!/usr/bin/env node
/**
 * prove:unused-classes — `check:unused-classes` を故意に壊して実証する。
 *
 * AGENTS.md の約束「未実証のガード、および『0 件』という結果は信用しない」。
 * 「鳴る」だけでなく、正しい書き方で「鳴らない」ことも、書き方ごとに見る。
 * 書き方の分は小さな見本のフォルダで試し、最後に本物の部品で試す。
 *
 * Usage: npm run prove:unused-classes
 */
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { spawnSync } from "node:child_process";
import { fileURLToPath } from "node:url";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const run = (dir) => {
  const r = spawnSync("node", ["scripts/check-unused-classes.js", ...(dir ? [dir] : [])], { cwd: ROOT, encoding: "utf8" });
  return { status: r.status, out: r.stdout + r.stderr };
};
const results = [];
const check = (name, ok, out = "") => {
  results.push(ok);
  console.log(`${ok ? "OK " : "NG "} ${name}`);
  if (!ok) console.log(out);
};

const tmp = fs.mkdtempSync(path.join(os.tmpdir(), "wim-unused-classes-"));
/** 見本のフォルダを作って流す。`expected` は、使われていないと報告されるはずのクラス（空なら緑のはず） */
const sample = (name, files, expected) => {
  const dir = path.join(tmp, String(results.length));
  for (const [f, text] of Object.entries(files)) {
    fs.mkdirSync(path.dirname(path.join(dir, "src", f)), { recursive: true });
    fs.writeFileSync(path.join(dir, "src", f), text);
  }
  const { status, out } = run(dir);
  const reported = [...out.matchAll(/\.module\.scss {2}\.([\w-]+)/g)].map((m) => m[1]).sort();
  check(name, status === (expected.length ? 1 : 0) && reported.join() === [...expected].sort().join(), out);
};
const IMPORT = 'import styles from "./a.module.scss";\n';

const button = path.join(ROOT, "src/components/form/Button/button.module.scss");
const original = fs.readFileSync(button);
try {
  sample("1. 付けているクラスでは鳴らず、付けていないクラスで鳴る", {
    "A.tsx": `${IMPORT}export const A = () => <i className={styles.root} />;`,
    "a.module.scss": ".root { color: red; &.gone { color: blue; } }",
  }, ["gone"]);
  sample("2. コメントとテストに書いてあるだけなら鳴る", {
    "A.tsx": `${IMPORT}// styles.gone\nexport const A = () => <i className={styles.root} />;`,
    "A.test.tsx": `${IMPORT}export const x = styles.gone;`,
    "a.module.scss": ".root { color: red; } .gone { color: blue; }",
  }, ["gone"]);
  sample("3. 型の値で選ぶ書き方: 型に在る値では鳴らず、無い値で鳴る", {
    "A.tsx": `${IMPORT}export const A = ({ size, pos }: { size: "sm" | "lg"; pos: "top" | "left" }) => <i className={styles[size] + styles[\`label-\${pos}\`]} />;`,
    "a.module.scss": ".sm, .lg, .xl { color: red; } .label-top, .label-left, .label-right { color: blue; }",
  }, ["xl", "label-right"]);
  sample("4. 一覧で確かめてから使う書き方: 一覧に無い値で鳴る", {
    "A.tsx": `${IMPORT}const list = ["danger"];\nexport const A = ({ color }: { color: string }) => <i className={list.includes(color) ? styles[color as string] : ""} />;`,
    "a.module.scss": ".danger, .info { color: red; }",
  }, ["info"]);
  sample("5. 別の部品へ丸ごと渡す書き方: 渡した先が使うものでは鳴らず、使わないもので鳴る", {
    "A.tsx": `${IMPORT}import { B } from "./B";\nexport const A = () => <B look={styles} />;`,
    "B.tsx": `export const B = ({ look: s }: { look: Record<string, string> }) => <i className={s.inner} />;`,
    "a.module.scss": ".inner, .gone { color: red; }",
  }, ["gone"]);
  sample("6. `:global` と @keyframes の名前、CRLF の改行では鳴らない", {
    "A.tsx": `${IMPORT}export const A = () => <i className={styles.root} />;`,
    "a.module.scss": ".root { animation: spin 1s; }\r\n.root :global(.wim-chip) { color: red; }\r\n@keyframes spin { 0.5% { opacity: 0; } }\r\n",
  }, []);
  {
    const dir = path.join(tmp, "x");
    fs.mkdirSync(path.join(dir, "src"), { recursive: true });
    fs.writeFileSync(path.join(dir, "src/a.module.scss"), ".root { color: red; }");
    fs.writeFileSync(path.join(dir, "src/A.tsx"), "export const A = 1;");
    let r = run(dir);
    check("7. どこからも import されていないファイルで鳴る", r.status === 1 && r.out.includes("src/a.module.scss"), r.out);
    fs.writeFileSync(path.join(dir, "src/A.tsx"), `${IMPORT}export const A = (p: { c: string }) => styles.root + styles[p.c];`);
    r = run(dir);
    check("8. 値を決められない添字は、黙って通さず鳴る", r.status === 1 && r.out.includes("src/A.tsx|p.c"), r.out);
    r = run(path.join(tmp, "nothing-here"));
    check("9. 調べるファイルが 0 件なら、緑にせず落ちる", r.status === 1, r.out);
  }

  let r = run();
  check("10. 本物の部品は、いま緑", r.status === 0, r.out);
  fs.appendFileSync(button, "\n@layer component {\n  .proveUnused {\n    color: inherit;\n  }\n}\n");
  r = run();
  check("11. 本物の部品（Button）に使わないクラスを足すと鳴る", r.status === 1 && r.out.includes(".proveUnused"), r.out);
} finally {
  fs.writeFileSync(button, original);
  fs.rmSync(tmp, { recursive: true, force: true });
}

const failed = results.filter((ok) => !ok).length;
console.log(failed ? `\n${failed} 件が期待どおりでない` : `\n${results.length} 件すべて期待どおり`);
process.exit(failed ? 1 : 0);
