import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import { createRequire } from 'node:module';
import { fileURLToPath } from 'node:url';
import { parse, builtinResolvers } from 'react-docgen';
import { glob } from 'glob';
import { extractParts } from './lib/parts.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

/**
 * キャッシュキー。**手で上げる定数ではなく、パース結果を左右するものから導出する。**
 *
 * エントリ単位のキーはコンポーネントファイルの content hash なので、コンポーネントを
 * 編集すればそのエントリだけが正しく無効化される。しかし**このファイル（パース／描画
 * ロジック）を変えてもどのコンポーネントの hash も変わらない**ため、以前は手動の
 * `CACHE_VERSION` に頼っていた。それが上げ忘れられ、暖かいキャッシュを持つ全員が古い
 * 出力を得ていた（2026-07-26。CI はクリーンチェックアウトなので気づけなかった）。
 *
 * 内訳:
 *   - このファイル自身の content hash — ローカルの他モジュールは `lib/parts.js` だけで、
 *     その hash も足している（import を足すときは、ここにも足すこと）
 *   - react-docgen のバージョン — パーサが変われば同じ入力でも出力が変わりうる
 */
const CACHE_VERSION = (() => {
  const selfHash = crypto
    .createHash('sha1')
    .update(fs.readFileSync(__filename, 'utf8'))
    .update(fs.readFileSync(path.join(__dirname, 'lib/parts.js'), 'utf8'))
    .digest('hex')
    .slice(0, 12);
  const { version } = createRequire(import.meta.url)('react-docgen/package.json');
  return `${selfHash}-react-docgen@${version}`;
})();

// FindAll: JSX を返す通常のコンポーネントを検出
// FindAnnotated: createPortal 返しなど JSX と認識されない定義を JSDoc の @component 注釈で検出
function createResolver() {
  return new builtinResolvers.ChainResolver(
    [
      new builtinResolvers.FindAllDefinitionsResolver(),
      new builtinResolvers.FindAnnotatedDefinitionsResolver(),
    ],
    { chainingLogic: builtinResolvers.ChainResolver.Logic.ALL },
  );
}

/**
 * **react-docgen が解けない型ラッパーを、パースの直前だけ剥がす。**
 *
 * react-docgen は**別ファイルで定義されたジェネリックの型エイリアス**を解決できない。
 * 解決に失敗すると props 型そのものを諦め、**分割代入の引数リストへ黙って退避する** ──
 * つまり「既定値のある prop だけが、説明文なしで並ぶ」出力になる。エラーは出ない。
 *
 * 実際に出ていた被害（2026-08-23 に MDX と実装の乖離を全量で見て発覚。T219 / T220）:
 *   `Progress` / `ProgressRing` は `WithAccessibleName<XProps>` で props を宣言している。
 *   docgen の出力は両方とも `value, max, intent, size, showValue, indeterminate` の
 *   **6 つだけ・説明はすべて空**だった。既定値を持たない `label` は落ち、
 *   **`label` / `aria-label` / `aria-labelledby` のいずれか 1 つが型で必須**という
 *   T53（#200）の中心的な取り決めが、**props 表にもドキュメント本文にも出ていなかった**。
 *   docs どおりに書いた呼び出しは必ずコンパイルエラーになる状態。
 *
 * **型引数だけを残して包みを捨てる**（`WithAccessibleName<Foo>` → `Foo`）。展開後の
 * 中身をここに書き写さないのが要点で、書き写すと `accessibleName.ts` と二重定義になり
 * 黙って食い違う。**ここが知っているのは包みの名前だけ。**
 *
 * 捨ててよい理由: 包みが足しているのは「3 つのうち 1 つは必須」という**規則**であって
 * prop の一覧ではない。規則は props 表では表現できない形なので、**MDX の a11y 節に
 * 書くのが正しい置き場所**（T219 でそうした）。`label` 自体は型引数側が持っている。
 *
 * **ソースは書き換えない。** `parse()` へ渡す文字列だけを差し替える。
 * 型引数が単純な識別子のときだけ剥がし、入れ子のジェネリックには触らない
 * （現に使われているのはこの形だけで、広げると別の誤りを持ち込む）。
 */
