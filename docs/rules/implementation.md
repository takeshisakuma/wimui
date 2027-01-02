# 実装の規則（コンポーネント API・レスポンシブ・a11y）

> この文書は `RULES.md`（2026-09-20 に廃止）から切り出したものです。エージェントへの指示の正本は `AGENTS.md` で、ここは**その作業をするときだけ読む**詳細規則です。

# 実装

- 可能な限り既存コンポーネント（`src/components/_internal/` の内部コンポーネントを含む）を活用し、独自実装しないようにしてください。
  - 内部コンポーネントを設計・修正する際は、JSDoc に 「Composition Contract（合成契約）」 を明記してください。これにより、上位コンポーネントとの責任分界点（Portalの管理、スクロールロックの要否、イベントの伝搬制御など）を明確にし、暗黙的な挙動によるバグを防ぎます。
- **複合 UI はレシピ優先。** 既存 primitives の組み合わせで足りる画面パターンは、薄いラッパコンポーネントを新規公開せず `stories/Patterns/` にレシピ（Stories）として書く。公開コンポーネント化するのは、再利用 API・アクセシビリティ・状態機械が primitives 合成だけでは保てないときに限る。例: Form + RHF は `wimui/rhf`（薄いアダプタ）+ Patterns → Form → React Hook Form。判断の基準はこのファイル末尾の「複合 UI / レシピ優先」。
- **新規の公開コンポーネントは、カタログの単体ストーリーだけでは出荷しない。** 必ず一度合成する（T179 のプローブ）。他の部品と組んで置き方・a11y・狭幅を触り、確認が終わったらプローブ画面は捨てる。残すのは部品の修正と Realistic な単体ストーリー。カバー率のために `stories/Patterns/` へ書かない。単体で足りると既に決めてあるもの（`Portal` / `FocusTrap` / `Transition` / `VisuallyHidden`）と、内側でしか描かれない部品は除く。書き方は `docs/design/composition.md`（コンポジションガイドライン）。**プローブの器は 2 種類以上通すこと** ── ①幅が決まっている器（表のセル・固定幅のカード）と ②幅が中身で決まる器（`layout: "centered"` のような shrink-to-fit）。同じ 390px を測っても、器が違えば別の話になる。2026-08-29 の `Barcode` は ① だけで通したため、② で `max-width: 100%` が効かずページが横スクロールする欠陥をプローブで再現できず、CI の narrow-overflow が 3 件で拾った。
- `any` の使用は禁止です。Props は `interface` または `type` で明示的に型定義してください。
- HTML要素を拡張するコンポーネントでは `React.ComponentPropsWithoutRef<"element">` を使って HTML属性を継承してください。不要な属性は `Omit` で除外してください。
- コンポーネントAPIの整合性（Prop名の統一）を保ってください。以下のルールに従ってください。
  - 無効化には `disabled` prop（HTML ネイティブ属性）のみを使用してください。 `status="disabled"` や `state="disabled"` のような形でインタラクション状態を `status` / `state` に混在させないでください。
  - `intent` prop は視覚・意味的状態のみを表します。 値は `"default" | "error"` などに限定し、`"disabled"` を含めないでください。
    - 例外（Resultコンポーネント）: 意味的な状態（success, error等）は `intent` プロパティ、HTTPステータスコード（404, 500等）は `status` プロパティとして使い分けます。
  - `size`, `radius`, `intensity` 等の prop の値は `"sm" | "md" | "lg"`（`ComponentSizeBasic`）に統一してください。 レイアウト用の幅指定など別用途では `"xs" | "sm" | "md" | "lg" | "xl"` を使用してかまいません。タイポグラフィ・アイコンなど広いスケールが必要な場合のみ、下記の拡張サイズ型（`ComponentSizeExtended` / `ComponentSizeText` / `ComponentSize`）を使用してください。**SCSS にスタイルを実装していないサイズ値を型に含めないでください**（Docgen 経由で Props 表に「指定できるが何も起きない値」が公開されてしまいます）。
  - 開く面（リスト・メニュー・カレンダー）の位置は、2 通りのどちらかで決めてください（T342）。**面をポータルへ出す部品**（Tooltip / Popover / Dropdown / ContextMenu）は `_internal/useFloatingElement.ts`（floating-ui が位置を計算する）。**入力系・メニュー系の面**（Select / MultiSelect / Combobox / PhoneInput / ModelSelector / Cascader / DatePicker / DateRangePicker / TreeSelect / Menubar）は `_internal/useInlineFloating.ts` ── 位置は CSS が決めたままにして、向き（`data-side`）と横のずれ（面に付く CSS 変数。名前はフックの中に定数で持つ）だけを受け取ります。CSS には、`&[data-side="top"]` で上へ開く規則と、その変数を読む `translate` の宣言を書きます（書き方は `select.module.scss` の `.dropdown`）（`transform` は開閉のトランジションが使うので、`translate` で動かす）。**入力系の部品に `@floating-ui/react` の import を足さないでください** ── フォーム画面の束が 8 kB 級で増えます（`docs/rules/build.md` の 2026-10-11 の見直し）。足した部品は、`vrt/inline-floating.e2e.spec.ts` の一覧に足します（画面の隅へ寄せて開き、画面に収まることを見る）。
  - `useInlineFloating` の面は、**body に描きます**（T432。外側に `overflow` で中身を切る箱 ── スクロールする Dialog の本文・カード ── があると、引き金の隣に描いた面はその箱で切れた）。`_internal/InlinePortal` が、引き金と同じ位置と大きさの「影の箱」を body に置き、面はその中に、引き金の隣に描いていたときと同じ CSS で描きます（位置合わせは `useInlineFloating` の `setAnchor`）。外側の押下の判定では、影の箱も内側に数えます。**例外は開閉ボタン（disclosure）の中身**（`_internal/InlineDisclosure`。Toolbar・AvatarGroup・Breadcrumb・Kanban の畳んだ一覧）── ボタンのすぐ後ろに続く中身で、Tab の順・閉じる判定・読み上げの順を DOM の順が支えているので、body へ出さず、外側の切る箱の余白で開く向きを決めます（`clipAware`）。面を body に出す部品を足す・直すときは、次の 5 つを確かめてください（T432 で 14 部品を直したときに、どれも実際に壊れた）:
    1. **`top` を書かず、部品の中の流れの位置に頼っていないか**。影の箱の中では流れの位置が箱の上端になり、面が引き金に重なって押せなくなる（MultiSelect。`top: 100%` を明示する）。
    2. **面の位置の基準（`top: calc(100% + 間隔)` の 100%）が、引き金と同じ要素か**。別の要素だったら、影の箱をその要素に重ねる（PhoneInput は国のボタンの箱。`setAnchorTarget`）。面の親の要素から基準を取る書き方は、body に出すと親が影の箱になるので使えない（Menubar は `Menubar.Menu` を context で渡す）。
    3. **部品の根（`.root`）から面の中を指定していないか**（`.root[data-keyboard-nav="true"] .option` など）。面は根から辿れなくなるので、面の側に属性を付けて面の側で見る（入れ子の SCSS `.root[...] &` も同じ）。
    4. **部品の箱（`containerRef`）の中から、面の中の要素を探していないか**（開いたときに日付・検索欄へフォーカスを移す、キーボードで選んだ項目をスクロールする、など）。影の箱（`portalRef`）の中から探す（DatePicker・TreeSelect・Cascader）。
    5. **引き金が動いたら面が追うか**。影の箱は引き金の位置を読んで fixed で置くので、開いたまま上の中身が伸びると面が取り残される（T344 と同じ形）。`useInlineFloating` に `watchMove: observeMove` を渡す（共通のフックでは import しない ── 使わない部品の束まで増える）。
    確かめ方: 面を開いた姿を、①ストーリーを `overflow: hidden` の箱で包んで全項目が押せるか（`vrt/select-portal.e2e.spec.ts`・`vrt/portal-focus-panels.e2e.spec.ts`）②開いたまま引き金の上へ要素を差し込んで間隔が変わらないか（`vrt/portal-follow-move.e2e.spec.ts`）に足す。VRT は位置が変わらないことを main の絵と画素で比べる（面の文字の縁の描き方は、body の別の層になるのでグレースケールに変わる。Popover・Dropdown と同じ）。面の中にフォーカスが入る部品は、Tab の行き先（検索欄からの Tab は引き金へ戻してから進める）と、Dialog の中での FocusTrap の入れ子も確かめる。
  - 相手の要素の位置を読んで、別の要素を `position: fixed` で置く部品（Affix・Tour）は、scroll と resize に加えて、`_internal/observeMove.ts` で相手を見張ってください（T344）。位置は、スクロールしなくても変わります ── 上にある中身の高さが変わったとき。そのとき相手の大きさは変わらないので、`ResizeObserver` では拾えません。進み具合のように、中身の高さそのものから値を出す部品（ScrollProgress）は、`ResizeObserver` で足ります
  - 部品が自分で使うイベント（`onClick`・`onKeyDown` など）と `style` は、**props を広げたあと**に置いてください（T347・#981）。先に置くと、利用者が同じ名前を渡した時点で、部品の処理や値が丸ごと置き換わります（`onClick={undefined}` でも）。イベントは `_internal/composeEventHandlers.ts` で、利用者の処理と部品の処理をまとめます（利用者が先。利用者が `preventDefault()` したら、部品の処理は呼ばない）。部品の処理が、中で利用者の口を呼んでいる形なら、まとめずに、スプレッドのあとへ置くだけです。この置き場は `npm run check:spread-order`（`audit:lib` と pre-commit）が見張ります。直さないと決めたもの（props の型が、その名前を受けないなど）だけを `scripts/spread-order-baseline.json` に凍結しています
  - ポリモーフィズムには `asChild` prop（Slot パターン）を導入してください。 従来の `as` prop によるタグ切り替えよりも、複雑なコンポーネント（React Router の Link 等）との統合が容易になります。実装には `@radix-ui/react-slot` を使用し、内部構造を維持する場合は `Slottable` を併用してください。**`Slottable` に入れるのは、利用者の要素（`children`）です。部品の中身ではありません**（T337）── Slot は「`Slottable` の子」を根にして、ほかの子をその中に描きます。逆にすると、中身が 2 つ以上あるときは描画で例外になり、1 つのときは、利用者の要素ではなく部品の中身が根になります（2026-10-11 に 12 部品で見つかった。どれも、文字列の照合だけの検査を通っていた）。`Slottable` は Slot の直下に置きます（Slot は、別の要素の中に置いた `Slottable` を探しません）。利用者の要素の子を部品の中身で包みたいときは、`<Slottable child={children}>{(inner) => ...}</Slottable>` の形を使います（`FieldTemplate` / `Timeline` / `Carousel`）。**`asChild` を足したら、`scripts/check-aschild-render.test.tsx` に描画の検査を足してください**（必須の一覧に足しただけでは、このテストの「網羅」が落ちます。根に付ける形でない部品は、理由を書いて除きます）。現在、以下のコンポーネントで実装済みです。
    - Typography: Title, Text, Span, Legend, Label, Highlight, Kbd, Code, Blockquote
    - Overlay: Tooltip, Popover, Dropdown, HoverCard, Drawer, Dialog, BottomSheet, Menu, ContextMenu
    - Navigation: Link, CommandPalette, Breadcrumb, Stepper, Menubar, Tabs, TabNavigation, TabBar, Pagination, HamburgerMenu, BackTop
    - Form: Button, IconButton, Input, Select, Checkbox, CheckboxGroup, Radio, RadioGroup, Slider, NumberInput, Mentions, OtpInput, FloatButton, FieldTemplate, DatePicker, CreditCardInput, Switch, SwitchGroup, LinkButton, Textarea, SegmentedControl, ToggleGroup, TreeSelect, ButtonGroup, ThemeToggle, RangeSlider, Rating, CopyButton
    - Layout: Box, Flex, Stack, Group, Grid, Toolbar, OverflowList
    - Data Display: Badge, Chip, Tag, Card, Table, List, Kanban, Accordion, Timeline, Carousel, SwipeAction, SortableList, PullToRefresh, CalendarHeatmap, RelativeTime, Countdown
    - Media: Lightbox
    - このリストは `scripts/check-aschild.js` の必須リスト（`requiredComponents`）と同期しています。実装を追加・削除した場合は両方を更新してください。現状の実装一覧は `node scripts/check-aschild.js --list` で確認できます。
    - 注意: チェッカーが検出できるのは「リストにあるのに実装がない」ケースのみです。逆方向（実装したのにリストへ追加し忘れた）は自動検出されないため、新規に `asChild` を実装した際は必ず `--list` の出力と本リストを突き合わせてください。
  - 共通 prop 型は `src/types/tokens.ts` の型を使用してください。 インラインのユニオン型を重複定義しないでください。定義済みの型は以下の通りです。
    - `ComponentSizeBasic` — `"sm" | "md" | "lg"`（`size` prop の標準。大多数のコンポーネントはこれを使用）
    - `ComponentSizeExtended` — `"sm" | "md" | "lg" | "xl"`（Loader・Spinner・LoadingOverlay）
    - `ComponentSizeText` — `"xs" | "sm" | "md" | "lg" | "xl"`（Text・Span）
    - `ComponentSize` — `"xs"`〜`"5xl"` の9値フルスケール（Icon など全サイズを実装しているコンポーネント専用）
    - `ButtonVariant` — `"solid" | "outline" | "ghost"`（Button・ButtonGroup・LinkButton）
    - `ButtonIntent` — `"default" | "destructive" | "positive"`（Button の意味的意図）
    - `FieldVariant` — `"outline" | "ghost"`（Input・Textarea・DatePicker など）
    - `IndicatorVariant` — `"solid" | "outline" | "subtle"`（Badge・Chip・Tag）
    - `IndicatorIntent` — `"primary" | "secondary" | "success" | "warning" | "error" | "info" | "neutral"`（Badge・Chip・Tag・Progress など）
    - `FeedbackIntent` — `"info" | "success" | "warning" | "error"`（Alert・Banner・Toast・Notification など）
    - `FieldIntent` — `"default" | "error"`（Input・Textarea・DatePicker・RichTextEditor など）
    - `FieldWidth` — `"xs" | "sm" | "md" | "lg" | "xl"`（Input・Select・DatePicker などの幅指定）
    - `WimIntent` — 上記すべてを含む全意図値のユニオン（汎用）
  - 新しい共通 prop 型が必要になった場合は、インラインで定義せず `src/types/tokens.ts` に追加してください。
