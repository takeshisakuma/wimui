# CSS の規則（状態・!important・@layer・ダークモード）

> この文書は `RULES.md`（2026-09-20 に廃止）から切り出したものです。エージェントへの指示の正本は `AGENTS.md` で、ここは**その作業をするときだけ読む**詳細規則です。

# インタラクション状態（`:hover` / `:active`）の背景色変更

- `:hover` や `:active` でボタン・タイルなどの 背景色を変化 させる場合は、`opacity` や `filter: brightness()` を使わず、CSS Color Level 4 の oklch 相対色構文 を使ってください。

  ```scss
  // NG — ダークモードで知覚的な変化量がバラつく
  &:hover { filter: brightness(0.9); }
  &:hover { opacity: 0.85; }

  // OK — oklch 空間で L（明度）のみ調整。ダーク・ライト共に均一な変化
  &:hover { background-color: oklch(from var(--wim-color-primary) calc(l * 0.85) c h); }
  ```

- **原則**: 明度の調整（暗くする・明るくする）を伴うすべての色指定において、`color-mix(in srgb, ...)` よりも `oklch(from ...)` を優先してください。SRGB空間での混色は知覚的に不均一な結果を招くため、新規実装での使用は非推奨です。

- 背景色がバリアント（カラー種別）によって異なる場合は、ローカル CSS 変数 `--_bg` に現在の背景色を保持し、`:hover` / `:active` でそれを参照してください。

  ```scss
  .action {
    --_bg: var(--wim-color-neutral-subtle);
    background: var(--_bg);
    &.primary { --_bg: var(--wim-color-primary); }
    &:hover { background: oklch(from var(--_bg) calc(l * 0.85) c h); }
  }
  ```

- **暗くする量は 2 組だけ**です。部品ごとに別の値を書かないでください（2026-10-04 まで Button 0.85 / Chip 0.9 / Tag 0.95、Badge は 1.1 で**明るく**なっていた）。

  | 面 | ホバー | 押下 | 例 |
  |---|---|---|---|
  | 色の付いた塗り（intent の面、淡い塗りを含む） | `l * 0.85` | `l * 0.85`（ホバーと同じ。押下は縮み `--wim-scale-active` で示す） | Button（solid）、Badge、Tag、Chip、FloatButton |
  | 面の色（`surface`）の行や枠 | `l * 0.95` | `l * 0.92` | List の行、Pagination のページ、FloatButton の default |

  塗りの 0.85 は Button で実測して決めた値です（T272。0.9 では静止時との面どうしの比が約 1.2 で見分けにくく、0.85 で約 1.3）。**押下でさらに暗くしない**のも実測からです ── 0.8 まで下げると、dark の danger の塗り（明るい面に暗い文字）で文字とのコントラストが 4.47 になり AA（4.5）を割りました（0.85 では 5.18）。ホバーで**明るく**する書き方は使いません ── dark では塗りが暗いので暗くする向きでも沈まず、light と向きを揃えられます。

- **押下の見た目を付ける要素**（T321・2026-10-06 ユーザー判断）。線は役割で引きます。

  | | 要素 | 例 |
  |---|---|---|
  | 付ける | 押すと**その場で**何かが起きる要素 | ボタン、タブ、ラジオ（ToggleGroup・SegmentedControl・Rating）、項目、Calendar の日と月送り、開閉、閉じる、Copy |
  | 付けない | 押すと**移動する**リンク（役割を持たないリンク要素） | Link、Breadcrumb、Navbar、SourceCitation |
  | 付けない | 外部ライブラリが描くボタン | NodeGraph・InteractiveGraph のズームの操作（xyflow） |

  リンクに付けないのは、押した直後にページが変わって押下の姿がほぼ見えず、下線と色で役割が既に伝わっているためです。タブの形をしたリンク（TabNavigation）は、役割がタブなので付けます。

  書き方は `src/styles/_pressed-mixins.scss` の 4 つから選び、部品ごとに値を書きません。

  | ホバーの姿 | 押下 | mixin |
  |---|---|---|
  | `--wim-color-surface-hover`（primary の 8%）の地 | primary の 15%（Pagination のページと同じ） | `pressed.tinted` |
  | `--wim-color-ghost-bg-hover` の地 | `--wim-color-ghost-bg-active` | `pressed.ghost` |
  | 面の色（`surface`）を地に持つ | `l * 0.92`（上の表の 2 行目） | `pressed.surface` |
  | 地が変わらない（文字や印の色だけ） | 縮み（`--wim-scale-active`。小さい印は `--wim-scale-active-sm`） | `pressed.shrink` |

  - **押下の規則は、ホバーと同じ詳細度のセレクタで、ホバーのすぐ後ろに置く。** ホバーが `:not(:disabled)` を持つのに押下が持たないと、詳細度で負けて押しても変わりません
  - **`ghost-bg-hover` に明度を掛けても変わりません**（元が黒の 5% なので）。AIResponseFeedback は押下の規則を持っていたのに、実測では変わっていませんでした
  - 見張りは `vrt/pressed-states.e2e.spec.ts`（部品ごとに 1 本のストーリーを開き、押したままの姿と、離して載せ直した姿を比べる）。操作要素を足したら、ここが落ちます