const DOC_ONLY_TYPE_WRAPPERS = ['WithAccessibleName'];

function unwrapDocOnlyTypeWrappers(source) {
  let out = source;
  for (const wrapper of DOC_ONLY_TYPE_WRAPPERS) {
    out = out.replace(new RegExp(`\\b${wrapper}<\\s*(\\w+)\\s*>`, 'g'), '$1');
  }
  return out;
}

// react-docgen はファイルを跨いだ型参照（React.ComponentProps<typeof Input> や
// Omit<BoxProps, "as"> & {...} の交差型）を解決できないことがあるため、
// 継承元コンポーネントの props をマージする。継承関係は原則 detectInheritance() が
// ソースコードから自動検出するので、宣言的な型エイリアス
// （type XProps = Omit<YProps, "..."> & {...} 等）で書かれていれば登録不要。
// この手書きマップは自動検出できない複雑ケース（コンポーネント引数のインライン型注釈、
// 2段階の型参照など）専用で、自動検出より優先される。
const CROSS_FILE_PROPS = {
  // (props: React.ComponentProps<typeof Input>) のインライン引数型
  SearchInput: { from: 'Input' },
  ColorInput: { from: 'Input' },
  // type PasswordInputProps = ComponentProps<typeof Input> を引数側で Omit する2段構え
  PasswordInput: {
    from: 'Input',
    omit: ['type', 'rightIcon', 'onRightIconClick', 'showPasswordToggle', 'placeholder'],
  },
  // T227（2026-08-23）: `type IconButtonProps = Omit<React.ComponentProps<typeof Button>, …>`。
  // detectInheritance() が拾うのは `Omit<YProps, …>` の書式なので、この形は素通りする。
  // 拾えないと props 型ごと諦めて**分割代入の引数リスト**へ退避するため、
  // **表に出るのは `iconName` / `aria-label` / `asChild` の 3 件だけ**だった
  // （`asChild` に説明が無かったのも同じ理由 ＝ T220 の残り 2 件のうち 1 件）。
  // 実際には `intent` / `size` / `loading` などが効くのに、docs のどこにも無い状態。
  // omit はソースの型引数と一致させること（`label` は Button の props に無いが、
  // 型どおりに書いておく ── ズレたときにここを読んで気づけるようにする）。
  IconButton: { from: 'Button', omit: ['label', 'iconPosition'] },
};

// ソースコードから props 型の継承関係を自動検出する。
// 対応パターン（いずれも type エイリアス宣言。X が docgen エントリ名と一致すること）:
//   type XProps = Omit<YProps, "a" | "b"> & {...}   → X は Y を継承（a, b を除外）
//   type XProps = YProps & {...}                    → X は Y を継承
//   type XProps = React.ComponentProps<typeof Y>    → X は Y を継承
// 返り値: { X: { from: 'Y', omit: [...] }, ... }
function detectInheritance(tsxContent) {
  const map = {};
  // Omit<YProps, "..."> 形式
  for (const m of tsxContent.matchAll(
    /type\s+(\w+?)Props\s*=\s*Omit<\s*(\w+?)Props\s*,([^>]*)>/g,
  )) {
    const omit = [...m[3].matchAll(/"([^"]+)"/g)].map((q) => q[1]);
    if (m[1] !== m[2]) map[m[1]] = { from: m[2], omit };
  }
  // YProps & {...} 形式（Omit 形式が既に登録済みなら上書きしない）
  for (const m of tsxContent.matchAll(/type\s+(\w+?)Props\s*=\s*(\w+?)Props\s*&/g)) {
    if (m[1] !== m[2] && !map[m[1]]) map[m[1]] = { from: m[2], omit: [] };
  }
  // React.ComponentProps<typeof Y> 形式
  for (const m of tsxContent.matchAll(
    /type\s+(\w+?)Props\s*=\s*(?:React\.)?ComponentProps(?:WithoutRef)?<typeof\s+(\w+)>/g,
  )) {
    if (m[1] !== m[2] && !map[m[1]]) map[m[1]] = { from: m[2], omit: [] };
  }
  return map;
}

