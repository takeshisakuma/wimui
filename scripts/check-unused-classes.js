#!/usr/bin/env node
/**
 * どの部品も付けていないクラスが、CSS Modules に残っていないかを見る（T472）。
 *
 * `check:class-references` の逆向き。あちらは「部品が付けるクラスが CSS に在るか」、こちらは
 * 「CSS に在るクラスを部品が付けるか」を見る。片方だけだと、次の形が素通りする。
 *
 * 実測（2026-12-30）: 16 部品に 52 個の規則が残っていた。ただの消し残りだけではなく、
 *   - `CalendarHeatmap` の月の見出しは、CSS だけがあって部品が一度も描いていなかった
 *   - `Label` は使われない規則だけが太字で、設計の文書まで「太字」と書いていた
 *   - `Autosave` は失敗の色の規則があるのに、部品が付けておらず赤くならなかった（#1468）
 *
 * **落ちたら、消す前に「付け忘れではないか」を先に見る。**
 *
 * 部品側の読み方（型検査器に聞く。文字列の検索にしない ── コメントや別の意味の同じ名前に当たるため）:
 *   - `styles.foo` / `styles["foo"]` / `styles[a ? "x" : "y"]`
 *   - `styles[size]` は、`size` の型が取りうる値すべて。`styles[`label-${pos}`]` も同じ
 *   - `<Child styles={styles} />` は、渡した先の部品のファイルで、受け取った prop の使い方を続けて読む
 *   - `styles[`width${…}`]` のように頭が決まっていて残りを決められないものは、その頭で始まるクラスを使うとみなす
 *   - `一覧.includes(color) && styles[color]` は、その一覧の値
 *   - どれにも当てはまらず、型が `string` にしかならないものは、値を決められない。黙って通さず、下の `DYNAMIC` に値を書く
 *
 * クラスの一覧は、Sass がコンパイルした CSS から取る（SCSS を自分で読まない。理由は check-class-references.js）。
 *
 * 使い方: `node scripts/check-unused-classes.js [調べる場所]`（省略時はこの repo）
 */

import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

import scssSyntax from 'postcss-scss';
import * as sass from 'sass';
import ts from 'typescript';

const REPO = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const ROOT = path.resolve(process.argv[2] ?? REPO);

/** 型から値を決められない添字。キーは `ファイル|添字の式`。値は、そこに入りうるクラス名。 */
const DYNAMIC = {
  // `2xl` を `xl2` に読み替えている（クラス名は数字で始められない）
  'src/components/typography/Title/Title.tsx|sizeClass': ['xs', 'sm', 'md', 'lg', 'xl', 'xl2', 'xl3', 'xl4'],
  // 強さの判定が返す値。型は string に広がっている
  'src/components/form/PasswordStrength/PasswordStrength.tsx|config.intent': ['danger', 'warning', 'success'],
};

const slash = (p) => p.split(path.sep).join('/');
const rel = (p) => slash(path.relative(ROOT, p));
const walk = (dir, out = []) => {
  if (!fs.existsSync(dir)) return out;
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    if (e.name === 'node_modules') continue;
    const p = path.join(dir, e.name);
    if (e.isDirectory()) walk(p, out);
    else out.push(p);
  }
  return out;
};

const files = ['src', 'stories'].flatMap((d) => walk(path.join(ROOT, d)));
const scssFiles = files.filter((f) => f.endsWith('.module.scss'));
// テストは数えない。vitest の `styles.x` は常に "x" を返すので、付いている証拠にならない
const codeFiles = files.filter((f) => /\.tsx?$/.test(f) && !/\.(test|d)\.tsx?$/.test(f));
const mdxFiles = files.filter((f) => f.endsWith('.mdx'));

if (!scssFiles.length || !codeFiles.length) {
  console.error(`調べるファイルが無い（.module.scss ${scssFiles.length}・.ts(x) ${codeFiles.length}）: ${ROOT}`);
  process.exit(1);
}