- `opacity` は 表示/非表示の切り替え（`opacity: 0 → 1`）にのみ使用してください。`disabled` 状態への `opacity` トークン適用は引き続き許可します。

# フォーカス表示（`:focus-visible` / `:focus-within`）

既定のフォーカス表示は outline です（`base.scss`。2px の実線、offset 2px）。部品が自前の表示を書く必要があるのは、外側に描く余地が無い（トラックや外枠の中に詰まった項目）・外枠側に出したい（入力欄）ときだけです。

- **`outline: none` で消して box-shadow や背景だけにしない。** Windows のハイコントラストなどの強制カラー（forced-colors）では box-shadow が描かれず、フォーカスが丸ごと消えます（2026-10-03 の実測: 1499 の停止点のうち 246 が画素差 0）。影で描くときは、同じブロックに透明の outline を敷きます。通常の表示では何も描かれず、強制カラーでだけ色が付きます。

  ```scss
  @use "../../../styles/focus-mixins" as focus;

  // NG — 強制カラーで何も出ない
  &:focus-visible { outline: none; box-shadow: var(--wim-shadow-focus); }

  // OK — 外側の輪
  &:focus-visible {
    @include focus.forced-colors-outline;

    box-shadow: var(--wim-shadow-focus);
  }

  // OK — 内側の輪（外に描けない項目）
  &:focus-visible {
    @include focus.forced-colors-outline($inset: true);

    box-shadow: inset 0 0 0 var(--wim-border-width-thick) var(--wim-color-focus-outline);
  }
  ```

- **切り取る親に接する要素は、内側の輪にする。** 既定の輪は外側（offset 2px）なので、`overflow: hidden` / `auto` の親の端に接した要素では切れます（2026-11-17 の実測: スクロールする本文・ログ・分割の面・角丸の群の端の項目・表のセルで、輪が 0〜1 辺しか見えなかった。T404 / T405）。outline のまま内側へ寄せる `focus.inset-outline` を使います（強制カラーでも消えない）。
  - **面が輪の色（primary など）で塗られている要素は、輪の色を変える。** 内側の輪は面の上に描かれるので、同じ色だと溶けます。文字の色（`outline-color: currentcolor`）か、白の輪にします（SwipeAction・Tag の閉じるボタン・ToggleGroup の選択中の項目）。
  - **フォーカスを受ける要素と、スクロールする要素が別のときは、輪を見えている側に描く。** 中の要素に内側で描いても、横にあふれた分は画面の外になります。`&:has(> .list:focus-visible)` のように器に描き、中の要素の outline は消す（`focus-indicator-ok:` に理由を書く）。器の中に `position: sticky` と z-index を持つ子（固定した列・見出し）があると、器の輪はその下に隠れるので、スクロールしない外側に描きます（DataGrid）。

  ```scss
  // 切り取る親に接する要素
  &:focus-visible {
    @include focus.inset-outline;
  }
  ```

- 外枠の `:focus-within` に輪を出す部品（入力欄）も同じです。中の `input` で outline を消しているので、外枠のブロックに mixin を書きます。
- hover と同じブロックに書かない（強制カラーでホバーにも輪が出る）。フォーカスのブロックを分けます。
- 色は `--wim-color-focus-outline`（primary を直接使わない。dark で 1.61:1）。
- 書き方は `npm run check:focus-indicator` が見ます。**実際に見えるか**（親が切り取る・別の規則が勝つ）はコードから決められないので、フォーカス表示を触ったら `npm run measure:focus-forced-colors -- --only <ストーリー ID の一部>` で測ってください（手順は `MAINTENANCE.md` 12-4）。

# 強制カラーで、状態と図形を消さない

