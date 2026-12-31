/**
 * 利用者が import できる名前を、公開の入口から型チェッカーで数える。
 *
 * AI 向けの案内（generate-llms.js）は、以前は部品の置き場のカテゴリから import 先を組み立てていた。
 * optional peer の要る部品は専用の入口（`wimui/data-display/node-graph`）にしか無いので、
 * 案内どおりに書くとコンパイルできなかった（2026-12-31 に 236 枚のうち 22 枚）。
 *
 * 入口は package.json の `exports` から引く（ここに一覧を書かない）。
 */
import fs from 'node:fs';
import path from 'node:path';

/**
 * @param {string} root リポジトリの根
 * @returns {Promise<{ importPathOf: (name: string, category?: string) => string | null,
 *   exportsOfFile: (relFile: string) => string[] }>}
 *   importPathOf: カテゴリの入口に在ればそれ、無ければ専用の入口、最後にルート。どこにも無ければ null。
 *   exportsOfFile: そのファイルで宣言され、どこかの入口から出ている値の名前（型だけのものは除く）。
 */
export async function publicExports(root) {
  const ts = (await import('typescript')).default;
  const pkg = JSON.parse(fs.readFileSync(path.join(root, 'package.json'), 'utf8'));
  const entries = Object.entries(pkg.exports)
    .filter(([, target]) => typeof target === 'object' && target.import)
    .map(([key, target]) => ({
      spec: key === '.' ? pkg.name : `${pkg.name}/${key.slice(2)}`,
      file: path.join(root, target.import.replace(/^\.\/dist\//, 'src/').replace(/\.js$/, '.ts')),
    }));
  const lost = entries.filter((e) => !fs.existsSync(e.file));
  if (entries.length === 0 || lost.length > 0) {
    throw new Error(`公開の入口のソースが見つかりません: ${lost.map((e) => e.spec).join(', ') || '(0 件)'}`);
  }
  const program = ts.createProgram(entries.map((e) => e.file), {
    jsx: ts.JsxEmit.ReactJSX,
    target: ts.ScriptTarget.ES2022,
    module: ts.ModuleKind.ESNext,
    moduleResolution: ts.ModuleResolutionKind.Bundler,
    skipLibCheck: true,
    noEmit: true,
    baseUrl: root,
    paths: { '@/*': ['src/*'] },
  });
  const checker = program.getTypeChecker();
  const specsOf = new Map();
  const byFile = new Map();
  for (const { spec, file } of entries) {
    const moduleSymbol = checker.getSymbolAtLocation(program.getSourceFile(file));
    for (const sym of moduleSymbol ? checker.getExportsOfModule(moduleSymbol) : []) {
      const target = sym.flags & ts.SymbolFlags.Alias ? checker.getAliasedSymbol(sym) : sym;
      if (!(target.flags & ts.SymbolFlags.Value)) continue;
      if (!specsOf.has(sym.name)) specsOf.set(sym.name, []);
      specsOf.get(sym.name).push(spec);
      const decl = target.valueDeclaration ?? target.declarations?.[0];
      const rel = decl && path.relative(root, decl.getSourceFile().fileName).split(path.sep).join('/');
      if (!byFile.has(rel)) byFile.set(rel, new Set());
      byFile.get(rel).add(sym.name);
    }
  }
  return {
    importPathOf(name, category) {
      const specs = specsOf.get(name);
      if (!specs) return null;
      return specs.find((s) => s === `${pkg.name}/${category}`) ?? specs.find((s) => s !== pkg.name) ?? pkg.name;
    },
    exportsOfFile: (relFile) => [...(byFile.get(relFile) ?? [])].sort(),
  };
}