- 最新のセマンティックHTMLを使用してください。
- コンポーネントではデザイントークン（`src/tokens/`）の値を使用してください。CSS値のハードコードはカラーに限らずすべて禁止です。 `padding`, `border-radius`, `font-size`, `font-weight`, `box-shadow`, `opacity`, `transition`, `animation-duration` なども対応する `--wim-*` トークンを使用してください。
- トークン化の例外（ハードコードの許容要件）: 以下の特殊なケースに限り、トークンを使用しない「意図的なハードコード」が認められます。詳細は `docs/TOKENIZATION_EXCEPTIONS.md` を参照してください。
  - 幾何学的整合性: 黄金比やパーツ間の厳密なアスペクト比計算が必要な場合。
  - 描画補正: ブラウザのサブピクセルレンダリングに伴う微調整（1.5pxなど）。
  - 構造上の固定寸法: グローバルの余白設定から切り離すべき死守すべき寸法。
  - インタラクションの物理挙動: 感覚的なフィードバック（scale等）。
- 暫定的なハードコード: トークン化が必要だが時間がかかる、あるいは適切なトークンが未定義で追加の議論が必要な場合は、必ずソースコード内に `// TODO: tokenization` というコメントを記述してください。このコメントがない未承認のハードコードは技術負債として却下されます。
- 既存トークンで対応できない値が必要な場合は独自値を直接書かず、先に `src/tokens/` にトークンを追加してから使用してください（追加手順は `docs/rules/tokens.md`「既存トークンが不足している場合のフロー」）。ストーリーやdocsのユーティリティコンポーネント（`stories/` 配下のTSX）でインラインスタイルを使う場合も、`color: 'gray'` のようなハードコードされたCSS色名は使わず、`var(--wim-color-text-secondary)` などのCSSカスタムプロパティを使用してください。ダークモードで背景色と同化して読めなくなります。
- `stories/` 配下のTSXでは、`var(--bg-component)`・`var(--text-primary)`・`var(--text-secondary)` などの内部ショートエイリアスを使用しないでください。ストーリーを持たない純粋なMDXページ（`<Meta title="..." />` のみのページ）ではデコレーターが動作しないため `data-theme` が設定されず、これらの変数が意図した色に解決されないケースがあります。代わりに必ず `var(--wim-color-surface)`・`var(--wim-color-text-primary)`・`var(--wim-color-text-secondary)` などの `--wim-color-*` プレフィックス付きトークンを使用してください。
- レスポンシブデザインに対応してください。ブレークポイントの使い分けは以下のルールに従ってください。