Windows のコントラスト テーマなどの強制カラー（forced-colors）では、`background-color` がページの地の色に、文字と枠の色がシステムの色に置き換わります。**背景の色だけで示した「選択中」「オン」と、背景の色だけで描いた図形は、そこで消えます**（2026-11-15 の実測・T391: 選択の印が消えるものが 51 ストーリー・16 部品、背景だけの図形が地に溶けるものが 307 個・29 部品。Switch は部品ごと見えず、ラベルの文字だけが残っていた）。フォーカス表示は上の節、こちらは状態と図形です。

直すときは、**強制カラーでだけ効く規則**を足します。通常の表示は変えません。

```scss
/* 選択中・オンを、背景の色で示している */
.item.active {
  background-color: var(--wim-color-primary);

  @media (forced-colors: active) {
    color: HighlightText;
    forced-color-adjust: none;
    background-color: Highlight;
  }
}

/* 背景の色だけで描いた図形（軌道・値・点・線） */
.track {
  background-color: var(--wim-color-border-secondary);

  @media (forced-colors: active) {
    forced-color-adjust: none;
    background-color: ButtonText;
  }
}
```

- **`forced-color-adjust: none` を書いた要素は、色を全部自分で決める。** 置き換えが止まるので、その要素の文字・枠・影・outline は、書いた色のまま出ます。システムの色（`Highlight` / `HighlightText` / `ButtonText` / `ButtonFace` / `Canvas` / `CanvasText` / `GrayText`）だけで塗り、トークンの色を残さない。フォーカスの outline も、同じ要素なら `Highlight` へ書き直します（Switch）。
- **地と文字は組で指定する。** `Highlight` の地には `HighlightText`、`ButtonFace` の地には `ButtonText`。地だけ `Highlight` にして文字を置き換えに任せると、テーマによっては読めない組になります。選択の面が別の要素（下に敷いたスライダー）のときは、面と、上に載る文字の両方に書きます（SegmentedControl）。
- **「選ばれていない側にも透明の枠」では、選択を示せない。** 強制カラーでは透明の枠にも色が付くので、選択中にも、そうでない側にも同じ枠が出て、差が消えます（計測の対照を作るときに踏んだ）。枠で示すなら、選択中の側だけが枠を持つ形にする。図形の輪郭を残す目的（どの状態でも在る形）なら、透明の枠でよい。
- **選択の印が項目の外（兄弟の下線・スライダー）にあるとき、項目の矩形に掛からなければ差にならない。** 縦の Tabs は下線を `Highlight` で塗っても、印が項目の右の外に出て、その項目の画素は変わらなかった。その向きでは項目そのものを塗る。透明の枠は `Canvas` に戻し、選択の差に使わない。
- **`Highlight` で塗った要素のフォーカスの輪は、`HighlightText` で描く。** フォーカスの mixin は輪を `Highlight` にするので、`Highlight` の面の内側に出す輪（`$inset: true`）は面に溶けます。置き換えを止めた要素では、影で描いた輪もトークンの色のまま出るので、`box-shadow: none` で消します（SegmentedControl の選択中の項目）。
- **下に敷いたスライダー・下線で選択を示す部品は、mixin を使う。** `indicator-slider-contained` / `indicator-slider-underline`（`src/styles/_indicator-mixins.scss`）は、強制カラーでは面を `Highlight` で塗ります。面の上に文字が載る部品は、選択中の項目に `@include indicator.indicator-forced-colors-content` を、**フォーカスのブロックよりあとに**書きます（文字と輪を `HighlightText` にする）。項目そのものが面を持つなら `indicator-forced-colors-surface` も。ホバーで面の色を変えている規則があれば、強制カラーでは `Highlight` のままにする上書きも要ります（置き換えを止めているので、トークンの色がそのまま出る）。
- **背景だけの図形が入れ子のときは、親と子でシステム色を変える。** 軌道は `ButtonText`、その上の値は `Highlight`。同じ色にすると、値の親が軌道なので差が無く、値だけ消える（Progress・UsageMeter・Slider）。ホバーがトークン色を塗る規則は、強制カラーのブロックでもう一度システム色にロックする（CalendarHeatmap・GanttChart）。`forced-color-adjust: none` は子孫へ継ぐので、中のコントロール（Slider のつまみ）は `auto` に戻す。
- 疑似要素（`::before` / `::after`）で描いた印にも、同じように書けます（Radio の点）。
- 無効の状態は `GrayText`。強制カラーでは `opacity` で薄くしても区別にならないので、色で示します。
- 色のほかに形でも示せるなら、そのほうが強い（チェックの印・下線・枠の太さ）。新しい部品は、選択を背景の色だけに頼らない形を先に考える。

