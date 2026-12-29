#!/usr/bin/env node
/**
 * `React.ReactNode` と宣言した prop に、要素を渡せるか（T474）。
 *
 * `React.ComponentPropsWithoutRef<"div"> & { title?: React.ReactNode }` と書くと、HTML の `title`
 * （文字列）と交わって「文字列かつ ReactNode」になり、props の表には ReactNode と出るのに、要素を
 * 渡すと型エラーになる。`Alert`・`EmptyState`・`BentoGrid.Item` の `title` と、`Badge`・`Chip`・`Tag` の
 * `content` がそうだった。型検査は通る（部品の側に誤りは無い）ので、使う人だけが当たる。
 *
 * 公開している部品と `*Props` / `*Option` / `*Item` の型を TypeScript に聞き、宣言に ReactNode を含む
 * prop へ `ReactElement` を代入できるかを見る。
 *
 * 直し方: `Omit<React.ComponentPropsWithoutRef<"div">, "title"> & { … }`
 */
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

import ts from "typescript";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const SRC = path.join(ROOT, "src");
const config = ts.parseJsonConfigFileContent(
  ts.readConfigFile(path.join(ROOT, "tsconfig.json"), ts.sys.readFile).config,
  ts.sys,
  ROOT,
);
// 公開の入口（`src/form.ts` など）。UMD の入口は同じものの再公開なので見ない
const entries = fs
  .readdirSync(SRC)
  .filter((f) => /^[a-z-]+\.ts$/.test(f))
  .map((f) => path.join(SRC, f));

// 代入してみる要素の型と、検査自身の対照（わざと誤った型と、正しい型）。ディスクには書かない
const PROBE = path.join(SRC, "__react-node-probe.tsx");
const PROBE_TEXT = `import * as React from "react";
export declare const element: React.ReactElement;
export type WrongProps = React.ComponentPropsWithoutRef<"div"> & { title?: React.ReactNode };
export type RightProps = Omit<React.ComponentPropsWithoutRef<"div">, "title"> & { title?: React.ReactNode };
`;
const isProbe = (file) => path.resolve(file) === PROBE;
const host = ts.createCompilerHost(config.options);
const { fileExists, readFile, getSourceFile } = host;
host.fileExists = (file) => isProbe(file) || fileExists(file);
host.readFile = (file) => (isProbe(file) ? PROBE_TEXT : readFile(file));
host.getSourceFile = (file, ...rest) =>
  isProbe(file)
    ? ts.createSourceFile(file, PROBE_TEXT, rest[0], true, ts.ScriptKind.TSX)
    : getSourceFile(file, ...rest);

const program = ts.createProgram([...entries, PROBE], { ...config.options, noEmit: true }, host);
const checker = program.getTypeChecker();
const exportsOf = (file) => checker.getExportsOfModule(checker.getSymbolAtLocation(program.getSourceFile(file)));
const probe = Object.fromEntries(exportsOf(PROBE).map((s) => [s.name, s]));
const element = checker.getTypeOfSymbol(probe.element);

let checked = 0;
const findIn = (type) => {
  const wrong = [];
  for (const member of type.isUnion() ? type.types : [type]) {
    for (const prop of checker.getPropertiesOfType(member)) {
      const own = (prop.declarations ?? []).find(
        (d) =>
          !d.getSourceFile().fileName.includes("node_modules") &&
          d.type &&
          /\bReactNode\b/.test(d.type.getText()) &&
          // 関数・配列・組は「要素そのもの」を受けない形なので対象外
          !/=>|\[/.test(d.type.getText()),
      );
      if (!own) continue;
      checked += 1;
      const accepts = checker.getNonNullableType(checker.getTypeOfSymbol(prop));
      if (checker.isTypeAssignableTo(element, accepts)) continue;
      const source = own.getSourceFile();
      const line = source.getLineAndCharacterOfPosition(own.getStart()).line + 1;
      wrong.push({ name: prop.name, at: `${path.relative(ROOT, source.fileName).replaceAll("\\", "/")}:${line}` });
    }
  }
  return wrong;
};

// 対照: 誤った型を拾い、正しい型を拾わないこと。どちらかが外れたら、下の「0 件」は信用できない
const wrongProbe = findIn(checker.getDeclaredTypeOfSymbol(probe.WrongProps));
const rightProbe = findIn(checker.getDeclaredTypeOfSymbol(probe.RightProps));
if (wrongProbe.length !== 1 || rightProbe.length !== 0) {
  console.error("✗ 検査そのものが壊れている（対照の型を正しく見分けられない）。");
  process.exit(1);
}

checked = 0;
let components = 0;
const seen = new Set();
const found = new Map();
const record = (owner, type) => {
  for (const w of findIn(type)) if (!found.has(w.at)) found.set(w.at, `${owner} の ${w.name}`);
};
const visit = (name, type) => {
  if (seen.has(name)) return;
  seen.add(name);
  const shapes = ts.TypeFlags.Object | ts.TypeFlags.Intersection | ts.TypeFlags.Union;
  for (const signature of [...type.getCallSignatures(), ...type.getConstructSignatures()]) {
    const props = signature.getParameters()[0];
    const propsType = props && checker.getTypeOfSymbol(props);
    if (!propsType || !(propsType.flags & shapes)) continue;
    components += 1;
    record(name, propsType);
  }
  // `Card.Header` のように、部品に付いている部品
  for (const sub of checker.getPropertiesOfType(type)) {
    if (/^[A-Z]\w/.test(sub.name)) visit(`${name}.${sub.name}`, checker.getTypeOfSymbol(sub));
  }
};

for (const entry of entries) {
  if (!checker.getSymbolAtLocation(program.getSourceFile(entry))) continue;
  for (const exported of exportsOf(entry)) {
    if (!/^[A-Z]/.test(exported.name)) continue;
    const symbol = exported.flags & ts.SymbolFlags.Alias ? checker.getAliasedSymbol(exported) : exported;
    if (symbol.flags & ts.SymbolFlags.Value) visit(exported.name, checker.getTypeOfSymbol(symbol));
    else if (/(Props|Option|Item)$/.test(exported.name)) record(exported.name, checker.getDeclaredTypeOfSymbol(symbol));
  }
}

if (found.size) {
  console.error(`✗ ReactNode と宣言しているのに、要素を渡せない prop が ${found.size} 件:\n`);
  for (const [at, what] of found) console.error(`  ${at}  ${what}`);
  console.error('\n  HTML の属性の型と交わっている。`Omit<React.ComponentPropsWithoutRef<"div">, "title">` のように外す。');
  process.exit(1);
}
console.log(`✓ ReactNode と宣言した prop は、どれも要素を渡せる（部品 ${components}・prop ${checked} 件を検査）。`);
