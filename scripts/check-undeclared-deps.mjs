/**
 * 直接 import しているのに package.json に書いていないパッケージを落とす（T455）。
 *
 * 書いていないパッケージは、別のパッケージの依存として入っているだけなので、
 * そちらが依存を外すか版を変えると、黙って消えるか版が動く。Dependabot も
 * lockfile だけの PR として出すので、package.json の paths で起動するワークフローが走らない
 * （#1389 で vite に起きた。#1390 で直し、#1392 で vite を書いた）。
 *
 * 見る範囲: src / stories / docs（MDX）/ scripts / vrt / .storybook / sandbox / ルートの設定ファイル。
 * 数えるもの: import / export … from / import() / require() / require.resolve() /
 *   型の位置の import("x") / `/// <reference types="x" />`。文字列やコメントの中は数えない
 *   （TypeScript の構文木で読む。MDX は行頭の import / export だけ）。
 *   MDX の囲みのコードブロック（利用者向けの見本）も数えない。
 * 宣言とみなすもの: dependencies / devDependencies / peerDependencies / optionalDependencies、
 *   自分自身（wimui）、Node の組み込み、エイリアス（`@/`・`@storybook/blocks`）、vite の仮想モジュール。
 *   型だけの import は `@types/<名前>` の宣言でもよい（値の import はだめ）。
 *
 * 実行: node scripts/check-undeclared-deps.mjs（npm run check:undeclared-deps）
 * 実証: scripts/check-undeclared-deps.test.js
 */
import fs from "node:fs";
import path from "node:path";
import { builtinModules } from "node:module";
import { fileURLToPath, pathToFileURL } from "node:url";
import ts from "typescript";

/**
 * 意図して宣言していないもの。名前 → 理由。
 * 理由が書けないなら、ここに足さずに package.json に書く。
 * 宣言されたか、どこからも import されなくなったら、この検査が「古い」と落とす。
 */
export const ALLOWED_UNDECLARED = {
  "@anthropic-ai/sdk":
    "scripts/judge-slop.mjs だけが、実行したときに import() する（LLM による助言の検査・任意）。" +
    "全員の npm ci に API の SDK を入れないため宣言しない。無ければその場で入れ方を出して止まる",
};

const SELF = "wimui";
const ALIAS_PREFIXES = ["@/"];
// vite.config.ts の resolve.alias で別のパッケージへ向けている名前（パッケージとしては入れない）
const ALIASES = new Set(["@storybook/blocks"]);
const BUILTINS = new Set(builtinModules.flatMap((m) => [m, `node:${m}`]));

/** "x/y?react" → "x"、"@s/x/y" → "@s/x"。パッケージでない指定は null。 */
export function packageNameOf(spec) {
  if (!spec || typeof spec !== "string") return null;
  const s = spec.split("?")[0];
  if (!s || s.startsWith(".") || s.startsWith("/") || /^[a-zA-Z]:[\\/]/.test(s)) return null;
  if (s.startsWith("virtual:") || s.startsWith("\0") || s.startsWith("data:")) return null;
  if (/^(https?|file):/.test(s)) return null;
  if (ALIAS_PREFIXES.some((p) => s.startsWith(p))) return null;
  if (BUILTINS.has(s) || s.startsWith("node:")) return null;
  const parts = s.split("/");
  const name = s.startsWith("@") ? parts.slice(0, 2).join("/") : parts[0];
  if (BUILTINS.has(name) || ALIASES.has(name)) return null;
  if (!/^(@[a-z0-9][\w.-]*\/)?[a-z0-9][\w.-]*$/i.test(name)) return null;
  return name;
}

function literal(node) {
  return node && (ts.isStringLiteral(node) || ts.isNoSubstitutionTemplateLiteral(node))
    ? node.text
    : null;
}

/**
 * 1 ファイルから、パッケージを指す指定を集める。
 * @returns {{ spec: string, typeOnly: boolean, line: number }[]}
 */