**実際に見えるか**は、コードからは決められません（上に別の面が載る・親が切り取る）。状態や図形の色を触ったら、`npm run measure:forced-colors-state -- --only <ストーリー ID の一部>` で測ってください（手順は `MAINTENANCE.md` 12-5）。合否は、選択を移す前後の**画素の差**で決まります ── computed style が違っていても、画素が同じなら見えていません。


# `!important` の使用

新規コードで `!important` を使用する場合は以下の方針に従ってください。

使用してよいケース（意図的な使用）:
- `prefers-reduced-motion` など、アクセシビリティのためにすべてのアニメーションを無効化する場合
- Box / Stack のようにインラインスタイル（CSS カスタムプロパティ）より優先させる必要があるレスポンシブユーティリティ

使用してはいけないケース（代替手段を使うこと）:
- 親コンポーネントが子コンポーネントのスタイルを上書きしたい場合 → 親クラスを前置してセレクターの特異性を上げてください

  ```scss
  // NG
  .wim-child-input { width: 100% !important; }

  // OK: 親クラスを前置して特異性で勝つ
  .wim-parent .wim-parent__row .wim-child-input { width: 100%; }
  ```

- サイズ・色・間隔などコンポーネント固有の値を上書きしたい場合 → CSS カスタムプロパティで上書き可能な設計にしてください

  ```scss
  // NG
  .wim-parent .wim-child { color: red !important; }

  // OK: カスタムプロパティで上書き可能にする（名前は実在のものを使う。ここは Table の行背景）
  .row { background: var(--wim-table-row-bg, var(--wim-color-surface)); }
  .striped .row:nth-child(even) { --wim-table-row-bg: var(--wim-color-surface-subtle); }
  ```

- [推奨パターン] 角丸やパディングの動的な上書き: 子要素の角丸やパディングの一部を親（InputGroup など）がリセットしたい場合は、以下のように「4角個別の変数」や「パディング変数」を用意してください。

  ```scss
  // 子要素（Button, Input など）側の定義
  .root {
    border-radius:
      var(--wim-field-radius-tl, var(--wim-field-radius, var(--wim-radius-component)))
      var(--wim-field-radius-tr, var(--wim-field-radius, var(--wim-radius-component)))
      var(--wim-field-radius-br, var(--wim-field-radius, var(--wim-radius-component)))
      var(--wim-field-radius-bl, var(--wim-field-radius, var(--wim-radius-component)));
  }

  // 親要素（InputGroup など）側の定義
  .root > *:not(:first-child) {
    --wim-field-radius-tl: 0;
    --wim-field-radius-bl: 0;
  }
  ```

# CSS カスケードレイヤー（@layer）

## 方針

コンポーネントの SCSS は原則としてすべて `@layer component` でラップします（`npm run scaffold` が自動適用します）。そのうえで、CSS カスケードの「非レイヤーのルールは @layer 内のルールより常に優先される」という性質を利用し、**子コンポーネントのスタイルを上書きする必要があるルールに限り**非レイヤーに置くことで、`!important` なしに自然な上書き関係を実現しています。

```scss
// Button のスタイルは @layer component 内
// Snackbar のアクションボタン上書きルールだけを非レイヤーに置く → !important 不要で勝つ
@layer component {
  .wrapper { /* Snackbar 自身のスタイル */ }
}

/* Unlayered: beats @layer component button rules */
.actionButton {
  color: var(--wim-snackbar-action);
}
```

## 子コンポーネントを上書きする場合の優先順位

1. **CSS カスタムプロパティ**: 子が公開している変数（`--wim-field-radius-*` 等）を親から設定する。レイヤーの有無に関係なく機能するため最優先で検討する（例: ButtonGroup の角丸リセット）。
2. **ハイブリッド（推奨）**: ファイルのベースは `@layer component` に置いたまま、上書きが必要なルールだけを非レイヤーのブロックに出す（例: Snackbar の `.actionButton`。非レイヤー部分には `/* Unlayered: ... */` のように理由をコメントする）。
3. **ファイル全体を非レイヤー**: 上書きルールが大半を占める複合コンポーネント（ButtonGroup・Transfer・TagInput・QueryBuilder・DataGrid など）や、インラインスタイル・ユーティリティと連携するレイアウトプリミティブ（Box・Flex・Center・Divider など）に限り、ファイル全体を非レイヤーのままにできます。

全コンポーネントを同じ `@layer component` に入れたまま上書き合戦をすると、ソース順・特異性による衝突が再発するため、上記のいずれかの手段を使ってください。

## `!important` の使用基準との関係

非レイヤーから `@layer component` 内のスタイルを上書きするときは `!important` 不要です。`@layer component` から非レイヤーのスタイルを上書きする必要がある場合のみ `!important` を使用してください（例: AppShell が Sidebar の幅をリセットする場合）。

