#!/usr/bin/env node
/**
 * prove:key-echo — `i18n:quality` の「キーの名前がそのまま入っている値」の検査（T458）が、
 * 鳴るべき形で鳴り、鳴ってはいけない形で鳴らないことを実証する（AGENTS.md 委任時の約束 1）。
 *
 * 通す入口:
 *   - **全量**（audit:docs / CI の i18n Check）: 引数なし
 *   - **lint-staged**: ファイルの絶対パスが引数に付く。検査は引数を読まず、いつも全部を見る
 *   - **過去の実物**: 直す前の docs_overlay.json（d905c5f44）に、3 言語そろえて戻すと鳴る
 * リリース PR の経路は無い（package.json の版も生成物も読まない）。
 *
 * 実ファイルを書き換えて試し、終わったら必ず戻す。
 *
 * Usage: npm run prove:key-echo
 */
import fs from "node:fs";
import path from "node:path";
import { execFileSync } from "node:child_process";

const BEFORE_FIX = "d905c5f4498da2e2ee0b037028bc134e85ef4fe1";
const FILES = {
  pt: "public/locales/pt/docs_overlay.json",
  ja: "public/locales/ja/docs_overlay.json",
  en: "public/locales/en/docs_overlay.json",
};
const original = Object.fromEntries(Object.values(FILES).map((f) => [f, fs.readFileSync(f, "utf8")]));
const restore = () => Object.entries(original).forEach(([f, s]) => fs.writeFileSync(f, s));

const run = (args = []) => {
  try {
    const out = execFileSync("node", ["scripts/check-i18n-quality.js", ...args], { encoding: "utf8", stdio: "pipe" });
    return { code: 0, out };
  } catch (e) {
    return { code: e.status ?? 1, out: (e.stdout ?? "") + (e.stderr ?? "") };
  }
};
const echoes = (out) => out.split("\n").filter((l) => l.includes("キーの名前がそのまま入っています"));
const set = (lang, key, value) => {
  const json = JSON.parse(original[FILES[lang]]);
  if (!(key in json.doc)) throw new Error(`${key} が ${FILES[lang]} に無い`);
  json.doc[key] = value;
  fs.writeFileSync(FILES[lang], JSON.stringify(json, null, 2) + "\n");
};

const CASES = [
  { name: "今の状態は通る", apply: () => {}, hits: 0 },
  { name: "キーの末尾を単語に分けただけ（Bp Access）", apply: () => set("pt", "dropdown_bp_access", "Bp Access"), hits: 1 },
  { name: "部品名だけ訳した形（Paleta de Comandos Feature 1）", apply: () => set("pt", "commandpalette_feature_1", "Paleta de Comandos Feature 1"), hits: 1 },
  { name: "キーそのもの（en でも鳴る）", apply: () => set("en", "dropdown_bp_access", "dropdown_bp_access"), hits: 1 },
  { name: "ja でも鳴る", apply: () => set("ja", "dropdown_bp_access", "Bp Access"), hits: 1 },
  {
    name: "直す前の実物に戻すと 122 件鳴る",
    // 3 言語とも当時のものにする。pt だけ戻すと en は今のままなので、キーを消すたびに件数が減る（#1537 で 122 → 110）
    apply: () => {
      for (const f of Object.values(FILES)) {
        fs.writeFileSync(f, execFileSync("git", ["show", `${BEFORE_FIX}:${f}`], { encoding: "utf8" }));
      }
    },
    hits: 122,
  },
  // 鳴ってはいけない形
  { name: "en と同じ語（Combobox）は鳴らない", apply: () => set("pt", "dropdown_vs_combobox", "Combobox"), hits: 0 },
  { name: "普通の訳の末尾が 1 語だけ同じ（Suporte a Access）は鳴らない", apply: () => set("pt", "dropdown_bp_access", "Suporte a Access"), hits: 0 },
  { name: "キーの語を含む普通の文は鳴らない", apply: () => set("pt", "dropdown_bp_access", "Bp Access melhora a navegação"), hits: 0 },
];

let failed = 0;
try {
  for (const c of CASES) {
    for (const [entry, args] of [["全量", []], ["lint-staged", [path.resolve(FILES.pt)]]]) {
      restore();
      c.apply();
      const { code, out } = run(args);
      const n = echoes(out).length;
      const ok = n === c.hits && (c.hits > 0 ? code === 1 : code === 0);
      console.log(`${ok ? "ok  " : "NG  "} [${entry}] ${c.name}（${n} 件・exit ${code}）`);
      if (!ok) {
        failed += 1;
        console.log(out.split("\n").slice(-8).map((l) => `      ${l}`).join("\n"));
      }
    }
  }
} finally {
  restore();
}
if (failed > 0) {
  console.error(`\n✗ ${failed} 件が期待と違う。`);
  process.exit(1);
}
console.log("\n✓ 鳴るべき形で鳴り、鳴ってはいけない形で鳴らない。");