const program = ts.createProgram(codeFiles, {
  jsx: ts.JsxEmit.ReactJSX,
  target: ts.ScriptTarget.ES2022,
  module: ts.ModuleKind.ESNext,
  moduleResolution: ts.ModuleResolutionKind.Bundler,
  strict: true,
  skipLibCheck: true,
  noEmit: true,
  allowImportingTsExtensions: true,
  paths: { '@/*': [slash(path.join(ROOT, 'src')) + '/*'], wimui: [slash(path.join(ROOT, 'src/index.ts'))] },
  types: [],
});
const checker = program.getTypeChecker();

const usage = new Map(scssFiles.map((f) => [path.normalize(f), { names: new Set(), prefixes: new Set(), importers: 0 }]));
const undecided = [];
const usedDynamic = new Set();

const unwrap = (e) =>
  ts.isParenthesizedExpression(e) || ts.isAsExpression(e) || ts.isNonNullExpression(e) || ts.isSatisfiesExpression(e)
    ? unwrap(e.expression)
    : e;

/** 式が取りうる文字列。決められなければ null */
const valuesOf = (expr) => {
  const e = unwrap(expr);
  if (ts.isStringLiteralLike(e) || ts.isNumericLiteral(e)) return [e.text];
  if (ts.isConditionalExpression(e)) {
    const a = valuesOf(e.whenTrue);
    const b = valuesOf(e.whenFalse);
    return a && b && [...a, ...b];
  }
  if (ts.isTemplateExpression(e)) {
    let out = [e.head.text];
    for (const span of e.templateSpans) {
      const vs = valuesOf(span.expression);
      if (!vs) return null;
      out = out.flatMap((head) => vs.map((v) => head + v + span.literal.text));
    }
    return out;
  }
  const type = checker.getTypeAtLocation(e);
  const out = [];
  for (const t of type.isUnion() ? type.types : [type]) {
    if (t.isStringLiteral() || t.isNumberLiteral()) out.push(String(t.value));
    else if (!(t.flags & (ts.TypeFlags.Undefined | ts.TypeFlags.Null | ts.TypeFlags.BooleanLike))) return null;
  }
  return out;
};

/** `一覧.includes(式)` で確かめてから使う書き方なら、その一覧の値。同じファイルに在るものだけを見る */
const guardListValues = (file, text) => {
  let found = null;
  const visit = (node) => {
    if (
      ts.isCallExpression(node) &&
      ts.isPropertyAccessExpression(node.expression) &&
      node.expression.name.text === 'includes' &&
      node.arguments[0]?.getText() === text
    ) {
      const decl = checker.getSymbolAtLocation(node.expression.expression)?.valueDeclaration;
      const list = decl && ts.isVariableDeclaration(decl) && decl.initializer && unwrap(decl.initializer);
      if (list && ts.isArrayLiteralExpression(list) && list.elements.every(ts.isStringLiteralLike)) {
        found = [...(found ?? []), ...list.elements.map((e) => e.text)];
      }
    }
    ts.forEachChild(node, visit);
  };
  visit(file);
  return found;
};

/** `file` の中で `binding` という名前の styles がどう使われるかを `use` に足す。渡した先も続けて読む */
const read = (file, binding, use, seen) => {
  const key = `${file.fileName}|${binding}`;
  if (seen.has(key)) return;
  seen.add(key);

  const visit = (node) => {
    // 受け取る側で名前を変える（`{ styles: stylesProp }`）
    if (ts.isBindingElement(node) && node.propertyName?.getText() === binding && ts.isIdentifier(node.name)) {
      read(file, node.name.text, use, seen);
    }
    const isBinding =
      (ts.isIdentifier(node) && node.text === binding && !(ts.isPropertyAccessExpression(node.parent) && node.parent.name === node)) ||
      (ts.isPropertyAccessExpression(node) && node.name.text === binding && node.expression.getText() === 'props');
    const parent = node.parent;
    if (isBinding && ts.isPropertyAccessExpression(parent) && parent.expression === node) {
      use.names.add(parent.name.text);
    } else if (isBinding && ts.isElementAccessExpression(parent) && parent.expression === node) {
      const arg = parent.argumentExpression;
      const inner = unwrap(arg);
      const values = valuesOf(arg) ?? guardListValues(file, inner.getText());
      const id = `${rel(file.fileName)}|${inner.getText().replace(/\s+/g, ' ')}`;
      if (values) values.forEach((v) => use.names.add(v));
      else if (DYNAMIC[id]) {
        usedDynamic.add(id);
        DYNAMIC[id].forEach((v) => use.names.add(v));
      } else if (ts.isTemplateExpression(inner) && inner.head.text) use.prefixes.add(inner.head.text);
      else undecided.push(id);
    } else if (isBinding && ts.isJsxExpression(parent) && ts.isJsxAttribute(parent.parent)) {
      const attr = parent.parent;
      const tag = attr.parent.parent.tagName;
      let symbol = checker.getSymbolAtLocation(tag);
      if (symbol && symbol.flags & ts.SymbolFlags.Alias) symbol = checker.getAliasedSymbol(symbol);
      const target = symbol?.declarations?.[0]?.getSourceFile();
      if (target && !target.isDeclarationFile) read(target, attr.name.getText(), use, seen);
      else undecided.push(`${rel(file.fileName)}|<${tag.getText()} ${attr.name.getText()}={${binding}}>`);
    }
    ts.forEachChild(node, visit);
  };
  visit(file);
};