/**
 * **`ComponentProps<typeof X>["prop"]` を、X のその prop の型で置き換える。**
 *
 * `classNames` / `labels` / `styles` のような**キーを知らないと渡せない prop** は、
 * 型が解決できていれば props 表の Type 列にキー一覧がそのまま出る
 * （`Select.styles` なら `{ root?: string; trigger?: string; … }`）。ところが
 * **別コンポーネントの prop を指す添字アクセスで書かれたものは型名のまま残り、
 * キーが 1 つも出ない。**
 *
 * 2026-08-23（T221）の実測では、この形の prop 45 件のうち **13 件でキーが消えて**
 * いた。うち 10 件は `React.ComponentProps<typeof InputBase>["styles"]` /
 * `React.ComponentPropsWithoutRef<typeof FieldTemplate>["styles"]` で、
 * **指し先の型は同じ docgen 出力の中に完全な形で存在している**（`InputBase.styles`
 * は 6 キー、`FieldTemplate.styles` は 5 キー）。参照を辿るだけで埋まる。
 *
 * 指し先が見つからないときは**黙って元のまま**にする（型名が出るだけで、
 * 嘘は出ない）。残る 3 件は `Record<string, string>` で、これは実際に
 * 開いた型なので出しようがない ── 直せないものと直っていないものを混ぜない。
 */
const INDEXED_ACCESS = /^(?:React\.)?ComponentProps(?:WithoutRef)?<typeof\s+(\w+)>\["(\w+)"\]$/;

function resolveIndexedAccessTypes(entry, lookup) {
  const props = entry.props ?? {};
  let resolved = null;
  for (const [propName, def] of Object.entries(props)) {
    const m = INDEXED_ACCESS.exec((def?.tsType?.raw ?? '').trim());
    if (!m) continue;
    const target = lookup[m[1]]?.props?.[m[2]]?.tsType;
    // **キーを持つオブジェクト型のときだけ置き換える。**
    // 最初の版は指し先を無条件に採り、`iconName` / `iconColor` まで 39 件を
    // 書き換えた。`ComponentProps<typeof Icon>["color"]` → **`T | (string & {})`**
    // ── 解決されていない型引数 `T` が表に出るだけで、置き換え前より情報が減る。
    // **直したい欠陥は「キーが見えないこと」**なので、キーがあるものだけを対象にする。
    if (!target?.signature?.properties?.length) continue;
    (resolved ??= { ...props })[propName] = { ...def, tsType: target };
  }
  return resolved ? { ...entry, props: resolved } : entry;
}

function applyCrossFileProps(categoryData, lookup) {
  const out = {};
  for (const [name, entry] of Object.entries(categoryData)) {
    // 手書きマップ > 自動検出（entry.inherits）
    const alias = CROSS_FILE_PROPS[name] ?? entry.inherits;
    const source = alias ? lookup[alias.from] : null;
    if (source && Object.keys(source.props ?? {}).length > 0) {
      const inherited = { ...(source.props ?? {}) };
      for (const omitted of alias.omit ?? []) delete inherited[omitted];
      const own = entry.props ?? {};
      // 自前 props を先頭・優先にしつつ継承分を追加する
      out[name] = resolveIndexedAccessTypes({ ...entry, props: { ...own, ...inherited, ...own } }, lookup);
    } else {
      // 自動検出の継承元が lookup にない場合は黙ってスキップする
      // （UseCalendarProps のようなコンポーネント以外の型が正当に該当するため）
      out[name] = resolveIndexedAccessTypes(entry, lookup);
    }
  }
  return out;
}

