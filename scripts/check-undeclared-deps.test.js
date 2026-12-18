import fs from "node:fs";
import path from "node:path";
import { describe, it, expect } from "vitest";
import {
  findUndeclared,
  packageNameOf,
  sourceFiles,
  specifiersOf,
  typesPackageOf,
} from "./check-undeclared-deps.mjs";

/**
 * 宣言していない直接依存の検査（check:undeclared-deps・T455）。
 *
 * 鳴るべき経路 = 実在した事例（#1389 の vite・T455 で数えた 6 つ）を、宣言を消して再現する。
 *   新しいファイルで宣言していないパッケージを、どの書き方で読み込んでも鳴る。
 * 鳴ってはいけない経路 = 今のリポジトリ・相対パス・Node の組み込み・自分自身・エイリアス・
 *   文字列とコメントの中・MDX のコードブロック（利用者向けの見本）・`@types` で型を得る型だけの import。
 */
const ROOT = process.cwd();
const PKG = JSON.parse(fs.readFileSync(path.join(ROOT, "package.json"), "utf8"));
// 全量（約 1,500 ファイル）の構文木は 1 度だけ作る。テストごとに作ると、pre-push の
// 全テストと並ぶときに 5 秒の時間切れになった。
const SOURCES = sourceFiles(ROOT).map((file) => ({
  file,
  specs: specifiersOf(fs.readFileSync(path.join(ROOT, file), "utf8"), file),
}));

const without = (name) => {
  const p = structuredClone(PKG);
  for (const k of ["dependencies", "devDependencies", "peerDependencies", "optionalDependencies"]) {
    if (p[k]) delete p[k][name];
  }
  return p;
};
const namesOf = (r) => [...new Set(r.undeclared.map((u) => u.name))].sort();
const one = (file, text, pkg = { name: "wimui", devDependencies: { react: "19" } }, allowed = {}) =>
  findUndeclared([{ file, text }], pkg, allowed);