const importsOf = (src) => [...src.matchAll(/import\s+(?:\*\s+as\s+)?(\w+)\s+from\s+["']([^"']+\.module\.scss)["']/g)];
const resolveScss = (file, spec) =>
  path.normalize(spec.startsWith('@/') ? path.join(ROOT, 'src', spec.slice(2)) : path.resolve(path.dirname(file), spec));

for (const file of [...codeFiles, ...mdxFiles]) {
  const src = fs.readFileSync(file, 'utf8');
  for (const [, binding, spec] of importsOf(src)) {
    const use = usage.get(resolveScss(file, spec));
    if (!use) continue; // 無いファイルの import は check:class-references が落とす
    use.importers += 1;
    if (file.endsWith('.mdx')) {
      for (const m of src.matchAll(new RegExp(`\\b${binding}\\.(\\w+)`, 'g'))) use.names.add(m[1]);
    } else read(program.getSourceFile(slash(file)), binding, use, new Set());
  }
}

const unused = [];
const unimported = [];
let total = 0;
for (const f of scssFiles) {
  const use = usage.get(path.normalize(f));
  const { css } = sass.compile(f, { loadPaths: [path.join(ROOT, 'src'), ROOT], silenceDeprecations: ['import'] });
  if (!use.importers) {
    unimported.push(rel(f));
    continue;
  }
  const classes = new Map();
  scssSyntax.parse(css).walkRules((rule) => {
    if (rule.parent.type === 'atrule' && /keyframes$/.test(rule.parent.name)) return;
    const local = rule.selector.replace(/:global\([^)]*\)/g, '');
    for (const m of local.matchAll(/\.(-?[A-Za-z_][\w-]*)/g)) {
      if (!classes.has(m[1])) classes.set(m[1], rule.selector.replace(/\s+/g, ' '));
    }
  });
  total += classes.size;
  for (const [name, selector] of classes) {
    if (use.names.has(name) || [...use.prefixes].some((p) => name.startsWith(p))) continue;
    unused.push({ file: rel(f), name, selector });
  }
}

// 一覧はこの repo のもの。別の場所を調べるときは照合しない
const stale = ROOT === REPO ? Object.keys(DYNAMIC).filter((k) => !usedDynamic.has(k)) : [];
let failed = false;
const report = (title, lines) => {
  if (!lines.length) return;
  failed = true;
  console.error(`\n${title}（${lines.length} 件）`);
  for (const l of lines) console.error(`  ${l}`);
};

report('どの部品も付けていないクラス', unused.map((u) => `${u.file}  .${u.name}    ${u.selector.slice(0, 110)}`));
report('どこからも import されていない .module.scss', unimported);
report('値を決められない添字。型を絞るか、この検査の DYNAMIC に入りうるクラス名を書く', [...new Set(undecided)]);
report('DYNAMIC に残っている、もう使われていない行', stale);

if (failed) {
  console.error('\n消す前に、付け忘れ（あるはずの見た目が出ていない）ではないかを部品の実装と文書で確かめる。\n');
  process.exit(1);
}
console.log(`✓ 使われていないクラスは無い（.module.scss ${scssFiles.length} ファイル・クラス ${total} 個を検査）`);