// Anatomy の動的フィルタ用に、抽出済み props から修飾子候補を収集する。
// - boolean 型の prop 名（bordered, hoverable 等）→ 同名クラスは状態修飾子
// - 文字列リテラル union の値（"elevated" | "flat" 等）→ 同名クラスはバリアント修飾子
// label（ReactNode 型）のような構造パーツと同名の prop は boolean でないため除外されない
function collectModifierFilters(entries) {
  const names = new Set();
  const values = new Set();
  for (const e of entries) {
    for (const [propName, def] of Object.entries(e.props ?? {})) {
      const t = def.tsType;
      if (!t) continue;
      if (t.name === 'boolean') names.add(propName);
      if (t.name === 'union' && Array.isArray(t.elements)) {
        for (const el of t.elements) {
          if (el.name === 'literal' && typeof el.value === 'string') {
            values.add(el.value.replace(/^["']|["']$/g, ''));
          } else if (typeof el.raw === 'string' && /^["'].*["']$/.test(el.raw)) {
            values.add(el.raw.slice(1, -1));
          }
        }
      }
    }
  }
  return { names, values };
}

/**
 * react-docgen の解析結果を docgen エントリへ変換する。
 * - 同名の定義が複数ある場合（Inner に displayName を付けた上で薄い Compound を
 *   同名で公開するパターン等）は props を持つ方を優先する
 * - 公開名 X の props が空で同一ファイルに XInner がある場合、XInner の props を
 *   採用する（Compound ラッパーは型注釈経由のため props を抽出できない）
 */
function toDocgenEntries(found, componentName, tokens, anatomy, tsxContent) {
  const inheritance = detectInheritance(tsxContent ?? '');
  const byName = new Map();
  for (const c of found) {
    const name = c.displayName || componentName;
    if (name.startsWith('_')) continue;
    const entry = { name, tokens, anatomy: anatomy.parts, anatomyStyle: anatomy.style, props: c.props || {} };
    if (inheritance[name]) entry.inherits = inheritance[name];
    const prev = byName.get(name);
    if (!prev || (Object.keys(prev.props).length === 0 && Object.keys(entry.props).length > 0)) {
      byName.set(name, entry);
    }
  }
  for (const entry of byName.values()) {
    if (Object.keys(entry.props).length === 0) {
      const inner = byName.get(`${entry.name}Inner`);
      if (inner && Object.keys(inner.props).length > 0) {
        entry.props = inner.props;
      }
    }
  }
  // XRoot / XInner しか抽出されない合成パターン
  // （export const X = XRoot as XComponent 等、公開名の定義を docgen が検出できない）
  // では公開名 X のエントリを複製して補完する
  for (const suffix of ['Root', 'Inner']) {
    for (const [name, entry] of [...byName.entries()]) {
      if (!name.endsWith(suffix)) continue;
      const publicName = name.slice(0, -suffix.length);
      if (publicName && !byName.has(publicName)) {
        byName.set(publicName, { ...entry, name: publicName });
      }
    }
  }
  // ファイル名と同名のエントリがない場合（ChatUI.tsx が Chat* 群のみを定義する等、
  // 関連コンポーネント群をまとめたファイル）は、MDX が Anatomy / Tokens / Test
  // セクションでファイル名を参照できるようエントリを補完する
  if (!byName.has(componentName)) {
    byName.set(componentName, { name: componentName, tokens, anatomy: anatomy.parts, anatomyStyle: anatomy.style, props: {} });
  }
  // 部品の内側の部位名（data-part。T384）。ファイル名と同じ名前のエントリだけに付ける
  // （ファイルの中の子部品も同じ部位を描くが、文書は親の部品のページで 1 回見せる）
  const { parts } = extractParts(tsxContent ?? '');
  if (parts.length > 0) byName.get(componentName).parts = parts;
  // CSS Modules の anatomy から、props 情報に基づく修飾子クラスを除外する
  if (anatomy.style === 'module' && anatomy.parts.length > 0) {
    const { names, values } = collectModifierFilters([...byName.values()]);
    const filtered = anatomy.parts.filter((p) => !names.has(p) && !values.has(p));
    for (const entry of byName.values()) entry.anatomy = filtered;
  }
  return [...byName.values()];
}

/** 解析に失敗したときの代わりのエントリにも、部位名は付ける（ソースの文字列から読めるため） */
function partsOf(tsxContent) {
  const { parts } = extractParts(tsxContent ?? '');
  return parts.length > 0 ? { parts } : {};
}

// SCSS ファイルはコンポーネント名の小文字連結（button.scss）と
// kebab-case（date-picker.module.scss、docs/rules/tokens.md の規約）の両方が存在するため、
// 候補をすべて探索する。見つからなければ null
function resolveScssPath(componentDir, componentName) {
  const lower = componentName.toLowerCase();
  const kebab = componentName.replace(/([a-z0-9])([A-Z])/g, '$1-$2').toLowerCase();
  for (const base of lower === kebab ? [lower] : [lower, kebab]) {
    for (const ext of ['.scss', '.module.scss']) {
      const candidate = path.join(componentDir, `${base}${ext}`);
      if (fs.existsSync(candidate)) return candidate;
    }
  }
  return null;
}

/** コメントを外す。コメントで触れただけのトークン・クラスを「使っているもの」として文書に出さない。 */
function stripScssComments(scssContent) {
  return scssContent.replace(/\/\*[\s\S]*?\*\//g, '').replace(/(^|[^:])\/\/[^\n]*/gm, '$1');
}

function extractTokens(scssContent) {
  const tokenRegex = /--wim-[\w-]+/g;
  const matches = stripScssComments(scssContent).match(tokenRegex) || [];
  return [...new Set(matches)].sort();
}

// Anatomy 抽出から除外する共通修飾子クラス（docs/rules/tokens.md の Anatomy 仕様）。
// 構成要素（構造パーツ）ではなく、props の値に対応する見た目・状態の切り替えクラス
const ANATOMY_MODIFIER_CLASSES = new Set([
  'root',
  // サイズ修飾子
  'xs', 'sm', 'md', 'lg', 'xl',
  // 色・意図修飾子
  'default', 'primary', 'secondary', 'success', 'warning', 'error', 'info',
  'neutral', 'destructive', 'positive',
  // バリアント修飾子
  'solid', 'outline', 'ghost', 'subtle',
  // 状態・レイアウト修飾子
  'active', 'disabled', 'loading', 'checked', 'selected', 'open', 'closed',
  'fullWidth', 'full-width', 'inline', 'vertical', 'horizontal',
]);

// Anatomy（構成要素）を SCSS から抽出する。
// - 旧式グローバルクラス（.wim-<kebab>__<part>）があればそれを優先（style: 'global'）
// - CSS Modules（*.module.scss）は .root と共通修飾子を除いたユニークなクラス名を
//   構成要素として抽出する（style: 'module'。クラス名はビルド時にハッシュ化される）
// 返り値: { style: 'global' | 'module', parts: string[] }
function extractAnatomy(rawScss, componentName, isModule) {
  const scssContent = stripScssComments(rawScss);
  const kebabName = componentName.replace(/([a-z0-9])([A-Z])/g, '$1-$2').toLowerCase();
  const anatomyRegex = new RegExp(`\\.wim-${kebabName}__([\\w-]+)`, 'g');
  const legacy = [];
  let match;
  while ((match = anatomyRegex.exec(scssContent)) !== null) {
    if (!legacy.includes(match[1])) legacy.push(match[1]);
  }
  if (legacy.length > 0 || !isModule) {
    return { style: 'global', parts: legacy.sort() };
  }

  const parts = new Set();
  for (const m of scssContent.matchAll(/(?<![\w-])\.(-?[a-zA-Z_][\w-]*)/g)) {
    const cls = m[1];
    if (ANATOMY_MODIFIER_CLASSES.has(cls)) continue;
    if (cls.startsWith('wim-')) continue; // :global(.wim-*) の安定オーバーライドポイント
    // padding-lg / radius-sm のような「プロパティ-サイズ値」合成修飾子を除外
    if (/^[a-z]+-(?:none|xs|sm|md|lg|xl)$/.test(cls)) continue;
    parts.add(cls);
  }
  return { style: 'module', parts: [...parts].sort() };
}

function md5(content) {
  return crypto.createHash('md5').update(content).digest('hex');
}

function loadCache(cacheFile) {
  try {
    const raw = JSON.parse(fs.readFileSync(cacheFile, 'utf8'));
    return raw.version === CACHE_VERSION ? (raw.entries ?? {}) : {};
  } catch {
    return {};
  }
}

function saveCache(cacheFile, entries) {
  fs.writeFileSync(
    cacheFile,
    JSON.stringify({ version: CACHE_VERSION, entries }, null, 2),
  );
}

/**
 * Parse a single component file and return the processed entries.
 * Returns null if the file cannot be read.
 */
function processComponent(rootDir, componentRelPath) {
  const componentPath = path.resolve(rootDir, componentRelPath);
  const componentName = path.basename(componentPath, '.tsx');
  const componentDir = path.dirname(componentPath);

  const effectiveScss = resolveScssPath(componentDir, componentName);

  let tokens = [];
  let anatomy = { style: 'global', parts: [] };
  let scssContent = '';
  if (effectiveScss) {
    scssContent = fs.readFileSync(effectiveScss, 'utf8');
    tokens = extractTokens(scssContent);
    anatomy = extractAnatomy(scssContent, componentName, effectiveScss.endsWith('.module.scss'));
  }

  let tsxContent;
  try {
    tsxContent = fs.readFileSync(componentPath, 'utf8');
  } catch {
    return null;
  }

  const contentHash = md5(tsxContent + scssContent);

  let parsedComponents;
  try {
    const docgen = parse(unwrapDocOnlyTypeWrappers(tsxContent), {
      filename: componentPath,
      resolver: createResolver(),
    });
    const found = Array.isArray(docgen) ? docgen : [docgen];
    parsedComponents = toDocgenEntries(found, componentName, tokens, anatomy, tsxContent);
  } catch {
    parsedComponents = [{ name: componentName, tokens, anatomy: anatomy.parts, anatomyStyle: anatomy.style, props: {}, ...partsOf(tsxContent) }];
  }

  return { contentHash, componentName, parsedComponents };
}

export async function generateDocgenData() {
  const rootDir = path.resolve(__dirname, '..');
  const dataDir = path.resolve(rootDir, 'src/data');
  const cacheFile = path.join(dataDir, '.docgen-cache.json');

  // _internal も対象に含める（BaseListItem.mdx など内部アーキテクチャの
  // ドキュメントページが Docgen を参照するため。カテゴリ名は "_internal" になる）
  const components = await glob('src/components/**/[A-Z]*.tsx', {
    cwd: rootDir,
    ignore: ['src/components/**/*.test.tsx'],
  });

  const cache = loadCache(cacheFile);
  let cacheUpdated = false;

  const categorizedData = {};
  const indexData = {};

  for (const componentRelPath of components) {
    // glob / path.relative が OS 依存の区切りを返すことがあるため POSIX に揃える
    const normalizedRel = componentRelPath.replace(/\\/g, '/');
    const componentName = path.basename(normalizedRel, '.tsx');
    const pathParts = normalizedRel.split('/');
    const category = pathParts[2];

    if (!categorizedData[category]) categorizedData[category] = {};

    const cached = cache[normalizedRel];

    // Fast path: hash files first to decide whether parsing is needed
    const componentPath = path.resolve(rootDir, normalizedRel);
    const componentDir = path.dirname(componentPath);
    const effectiveScss = resolveScssPath(componentDir, componentName);

    let tsxContent = '';
    let scssContent = '';
    try {
      tsxContent = fs.readFileSync(componentPath, 'utf8');
    } catch {
      continue;
    }
    if (effectiveScss) scssContent = fs.readFileSync(effectiveScss, 'utf8');

    const contentHash = md5(tsxContent + scssContent);

    if (cached && cached.contentHash === contentHash) {
      // Cache hit — reuse stored parsed result
      for (const entry of cached.parsedComponents) {
        indexData[entry.name] = category;
        categorizedData[category][entry.name] = entry;
      }
      indexData[componentName] = category;
      continue;
    }

    // Cache miss — parse and store result
    let tokens = [];
    let anatomy = { style: 'global', parts: [] };
    if (effectiveScss) {
      tokens = extractTokens(scssContent);
      anatomy = extractAnatomy(scssContent, componentName, effectiveScss.endsWith('.module.scss'));
    }

    let parsedComponents;
    try {
      const docgen = parse(unwrapDocOnlyTypeWrappers(tsxContent), {
        filename: componentPath,
        resolver: createResolver(),
      });
      const found = Array.isArray(docgen) ? docgen : [docgen];
      parsedComponents = toDocgenEntries(found, componentName, tokens, anatomy, tsxContent);
    } catch {
      parsedComponents = [{ name: componentName, tokens, anatomy: anatomy.parts, anatomyStyle: anatomy.style, props: {}, ...partsOf(tsxContent) }];
    }

    cache[normalizedRel] = { contentHash, parsedComponents };
    cacheUpdated = true;

    for (const entry of parsedComponents) {
      indexData[entry.name] = category;
      categorizedData[category][entry.name] = entry;
    }
    indexData[componentName] = category;
  }

  // Persist cache if anything changed
  if (cacheUpdated) saveCache(cacheFile, cache);

  // Write index
  fs.writeFileSync(
    path.join(dataDir, 'docgen_index.json'),
    JSON.stringify(indexData, null, 2),
  );

  // Write per-category files (skip if content unchanged)
  const existingFiles = fs
    .readdirSync(dataDir)
    .filter(f => f.startsWith('docgen_') && f.endsWith('.json') && f !== 'docgen_index.json');
  const currentCategories = Object.keys(categorizedData);

  // カテゴリ横断の継承解決用に全エントリの lookup を作る
  const lookup = {};
  for (const category of currentCategories) Object.assign(lookup, categorizedData[category]);

  for (const category of currentCategories) {
    const targetFile = path.join(dataDir, `docgen_${category}.json`);
    const content = JSON.stringify(applyCrossFileProps(categorizedData[category], lookup), null, 2);
    if (fs.existsSync(targetFile) && fs.readFileSync(targetFile, 'utf-8') === content) continue;
    fs.writeFileSync(targetFile, content);
  }

  // Cleanup obsolete files
  for (const file of existingFiles) {
    const m = file.match(/docgen_(.+)\.json/);
    if (m && !currentCategories.includes(m[1])) {
      fs.unlinkSync(path.join(dataDir, file));
    }
  }

  // Remove legacy monolithic file
  const oldFile = path.join(dataDir, 'docgen.json');
  if (fs.existsSync(oldFile)) fs.unlinkSync(oldFile);

  const hitCount = components.length - Object.values(cache).filter(
    (_, i) => i < components.length
  ).length;
  console.log(
    `[docgen-plugin] done — ${cacheUpdated ? 'cache updated' : 'all from cache'}`,
  );
}

// In-memory store for surgical HMR updates
let _categorizedData = null;
let _indexData = null;

/**
 * Re-process only the single changed component and update the affected
 * category file without touching anything else.
 */
async function handleHotFile(file) {
  const rootDir = path.resolve(__dirname, '..');
  const dataDir = path.resolve(rootDir, 'src/data');
  const cacheFile = path.join(dataDir, '.docgen-cache.json');

  const rel = path.relative(rootDir, file).replace(/\\/g, '/');
  // Derive category from the changed file path
  const match = rel.match(/^src\/components\/([^/]+)\//);
  if (!match) return;
  const category = match[1];

  // Find the component TSX for this file (might be the .scss sibling)
  const compDir = path.dirname(file);
  const tsxFiles = fs.readdirSync(compDir).filter(
    f => /^[A-Z]/.test(f) && f.endsWith('.tsx') && !f.endsWith('.test.tsx'),
  );

  const cache = loadCache(cacheFile);

  for (const tsxFile of tsxFiles) {
    const componentPath = path.join(compDir, tsxFile);
    const componentRelPath = path
      .relative(rootDir, componentPath)
      .replace(/\\/g, '/');
    const componentName = path.basename(tsxFile, '.tsx');

    const effectiveScss = resolveScssPath(compDir, componentName);

    let tsxContent = '';
    let scssContent = '';
    try { tsxContent = fs.readFileSync(componentPath, 'utf8'); } catch { continue; }
    if (effectiveScss) scssContent = fs.readFileSync(effectiveScss, 'utf8');

    const contentHash = md5(tsxContent + scssContent);
    const cached = cache[componentRelPath];
    if (cached && cached.contentHash === contentHash) continue; // truly unchanged

    let tokens = [];
    let anatomy = { style: 'global', parts: [] };
    if (effectiveScss) {
      tokens = extractTokens(scssContent);
      anatomy = extractAnatomy(scssContent, componentName, effectiveScss.endsWith('.module.scss'));
    }

    let parsedComponents;
    try {
      const docgen = parse(unwrapDocOnlyTypeWrappers(tsxContent), {
        filename: componentPath,
        resolver: createResolver(),
      });
      const found = Array.isArray(docgen) ? docgen : [docgen];
      parsedComponents = toDocgenEntries(found, componentName, tokens, anatomy, tsxContent);
    } catch {
      parsedComponents = [{ name: componentName, tokens, anatomy: anatomy.parts, anatomyStyle: anatomy.style, props: {}, ...partsOf(tsxContent) }];
    }

    cache[componentRelPath] = { contentHash, parsedComponents };
    saveCache(cacheFile, cache);

    // Reload the full category from cache and rewrite only that file.
    // Normalize Windows backslashes so cache keys always match the category regex.
    const allForCategory = {};
    for (const [rawPath, entry] of Object.entries(cache)) {
      const relPath = rawPath.replace(/\\/g, '/');
      const m = relPath.match(/^src\/components\/([^/]+)\//);
      if (m && m[1] === category) {
        for (const comp of entry.parsedComponents) {
          allForCategory[comp.name] = comp;
        }
      }
    }

    const lookup = {};
    for (const cached of Object.values(cache)) {
      for (const comp of cached.parsedComponents) lookup[comp.name] = comp;
    }

    const targetFile = path.join(dataDir, `docgen_${category}.json`);
    const content = JSON.stringify(applyCrossFileProps(allForCategory, lookup), null, 2);
    const existing = fs.existsSync(targetFile) ? fs.readFileSync(targetFile, 'utf-8') : '';
    if (existing !== content) {
      fs.writeFileSync(targetFile, content);
      console.log(`[docgen-plugin] HMR updated: docgen_${category}.json`);
    }
  }
}

/**
 * 公開している hooks の一覧（T380）を `src/data/docgen-hooks.json` に書く。
 * `docs/Hooks.mdx` の `HookDoc` が、シグネチャと例（JSDoc の `@example`）をここから描く ──
 * MDX に手で写すと JSDoc とずれるため。
 *
 * `generateDocgenData()` には入れない: 型チェッカーを立てるので数秒かかり、`generateDocgenData()` は
 * `check:prop-api` などのガードからも毎回呼ばれる。Storybook の起動（`buildStart`）でだけ作る。
 * 名前を `docgen_` で始めないのは、カテゴリの JSON の掃除（上の Cleanup obsolete files）に消されないため。
 */
export async function generateHooksDocgen() {
  const rootDir = path.resolve(__dirname, '..');
  const { publicHooks } = await import('./lib/public-hooks.js');
  const hooks = await publicHooks(rootDir);
  const targetFile = path.join(rootDir, 'src/data/docgen-hooks.json');
  const content = JSON.stringify(
    Object.fromEntries(hooks.map((h) => [h.name, { importPath: h.importPath, signature: h.signature, example: h.example }])),
    null,
    2,
  );
  if (fs.existsSync(targetFile) && fs.readFileSync(targetFile, 'utf-8') === content) return;
  fs.writeFileSync(targetFile, content);
}

/**
 * 部品ごとの「アクセシビリティを、どこまで確かめてあるか」の材料（T400）を `src/data/docgen-a11y.json` に書く。
 * 部品ページの「確かめたこと」の表（`Docgen` の test の節）と一覧ページが読む。実機の読み上げの記録は
 * 人が書く正本（`src/data/a11y-screen-reader.json`）を、ページが直接読むので、ここには入れない。
 */
export async function generateA11yDocgen() {
  const rootDir = path.resolve(__dirname, '..');
  const { collectA11yStatus } = await import('./lib/a11y-status.js');
  const targetFile = path.join(rootDir, 'src/data/docgen-a11y.json');
  const content = JSON.stringify(collectA11yStatus(rootDir), null, 2);
  if (fs.existsSync(targetFile) && fs.readFileSync(targetFile, 'utf-8') === content) return;
  fs.writeFileSync(targetFile, content);
}

/**
 * Vite プラグイン
 */
export default function docgenPlugin() {
  return {
    name: 'docgen-plugin',
    async buildStart() {
      await generateDocgenData();
      await generateHooksDocgen();
      await generateA11yDocgen();
    },
    async handleHotUpdate({ file }) {
      if (file.includes('src/components') && (file.endsWith('.tsx') || file.endsWith('.scss'))) {
        await handleHotFile(file);
      }
    },
  };
}
