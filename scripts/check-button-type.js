#!/usr/bin/env node
/**
 * 部品が描く `<button>` に、`type` を必ず書かせる。
 *
 * HTML の `<button>` は、`type` を省くと `submit` になる。フォームの中に置くと、押しただけで
 * フォームが送信される。Pagination の「次へ」と Carousel の前後・点のボタンで、2026-12-30 まで
 * 起きていた。画面にはエラーが出ないので、部品だけを見ていても気づけない。
 *
 * 見るもの:
 * - `<button>`
 * - `asChild ? Slot : "button"` のように、`"button"` になりうる変数のタグ（`<Component>`）
 *
 * `{...item()}` のように、同じファイルの関数が返す `type: "button"` は、書いたものとして数える。
 * `{...props}` は数えない（利用者が `type` を渡すとは限らない）。
 *
 * Usage: node scripts/check-button-type.js
 */
import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";
import ts from "typescript";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const COMPONENTS = path.join(root, "src", "components");

function listFiles(dir) {
  return fs.readdirSync(dir, { withFileTypes: true }).flatMap((entry) => {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) return listFiles(full);
    return /\.tsx$/.test(entry.name) && !/\.(test|stories)\.tsx$/.test(entry.name) ? [full] : [];
  });
}

// `cond ? Slot : "button"` の枝を開いて、`"button"` になりうるかを見る
function mayBeButton(node) {
  if (ts.isStringLiteral(node)) return node.text === "button";
  if (ts.isParenthesizedExpression(node) || ts.isAsExpression(node)) return mayBeButton(node.expression);
  if (ts.isConditionalExpression(node)) return mayBeButton(node.whenTrue) || mayBeButton(node.whenFalse);
  return false;
}

// タグの名前から、一番近い宣言を探す。1 つのファイルに `Component` がいくつもあり、別の部品のものと混ぜない
function declarationOf(tag) {
  for (let scope = tag.parent; scope; scope = scope.parent) {
    if (!ts.isBlock(scope) && !ts.isSourceFile(scope)) continue;
    for (const statement of scope.statements) {
      if (!ts.isVariableStatement(statement)) continue;
      const found = statement.declarationList.declarations.find((d) => d.name.getText() === tag.text);
      if (found) return found;
    }
  }
  return undefined;
}

function isButtonTag(tag) {
  if (!ts.isIdentifier(tag)) return false;
  if (tag.text === "button") return true;
  const initializer = declarationOf(tag)?.initializer;
  return initializer !== undefined && mayBeButton(initializer);
}

const problems = [];
let checked = 0;

for (const file of listFiles(COMPONENTS)) {
  const source = ts.createSourceFile(file, fs.readFileSync(file, "utf8"), ts.ScriptTarget.Latest, true, ts.ScriptKind.TSX);
  const givesType = new Set();

  const collect = (node) => {
    if (ts.isVariableDeclaration(node) && ts.isIdentifier(node.name) && node.initializer) {
      if (ts.isArrowFunction(node.initializer) && /\btype:\s*"button"/.test(node.initializer.body.getText())) {
        givesType.add(node.name.text);
      }
    }
    ts.forEachChild(node, collect);
  };
  collect(source);

  const visit = (node) => {
    if ((ts.isJsxOpeningElement(node) || ts.isJsxSelfClosingElement(node)) && isButtonTag(node.tagName)) {
      checked += 1;
      const hasType = node.attributes.properties.some((attribute) =>
        ts.isJsxAttribute(attribute)
          ? attribute.name.getText() === "type"
          : ts.isCallExpression(attribute.expression) && givesType.has(attribute.expression.expression.getText()),
      );
      if (!hasType) {
        const { line } = source.getLineAndCharacterOfPosition(node.getStart());
        problems.push(`${path.relative(root, file)}:${line + 1}  <${node.tagName.getText()}>`);
      }
    }
    ts.forEachChild(node, visit);
  };
  visit(source);
}

// 数え方が壊れて 1 つも見ていないのに、緑になるのを防ぐ
if (checked === 0) {
  console.error("<button> が 1 つも見つかりません。検査が壊れています。");
  process.exit(1);
}
if (problems.length > 0) {
  console.error("type の無い <button> があります（フォームの中で押すと、フォームが送信される）:");
  for (const problem of problems) console.error(`  - ${problem}`);
  console.error('\n  type="button" を書く。asChild を持つなら type={asChild ? undefined : "button"}。');
  process.exit(1);
}
console.log(`✓ 部品の <button> ${checked} 個は、どれも type を書いている。`);
