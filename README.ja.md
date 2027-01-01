# wimui

**日本語** · [English](./README.md)

[![npm version](https://img.shields.io/npm/v/wimui.svg)](https://www.npmjs.com/package/wimui) [![license](https://img.shields.io/npm/l/wimui.svg)](./LICENSE)

React コンポーネントライブラリ。200+ のコンポーネントを収録し、デザイントークン・ダークモード・多言語化（en / ja / pt＝ポルトガル語・ブラジル）・WAI-ARIA 準拠のアクセシビリティを備えています。

- ドキュメント（Storybook）: https://takeshisakuma.github.io/wimui/
- 動作要件: Node.js >= 22.12 / **React 19**（`react` / `react-dom`）/ 書字方向は **LTR のみ**（en / ja / pt）

## スコープ（Core / optional）

npm パッケージは **`wimui` 一つ**です（パッケージを分割したモノレポではありません）。利用範囲だけを次のように分けて考えます。**まず Core**、必要になったときだけ optional サブパスを使います。

| スコープ | import | 追加 peer |
|---|---|---|
| **Core** | `wimui` / `wimui/form` / `wimui/layout` など | 不要（React 19 のみ） |
| Optional — Charts | `wimui/charts` | `recharts` |
| Optional — Peer コンポーネント | コンポーネント別の専用サブパス（例: `wimui/ai/markdown-renderer`, `wimui/data-display/qr-code`） | そのコンポーネントの peer（下表） |
| Optional — RHF | `wimui/rhf` | `react-hook-form` + `zod` 4（+ resolvers） |

**なぜサブパスに分かれているか:** optional のコンポーネントは重い peer（recharts 等）を引き込みます。ルート `wimui` からそれらを export しないことで、Core だけのアプリが peer を入れなくても型解決・バンドル解析で巻き込まれにくくなります。使う機能のサブパスだけを import し、その peer だけを入れてください。

```tsx
// ✅
import { Button } from "wimui";
import { BarChart } from "wimui/charts";

// ❌ ルートに無い（型エラー / 解決できない）
// import { BarChart } from "wimui";
```

カテゴリバレル **`wimui/data-display` と `wimui/ai` は peer-free** です（import しても optional peer を引き込まない）。peer 依存コンポーネントは、必要 peer が名前で分かる**コンポーネント別の専用サブパス**に分離しています（例: `wimui/data-display/markdown` → `react-markdown`）。これは「deep path を作らない」方針の**意図的な例外**で、フォルダ名の機械的公開ではなく peer 分離のために curated した境界です。下表参照。

## サポート行列（peer）

公開 peer の版レンジです。これより広い版はサポート対象外です。

| パッケージ | サポート | peer レンジ | 備考 |
|---|---|---|---|
| `react` / `react-dom` | **19** | `^19.0.0` | 開発・テスト・公開型は React 19。React 18 は非対応 |
| `zod`（`wimui/rhf` 利用時） | **4** | `^4.0.0` | 開発・テストは zod 4。zod 3 は非対応 |
| `@hookform/resolvers` | **5.1+ / 6 / 7** | `^5.1.0 \|\| ^6.0.0 \|\| ^7.0.0` | `wimui/rhf` 利用時 |
| `react-hook-form` | **7.55+** | `^7.55.0` | `wimui/rhf` 利用時のみ |

Core（ルート `wimui`）に zod / RHF は不要です。charts 等の optional peer は下表を参照。

## インストール

```bash
npm install wimui
# peer（React 19）:
npm install react@^19 react-dom@^19
```

optional 機能は対応する peer が必要（「オプショナルな peerDependencies」参照）。例: `wimui/charts` を使うなら `npm install recharts`。

`i18next` / `react-i18next` などの i18n ライブラリは不要です。翻訳リソースを内蔵し、特定の i18n ライブラリに依存しません（後述の「多言語化」を参照）。

## クイックスタート

アプリのエントリポイントでスタイルを一度だけ読み込みます。必須 CSS は
`styles.css` の 1 本（トークン + コンポーネント）です。`reset.css` は任意です。

**Core から始める** — 追加 peer なし。ほとんどの UI はルートから import できます。

```tsx
import "wimui/styles.css"; // 必須: :root の --wim-* + 全コンポーネントのスタイル
import "wimui/reset.css";  // 任意: 意見の強いリセット/base 要素スタイル

import { Button } from "wimui";

export const App = () => <Button>保存</Button>;
```

- `styles.css` は必須です（デザイントークンとコンポーネント CSS を同梱）。
- `reset.css` は任意です。`button` / `a` / `ul` / `table` などを、ページ全体でリセットします。
  部品には要りません。部品の中の要素は、`styles.css` が整えます。
- `reset.css` を読まないときは、ページ自身の書体と色をアプリで決めてください（例:
  `body { color: var(--wim-color-text-primary); background: var(--wim-color-surface-app); }`）。
  部品の書体は、そこから引き継がれます。
- ほかの reset を使うときは、`reset` 層に入れて読みます。層の外の CSS は、部品の見た目に必ず勝つためです。

```css
@layer reset, base, component, utilities;
@import "modern-normalize/modern-normalize.css" layer(reset);
```

i18next の初期化は不要です。テーマ・密度・ロケールをまとめて扱うなら `WimProvider` を推奨します（後述）。

## AI エージェントと使う

パッケージには、コードを書くエージェント向けの文書が入っています。`dist/llms.txt`（設定・組み立ての規則・全部品の一覧）と、部品ごとの `dist/llms/` です。入れた版の文書を引く MCP サーバー `wimui-mcp` も入っています。エージェントの MCP の設定に、次を足します。

```json
{
  "mcpServers": {
    "wimui": {
      "command": "node",
      "args": ["node_modules/wimui/bin/wimui-mcp.mjs"]
    }
  }
}
```

手元だけで動き、外には何も送りません。

## フォント（任意・非同梱）

**パッケージにフォントのバイナリは含まれません**（`files: ["dist"]`）。`styles.css` もフォント配信元へリクエストしません。タイポグラフィのトークンは「推奨ファミリーを先頭に置き、以降はシステムフォントへフォールバック」する形です。

| トークン | スタック |
|---|---|
| `--wim-font-family-default` / `-en` / `-pt` | `"Noto Sans"` → Segoe UI → Roboto → Helvetica Neue → Arial |
| `--wim-font-family-ja` | `"Noto Sans JP"` → 游ゴシック体 → ヒラギノ角ゴ ProN → メイリオ |
| `--wim-font-family-mono` | `"Noto Sans Mono"` → Cascadia Code → Fira Code → Consolas → Monaco → Menlo |

したがって何もしなければ利用者の環境のフォントで表示され、動作に支障はありません。ドキュメントサイトと同じ見た目を再現したい場合は、フォントを自分で読み込んでください（トークンは既にそのファミリー名を指しているので、他の変更は不要です）。

```bash
npm install @fontsource/noto-sans @fontsource/noto-sans-mono
# 日本語を表示する場合のみ:
npm install @fontsource/noto-sans-jp
```

```tsx
// wimui/styles.css と同じエントリポイントで、その前に読み込む
import "@fontsource/noto-sans/latin-400.css";
import "@fontsource/noto-sans/latin-500.css";
import "@fontsource/noto-sans/latin-700.css";
import "@fontsource/noto-sans-mono/latin-400.css";
// 日本語:
import "@fontsource/noto-sans-jp/japanese-400.css";

import "wimui/styles.css";
```

コンポーネントが使うウェイトは 400 / 500 / 700 です。中欧・東欧の文字が必要なら `latin-ext-*` を追加してください（ポルトガル語の ã ç õ は `latin` に含まれます）。読み込み方法は問いません（自前ホストの `@font-face`、フォント配信サービス、`next/font` など）。トークンは `Noto Sans` / `Noto Sans JP` / `Noto Sans Mono` というファミリー名が解決できれば足ります。まったく別のフォントを使う場合は、トークン自体を上書きしてください（「デザイントークン」節を参照）。

### よく使う公開型・API

```tsx
import {
  WimProvider,
  useWim,
  setWimTheme,
  setWimDensity,
  setWimLocale,
  type WimDensity,
  type WimColor,
  type WimColorKey,
} from "wimui";
// トークン型だけ欲しい場合は `wimui/tokens` からも可
```

| API / 型 | 用途 |
|---|---|
| `WimProvider` / `useWim` | `theme` / `density` / `locale` を React から設定 |
| `setWimTheme` / `setWimDensity` / `setWimLocale` | 属性・ロケールの命令型 API |
| `WimDensity` | `"comfortable" \| "compact"` |
| `WimColor` / `WimColorKey` | 色 prop・トークンキー（公開 role。`--wim-comp-*` は含まない） |

**Optional が必要なときだけ** — `wimui/charts` / peer コンポーネントの専用サブパス / `wimui/rhf` から import し、下表の peer を入れます。

```tsx
import { BarChart } from "wimui/charts";
import { Markdown } from "wimui/data-display/markdown";
import { StreamingText } from "wimui/ai/streaming-text";
import { FormField } from "wimui/rhf";
```

```bash
# 例: チャートを使う場合
npm install recharts
```

> `<script>` タグで読み込む UMD 版（`dist/wimui.umd.js` + `dist/wimui.umd.css`）は、
> 必須の styles（トークン + コンポーネント）と reset を 1 ファイルに同梱しています。

## アイコン

アイコンの指定方法は2通りあります。

**1. コンポーネントを直接渡す（推奨・tree-shaking が効く）**

```tsx
import { Button, Icon, CheckIcon } from "wimui";

<Button icon={<Icon component={CheckIcon} />}>保存</Button>;
<Icon component={CheckIcon} size="sm" />;
```

**2. 文字列で指定する**

`icon="CheckIcon"` のような文字列ベースの指定を使う場合は、エントリポイントで一度だけアイコンを登録してください（未登録のまま文字列指定すると開発時に警告が出ます）。

```tsx
import "wimui/icons"; // 全アイコン（約 30KB minify / 5KB gzip）を登録

<Button icon="CheckIcon">保存</Button>
```

文字列指定を使わなければ `wimui/icons` の読み込みは不要で、アイコンはバンドルに含まれません。

アイコンセットは大部分が [Feather](https://github.com/feathericons/feather)（MIT）と [Lucide](https://github.com/lucide-icons/lucide)（ISC）に由来し、パッケージに同梱される [`NOTICE`](./NOTICE) に表示しています。出所は自己申告ではなく、[Iconify](https://github.com/iconify/icon-sets) の 236 セット・328,420 個とパスデータで照合して確かめており、アイコンの追加・変更で `NOTICE` の記述とずれると `npm run check:icons:provenance` がビルドを止めます。

## 多言語化（i18n）

セットアップなしで英語表示で動作します（コンポーネントが使用する翻訳キーのみを en / ja / pt で内蔵）。**i18next / react-i18next などの依存は不要**です。表示言語を切り替えるには:

```tsx
import { setWimLocale, getWimLocale } from "wimui";

setWimLocale("ja"); // "en" | "ja" | "pt"
getWimLocale();     // 現在のロケール（例: "ja"）
```

アプリ自体が i18next などで言語を管理している場合は、言語切替時に `setWimLocale` を呼んで同期してください。wimui は特定の i18n ライブラリに依存しないため、任意の仕組みと組み合わせられます。

```ts
// 例: アプリの i18next と同期する
i18n.on("languageChanged", (lng) => setWimLocale(lng));
```

**書字方向**: 公式サポートは LTR（en / ja / pt）のみです。RTL（アラビア語・ヘブライ語など）および論理プロパティへの全面移行は **対応予定なし** です（詳細は `IMPROVEMENTS.md`「対象外」）。

## ダークモード

推奨は `WimProvider` です。内部では `<html>` の `data-theme` を書き込みます（属性名・載せる先は公開契約のまま）。未指定（`system`）の場合は OS の `prefers-color-scheme` に追従します。

```tsx
import { WimProvider } from "wimui";

<WimProvider theme="dark" density="compact" locale="ja">
  <App />
</WimProvider>
```

属性を直接書くこともできます（`ThemeToggle` / `setWimTheme` も同じ契約）。

```html
<html data-theme="dark">  <!-- ダーク固定 -->
<html data-theme="light"> <!-- ライト固定 -->
<html>                    <!-- OS 設定に追従 -->
```

`ThemeToggle` と `WimProvider` の両方で同じ document テーマを動かす場合は、状態を親に持ち上げてトグル側は `applyToDocument={false}` にしてください。

## ブランド色（primary）の差し替え

公開 role トークンを CSS で上書きします。`wimui/styles.css` の**あと**に読み込んでください。触るのは role 層だけです（`--wim-comp-*` や palette 生色は触らない）。

多くの派生（`primary-hover` / `primary-active` / `primary-muted` / `primary-soft` 等）は `primary` / `primary-rgb` から計算されるため、**まずはこの2つ + コントラスト用の `text-on-primary`** で足ります。

```css
/* app.css — import "wimui/styles.css" の後 */
:root {
  --wim-color-primary: #0b6e4f;
  --wim-color-primary-rgb: 11, 110, 79; /* rgba(var(--wim-color-primary-rgb), a) 用。カンマ区切り */
  --wim-color-text-on-primary: #ffffff;
}

/* ダークで別色にしたいときだけ */
[data-theme="dark"] {
  --wim-color-primary: #3dd68c;
  --wim-color-primary-rgb: 61, 214, 140;
  --wim-color-text-on-primary: #06281a;
}
```

- `primary-rgb` は `rgb(...)` で包まない（`11, 110, 79` の形）。
- ダークの塗り面などで `primary-fill` を独自にしている場合は、必要ならそれも上書きする。
- トークン一覧は Storybook **Token → Colors** / `docs/design/color.md` を参照。

## UI 密度（Density）

コントロールの高さ・余白をグローバルに切り替えます。レイアウト用の `--wim-spacing-*` は変えず、`--wim-height-*` や `--wim-control-padding-*`、テーブルセル余白などが追従します。属性名は `data-density`（公開契約）。`WimProvider` の `density` か `setWimDensity` で設定します。

```ts
import { setWimDensity, getWimDensity } from "wimui";

setWimDensity("compact");     // ダッシュボード向け（documentElement）
setWimDensity("comfortable"); // デフォルト
getWimDensity();              // "comfortable" | "compact"
```

```html
<html data-density="compact">
```

Storybook ではツールバーの **Density**、または Token → Density / Theme で確認できます。

## バンドルサイズと import 方法

ルートからの named import で未使用コンポーネントはバンドルに含まれません（`sideEffects` 設定済み）。カテゴリ別のサブパスも利用できます。

<!-- code-example: skip — 同じ名前を 2 つの経路から import する「どちらでも書ける」の例示。1 ファイルとしては重複識別子になるのが正しい -->

```tsx
import { Button } from "wimui";      // tree-shaking が効く（推奨）
import { Button } from "wimui/form"; // カテゴリ別サブパス
```

カテゴリ: `layout` / `form` / `feedback` / `navigation` / `data-display` / `overlay` / `typography` / `media` / `charts` / `ai` / `tokens` / `rhf`

**deep path は非公開です。** `wimui/form/Button` のようなコンポーネント単位パスは `exports` に含まれません（フォルダ名を利用者契約にしないため）。

### 公開 API サーフェス（凍結）

`package.json` の `exports` とバレルの named export は公開契約です。`npm run check:api` が両方を `api-snapshot.json` に対して検証します。

| 層 | 例 | 注意 |
|---|---|---|
| ルート / カテゴリバレル | `wimui`, `wimui/form`, `wimui/rhf` | 公開。シンボル増減はスナップショット更新が必要 |
| CSS / locales | `wimui/styles.css`, `wimui/locales/*` | テーマ・i18n 契約どおり |
| 非公開 | `wimui/form/Button`、`_internal` 等 | `exports` に無いため import 不可 |

意図的な API 変更時のみ `npm run check:api:update` でスナップショットを更新してコミットしてください。

> **optional peer 依存コンポーネントはルート `wimui` から export されません。** クイックスタートの subpath 例と下表を参照してください。

## オプショナルな peerDependencies

以下のコンポーネントを使う場合のみ、対応するサブパスから import し、peer を追加してください。使わない場合は不要です。

peer 依存コンポーネントは**コンポーネント別の専用サブパス**を持ち、名前で必要 peer が分かります。カテゴリバレル（`wimui/form` / `wimui/data-display` / `wimui/ai`）は peer-free です。

| コンポーネント | import | 必要なパッケージ |
|---|---|---|
| RichTextEditor | `wimui/form/rich-text-editor` | `@tiptap/core` `@tiptap/pm` `@tiptap/react` `@tiptap/starter-kit` `@tiptap/extensions` `@tiptap/extension-image` `@tiptap/markdown` (`^3.7`) `marked` (`^17`) |
| AreaChart, BarChart 等 | `wimui/charts` | `recharts` |
| Markdown | `wimui/data-display/markdown` | `react-markdown` `remark-gfm` |
| QRCode | `wimui/data-display/qr-code` | `qrcode.react` |
| NodeGraph | `wimui/data-display/node-graph` | `@xyflow/react`（`^13`） |
| ScheduleView | `wimui/data-display/schedule-view` | `@fullcalendar/react`（`7.2.0` ちょうど） `temporal-polyfill`（`^1.0.7`）。FullCalendar が要る CSS は wimui/styles.css に入っていて、そのクラス名は FullCalendar の版ごとに変わるので、ほかの版ではレイアウトが崩れます。CommonJS で読むには Node.js 22.12 以上が要ります |
| JsonDiffViewer | `wimui/data-display/json-diff-viewer` | `diff` |
| StreamingText | `wimui/ai/streaming-text` | `react-markdown` `remark-gfm` |
| MarkdownRenderer | `wimui/ai/markdown-renderer` | `react-markdown` `remark-gfm` |
| CodeDiffViewer | `wimui/ai/code-diff-viewer` | `diff` |
| InteractiveGraph | `wimui/ai/interactive-graph` | `@xyflow/react`（`^13`） |
| Audio（`showMetadata` 時のみ） | `wimui` または `wimui/media` | `music-metadata` |
| FormField / zodResolver | `wimui/rhf` | `react-hook-form` `^7.55` / `@hookform/resolvers` `^5.1 \|\| ^6 \|\| ^7` / `zod` `^4` |

正本マップ: `src/data/peer-imports.json`（CI の `check:imports` もこれを参照）。Audio の metadata peer は optional 動的 import のためルートにも居ます。

## Form 値・エラー契約

コア form コンポーネントの公開契約です（RHF 利用時も同じ）。

| 項目 | 契約 |
|---|---|
| クリア可能スカラー（ClearedValue） | 制御時の空は **`null`**。`undefined` は「非制御 / prop 未指定」のみ |
| 例: `DatePicker` | `value?: Date \| null` / `onChange?: (date: Date \| null) => void` |
| `error`（メッセージ付き） | `Input` / `Select` / `DatePicker` / `Textarea` など → `error?: string` |
| `error`（葉トグル） | `Checkbox` / `Switch` / `Radio` → `error?: boolean`（見た目用） |

文字列フィールドの UI 空は多くの場合 `""` です。DatePicker のようなクリア可能スカラーを `""` や `undefined` で「クリア済み」としないでください。

## Form 連携（react-hook-form / zod）

コアの form コンポーネントはフレームワーク非依存のままです。RHF とつなぐ場合は optional エントリ `wimui/rhf` を使います。上表の ClearedValue / `error` 分岐に合わせ、`FormField` は `error`（string）と `invalid`（boolean）の両方を渡します。

```bash
npm i react-hook-form@^7.55 @hookform/resolvers@^5.1 zod@^4
```

```tsx
import { useForm } from "react-hook-form";
import { z } from "zod";
import { Input, Select, Checkbox, DatePicker } from "wimui";
import { FormField, valueFieldProps, checkedFieldProps, zodResolver } from "wimui/rhf";

const schema = z.object({
  email: z.string().email(),
  role: z.string().min(1),
  accept: z.boolean().refine(Boolean),
  due: z.date().nullable(),
});

function Example() {
  const { control, handleSubmit } = useForm({
    resolver: zodResolver(schema),
    defaultValues: { email: "", role: "", accept: false, due: null },
  });

  return (
    <form onSubmit={handleSubmit(console.log)}>
      <FormField
        control={control}
        name="email"
        render={({ field, error }) => <Input {...field} label="Email" error={error} />}
      />
      <FormField
        control={control}
        name="role"
        render={({ field, error }) => (
          <Select {...valueFieldProps(field)} label="Role" error={error} options={[]} />
        )}
      />
      <FormField
        control={control}
        name="due"
        render={({ field, error }) => (
          <DatePicker {...valueFieldProps(field)} label="Due" error={error} />
        )}
      />
      <FormField
        control={control}
        name="accept"
        render={({ field, invalid }) => (
          <Checkbox {...checkedFieldProps(field)} error={invalid}>
            Accept
          </Checkbox>
        )}
      />
    </form>
  );
}
```

- ネイティブ寄りの入力（`Input` / `Textarea` 等）: `{...field}` をそのまま渡す
- 値コールバック型（`Select` / `DatePicker` / `RadioGroup` 等）: `valueFieldProps(field)`（クリアは `null`）
- `checked` 型（`Checkbox` / `Switch`）: `checkedFieldProps(field)` + `error={invalid}`（`error?: boolean`）

Storybook: **Patterns → Form → React Hook Form**

## Next.js App Router（RSC）対応

ビルド成果物の各モジュール先頭には `"use client"` ディレクティブが自動付与されています。App Router のサーバーコンポーネントから追加のラップなしで直接 import できます（各コンポーネントは client boundary として扱われます）。

例外として `wimui/tokens` は型定義のみのモジュールのため `"use client"` を持たず、サーバーコンポーネントからも参照できます。

## リリースについて

npm への公開は [changesets](https://github.com/changesets/changesets) + GitHub Actions で行います。`npm run changeset` で changeset を追加し、自動生成される「Version Packages」PR をマージすると publish されます（provenance 付き）。詳細は [`RELEASING.md`](./RELEASING.md) を参照。

---

## 開発

### 開発サーバー

```
npm run dev         # Vite 開発サーバー（アイコン生成・i18n bundle を含む）
npm run storybook   # Storybook（ドキュメント・コンポーネント確認）
```

### コンポーネント雛形

```
npm run scaffold -- <Name> <category> [categoryId]
# 例: npm run scaffold -- MyInput form basic-inputs
```

`src/components/<category>/<Name>/` と `stories/<category>/<Name>/` のボイラープレートを生成します。続けて `src/<category>.ts` への export 追加、翻訳キー、MDX 記述が必要です（詳細は `AGENTS.md` / `docs/rules/new-component.md`）。

### パッケージバージョン確認

```
npm outdated
```

## 品質チェック

### SCSS

```
npm run stylelint       # src・storiesフォルダ内のCSS/SCSSの品質確認
npm run stylelint:fix   # src・storiesフォルダ内のCSS/SCSSを自動修正
```

### JavaScript / TypeScript

```
npm run lint            # src・stories 内の JS/TS/MDX の品質確認（警告ゼロが必須）
npm run lint:fix        # src・stories 内の JS/TS/MDX を自動修正
```

### 単体テスト

```
npm run test            # コンポーネント単体テスト (*.test.tsx) を実行
```

### テストカバレッジ

```
npm run test:coverage   # カバレッジ測定（行・分岐・関数・文いずれも 80% 未満で失敗）＋ coverage/ に HTML レポート
```

### 未テストコンポーネント

```
npm run test:check      # 未テストコンポーネントのリスト (stories/missing_tests.txt) を更新
npm run test:report     # カバレッジ測定と未テストチェックを同時に実行
```

### VRT (Visual Regression Testing)

事前に Storybook の静的ビルドが必要です（`storybook-static/` は gitignore）。

```
npm run build-storybook                                 # 初回・ストーリー変更後に必須
npm run test:vrt                                        # ビジュアルリグレッションのみ（vrt/vrt.spec.ts）
npm run test:e2e                                        # キーボード・フォーカス・配置の e2e（vrt/e2e.spec.ts と vrt/*.e2e.spec.ts）
npm run test:vrt:update                                 # スナップショットを更新
npm run test:vrt:report                                 # 差分をスライダー形式で確認
$env:FILTER='Calendar'; npm run test:vrt:update         # Calendarのスナップショットのみ更新
```

> CI の Playwright のワークフローは、種類ごとに 1 つずつ spec を実行します: `vrt/vrt.spec.ts`（Visual Regression Test）、`vrt/a11y.spec.ts`（Accessibility）、e2e の spec（E2E）。a11y をローカルで流すには `npx playwright test vrt/a11y.spec.ts` を使います。
> Playwright のバージョンを更新した後は `npx playwright install` でブラウザを再取得してください。

#### 環境変数

```
$env:THEME='light'                               # ライトモードのみ実行
$env:THEME='dark'                                # ダークモードのみ実行
$env:FILTER='Button'                             # Buttonコンポーネントのみ実行
$env:THEME='light'; $env:FILTER='Button'         # ButtonのライトモードのみVRT
$env:THEME='dark'; $env:FILTER='Calendar'        # CalendarのダークモードのみVRT
$env:THEME=$null; $env:FILTER=$null              # 環境変数をリセット
```

#### CI (GitHub Actions) での VRT 運用

VRT は `src/`・`stories/` に変更があるPRで自動実行されます。

UIを意図的に変更した場合の手順：

1. UIを変更してPRを作成する
2. VRTワークフローが自動実行され、既存のlinuxスナップショットと比較する
3. 差分が検出されるとテストが失敗する
4. Actions タブ → 該当ワークフロー → `vrt-diffs` アーティファクトをダウンロードして差分画像を確認する
5. 変更が意図的なものであれば、Actions タブ → Visual Regression Test → Run workflow → `Update baseline snapshots: true` でベースラインを更新する

> 初回セットアップ: linuxスナップショットがまだ存在しない状態では比較対象がないため失敗します。  
> 上記の Run workflow → `Update baseline snapshots: true` を一度実行してlinux用ベースラインを生成してください。

### a11y

VRT と同様に、事前に `npm run build-storybook` が必要です。

```
npx playwright test vrt/a11y.spec.ts                                        # 全ストーリーのa11yチェック
$env:FILTER='Button'; npx playwright test vrt/a11y.spec.ts                  # Buttonのみ
npx playwright test vrt/a11y.spec.ts --grep "DataGrid"                     # DataGridのみ
```

### バンドルサイズ

```
npm run size   # ESモジュール全チャンク(gzip)とUMDバンドル(gzip)が閾値内かチェック
```

閾値はCI（`bundle-size.yml`）でも自動確認されます。

### Storybook docs エラー検知

MDX ファイルで参照しているストーリー名が実際のエクスポートと一致しない場合、Storybook のビルド時にエラーが出力されます。

```
npm run build-storybook   # ビルドエラーとしてエラーのあるページを検知
```

エラーが出た場合は標準エラー出力に `error` が含まれる行として表示されます。

よくある原因：

- MDX の `<Canvas of={Stories.ExportName} />` で `ExportName` がストーリーファイルに存在しない
- MDX の `<Controls of={Stories.ExportName} />` で同上
- `<Markdown>` コンポーネントに文字列ではなく JSX を渡している

## コード整形

```
npm run format   # プロジェクト全体をPrettierで整形
```

## メンテナンス・監査 (Maintenance & Audit)

大量のコンポーネント追加や大規模なリファクタリングの前後で実行することを推奨します。

```bash
npm run audit:all               # 全監査を一括実行（docs + lib）
npm run audit:lib               # ライブラリ構造ガードのみ
npm run audit:docs              # Storybook/MDX・i18n 系のみ
npm run audit-mdx               # ドキュメントの必須セクション漏れをチェック
npm run i18n:check              # 3言語の整合性をチェック
npm run check:aschild           # asChild（Slotパターン）の適用漏れをチェック
```

監査内容（`audit:all`）:
- **docs**: MDX 必須セクション / i18n 整合・行数 / MDX・Stories のハードコード文言 / ストーリー階層
- **lib**: asChild / ハードコード値（色・px） / 公開 API サーフェス / root hooks / トークン・intent 整合 / SCSS トークン参照

## 国際化 (i18n)

```bash
npm run i18n:check              # ロケールファイル間の翻訳キー欠落とファイル行数(1000行)をチェック
npm run i18n:check:components   # コンポーネントソースで使われているキーが翻訳ファイルに存在するかチェック
npm run i18n:sync               # enを基準にja/ptへGoogle AIで自動翻訳・追記（要: GOOGLE_GENERATIVE_AI_API_KEY）
```

| スクリプト | 検出できるケース |
|---|---|
| `i18n:check` | ロケール間の欠落、ファイル肥大化（1000行制限） |
| `i18n:check:components` | コード上で `t("key")` を使い始めたが登録を忘れているケース |

推奨フロー：
1. `npm run i18n:check:components` で未登録キーを検出
2. EN の翻訳ファイルにキーを追加
3. `npm run i18n:sync` で ja/pt へ自動翻訳
4. `npm run i18n:check` で最終的な整合性を確認

## ユーティリティ・整合性

```bash
npm run check:consistency   # src・src/data/components.json・stories・mdx の構造的矛盾を確認
npm run check:hierarchy     # コンポーネントリスト(MDX)の掲載漏れを確認
npm run check:aschild       # コンポーネントが Slot パターンを正しく実装しているか確認
npm run check:stories       # 翻訳キーの漏れ（生キー表示）を確認
npm run i18n:missing        # enにあって他言語に未翻訳のキーを確認
```

## デプロイ

```
npm run deploy   # GitHub Pagesへデプロイ
```

`main` ブランチへの push でも `.github/workflows/deploy.yml` 経由で Storybook が GitHub Pages に自動デプロイされます。手動の `npm run deploy` はローカルからの緊急デプロイや検証用です。

## Git

### Huskyのスキップ

やむを得ずコミット時のHuskyをスキップする場合：

```
git commit -m "commit message" --no-verify
```

## コーディングルール

- スタイリング：新規コンポーネントは CSS Modules（`*.module.scss`）を推奨
- CSSクラス名：従来のグローバルクラスは `wim-` プレフィックスを使用（詳細は `docs/rules/tokens.md` を参照）


## ドキュメントの自動抽出 (Docgen)

WIM UI では、コンポーネントの仕様（Props、デザイントークン、構成要素）を自動抽出し、MDX に埋め込む仕組みを構築しています。
Vite の開発サーバー起動時やファイル保存時に `src/data/docgen_*.json` が自動更新されるため、手動でスクリプトを実行する必要はありません（生成物は gitignore され、Storybook の Vite プラグインが出力します）。
MDX の記述方法の詳細は `docs/rules/mdx.md` を参照してください。

## デザイントークン

WIM UI は、Style Dictionary を使用してデザイントークンを一元管理（Single Source of Truth）しています。

### 基本構成

- ソース: `tokens/color/*.json`・`tokens/*.json`・`tokens/themes/dark.json`・`tokens/intents.json`
- 生成物（自動生成）:
    - `src/tokens/generated/`（SCSS 変数・CSS カスタムプロパティ・`_intents.scss`）
    - `src/types/generated-tokens.ts` / `src/types/generated-intents.ts`

### ビルドコマンド

トークン（JSON）を編集した後は、必ず以下のコマンドを実行してコードに反映させてください。

```bash
npm run tokens:build   # Style Dictionary + intent 生成（SCSS / TypeScript）
```

このコマンドにより、コンポーネント開発時に最新のトークンが型補完として利用可能になります。

## ワークフロー

`main` は保護されているので、変更はブランチと PR 経由で入れます（[CONTRIBUTING.md](./CONTRIBUTING.md)）。

```bash
git switch -c feat/my-change
git add .
git commit -m "..."
git push -u origin feat/my-change
gh pr create
```