describe("check-undeclared-deps", () => {
  it("今のリポジトリでは鳴らない（古い許可も無い）", () => {
    const r = findUndeclared(SOURCES, PKG);
    expect(r.undeclared).toEqual([]);
    expect(r.stale).toEqual([]);
  });

  it("実物: #1389 の vite ── devDependencies から消すと vite.config.ts で鳴る", () => {
    const r = findUndeclared(SOURCES, without("vite"));
    expect(namesOf(r)).toEqual(["vite"]);
    expect(r.undeclared.map((u) => u.file)).toContain("vite.config.ts");
  });

  it.each([
    ["glob", "scripts/check-imports.js"],
    ["esbuild", "scripts/smoke/run.mjs"],
    ["postcss-scss", "scripts/check-opacity-forwards.js"],
    ["pngjs", "scripts/vrt-diff-report.js"],
    ["axe-core", "vrt/a11y.spec.ts"],
  ])("実物: T455 で書き足した %s ── 消すと %s で鳴る", (name, file) => {
    const r = findUndeclared(SOURCES, without(name));
    expect(namesOf(r)).toEqual([name]);
    expect(r.undeclared.map((u) => u.file)).toContain(file);
  });

  it("新しいファイルで宣言していないパッケージを読み込むと、どの書き方でも鳴る", () => {
    const cases = [
      `import x from "left-pad";`,
      `import "left-pad";`,
      `import * as x from "left-pad/lib/index.js";`,
      `export { x } from "left-pad";`,
      `const x = require("left-pad");`,
      `const x = await import("left-pad");`,
      `const p = require.resolve("left-pad/package.json");`,
      `import Icon from "left-pad/icon.svg?react";`,
      `import x = require("left-pad");`,
    ];
    for (const text of cases) {
      expect(namesOf(one("scripts/new.ts", text)), text).toEqual(["left-pad"]);
    }
    expect(namesOf(one("scripts/new.mjs", `import { a } from "@scope/pkg/sub";`))).toEqual(["@scope/pkg"]);
    expect(namesOf(one("stories/X.mdx", `import { Meta } from "left-pad";\n\n# X`))).toEqual(["left-pad"]);
  });

  it("テストの中の import も数える（宣言済みなら鳴らない）", () => {
    expect(namesOf(one("scripts/a.test.js", `import { it } from "vitest";`))).toEqual(["vitest"]);
    const pkg = { name: "wimui", devDependencies: { vitest: "5" } };
    expect(one("scripts/a.test.js", `import { it } from "vitest";`, pkg).undeclared).toEqual([]);
  });

  it("パッケージでない指定では鳴らない", () => {
    const text = [
      `import a from "./a";`,
      `import b from "../b.js";`,
      `import fs from "fs";`,
      `import p from "node:path";`,
      `import t from "node:test";`,
      `import { Button } from "wimui";`,
      `import { Chart } from "wimui/charts";`,
      `import u from "@/utils/x";`,
      `import { Meta } from "@storybook/blocks";`,
      `import v from "virtual:my-module";`,
      `const m = await import(dynamicName);`,
      `const r = require(\`\${x}\`);`,
      `import r from "react";`,
    ].join("\n");
    expect(one("src/a.tsx", text).undeclared).toEqual([]);
  });

  it("文字列やコメントの中の import では鳴らない", () => {
    const text = [
      `// import x from "left-pad";`,
      `/** @example import { y } from "left-pad"; */`,
      `const code = 'import z from "left-pad"';`,
      `execSync("node -e \\"require('left-pad')\\"");`,
    ].join("\n");
    expect(one("scripts/a.mjs", text).undeclared).toEqual([]);
  });

  it("MDX のコードブロック（利用者向けの見本）では鳴らず、行番号はずれない", () => {
    const text = [
      `import { Meta } from "@storybook/addon-docs/blocks";`,
      "",
      "```tsx",
      `import { NavLink } from "react-router-dom";`,
      "```",
      "",
      "~~~js",
      `import { motion } from "framer-motion";`,
      "~~~",
      `import { x } from "left-pad";`,
    ].join("\n");
    const pkg = { name: "wimui", devDependencies: { "@storybook/addon-docs": "11" } };
    const r = one("docs/X.mdx", text, pkg);
    expect(r.undeclared.map((u) => [u.name, u.line])).toEqual([["left-pad", 10]]);
  });

  it("型だけの import は @types の宣言でもよい（値の import はだめ）", () => {
    const pkg = { name: "wimui", devDependencies: { "@types/estree": "1", "@types/scope__lib": "1" } };
    for (const text of [
      `import type { Node } from "estree";`,
      `import { type Node } from "estree";`,
      `export type { Node } from "estree";`,
      `let n: import("estree").Node;`,
      `/// <reference types="estree" />\nexport {};`,
      `import type { X } from "@scope/lib";`,
    ]) {
      expect(one("scripts/a.ts", text, pkg).undeclared, text).toEqual([]);
    }
    expect(namesOf(one("scripts/a.ts", `import { walk } from "estree";`, pkg))).toEqual(["estree"]);
    expect(namesOf(one("scripts/a.ts", `import { type A, b } from "estree";`, pkg))).toEqual(["estree"]);
    // 型だけでも、パッケージにも @types にも宣言が無ければ鳴る（vrt/a11y.spec.ts の axe-core の形）
    const r = one("vrt/a.spec.ts", `import type { Result } from "axe-core";`);
    expect(r.undeclared.map((u) => [u.name, u.typeOnly])).toEqual([["axe-core", true]]);
  });

  it("許可リスト: 使われていれば鳴らず、宣言されたか使われなくなったら古いと鳴る", () => {
    const allowed = { "left-pad": "理由" };
    const used = one("scripts/a.mjs", `await import("left-pad");`, undefined, allowed);
    expect(used).toEqual({ undeclared: [], stale: [] });
    const unused = one("scripts/a.mjs", `export {};`, undefined, allowed);
    expect(unused.stale).toEqual([{ name: "left-pad", why: "どこからも import されていない" }]);
    const declared = one(
      "scripts/a.mjs",
      `await import("left-pad");`,
      { name: "wimui", devDependencies: { "left-pad": "1" } },
      allowed,
    );
    expect(declared.stale).toEqual([{ name: "left-pad", why: "package.json に書かれている" }]);
  });

  it("名前の取り出し", () => {
    expect(packageNameOf("@a/b/c/d.js")).toBe("@a/b");
    expect(packageNameOf("a/b")).toBe("a");
    expect(packageNameOf("C:/x/y")).toBe(null);
    expect(typesPackageOf("@a/b")).toBe("@types/a__b");
    expect(specifiersOf(`import a from "x";`, "a.js")).toEqual([{ spec: "x", typeOnly: false, line: 1 }]);
  });
});