## 操作の結果を、読み上げで告げる

押してもフォーカスが動かず、中身だけが変わる操作（ページ送り・並べ替え・スライドの切り替え・通知が出る）は、**変わったことを告げないと、スクリーンリーダーには何も伝わらない。** 2026-10-12 の実機の確認（ナレーター + Chrome・28 部品）で、外れ 11 のうち 8 がこの形だった。axe は、どれにも合格を出していた。

**読まれる形は 1 つだけ**（同じ日に、5 部品で確かめた）: 部品が描かれた時点から在る、画面に見えない status 領域の文字を、操作のときに書き換える。

2026-11-14 の聞き取り（T353・ナレーター + Chrome・8 か所）で、差し込む形の扱いが分かれた:

| 差し込む表示 | 結果 | 扱い |
|---|---|---|
| `role="alert"` を中身ごと差し込む（`FieldError`・RichTextEditor のアップロード失敗） | **読まれた** | そのままでよい。誤りのように、すぐ割り込んで告げるものに限る |
| `role="status"` / `aria-live` を中身ごと差し込む（DataGrid の空・Combobox の該当なし・Transfer の空） | 読まれない | 表示は飾りのまま差し込み、文字は根に先に置いた領域へ書く（`useAnnounceAppearance`）。直したあと、同じ日に聞き直して読まれた（Transfer は空の表示ではなく、移動の告知で伝える） |
| 状態の文を、会話（`role="log"`）への追加と同じ瞬間に替える（AgentStatus・2027-01-03） | 読まれない。状態だけが変わる画面では読まれた | `announce(text, { delay: 700 })` で遅らせる。聞き直して読まれた |
| `role="log"` の中で、後ろに文字が残っている位置へ差し込む（ChatMessageList・2027-01-03） | その発言が読まれない。後ろの文字が見えない文字でも、`aria-live="off"` でも同じ。Chrome からの合図は出ていた | 一覧の最後に置く「入力中」の表示には、読み上げに届く文字を持たせない。無くしたら読まれた |
| `aria-live` の中で、文字を数文字ずつ書き足す（StreamingText） | 書き足すたびに読み直す・言語の切り替えや箇条書きの位置を挟み続ける | 途中は `aria-busy` だけにし、書き上がったら 1 回だけ告げる。直したあと聞き直して、通しで読まれた |