---

# ダークモード

- コンポーネントのSCSSに `[data-theme="dark"]` セレクターや `@media (prefers-color-scheme: dark)` を書かないでください。 カラーやサーフェス・影・ゴースト・フィードバック等の値はすべて `tokens/` 配下の JSON で定義されており、Style Dictionary によって `src/tokens/generated/` にライト/ダーク切り替え可能な変数として出力されます。
- コンポーネントSCSSではトークン（生成された変数）を参照するだけでダークモード対応は完了します。
- 新しいダークモード固有の値が必要な場合は、`tokens/color/semantic.json` や `tokens/themes/dark.json` を編集し、`npm run tokens:build` を実行してください。
- 利用可能なトークンカテゴリ: Ghost/Subtle Surface、Glass/Frosted Surface、Skeleton、Control、Feedback variant、Utility（詳細は `_semantic-colors.scss` を参照）。

---

## ダークモード対応

セマンティックカラートークンを使っていれば自動対応されるため、コンポーネントSCSSに `[data-theme="dark"]` や `@media (prefers-color-scheme: dark)` を書く必要はありません。

```scss
// トークンを使うだけでライト/ダーク両対応（個別のダークモード記述は不要）
.wim-component {
  color: var(--wim-color-text-primary);
  background: var(--wim-color-glass-bg);     // 半透明ガラス効果
  border-color: var(--wim-color-glass-border);     // ガラスボーダー
}

// ゴーストスタイルのコントロール
.wim-component--ghost {
  background: var(--wim-color-ghost-bg);
  border-color: var(--wim-color-ghost-border);
}

// フィードバックコンポーネントのバリアント色（OKLCHによる知覚的な明度調整）
.wim-component--info {
  color: oklch(from var(--wim-color-info) calc(l * 0.7) c h);
  background: oklch(from var(--wim-color-info) l c h / 0.1);
  border-color: oklch(from var(--wim-color-info) l c h / 0.2);
}
```

新しい暗色/明色切替が必要な場合は、`src/tokens/_semantic-colors.scss` の `:root` と `@mixin dark-theme` の両方にトークンを追加してください。

# 入場のアニメーション（既定は「見えている」）

入場のフェードは、**既定を「見えている」にして、keyframes の `from` から始めます**。既定を透明にして、アニメーションの終わりの値で見えるようにしてはいけません。

```scss
// NG: アニメーションが止められると、透明のまま残る
.content {
  opacity: 0;
  animation: fadeIn var(--wim-duration-fast) forwards;
}

// OK: 既定は見えている。入場は from（透明）から始まり、終わったら既定の値に戻る
.content {
  animation: fadeIn var(--wim-duration-fast);
}

@keyframes fadeIn {
  from { opacity: 0; }
}
```

理由は 2 つあります。VRT は撮影時にアニメーションを止めるので、NG の書き方だと開いた姿が透明のままベースラインになり、見た目を変えても何も赤くなりません（Tooltip と HoverCard で実際に起きました）。利用者がアニメーションを切っている環境でも、同じ理由で表示されません。

`npm run check:opacity-forwards` が、同じ要素に透明の既定と、終わりの値を留めるアニメーション（forwards / both）を持つ規則を落とします（`audit:lib` / lint-staged。実証は `npm run prove:opacity-forwards`）。別々の規則に分けて書いた組・mixin の先・インラインスタイルは見ていないので、開いた姿のストーリーを VRT に載せて確かめてください。意図した形なら、アニメーションの行か直上のコメントに注記（`opacity-forwards-ok:` と理由）を書きます。

## クラスを足す・消すときは、部品と CSS の両側を一緒に直す

`npm run check:class-references` は「部品が付けるクラスが CSS に在るか」を、`npm run check:unused-classes` は逆に「CSS に在るクラスを部品が付けるか」を見ます（どちらも `audit:lib` の中。実証は `npm run prove:unused-classes`）。

- **`check:unused-classes` が落ちたら、消す前に付け忘れを疑います。** 2026-12-30 に全部品を測ったとき、`CalendarHeatmap` の月の見出しは CSS だけがあって一度も描かれておらず、`Label` は使われない規則だけが太字で、設計の文書まで「太字」と書いていました。
- `styles[size]` は `size` の型の値で、`一覧.includes(color) && styles[color]` は一覧の値で判断します。型が `string` に広がっていると「値を決められない」と落ちるので、まず型を絞ります。絞れないときだけ、検査の `DYNAMIC` に値を書きます。