export function specifiersOf(text, fileName) {
  const out = [];
  if (fileName.endsWith(".mdx")) {
    // 囲みのコードブロックは見本（利用者のコード）なので数えない。行番号を保つため改行は残す
    text = text.replace(/^(```|~~~)[^\n]*\n[\s\S]*?^\1[^\n]*$/gm, (b) => b.replace(/[^\n]/g, ""));
    const re = /^(import|export)\s+(type\s+)?[^\n]*?\bfrom\s+["']([^"']+)["']|^import\s+["']([^"']+)["']/gm;
    let m;
    while ((m = re.exec(text))) {
      const spec = m[3] ?? m[4];
      out.push({ spec, typeOnly: Boolean(m[2]), line: text.slice(0, m.index).split("\n").length });
    }
    return out;
  }
  const kind = /\.(tsx|jsx)$/.test(fileName) ? ts.ScriptKind.TSX
    : /\.(ts|mts|cts)$/.test(fileName) ? ts.ScriptKind.TS
    : ts.ScriptKind.JS;
  const sf = ts.createSourceFile(fileName, text, ts.ScriptTarget.Latest, true, kind);
  const add = (spec, typeOnly, node) => {
    if (spec == null) return;
    out.push({ spec, typeOnly, line: sf.getLineAndCharacterOfPosition(node.getStart(sf)).line + 1 });
  };
  for (const ref of sf.typeReferenceDirectives) {
    out.push({ spec: ref.fileName, typeOnly: true, line: sf.getLineAndCharacterOfPosition(ref.pos).line + 1 });
  }
  const visit = (node) => {
    if (ts.isImportDeclaration(node)) {
      const c = node.importClause;
      let typeOnly = Boolean(c?.isTypeOnly);
      // import { type A, type B } from "x" も型だけ（値は何も持ち込まない）
      if (!typeOnly && c && !c.name && c.namedBindings && ts.isNamedImports(c.namedBindings)) {
        const els = c.namedBindings.elements;
        typeOnly = els.length > 0 && els.every((e) => e.isTypeOnly);
      }
      add(literal(node.moduleSpecifier), typeOnly, node);
    } else if (ts.isExportDeclaration(node) && node.moduleSpecifier) {
      add(literal(node.moduleSpecifier), node.isTypeOnly, node);
    } else if (ts.isImportEqualsDeclaration(node) && ts.isExternalModuleReference(node.moduleReference)) {
      add(literal(node.moduleReference.expression), node.isTypeOnly, node);
    } else if (ts.isImportTypeNode(node)) {
      const arg = node.argument;
      if (ts.isLiteralTypeNode(arg)) add(literal(arg.literal), true, node);
    } else if (ts.isCallExpression(node)) {
      const e = node.expression;
      const first = node.arguments[0];
      const isDynamicImport = e.kind === ts.SyntaxKind.ImportKeyword;
      const isRequire = ts.isIdentifier(e) && e.text === "require";
      const isRequireResolve =
        ts.isPropertyAccessExpression(e) && e.name.text === "resolve" &&
        ts.isIdentifier(e.expression) && e.expression.text === "require";
      if ((isDynamicImport || isRequire || isRequireResolve) && node.arguments.length >= 1) {
        add(literal(first), false, node);
      }
    }
    ts.forEachChild(node, visit);
  };
  visit(sf);
  return out;
}

/** package.json から、宣言済みの名前の集合を作る。 */
export function declaredNames(pkg) {
  return new Set([
    pkg.name,
    ...Object.keys(pkg.dependencies ?? {}),
    ...Object.keys(pkg.devDependencies ?? {}),
    ...Object.keys(pkg.peerDependencies ?? {}),
    ...Object.keys(pkg.optionalDependencies ?? {}),
  ]);
}

/** "@scope/x" → "@types/scope__x"、"x" → "@types/x"。 */
export function typesPackageOf(name) {
  return name.startsWith("@") ? `@types/${name.slice(1).replace("/", "__")}` : `@types/${name}`;
}

/**
 * @param {{ file: string, text?: string, specs?: ReturnType<typeof specifiersOf> }[]} sources
 *   specs を渡せば読み直さない（テストで同じ全量を何度も使うため）
 * @param {object} pkg package.json の中身
 * @param {Record<string,string>} allowed 意図して宣言しないもの
 * @returns {{ undeclared: {name:string, file:string, line:number, typeOnly:boolean}[], stale: {name:string, why:string}[] }}
 */
export function findUndeclared(sources, pkg, allowed = ALLOWED_UNDECLARED) {
  const declared = declaredNames(pkg);
  declared.add(SELF);
  const undeclared = [];
  const usedAllowed = new Set();
  for (const { file, text, specs } of sources) {
    for (const { spec, typeOnly, line } of specs ?? specifiersOf(text, file)) {
      const name = packageNameOf(spec);
      if (!name || declared.has(name)) continue;
      if (typeOnly && declared.has(typesPackageOf(name))) continue;
      if (Object.hasOwn(allowed, name)) {
        usedAllowed.add(name);
        continue;
      }
      undeclared.push({ name, file, line, typeOnly });
    }
  }
  const stale = [];
  for (const name of Object.keys(allowed)) {
    if (declared.has(name)) stale.push({ name, why: "package.json に書かれている" });
    else if (!usedAllowed.has(name)) stale.push({ name, why: "どこからも import されていない" });
  }
  return { undeclared, stale };
}

const SCAN_DIRS = ["src", "stories", "docs", "scripts", "vrt", ".storybook", "sandbox"];
const EXT = /\.(ts|tsx|mts|cts|js|jsx|mjs|cjs|mdx)$/;
const SKIP_DIRS = new Set(["node_modules", "dist", "storybook-static", "generated", "history", "coverage"]);

function walk(dir, out) {
  if (!fs.existsSync(dir)) return out;
  for (const ent of fs.readdirSync(dir, { withFileTypes: true })) {
    const p = path.join(dir, ent.name);
    if (ent.isDirectory()) {
      if (!SKIP_DIRS.has(ent.name)) walk(p, out);
    } else if (EXT.test(ent.name) && !ent.name.endsWith(".d.ts")) {
      out.push(p);
    }
  }
  return out;
}

/** 見る範囲のファイル（ROOT からの相対・/ 区切り）。 */
export function sourceFiles(root) {
  const files = [];
  for (const d of SCAN_DIRS) walk(path.join(root, d), files);
  for (const ent of fs.readdirSync(root, { withFileTypes: true })) {
    if (ent.isFile() && EXT.test(ent.name) && !ent.name.endsWith(".d.ts")) files.push(path.join(root, ent.name));
  }
  return files.map((f) => path.relative(root, f).split(path.sep).join("/")).sort();
}

function main() {
  const root = path.join(path.dirname(fileURLToPath(import.meta.url)), "..");
  const pkg = JSON.parse(fs.readFileSync(path.join(root, "package.json"), "utf8"));
  const files = sourceFiles(root);
  const sources = files.map((file) => ({ file, text: fs.readFileSync(path.join(root, file), "utf8") }));
  const { undeclared, stale } = findUndeclared(sources, pkg);

  let failed = false;
  if (undeclared.length) {
    failed = true;
    const byName = new Map();
    for (const u of undeclared) byName.set(u.name, [...(byName.get(u.name) ?? []), u]);
    console.error(`✗ package.json に書いていないパッケージを直接 import している（${byName.size} 個）:`);
    for (const [name, uses] of byName) {
      console.error(`  ${name}（${uses.length} か所）`);
      for (const u of uses.slice(0, 5)) console.error(`    ${u.file}:${u.line}${u.typeOnly ? "（型だけ）" : ""}`);
      if (uses.length > 5) console.error(`    ほか ${uses.length - 5} か所`);
    }
    console.error(
      "  今 lockfile に入っている版のまま devDependencies に書く（版を変えない: `npm ls <名前>` で確かめる）。" +
        "\n  意図して書かないなら、理由を付けて scripts/check-undeclared-deps.mjs の ALLOWED_UNDECLARED に足す。",
    );
  }
  if (stale.length) {
    failed = true;
    console.error("✗ ALLOWED_UNDECLARED に古い項目がある（消す）:");
    for (const s of stale) console.error(`  ${s.name}: ${s.why}`);
  }
  if (failed) process.exit(1);
  console.log(
    `✓ 直接 import しているパッケージは、すべて package.json に書かれている（${files.length} ファイル。` +
      `意図して書かないもの ${Object.keys(ALLOWED_UNDECLARED).length} 個: ${Object.keys(ALLOWED_UNDECLARED).join(", ")}）。`,
  );
}

if (import.meta.url === pathToFileURL(process.argv[1] ?? "").href) main();