```tsx
// 空の表示・該当なし・読み込み中のように、条件で差し込む表示
const { ref, region } = useAnnounceAppearance(rows.length === 0);
return <div>{region}{rows.length === 0 && <div ref={ref}>{emptyMessage}</div>}</div>;
```

**部品そのものが差し込まれる側**（`Spinner`）は、親の中に先に在る領域を持てない。空の領域と一緒に現れ、0.5 秒待ってから文を入れている（2026-11-14 に聞いて、**読まれた**。押したボタンを `disabled` にしてフォーカスを落とすと、ページの題名の読み直しに消される）。中身ごと告げる親（`InfiniteScroll`）の中では、`AnnouncedByParent` で黙る（同じ日に聞いて、「さらに読み込み中…」は 1 回だけ読まれた）。

この形は `src/components/_internal/useAnnounce.tsx` にまとめてある（T367）。**部品は自前の領域を書かず、このフックを使う**（`npm run check:announce` が、`VisuallyHidden` に `role="status"` / `role="alert"` / `aria-live` を付けた部品を落とす。`audit:lib`）。

```tsx
// 操作のときに告げる（並べ替え・ページ送り・ファイルを選んだ）
const { announce, clear, region } = useAnnounce();
announce(t("dataGrid.sorted_ascending", { column }));
announce(t("fileupload.selected", { files }), { delay: 700 }); // ほかの読み上げと重なる瞬間は待つ

// 状態から文が決まる（選んだ件数・開いている通知）。文が変わったときだけ告げる
const region = useAnnounceValue(open ? t("selection_bar.selected", { count }) : t("selection_bar.cleared"));

return <div>{region}{/* 中身 */}</div>; // 領域は部品の中に、いつも描いておく
```

フックが引き受けていること: 領域を最初から空で置く・同じ文を続けて告げるときにいったん空にしてから入れる（同じ文字のままだと DOM が変わらず、読まれない）・`delay` のあいだ空にして待つ・アンマウントで待ちを取り消す・`role: "alert"`（Snackbar の警告・危険）。領域を文書に 1 つだけ置く形にしないのは、`aria-modal` のダイアログの外にある領域が、スクリーンリーダーに無視されることがあるため（Lightbox はダイアログの中から告げる）。

| やること | 理由（実機で起きたこと） |
|---|---|
| 領域は、**先に**置く。閉じている・まだ何も起きていないあいだも、空のまま描いておく | 領域を中身ごと差し込むと、「領域が現れた」としか見られず、文は読まれない（Toast・Snackbar） |
| 領域を入れ子にしない。見えている通知そのものには `role="status"` を付けず、告げるのは別の、画面に見えない領域にする | 外側に `aria-live` の入れ物を先に置き、中に `role="status"` を残した形は、読まれなかった（Toast の 1 回目の直し） |
| 最初の描画では告げない。告げるのは、利用者が操作したときだけ。自動で変わるもの（Carousel の自動再生）では告げない | 開いただけで読まれる・数秒ごとに読まれ続ける、を避ける |
| ほかの読み上げが走る瞬間は、少し待ってから入れる | ファイルを選ぶ画面が閉じた直後は、フォーカスが戻る読み上げが走っていて、同じ瞬間の書き換えは読まれない（FileUpload は 0.7 秒待つ） |
| 文は、「全体の中のどこか」を言う（`5 ページ中 2 ページ目`・`3 枚中 2 枚目: 題`）。`labels` で差し替えられるようにする | 押した結果、どこへ動いたかが分かる |

**Provider を持つ部品は、Provider が領域を 1 つ持つ**（`ToastProvider`・`SnackbarProvider`）。出すたびに部品ごと置くと、領域も一緒に差し込まれる。

**確かめ方**: 機械で言えるのは「操作の前から領域が在り、操作のあとで文字が変わった」まで（単体テストか、Playwright で `role="status"` の中身を読む）。**声に出るかは、実機で聞くまで分からない。** 直したら、Storybook を手元で起動して、人に聞いてもらう（`MAINTENANCE.md` の 7-4）。

逆に、フォーカスを動かして知らせる形もある。`Tour` は、ステップごとにダイアログを作り直して、フォーカスを新しいダイアログへ入れ直す（面そのものが入れ替わるときは、こちらが合う）。

## ボタンの `type` を省かない

部品の中の `<button>` には、`type="button"` を必ず書く（`asChild` を持つなら `type={asChild ? undefined : "button"}`）。省くと HTML の既定で `submit` になり、フォームの中に置いた部品のボタンを押しただけで、フォームが送信される。画面にエラーは出ない。2026-12-30 に、`Pagination` の「次へ」と `Carousel` のボタンで見つかった。`npm run check:button-type`（`audit:lib`）が、書いていないものを落とす。

## 部位名（data-part）

部品の中で描く要素のうち、利用者が見た目を変えたくなるものには `data-part="…"` を付けます（T384・2026-11-15 のユーザー判断で案 (b)）。WIM の部品の CSS は `@layer component` の中なので、利用者が層の外に書いた `.my-calendar [data-part="day"] { … }` は、詳細度に関係なく勝ちます。props は増やしません（`classNames={{ day }}` のような口は足さない）。

部位名は公開の約束です。`check:part-api` が `part-api-snapshot.json` に凍らせ、消す・変えると落ちます（利用者の CSS が黙って当たらなくなるため。破壊的変更として changeset に書く）。足したときも落ちるので、`npm run check:part-api:update` の差分をコミットに含めます。

| 規則 | 例 |
|---|---|
| 役割の名前を、小文字の kebab-case で付ける。見た目の名前にしない | `prev-button`（`left-arrow` ではない）・`day`・`column-header` |
| 状態を名前に入れない。状態は既存の `aria-*` / `data-*` / `:disabled` で狙う | `[data-part="day"][aria-selected="true"]`（`selected-day` を作らない） |
| 同じ役割は、どの部品でも同じ名前にする。既に `styles={{ … }}` のキーがある部品は、そのキーを kebab-case にした名前にそろえる | Select の `styles.searchInput` → `search-input` |
| 同じ役割の要素が並ぶときは、全部に同じ名前を付ける | 日付のセル全部が `day` |
| 部品の根には付けない（`wim-<name>` のクラスと `className` がある）。公開している子部品（`KanbanBoard.Card` など）の根には付ける ── データの props から部品が中で描くとき、利用者は `className` を渡せない | Kanban の `column`・`card` |
| 値は文字列の直書きにする。式（`data-part={x}`）はソースから名前が読めず凍らせられないので、検査で落ちる | — |

付けた部位は Docgen の Anatomy 節に `[data-part="…"]` として出ます（`scripts/lib/parts.js` が、検査と文書の両方へ同じ数え方で渡す）。DOM に届くこと（`Slot` や `Transition` が属性を落とさないこと）は `src/components/data-part.test.tsx` が部品を開いて確かめるので、部位を持つ部品を足したら、そこへ全部位を出す手順を足します。

## メディアクエリ vs コンテナクエリ

| 用途 | 使用するクエリ | mixin |
|------|--------------|-------|
| ビューポート全体に依存するレイアウト（AppShell、Dialog、グローバル余白など） | メディアクエリ | `@include up()` / `@include down()` |
| ページ内に配置されるUIコンポーネント（サイドバーの有無で表示サイズが変わりうるもの） | コンテナクエリ | `@include container-up()` / `@include container-down()` |

判断基準： コンポーネントがサイドバーや他のレイアウト要素と並んで配置されたとき、ビューポート幅ではなくコンポーネント自身の幅でレイアウトを切り替えるべき場合はコンテナクエリを使用してください。

コンテナクエリを使う場合の注意： `container-type: inline-size` を付与した要素は `contain: inline-size` が暗黙的に適用されます。`display: flex` のコンテナに付与すると子要素のパーセンテージ幅計算が壊れることがあります。その場合はメディアクエリに留めてください（例: ButtonGroup）。
- 複雑なコンポーネントでは、矢印キーによるスムーズなフォーカス移動など、WAI-ARIAの仕様に基づいたキーボードナビゲーションを実装してください。
- `input` や `textarea` など、ユーザーが入力・選択する部分のplaceholderは、説明・指示・制限事項ではなく、実際にユーザーが入力するような内容にしてください。
  - 例外: `type="password"` の入力には placeholder を付けないでください。平文で表示される placeholder はパスワードの入力例として機能せず、伏字風の文字列（`••••••••`）は入力済みと誤認されるためです。文字数などの制約はヘルパーテキストで伝えてください。

# アクセシビリティ

- `eslint-plugin-jsx-a11y` のチェックを通過してください（lint時に自動チェックされます）。
- インタラクティブ要素には適切な `role` 属性を付与してください。
- 視覚的なラベルがない要素には `aria-label` または `aria-labelledby` を必ず付与してください。
- 補足説明が必要な要素には `aria-describedby` を使用してください。
- 入力部品の `required` は、見える「必須」の印（aria-hidden）だけで終わらせず、欄にも伝えてください。`textbox`・`combobox`・`radiogroup` などは `aria-required`、持てない役割（`group`・`slider`・`button`・日付や色の `input`）は `useRequiredHint`（`src/components/_internal/`）で説明として結び付けます。`field.consumers.test.tsx` が全部品で見張ります。
- モーダルやドロップダウンなどフォーカスを閉じ込める必要がある場合は、フォーカストラップを実装してください。
- カラーコントラスト比はWCAG AA基準を満たしてください（通常テキスト: 4.5:1以上、大テキスト: 3:1以上）。
- セマンティックカラートークンを使用していればコントラスト比は自動的に確保されます。

---

## 複合 UI / レシピ優先

画面パターンや「よくある組み合わせ」は、まず **Patterns レシピ**（`stories/Patterns/`）に書く。

| やる | やらない |
|---|---|
| 既存 Button / Input / Field / Dialog 等を Stories で合成して示す | 同じ合成を薄い公開ラッパコンポーネントとして量産する |
| 本当に必要な共通配線だけ薄いエントリにする（例: `wimui/rhf`） | Form 全体を包む巨大ラッパをライブラリ本体に増やす |
| レシピが増えたら Patterns 配下にカテゴリを足す | primitives 不足を理由に、説明用だけのコンポーネントを `src/components` に増やす |

判断: 利用者が **props API として依存する状態・a11y・焦点管理**が必要なら公開コンポーネント。単なる配置・配線の見本ならレシピ。
