# wimui

## 0.102.0

### Minor Changes

- 5e4b90f: `ChatToolCall`: new `status="cancelled"`, for a call the user stopped before it finished. It is shown as "Cancelled" (translated) in the quiet secondary color. Before, a stopped call had to be shown as running, done, or failed, and none of them was true.

  The `ChatUI` and `CodeDiffViewer` docs now say where to move focus when a pressed button, such as Stop or Reject, is removed.

  `ChatToolCallStatus` has one more value. If you map it with a `Record` or an exhaustive `switch`, add `cancelled`.

### Patch Changes

- f0d2708: `ChatToolCall` and `ThoughtProcess`: the spinner of a running step is visible in the dark theme. Its contrast with the background was 1.61:1 and is now about 7:1. It uses the same blue as `AgentStatus`.

## 0.101.0

### Minor Changes

- b9b7ffe: - `Tabs`: new `containerClassName`, a class for the outer container. Use it to give the tabs a height: the tabs fill the container and the open panel scrolls. Before, neither `className` nor `style` reached the outer container, so the tabs could not fill the rest of a column. Nothing changes when it is not passed.
  - `Splitter.Panel`: a panel given `aria-label` or `aria-labelledby` always has `role="group"`. Before, the name had no effect unless the panel scrolled.

### Patch Changes

- cf9cb64: Screen readers now hear what an AI chat is doing.

  - **`AgentStatus`**: a change of `status` or `message` is read out, a moment after it appears, so that a message added at the same time does not drown it out. Before, nothing was, because the visible label was hidden from screen readers and only the region's name changed. `role="status"` is now on a visually hidden element inside the root. With `showLabel={false}` the label stays in the region for screen readers.
  - **`ChatMessageList`**: it is now a `role="log"` named "Conversation" (translated), so a message added to it is read out. Pass `aria-label` to rename it, or `aria-live="off"` to keep it quiet. When it scrolls it is a tab stop, so a conversation with nothing to press in it can be scrolled from the keyboard.
  - **`ChatToolCall`**, **`StreamingText`**: inside the list, a tool call is not announced on its own, and a streamed answer is read once, when it is complete.

  If your app already announces new messages through its own live region, remove that or pass `aria-live="off"` to `ChatMessageList`, or they are read twice.

- 866669a: `CodeBlock` and `CodeDiffViewer` headers:

  - A long `filename` wraps instead of pushing the buttons out of the frame, where they were cut off and could not be pressed.
  - `CodeBlock` shows `filename` as written. It was lowercased, so `dueDate.ts` read as `duedate.ts`. A `language` label is still lowercase.

- e16435a: `CodeDiffViewer`: screen readers now hear which lines were added and which were removed. The "+" and "−" marks were hidden from them with nothing in their place. Changed lines start with "Added" or "Removed" (translated). The words are not visible and are not included when the code is selected and copied.
- f08d0a1: `Terminal`:

  - The copy button no longer includes ANSI color codes in the copied text.
  - `autoScroll` pauses while the reader has scrolled up, and resumes when they return to the bottom. Before, every new line pulled them back down. Turning `autoScroll` back on, or clearing the output, starts following again.

## 0.100.2

### Patch Changes

- 604763c: `ContextMenu`, `HoverCard`, `ScrollArea` and the scrolling frames of `CodeDiffViewer`, `CodeBlock`, `ChatToolCall` and `Splitter` now work better with a keyboard and a screen reader.

  - **`ContextMenu`**: opening the menu with Shift+F10 or the Menu key now moves focus to the first item. Before, the menu appeared but focus stayed on the region, so no item could be chosen. The region also describes how to open the menu.
  - **`HoverCard`**: when keyboard focus opens the card, its content is announced. Before, a screen reader was told nothing.
  - **`ScrollArea`**: the region is now a `role="group"` named "Scrollable area" (translated). Before, it had no role or name, so a screen reader read its whole content instead. Pass `aria-label` or `aria-labelledby` to name what it holds.
  - **`CodeDiffViewer`**: when the code is wider than its frame and the frame becomes a tab stop, it is now a `role="group"` named "Code before", "Code after" or "Code changes" (translated).
  - **`CodeBlock`, `ChatToolCall`, `Splitter.Panel`**: the same, for a frame that overflows. `CodeBlock` uses `filename` or "Code", `ChatToolCall` uses its "Input" and "Output" labels, and `Splitter.Panel` uses "Scrollable area" unless you pass `aria-label`.

- d430f06: Progress colors are easier to see. This affects `Progress`, `ProgressRing`, `ScrollProgress`, `UsageMeter` and `PasswordStrength`.

  - The `neutral` bar of `Progress` had the same color as the rest of the track, so the progress could not be seen at all. It is now a visible gray, in both themes. `neutral` in `ProgressRing` and `ScrollProgress` uses the same gray.
  - In the light theme, `warning` is a darker orange (`#d15500`). Its contrast against the track goes from 2.32:1 to 3.85:1. Other warning colors do not change.
  - `PasswordStrength` uses the same colors, for both the filled bars and the empty ones. The filled bars now stand out from the empty ones by at least 3:1. Before, "Strong" was 1.36:1 in the dark theme, and "Fair" was 1.47:1 in the light theme. The bars also stay visible in forced colors (Windows contrast themes), where they used to disappear.

  To change these colors, set `--wim-comp-progress-fill-warning` or `--wim-comp-progress-fill-neutral`.

- 36d4541: Fewer stops for the Tab key, and names for the stops that had none.

  - `Tabs` and `TabNavigation`: Tab now goes straight to the selected tab. Before, it stopped first on the frame around the tabs, which had no name. When no tab is selected, Tab goes to the first tab that is not disabled.
  - `Table` with `height` or `maxHeight`: the scrolling frame has the name of the table (`aria-label` or `aria-labelledby`), or "Scrollable table" if the table has none.
  - `Carousel`: the carousel is named "Slides" by default. Pass `aria-label` to say what it shows.

- b073b7e: `Terminal`: the output (`role="log"`) now has the default name "Terminal" (translated) when neither `title` nor `aria-label` is passed. Before, it had no name, although it is a tab stop while it scrolls.

## 0.100.1

### Patch Changes

- 975215f: - `NodeGraph` and `InteractiveGraph` no longer tell screen reader users about keys that do nothing. A read-only `NodeGraph` used to say that the arrow keys move a node and that Delete removes it. The description now follows `nodesDraggable` and `deleteKeyCode`. `InteractiveGraph`, which only displays a graph, has no key description.
  - In `NodeGraph` and `InteractiveGraph`, the background behind a connection's label fits the text when a web font arrives late.
  - `Label` follows a `text-align` that you pass in `style` or `className`.
- 306a9a7: Screen readers can now tell the nodes and connections of `NodeGraph` and `InteractiveGraph` apart. Before, a node had no name and was read only as "node".

  - A node is named after its `data.label`, or after the text inside it when the label is not text.
  - A connection is named after its label and the nodes it joins, such as "trigger: Start to Process". Before, it used the ids, such as "Edge from 1 to 2".
  - The words "node" and "connection" follow the current language.
  - A name that you set yourself with `ariaLabel` is kept.

- e5b7028: Text no longer spills out of a component, or collapses to one letter per line, in narrow places.

  - `Badge`, `Checkbox`, `Radio` and the `CommandPalette` trigger no longer shrink below their text when they sit in a row with other content.
  - `ToggleGroup` options keep their full text. When they do not fit, the group scrolls sideways, as `SegmentedControl` does.
  - In `Gallery`, the action buttons move to the next row when they do not fit beside the number of selected items.
  - In a `Table` with `mobileCard`, a `<caption>` uses the full width.
  - In a `Banner` narrower than 640px, the title and the description are on separate lines. They used to run together.

- e78db87: A disabled `Switch` is easier to see. Its track was dimmed twice, down to 25% opacity; it is now dimmed once, to 60%, the same as `Checkbox` and `Radio`. Inside a disabled `Fieldset`, the switch is no longer dimmed on top of the fieldset.

## 0.100.0

### Minor Changes

- 32a2349: Accent text and icons now follow `--wim-color-primary`. `--wim-color-text-accent` used to be a fixed blue, so the active tab, spinners, step icons, subtle badges and other accents stayed blue with the `soft` and `bold` presets, or when you set your own primary color. It is now derived from the primary color: darker in the light theme and lighter in the dark theme, so it stays readable. `--wim-color-primary-fill` (the light theme's line chart dots) and `--wim-color-primary-muted` follow the primary color too.

  With the default theme, accent text changes very slightly in light and becomes a little lighter in dark. To keep the previous blue, set `--wim-color-text-accent` to `#04436e` (light) and `#97cbe0` (dark).

- 6c04073: Progress colors are easier to see in the dark theme. In `Progress`, `ProgressRing`, `Slider`, `RangeSlider`, `UsageMeter` and `ScrollProgress`, the filled part used the primary color, whose contrast against the rest of the track was only 1.14:1. It is now a light tint of the primary color (5:1), and the `success` and `info` colors are lighter too. The light theme does not change.

  To change these colors, set `--wim-comp-progress-fill`, `--wim-comp-progress-fill-success` or `--wim-comp-progress-fill-info`.

### Patch Changes

- d59b04a: Ghost and outline `Button` text stays readable with a bright primary color. With the `bold` preset in the light theme, this red text on the page background had a contrast of 4.23:1, below the WCAG AA minimum of 4.5:1. The text color now has a brightness limit, which brings it to 5.23:1. The default theme does not change. The `soft` preset's button text becomes slightly darker.
- d5ecd3f: Labels that stayed in English now follow the display language (English, Japanese and Brazilian Portuguese): the zoom, fit and minimap labels and the keyboard help in `NodeGraph` and `InteractiveGraph`, the default name of `GanttChart`, and the screen reader label of the time section in `ScheduleView`. In English, a few graph labels are reworded, for example "Zoom In" is now "Zoom in".
- cca0bd4: The check mark next to the selected model in `ModelSelector` is visible again in the dark theme. It used the primary fill color, which had a contrast of only 1.14:1 against the selected row. It now uses the accent text color, so it also follows presets and a custom primary color.

## 0.99.2

### Patch Changes

- 27876fc: `Link`: the default `primary` priority now shows more of your primary color and always has a thin underline. It was close to black with an underline on hover only, so on touch screens nothing marked it as a link. The color still follows presets and a custom `--wim-color-primary`. Links inside `Markdown` and `MarkdownRenderer` get the same underline. `secondary` and `tertiary` are unchanged.

## 0.99.1

### Patch Changes

- 4b1e374: `SankeyChart`, `WaterfallChart`, `BoxPlot` and `CandlestickChart`: the column headings of the screen-reader table now follow the current language. They were always in English. The tooltips of `WaterfallChart`, `BoxPlot` and `CandlestickChart` now list the same values (change and running total, the five-number summary, open / high / low / close) instead of an internal "span" range.
- d87088e: `PieChart` and `Treemap`: the column headings of the screen-reader table that the component names itself now follow the current language. They were the raw keys "name" and "value". `Treemap` still uses your `dataKey` as the heading of its value column.
- 2f3b375: `ScatterChart`: the legend entry and the first column of the screen-reader table now follow the current language. They were always "Data Points" and "Name".

## 0.99.0

### Minor Changes

- 5043766: `Heatmap` now fills its plot area with cells. It used to draw a 20px square per cell, so a large chart looked like scattered dots and the bottom row overlapped the X axis labels. Props are unchanged; the axis lines are gone.

### Patch Changes

- f7f1153: Disabled `Checkbox`, `Radio` and `Transfer` rows now show their box. The border used the same pale color as the fill and the fade was applied twice, so the box was nearly invisible on a white surface. A disabled, checked `Checkbox` now draws a check mark instead of a slanted bar.
- ca9c7b3: `Table`: with `mobileCard` / `mobileCardMd`, a `Table.Footer` row now becomes a card like the body rows instead of staying in columns and overflowing. `text-align` set on `Table.Head` now moves the heading text; it used to stay on the left.

## 0.98.0

### Minor Changes

- 5902321: Add `wimui-mcp`, an MCP server that gives coding agents the documentation of the installed version: the setup and composition rules, a search over the components, and the documents of several components in one call. It runs locally and adds no dependency. See "Using with AI" for the configuration.

## 0.97.1

### Patch Changes

- 58f4bf4: `AreaChart` / `BarChart` / `LineChart` / `ScatterChart` / `BoxPlot` / `CandlestickChart` / `WaterfallChart`: the vertical axis is measured again when a web font arrives. It used to keep the width measured with the fallback font, so the labels and the plot could be a few pixels off.
- b9f8c94: `Gallery`: `columns={1}` stays one column at every width. Between 480px and 575px wide it used to switch to two columns.
- 8596d0e: Leaderboard: moved the gold, silver and bronze rank colors out of the component stylesheet and into the shared component color file. The colors are unchanged.
- 0c7a93d: `SegmentedControl` / `ToggleGroup` / `TabNavigation`: the items no longer animate every property. Only the text color, background and focus ring animate, so switching the theme or the density no longer makes padding, size and font weight drift into place.
- 283d212: `llms.txt`, `llms-full.txt` and `dist/llms/<Component>.md`: import paths are now taken from the real public entry points. Components that need an optional peer (`NodeGraph`, `Markdown`, `RichTextEditor`, …) pointed at a subpath that does not export them, `Confirm` and `ChatUI` named exports that do not exist, and ten docs-only names were listed as components. The guide also lists the peers to install, and no longer lists tokens that a stylesheet only mentions in a comment.
- 283d212: `wimui/locales/*`: added the missing `ai`, `layout`, `navigation` and `password` files. The components use these keys, but only four of the eight namespaces were shipped. The built-in translations were not affected.
- ec7bd82: `Tour`: when a step's `target` is not on the page, the step now appears in the middle of the screen with its text and buttons. Before, the page was only dimmed and nothing said what had happened.
- d369cbb: Remove 298 built-in translation strings that no component used (`common`, `components`, `data-display` and `form` namespaces, in all three languages). Components show the same text as before. If your app reads one of these keys from the built-in resources, add the string to your own.

## 0.97.0

### Minor Changes

- ae92628: **画面や器の幅がちょうど境界（480・576・768・992・1200px）のとき、「狭い側」に入らなくなった。** `useBreakpointDown("md")` は 768px ちょうどで false になり、`useBreakpointUp("md")` と同時に true になることはない。以前は両方が true で、狭い画面用と広い画面用のメニューが同時に出た。

  部品の CSS も同じ境界にそろえた。**縦向きの iPad（768px）では、`Sidebar`・`AppShell`・`Navbar`・`HamburgerMenu`（`visibleBelow="md"`）が、狭い画面用から広い画面用の表示に変わる。** 境界より 1px でも狭い幅の表示は変わらない。

  自分の CSS で `@media (max-width: 768px)` と書いて部品に合わせている場合は、`@media (max-width: 767.98px)` に直す。

- ae92628: **`GanttChart` の棒が、終了日（`endDate`）を含むようになった。2 日以上の作業は、棒が 1 日分長くなる。** 1 日から 5 日の作業は、5 日の列の終わりまで伸びる（以前は 4 日の列まで。1 日だけの作業と、翌日に終わる作業が同じ長さだった）。

  作業の終わりを「翌日の日付」で渡しているアプリでは、棒が 1 日長く見える。`endDate` には、作業の最後の日を渡す。

- ae92628: `Rating` の星と読み取り専用の読み上げ名（"3 stars"・"Rating: 3 out of 5"）と、`JsonViewer` の件数（"12 items"・"3 keys"）が、表示言語に従う。以前は英語の固定だった。**表示言語を日本語やポルトガル語にしているアプリでは、文言が英語から変わる。** 英語の文言は変わらない。`Rating` は、`labels` を渡していればそちらを優先する。
- b4eb93e: `ScheduleView` は、`locale` を渡さなければ、ほかの部品と同じ表示言語（`setWimLocale` など）に従う。以前は英語の固定だった。**表示言語を日本語やポルトガル語にしていて `locale` を渡していないアプリでは、見出しとボタンが英語から変わる。** 英語のままにするには `locale="en"` を渡す。

  「今日」ボタンの読み上げ名は、`"ja-JP"` のような地域つきの `locale` でも、見えている文字と揃う。

### Patch Changes

- c3ca084: ai の部品の、通読で見つけた不具合をまとめて直した。

  - `StreamingText`: 書き上がった本文の読み上げから、小文字の s がすべて消えていた（"sunny" が "unny" になる）。
  - `MarkdownRenderer`: 親が描き直すたびに本文が丸ごと作り直され、開いた `CodeBlock` が閉じていた。言語を書かない ``` も `CodeBlock` で描く（以前は行の中のコードの見た目）。`3.` から始まる番号付きリストの番号・表の列の揃え・`c++` のような言語名を捨てない。
  - `Terminal`: ANSI の 39（既定の色）と 22（太字の終わり）に従う。以前は、色と太字が行の終わりまで続いた。
  - `CodeBlock`: `showCopy={false}` で言語もファイル名も無いとき、`maxLines` で畳んだ残りを開くボタンが出なかった。
  - `ThoughtProcess`: 閉じた中のリンクに Tab で入ってしまわないようにした。`isCollapsible={false}` のときは、`defaultExpanded` に関係なく開いておく。
  - `ChatInput`: `defaultValue` が効く。
  - `ChatAvatar`: 画像の読み込みに失敗したあと、`src` を替えると読み直す。
  - `ChatInput` の案内文・`ThoughtProcess` の題・`UsageMeter` のラベルと単位の既定の文言が、表示言語（en / ja / pt）に従う。渡した文言は、これまで通り優先する。

- b4eb93e: `Calendar`・`RangeCalendar`: 外から渡した `value`（範囲は開始日）が別の月の日に替わったら、その月を表示する。以前は元の月のままで、選んだ日が見えなかった。利用者が月を送って見ているあいだは動かさない。
- 985d521: ダークとプリセットの色・角丸・影が、付け方によって違っていたのを揃えた。

  - OS の設定に従うダークで、`data-wim-preset` の角丸と primary が効かず、既定の値のままだった。影も、`data-theme="dark"` を明示したときより薄かった。
  - ページの一部だけに `data-theme="dark"` を付けたとき、影・`CalendarHeatmap` の濃淡・タイムラインの線がライトの色のままだった。その中で、プリセットや、自分で上書きしたテーマに関係のないトークン（角丸など）が既定に戻ることもなくなった。
  - ページの一部だけに `data-wim-preset` を付けたとき、ボタンのホバーやフォーカスの輪など、primary から作る色が既定の青のままだった。
  - ダークの `--wim-color-primary-soft` が、決め打ちの青ではなく primary に追従する。

  OS に従うダークのセレクタは `:root:where(:not([data-theme="light"]))` になり、`:root` や `[data-theme="dark"]` と同じ詳細度になった。`:root` で上書きしたトークンは、`styles.css` より後ろに書いてあれば、OS に従うダークでも効く。

- 379e6c4: The show/hide button of `PasswordInput` and the toggle of a `Spoiler` that starts expanded keep focus when pressed (the button used to be recreated, so focus fell back to the page). `Carousel` no longer slides on a plain tap after a swipe that the browser cancelled.
- 985d521: 全部品のスタイルの通読で見つけた不具合を直した。

  - `Grid`・`SimpleGrid`・`Stack`: 入れ子の内側が、外側のブレークポイント別の列数・向き・間隔を受け継いでいた（内側の `cols={2}` が 4 列になる）。
  - `Dashboard`: `columns` を超える `span` を列数に丸める。`columns={1}` が、中くらいの幅で 2 列に増えなくなった。
  - `Alert`・`Toast`・`Notification`: 長い文字が閉じるボタンの下に潜っていた。
  - `Video`: 独自の操作部がホバーでしか出ず、キーボードでは見えなかった。`Video`・`Audio` の再生位置は、フォーカスの輪郭が出て、押せる高さが 4px から 24px になった。
  - `BackTop`: 見えないあいだも Tab で止まっていた。
  - `Table`: `striped` の奇数行で、選択中の色が見えなかった。
  - `Timeline`: アイコン付きの点で `warning`・`info`・`neutral` の色が付いていなかった。
  - `SwipeAction`: `intent` を省いた操作と `neutral` の文字が、薄い地に白で読めなかった。ダークの `danger`・`warning` の文字色も、ほかの部品と揃えた。
  - `LoadingOverlay`: `backdropVariant="light"` の文言が白で読めなかった。
  - `Marquee`: `vertical` で複製が横に並び、2 周目が空になっていた。高さは親に合わせる。
  - `FloatButton`: 左端に置いたとき、説明が画面の外に出ていた。
  - `Badge`: 点だけの表示の大きさが sm・lg より md のほうが小さかった。sm・md・lg の順に大きくなる（既定の md は約 5px から約 6px）。
  - `List`: 英単語が途中で折り返されていた。
  - `Span`: 押せないのに、カーソルが指の形になっていた。
  - `Title`: 大きいサイズが、Chrome 139 以前などで本文の大きさまで縮んでいた。
  - `BottomSheet`・`CommandPalette`: スマホでアドレスバーが出ているあいだ、画面より高くならない。

- ae92628: 年末の通読で見つけた残りを直した。

  - `AreaChart`・`BarChart`・`LineChart`・`ScatterChart`・`WaterfallChart`・`BoxPlot`・`CandlestickChart`: 縦軸の幅を目盛りの文字に合わせる。44px の固定だったので、6 桁から左が切れていた。小さい数では軸が狭くなり、その分だけ図が広がる。
  - `InputMask`・`CreditCardInput`: 途中を直しても、カーソルが末尾へ飛ばない。
  - `Slider`・`RangeSlider`: 矢印キーなどで値を変えたときも、キーを離したら `onAfterChange` を 1 回呼ぶ（以前はドラッグのときだけ）。
  - `Splitter`: 取っ手の動ける範囲（`aria-valuemin`・`aria-valuemax`）が、両側の面の `minSize`・`maxSize` を反映する。以前は 0 と 100 の固定だった。

- 2c34850: The sleep timer button of `Audio` and the fallback name of an untitled `Video` playlist item now follow the display language (they were always English). `QueryBuilder` takes `labels.andLabel`, `labels.orLabel` and `labels.notLabel`, so you can reword AND / OR / NOT (they stay AND / OR / NOT in every language by default). The tooltip of `Heatmap` shows the number without the untranslated word "Value:". A few rules of `Tabs` and `Lightbox` that sat outside `@layer component` are now inside it, so your own styles can override them.
- b4eb93e: `Watermark` の文字を、テーマの文字色で描く。黒の固定だったので、dark の地ではほとんど見えなかった。テーマを切り替えると描き直す。light の見た目は変わらない。
- c3ca084: data-display の通読で見つけた不具合を直した。

  **操作**

  - `Carousel`: 表示中の番号の点を押すと、以後の操作が効かなくなっていた。中の要素のアニメーションの終わりを、スライドの終わりと取り違えていた。`loop={false}` で複数を見せるとき、最後のほうの点で右に空きが出ていた。
  - `Kanban`: ドラッグを取り消しても、カードがドラッグ中の見た目のままだった。`id` に `:` があると別のカードとして通知していた。盤の外から落とした文字では `onMove` を呼ばない。
  - `SortableList`: 最後の項目の下矢印と、無効の項目へのドロップで `onSortEnd` を呼ばない。
  - `PullToRefresh`: ページや外側の一覧が下へ進んでいるとき、指で上へ戻る動きを奪っていた。途中で取り消されたタッチでは更新しない。
  - `SwipeAction`: タッチが取り消されると、途中の位置で止まっていた。
  - `TreeView`: 無効の項目を Enter / Space で選べた。仮想化した木で、Home / End の行き先へフォーカスが移らなかった。
  - `TreeDiagram`: 選んだ項目が畳んだ枝の中にあると、Tab で入れなかった。
  - `NodeGraph`・`JsonViewer`: 名前や値の入力を終えると、フォーカスが文書の先頭へ落ちていた。
  - `Table.Head`: `sortable` のとき、渡した `onClick` を捨てない。

  **データ**

  - `DataGrid`: 「すべて選択」が、ほかのページの選択を消していた。`infiniteScroll` は、描画のたびに `onLoadMore` を呼ばない。
  - `InfiniteScroll`: 読み込み中（`loading`）は `onLoadMore` を呼ばない。
  - `JsonViewer`: 項目を消したあとなどに、古い値で上書きすることがあった。数として読めない入力は捨てる（前は `null` 相当の `NaN` や 0 になった）。「項目を足す」が、既にある `new_key` を消していた。値を変えずに編集を終えたときは `onChange` を呼ばない。

  **表示**

  - `QRCode`: `renderAs="canvas"` で、既定の色だと全面が黒くなり読み取れなかった。
  - `RelativeTime`: 「60 秒前」「24 時間前」ではなく、「1 分前」「昨日」と出す。
  - `TreeView`: 絞り込みで開いた枝を、読み上げでも「開いている」と伝える。`TreeView.Item` の開閉ボタンの名前が、英語に固定されていた。
  - `Accordion`: `value` に空白があると、見出しと中身の対応（`aria-controls`・`aria-labelledby`）が切れていた。
  - `VirtualList`: 関数の `ref` を渡すと、スクロールしても中身が替わらなかった。
  - `Kanban`: カードの移動ボタンが、押しているあいだ見た目を変える（マウス操作のとき、変わらなかった）。

- c3ca084: form の通読で見つけた不具合を直した。

  **フォームとしての動き**

  - `RadioGroup`・`CheckboxGroup`・`SwitchGroup`: フォームの reset で見た目だけが戻り、持っている値は古いままだった（次の操作が無視されたり、前の選択が復活したりした）。`CreditCardInput` は値が、`CounterTextarea` は文字数が戻らなかった。
  - `Combobox`: 候補を選ぶ Enter で、囲んでいるフォームまで送信していた。
  - `RichTextEditor`: リンク・画像のダイアログの決定が、外側の `<form>` の `onSubmit` を呼んでいた。
  - `Slider`・`RangeSlider`: 無効のときは値を送らない（素の無効の入力欄と同じ）。

  **入力**

  - `InputMask`: 末尾の区切りが足し直され、Backspace で消せなかった。`+81 99` のように固定の数字を含むマスクで、打つたびに数字が重なっていた。
  - `OtpInput`: 値を制御しているとき、途中の桁を消すと残りの桁が左へずれた。貼り付けた文字の空白とハイフンを落とす。
  - `RangeSlider`: キーで動かしたあとに線を押すと、もう片方のつまみが前の位置へ戻っていた。
  - `Slider`・`RangeSlider`: 小数の `step` で `0.30000000000000004` のような値を渡さない。取り消されたタッチでドラッグを終える。右クリックでは動かさない。
  - `Dropzone`: `multiple` でないときは、落とした最初の 1 つだけを受ける。文字やリンクを落としても、選んだファイルを消さない。中の文字の上を通っても、強調が点滅しない。
  - `Mentions`: `onClick`・`onFocus` などが 2 回呼ばれていた。改行でも候補を閉じる。

  **キーボードと読み上げ**

  - `SignaturePad`: 「消す」がキーボードで効かなかった。
  - `RadioGroup`: `name` を渡さないとき、矢印キーで選択肢を移れなかった。内部の名前を付けるので、`name` なしのグループも `FormData` に自動の名前で入る。
  - `MultiSelect`: 選んだ項目の削除ボタンで Enter を押すと、削除されずに一覧が開いていた。
  - `MultiSelect`・`InlineEdit`: 押した要素が消えたあと、フォーカスが文書の先頭へ落ちていた。
  - `Select`: グループと検索を併せて使うと、光っている候補と Enter で選ばれる候補がずれることがあった。
  - `Rating`: 半分の星で Enter を押すと、切り上げられていた。
  - `ToggleGroup`: 矢印キーで選択中の項目へ移ると、選択が外れることがあった。
  - `RadioGroup`・`CheckboxGroup`・`Menubar`: 値に空白があると、名前や説明の対応が切れていた。
  - `Combobox`・`OtpInput`: 「見つかりません」と桁の名前の既定が、英語に固定されていた。

  **その他**

  - `ThemeToggle`・`Video`: ブラウザの保存先を使えない設定で、描画ごと落ちていた。
  - 全部品: `ref` に、後始末を返す関数（React 19）を渡したとき、外れるときに後始末を呼ぶ。前は呼ばずに `null` を渡していた。
  - `wimui/rhf`: メッセージの無いエラーで、入力欄の要素の中までメッセージを探しに行くことがあった。

  **そのほかの部品**

  - `FocusTrap`（`Dialog`・`Drawer` など）: 最後がラジオの組のとき、Tab でフォーカスが外へ出ていた。`<summary>` と、操作部のある動画・音声にも Tab で届く。
  - `ContextMenu`: `disabled` のとき、ブラウザの右クリックのメニューを出す（前は何も出なかった）。
  - `Splitter`: 取り消されたタッチで、幅の変更を終える。
  - `Highlight`: `["type", "typescript"]` のように重なる語では、長いほうを光らせる。
  - `SourceCitationList`: 同じ資料を 2 回並べても、React の警告を出さない。

- c3ca084: 全部品の通読で見つけた不具合を直した（overlay・navigation・layout・feedback・charts・media）。

  **操作**

  - `Dropdown`: 無効の項目があるとき、矢印キーが項目を飛ばしていた（React の StrictMode では、無効の項目が無くても）。
  - `CommandPalette`: 絞り込んだあとの Enter が効かず、無効の項目があると別の項目を選んでいた。
  - `Pagination`: `siblingCount` が 2 以上のとき、ページ番号が 1 つも出ない・同じページが省略記号に隠れることがあった。0 件のとき「次へ」が押せて「1 / 0」と出ていた。省略記号を出すかどうかの境目は `siblingCount * 2 + 5` ページ（前は `siblingCount + 5`）。
  - `Menubar`: 矢印キーで無効のメニューを開けていた。`Menubar`・`Tabs` は、途中に足した項目も並びの順に移る。
  - `Tabs`: `value` に空白があると、タブと中身の対応（`aria-controls`・`aria-labelledby`）が切れていた。
  - `BackTop`・`Navbar.MenuItem`: Space でページも下へ送られていた。中のリンクで Enter を押すと 2 回動いていた。
  - `ContextMenu`: 無効の項目と区切りを押しても閉じない。
  - `Anchor`: Ctrl / ⌘ を押したクリックと、ページの中に行き先が無いリンクをブラウザに任せる。位置を指定した親の中の節と、`%E3%81%82` の形の href でも正しく移る。
  - `Dropdown`・`Menubar`・`Menu.Item`: 渡した `onClick`・`onKeyDown`・`onFocus` を捨てない（`Menu.Item` は、渡すと部品の処理が消えていた）。
  - `Anchor`・`BackTop`・`FloatButton`・`Select`・`Cascader`: 「視差効果を減らす」の設定では、スクロールを動かさずすぐ移す。

  **表示**

  - `Watermark`: 既定の `gap`・`offset`（と直書きの配列）で、描き直しが止まらなかった。文と画像を外すと、透かしも消える。
  - `GanttChart`: 週と月の表示で、棒が見出しの日付からずれていた。
  - `WaterfallChart`: 合計に `3.3000000000000003` のような誤差を出さない。
  - `Affix`: 固定しているあいだに窓の幅を変えても、元の幅のままだった。
  - `Flex`: `gap` の `6xl`・`7xl` が効かなかった。
  - `Alert`・`Notification`: `icon={false}` で空の枠を残さない。
  - `ErrorBoundary`: `fallback={null}` は、何も出さない（前は既定の画面）。
  - `Progress`: `max={0}` で `NaN%` にならない。
  - `Popconfirm`: ボタンの既定の文言が、表示言語に従う。
  - `Navbar.Link`・`Navbar.MenuItem`: `active` を `aria-current="page"` でも伝える。

  **状態**

  - `Tour`: 途中で閉じて開き直すと、途中のステップから始まっていた。
  - `SnackbarProvider`: 続けて呼ぶと最後の 1 件だけを出す。出る前に `hideMessage` したものは出さない。
  - `Image`・`Avatar`: 読み込みに失敗したあと、`src` を替えると読み直す。
  - `Lightbox`: Escape で `onOpenChange(false)` が 2 回届いていた。開き直すと、拡大は元に戻る。
  - `ImageCompare`: つまみを押すと `onPositionChange` が 2 回届いていた。
  - `Video`: 自動再生・ピクチャーインピクチャー・メディアキーで再生が変わっても、ボタンの表示がずれない。2 回タップの 10 秒送りで、再生が切り替わらない。`loading="lazy"`（既定）でも `resumePlayback` が効く。画質や動画を替えても、再生速度が残る。
  - `Audio`: クロスフェードのあと、2 つの音が重なって鳴り続けていた。音量が二重に掛かっていた。リストの中の 1 曲リピートと、1 曲だけの全曲リピートが効く。`src` に配列を直書きしても、親の描き直しで頭に戻らない。`loading="lazy"`（既定）でも `autoPlay` が効く。`hotkeys` の Space が、ボタンの押下を奪わない。複数の曲の `loop` は、全曲リピートとして表示する（動きは前と同じ）。

## 0.96.4

### Patch Changes

- c86d116: コピーのボタンが、何もしていないのにもう一度読み上げられていたのを直した。

  - `CopyButton`・`JsonViewer`・`CodeBlock`・`Terminal`・`CodeDiffViewer`: コピーしたあと、ボタンの名前を「コピーしました」に替えて 2 秒後に戻していたので、スクリーンリーダーが、戻った名前をもう一度読んでいた。結果は読み上げの領域だけで伝え、**ボタンの名前は替えない**。
  - 見た目（チェックのアイコン・緑・ツールチップの文）は変わらない。
  - 押したあとに「コピーしました」という名前のボタンを探しているテストは、`role="status"` の文字を見る形に直す。

## 0.96.3

### Patch Changes

- 803b391: `DataGrid`: セルの中の入力欄で、矢印キー・Home・End が効くようにした。

  - これまでは、入力欄で ← を押すと、文字の間を動かずに、隣のセルへ移っていた。全選択・空白・ページ送りと同じく、入力欄のキーとして扱う。
  - **入力欄から、矢印で隣のセルへは移らなくなる。** Esc を押すとセルに戻り、そこからは矢印で移れる。候補の一覧を開いているときの Esc は、先に一覧を閉じる。
  - チェックボックスとラジオの上では、これまでどおり矢印でセルを移る。
  - セルの中の部品が自分で使ったキーと、セルから開いて body に描いた面の中のキーでは、セルを移らない。

## 0.96.2

### Patch Changes

- 02dbd01: 項目が減ると、キーボードで部品に入れなくなっていたのを直した。

  - `DataGrid`・`TreeView`・`ToggleGroup`・`Menu`: 絞り込みなどで、最後に触った項目が無くなったり無効になったりすると、Tab で止まる場所が 1 つも残らなかった。残っている項目へ入れるようにした。
  - `TreeView`: 最初に選ばれている項目が、閉じた枝の中にあるときも、入れなかった。
  - `Menu`: 先頭の項目が無効だと、矢印キーで動けなかった。サブメニューを開いたり項目を足したりすると、Tab で止まる項目が 2 つになることがあった。

- 89a4b0d: 描いたあとに変えた値が、効いていなかったのを直した。

  - `Carousel`: スライドの枚数や `loop` があとから変わると、別のスライドや空白が出ていた。
  - `RichTextEditor`: `placeholder` をあとから変えても、表示が変わらなかった。
  - `OtpInput`: `length` を増やしても、渡してある `value` の続きが出なかった。減らすと、消えた欄の文字までフォームで送られていた。
  - `FloatButton`: `backTop` をあとから付けると、スクロールするまで消えなかった。
  - `Slider`・`RangeSlider`: `min` / `max` が変わって値が範囲の外になると、つまみが線の外へ出ていた。`Slider` は、`defaultValue` が最初から範囲の外のときも同じだった。`value` を渡していないときは、値そのものを範囲の中に収める。

- c89d8fd: 部品の中に置いた入力欄・ボタン・リンクのキーを、外側の部品が奪わないようにした（0.96.1 の続き）。

  - `TreeView`: `label` に置いた入力欄で、矢印・Home・End を押すと、文字の間を動かず、別の項目へ移っていた。
  - `TreeDiagram`: `renderNode` に置いた入力欄で、矢印・Home・End・Enter・空白が効かなかった。中のボタンで Enter を押すと、ボタンではなくノードが選ばれていた。
  - `Stepper`: `title` や `description` に置いたリンクで Enter を押すと、リンクが開かず、段が切り替わっていた。

## 0.96.1

### Patch Changes

- d59a4a7: コピーのボタンが、結果を伝えるようにした。

  - `JsonViewer`: コピーを押しても、画面に何も出ていなかった。ほかの部品と同じように、2 秒のあいだチェックの印に替わる。
  - `CopyButton`・`JsonViewer`・`CodeBlock`・`Terminal`・`CodeDiffViewer`: コピーできたことを、スクリーンリーダー向けの領域でも告げる。
  - 同じ 5 つの部品: 2 秒以内にもう一度押したとき、「コピーしました」の表示が最初の 2 秒で戻っていた。最後に押したところから数え直す。

- 1e98b9b: フォームの中に置いた部品のボタンが、フォームを送信していたのを直した。`HoverCard` が開かない場合があったのも直した。

  - `Pagination`（前へ・次へ）と `Carousel`（前後のボタン・点）: フォームの中で押すと、フォームが送信されていた。`BottomSheetTrigger`・`Lightbox`・`CommandPalette` の、`type` を省いていたボタンも同じように直した。
  - `HoverCardTrigger`: `asChild` の子が自分の `ref` を持つと、面が開かなかった。

- ef2ebd9: あとから変えた prop が効かない・画像の順番が逆になる・通知が 2 回届く、の 3 つを直した。

  - `Pagination` の `pageSize` と `Video` の `fit`: 最初の値だけを使っていて、あとから変えても表示が変わらなかった。画面で選び直した値は、これまでどおり残る。
  - `RichTextEditor`: 画像を何枚かまとめてドロップすると、逆の順番で入っていた。アップロード中に文字を打つと、落とした場所からずれるのも直した。
  - `JsonViewer` の `onChange`、`TreeView` の `onSelectedChange`（複数選択）と `onCheckedChange`: React の StrictMode で、1 回の操作に 2 回呼ばれていた。

- 46ff63e: 部品の中に置いたボタンや入力欄のキーを、外側の部品が奪わないようにした。

  - `InteractiveArea`: 中のボタンで Enter を押すと、ボタンではなく面のほうが押されていた。中の入力欄では、空白が打てなかった。
  - `Table.Head`（`sortable`）: 中の入力欄で空白や Enter を押すと、並べ替えが動いていた。
  - `Carousel`: スライドの中の入力欄で ← → を押すと、スライドが送られていた。矢印を自分で使う部品（`Tabs` など）の上でも同じ。
  - `Dropzone`: Enter を 1 回押すと、ファイルを選ぶ処理が 2 回呼ばれていた（開く画面は 1 つだった）。

## 0.96.0

### Minor Changes

- f45f482: `QueryBuilder` の日付の値を、`YYYY-MM-DD` に変えた。**`onChange` で受け取る値の形が変わる。**

  - これまでは `date.toISOString()` の文字列だったので、日本で 12 月 30 日を選ぶと `2026-12-29T15:00:00.000Z` になっていた。これからは `2026-12-30` になる。日時として扱っているところは、必要なタイムゾーンの範囲に直す。
  - 値に `2026-12-30` を渡すと、米国などで 12 月 29 日と表示されていたのを直した。
  - 以前の ISO の文字列も、これまでどおり読める。日付を選び直したときに、新しい形になる。
  - 日付がまだ入っていない条件の欄に、`NaN-NaN-NaN` と出ていたのを直した。

### Patch Changes

- 1622536: 数字と時刻の書き方を、WIM の表示言語に合わせた。

  - `UsageMeter`: 英語の書き方で固定していた。ポルトガル語では `12,500` が `12.500` になる。英語と日本語では変わらない。
  - `Autosave`: 保存した時刻が、ブラウザの言語に従っていた。画面が英語でブラウザが日本語のとき、`18:05` が `06:05 PM` になる。

- 9786bdc: `ThreadList` の削除ボタンが、タッチ端末では見えなかったのを直した。見えないまま押すと、会話が削除されていた。タッチ端末では常に表示し、時刻や本文に重ならないように、行の右を空ける。

## 0.95.2

### Patch Changes

- af1d470: `styles.css` に入っている部品用の初期化が、クラス名の途中に `wim-` を含むだけの、アプリの要素にも効いていたのを直した（`swim-lane` など）。0.95.0 からで、その中の箇条書きの印・リンクの下線・見出しの余白が消えていた。
- 9d34e8c: サーバー描画をするアプリで、画面幅によって変わる部分が、サーバーで描いた幅のまま残ることがあったのを直した。`useMediaQuery`・`useBreakpoint`・`useBreakpointUp`・`useBreakpointDown` と、それを使う `Sidebar`、`slidesToShow` を画面幅で変えた `Carousel` が対象。サーバー描画をしないアプリでは、これまでどおり最初から実際の幅で描く。
- c142c2b: - `RelativeTime`: サーバー描画をするアプリで、ツールチップの時刻がサーバーのタイムゾーンのまま残っていたのを直した。ツールチップはブラウザで付ける。`title` を渡したときは、これまでどおりサーバーの HTML にも入る。
  - `RelativeTime` と `Countdown`: `baseDate` に日付として読めない値を渡すと、`fallback` を出す。これまでは、`RelativeTime` は例外で落ち、`Countdown` は `NaN:NaN` と表示していた。
- 82d51a3: `Snackbar` が自動で消えるまでの時間を直した。

  - `showMessage` に渡した `autoHideDuration` が効かず、どのメッセージも約 5 秒で消えていた。
  - ポインターを一度載せると、次のメッセージまで早く消えていた。
  - 閉じるボタンをマウスで押すと、次のメッセージが自動で消えなかった。
  - 親が描き直されるたびに最初から数え直し、いつまでも消えないことがあった。
  - ポインターが外れると、フォーカスが中に残っていても消えていた。

- e545a76: 単体で使う `Toast` が、一度閉じると、`open` をもう一度 `true` にしても出てこなかったのを直した。`ToastProvider` と `useToast` で出すトーストには、もともと起きない。

## 0.95.1

### Patch Changes

- 4166443: どの部品も使っていない CSS の規則を 3 つ消した（`Loader`・`Spinner`・`Video`）。見た目は変わらない。
- b162d63: どの部品も使っていない CSS の規則を 52 個消した（`Select`・`MultiSelect`・`Cascader`・`TreeSelect`・`LoadingOverlay`・`Text` など 16 部品）。部品が付けていないクラスの規則だけなので、見た目は変わらない。

## 0.95.0

### Minor Changes

- 50791d7: `DateRangePicker` に `disabled` を足した。2 つの日付の欄が、どちらも無効になる。片方だけ無効にするときは、これまでどおり `startProps` / `endProps` に渡す。
- 923713e: `ErrorSummary` を足した。送信に失敗したとき、直すところをフォームの先頭に一覧で出す。項目を押すと、その欄へフォーカスが移る。

  `errors`（欄の `id` と文の配列）と `attempt`（送信した回数）を渡す。回数が増えるたびに一覧へフォーカスが移るので、同じ件数のまま送り直しても気づける。入力中にフォーカスを奪うことはない。`react-hook-form` では、`shouldFocusError: false` にして `formState.submitCount` を渡す。

  `Alert` の `title` は、型が文字列しか受けていなかったので、説明どおり要素も渡せるようにした。

- 022a666: `CalendarHeatmap` に月の見出しを出すようにした。各月の 1 日が入る週の上に、表示中の言語で月の名前が出る。見出し 1 行分だけ背が高くなる。
- 56e8464: `Spinner` と `LoadingOverlay` に `delay`（ミリ秒）を足した。その時間より早く終わった読み込みでは何も出ないので、一瞬だけ出て消えるちらつきが起きない。既定は 0 で、これまでどおりすぐ出る。
- 8359cc0: 読み取り専用（`readOnly`）の欄の枠を点線にした。これまでは普通の欄とまったく同じ見た目で、打っても反応しない欄に見えていた。`Input` と同じ枠を使う部品（`NumberInput`・`PasswordInput`・`SearchInput`・`InputMask`・`TimePicker`・`DatePicker`・`ColorPicker`・`ColorInput`・`SmartSearchInput` など）と、`Textarea`（`CounterTextarea`・`Mentions`）が対象。

  `readOnly` の `Input` を、押すと一覧やダイアログを開く欄として使っている場合は、`aria-haspopup`（`"dialog"` など）を付けると、これまでどおり実線になる。

- b80fab6: `reset.css` を読まなくても、部品が正しく表示されるようにした。

  - `styles.css` に、部品の中だけに効く初期化を入れた。これまでは `reset.css` を読まないと、部品の 4 割以上で寸法が変わっていた。
  - `styles.css` に、ページ全体へ効く規則（`body`・見出し・スクロールバーなど）が混じっていたのを外した。**`reset.css` を読んでいないアプリでは、部品の外の見た目が変わる。** `body` の文字色と背景色は、アプリで決める（例: `body { color: var(--wim-color-text-primary); background: var(--wim-color-surface-app); }`）か、`reset.css` を読む。
  - `styles.css` のあとに `reset.css` を読むと、`reset.css` の規則が部品の見た目に勝っていたのを直した。
  - ほかの reset を使うときは、`@import "..." layer(reset);` のように `reset` 層に入れて読む。

- f8c0f16: `Title` の見出しが折り返すとき、行の長さをそろえるようにした。最後の行に 1〜2 文字だけが残らない。日本語の見出しは、対応しているブラウザーでは、言葉の途中ではなく文節で区切れる。1 行に収まる見出しの見た目は変わらない。自分で決めたいときは、`style` で `text-wrap` と `word-break` を上書きする。

### Patch Changes

- 3bd714b: `Autosave` で保存に失敗したとき（`status="error"`）、文字とアイコンが赤くなるようにした。これまでは、保存中と同じ灰色のままだった。
- a294e0b: `EmptyState` と `BentoGrid.Item` の `title`、`Badge`・`Chip`・`Tag` の `content` に、要素を渡せるようにした。説明では要素も渡せることになっているのに、文字列以外を渡すと型エラーになっていた。変わるのは型だけで、動きは変わらない。
- 5420129: `readOnly` を付けた欄で、値を変えられてしまう不具合を直した。

  - `SearchInput`・`TimePicker`・`SmartSearchInput`・`DatePicker`、`allowClear` を付けた `Input`: 消すボタンを出さない
  - `DatePicker`: カレンダーを開かない。支援技術にも読み取り専用と伝える
  - `ColorPicker`・`ColorInput`: 色を選ぶ画面を開かず、見本を押しても変わらない
  - `TimePicker`: 時計を押しても例外が出ない

- 1ac6bd9: `Select` を開いた時点で、いまの項目が決まるようにした。選択済みがあればその項目、無ければ最初の選べる項目から始まる。

  これまではどの項目も選ばれておらず、開いた直後に Enter を押しても何も起きなかった。`MultiSelect`・`Combobox`・`Cascader` と同じ動きになる。最初の項目へ移るために矢印キーを 1 回押していた操作は、1 回少なくなる。

## 0.94.11

### Patch Changes

- 6429586: 一覧をキーボードで動くとき、いまの 1 項目にだけフォーカスの輪が付くようにした。

  - `Select` と `Combobox` は、全項目に輪が付いていて、どれを選ぼうとしているのか見分けられなかった。
  - `MultiSelect`・`Cascader`・`CommandPalette` は、輪がどの項目にも付かず、薄い背景色だけで示していた。

  Windows のコントラスト テーマなどの強制カラーでも、いまの項目に輪が出る。

- d77183b: `required` を渡すと画面には「必須」の印が出るのに、読み上げソフトには伝わらない部品があったので直した。

  - `SmartSearchInput`・`PhoneInput`・`DateRangePicker`（2 つの日付の欄）・`ToggleGroup`（1 つだけ選ぶとき）: 欄に `aria-required` を付けた。
  - `CheckboxGroup`・`SwitchGroup`・`ToggleGroup`（複数選ぶとき）・`Slider`・`RangeSlider`・`Transfer`・`SignaturePad`・`Dropzone`・`TimePicker`・`ColorPicker`、`Input` の `type` が日付・時刻・色のとき: `aria-required` を持てない役割なので、「必須」を説明（`aria-describedby`）として結び付けた。`Dropzone` などに付けていた、読み上げに渡らない `aria-required` は外した。

  画面の見た目は変わらない。

## 0.94.10

### Patch Changes

- 57bacdf: `CounterTextarea` に `error` を渡しても、エラー文が出るだけで、欄そのものにエラーの状態が付かなかったのを直した。`Textarea` と同じく、枠がエラーの色になり、`aria-invalid` が `true` になる。
- e64995f: 入力の部品に `aria-describedby` と `error` を両方渡すと、片方が欄に結び付かなかったのを直した。両方が、説明・エラー文の順で結び付く。

  - エラー文が落ちていた: `Input`・`Textarea`・`NumberInput`・`Combobox`・`DatePicker`・`TimePicker`・`ColorPicker`・`Mentions`・`Rating`・`SmartSearchInput`
  - `aria-describedby` が落ちていた: `Select`・`MultiSelect`・`TreeSelect`・`RichTextEditor`・`SignaturePad`（後の 2 つには、受ける prop が無かったので足した）

  `SmartSearchInput` は、`error` を渡しても `aria-invalid` が `true` にならなかったのも直した。

- 7fa97a1: 入力の部品に渡した `id` が、画面のどの要素にも付かなかったのを直した。操作する要素が 1 つの `Select`・`MultiSelect`・`Cascader`・`TreeSelect`・`Slider`・`FileUpload`・`Dropzone` は、その要素に付く。複数ある `DateRangePicker`・`RangeSlider`・`Transfer`・`SignaturePad` は、まとまりの枠に付く。`DateRangePicker`・`Dropzone`・`FileUpload`・`SignaturePad`・`Transfer` には、`id` を受ける prop が無かったので足した。

  `Select`・`MultiSelect`・`Cascader`・`TreeSelect` に `id="x"` を渡していたとき、引き金の要素の id は `x-trigger` から `x` に変わる。`x-trigger` を CSS やテストで指していたら、`x` に直すこと。

## 0.94.9

### Patch Changes

- f2d987f: 日本語などの変換中に押した Enter と Escape を、部品の操作として扱わないようにした。変換を確定する Enter で、`ChatInput`・`PromptInput`・`SmartSearchInput` が送信し、`TagInput` がタグを作り、`InlineEdit`・`JsonViewer`・`NodeGraph` が編集を確定し、`Combobox`・`Mentions`・検索できる `Select`・`CommandPalette` が候補を選び、`Pagination` がページを移っていた。変換を取り消す Escape では、入力欄を囲む `Dialog` などの面と、`TreeSelect` のパネルが閉じていた。
- c25a7f4: 検索できる `Select` の検索欄で、空白を打てなかったのを直した。空白キーが、いまの候補を選ぶ操作として扱われていた。検索欄では Enter で選ぶ。検索欄の外（引き金）の空白は、これまでどおり一覧を開く。

## 0.94.8

### Patch Changes

- e3c4a02: `ChatUI` のツール呼び出しの開閉ボタンで、Windows のハイコントラストなどの強制カラーのとき、キーボードのフォーカスが見えなかったのを直した。
- 0c06119: `diff` 10 で `CodeDiffViewer` / `JsonDiffViewer` が動くことを確かめ、peer の範囲を `>=9.0.0` から `^9.0.0 || ^10.0.0` にしました。まだ出ていない major は、確かめるまで受け付けません。
- 3fb6f56: 同梱の `llms.txt` / `llms-full.txt` に、ほかのライブラリで使われている呼び名を 5 部品（`InputMask`・`PasswordInput`・`Spinner`・`Stepper`・`Marquee`）と、採らない演出 2 つに足した。

## 0.94.7

### Patch Changes

- 7384ea4: `ChatUI`・`PromptInput`・`SmartSearchInput` の入力欄と、公開している `useAutoResize` が、入れ物の幅だけが変わったとき（サイドバーの開閉など）と、Web フォントがあとから届いたときにも、高さを測り直すようにした。以前は値か窓の大きさが変わるまで古い高さのままで、折り返して増えた行が隠れ、スクロールでも読めなかった。

## 0.94.6

### Patch Changes

- 5efa355: `ScheduleView` の `@fullcalendar/react` を `7.2.0` ちょうどに固定した。FullCalendar の CSS は `styles.css` に同梱しているが、そのクラス名は FullCalendar の版ごとに変わるため、以前の `^7.1.0` では、同梱の CSS と違う版（7.2.0 など）を入れるとレイアウトが崩れた。`ScheduleView` を使っている場合は、`npm install @fullcalendar/react@7.2.0` で版を揃える。

## 0.94.5

### Patch Changes

- c299209: `Label` の `requiredLabel` と `optionalLabel` が効くようになった。以前は渡しても「必須」「任意」の文言が変わらず、値が `<label>` 要素の属性として DOM に出ていた。

## 0.94.4

### Patch Changes

- 5940ef7: `Label` で囲んだ欄の、読み上げの名前を見出しの文字にそろえた。

  - `Select`・`MultiSelect`・`Cascader`・`Slider`・`Rating`・`PhoneInput`（電話番号の欄）は、`Label` で囲んでも名前が空だった。`TreeSelect` と `TagInput` は、見出しではなく部品の既定の文字が名前になっていた。
  - `Input` の `suffix`・`ColorInput`・`CreditCardInput`・`CounterTextarea`・`Combobox` は、単位・文字数・「該当なし」などが名前に混ざっていた。単位とカードのブランドは、今までどおり説明として読まれる。
  - 欄に `label`・`aria-label`・`aria-labelledby` を渡しているときは、今までどおりその名前を使う。`Label` に `htmlFor` を渡しているときも変わらない。

  テストで、混ざった名前（例: `"Weight kg"`）で欄を探しているときは、見出しの文字だけに直す必要がある。

- dfa2806: 役割と状態の食い違いを直しました。

  - `Chip`: `onClick` と `onDelete` を両方渡したとき、ボタンの中にボタンを描いていたのを、並んだ 2 つのボタンにしました。このとき、`className`・`data-*`・`ref` はチップ全体の `span` に、`aria-*` と `tabIndex` は押すほうのボタンに付きます。`ref` でフォーカスを当てているときは、書き換えが要ります
  - `TreeSelect`: 開くのは dialog なので、`aria-haspopup` を `"tree"` から `"dialog"` にしました
  - `SpeedDial`: 開くのは menu ではないので、`aria-haspopup` を外しました
  - `Chip`・`FloatButton`・`InteractiveArea`・`AILabel`・`SplitButton`: 渡した `aria-disabled` が、無効の見た目に出るようになりました。`SplitButton` では 2 つのボタンの両方に付き、メニューは開きません。`AILabel` の説明も開きません。`Dropdown` は、引き金が `aria-disabled` のあいだ開かなくなりました
  - `JsonViewer`: 開閉のボタンの名前にデータの中の場所を入れ（「items[0]: { ... }」）、開いているかどうかを `aria-expanded` で伝えるようにしました
  - `Dialog`: `className` は以前から効果が無いので、非推奨にしました。`Dialog.Content` に渡してください

- 262a882: 押すものもスクロールする先も無いのに、Tab で止まっていた箇所を外しました。

  - `CodeBlock`・`CodeDiffViewer`・`JsonDiffViewer`・`ChatToolCall`・`Terminal`・`Splitter.Panel`・`AppShell` の本文・`Kanban`: 中身がはみ出しているあいだだけ、Tab で止まります。はみ出していれば、これまでどおりキーボードでスクロールできます
  - `Breadcrumb`: 現在のページは押せないので、`role="link"` と Tab の停止点を外しました。左右の矢印キーでも飛ばします。`aria-current="page"` は残ります。テストで現在のページをリンクとして探しているときは、書き換えが要ります
  - `GaugeChart`: 弧と図の 2 か所で止まらなくなりました

## 0.94.3

### Patch Changes

- ac42042: `Carousel` の見えていないスライドを、読み上げと Tab の対象から外しました。以前は、ループ用の複製も含めて全部が対象で、同じスライドが 3 回ずつ読み上げられ、Tab が見えないリンクを通っていました。フォーカスのあるスライドが枠の外へ出ると、フォーカスはカルーセルの領域へ移ります。
- 36853e7: 繰り返す項目のボタンと入れ物に、読み上げで区別できる名前を付けました。以前は、どの項目でも同じ名前でした。

  - `Kanban`: カードの移動ボタンの名前に、カードの中身を入れました（「カードを移動 ログイン画面の修正」）
  - `QueryBuilder`: ルールと入れ子のグループに、上から順の番号を付けました（「ルール 2」「グループ 3、OR」「ルール 3.1」）。グループの名前は、英語のほかに日本語とポルトガル語でも出ます。`labels` の `ruleAriaLabel` と `removeGroupAriaLabel` に渡した文字の後ろにも、番号が付きます
  - `JsonViewer`: 追加ボタンの名前に、足す場所を入れました（「items[0] に項目を追加」）

  テストで `"Move card"`・`"Rule"`・`"Remove group"`・`"Add item"` を名前の完全一致で引いているときは、書き換えが要ります。

## 0.94.2

### Patch Changes

- a932b9e: `Label` で囲んだ `Select`（消去ボタンあり）・`MultiSelect`・`TagInput` の値が、ラベルの文字を押すだけで消える不具合を直しました。ラベルの文字を押すと、中のボタンではなく欄へフォーカスが移ります。左のアイコンをボタンにした `Input` など、ボタンが欄より前にある部品でも同じです。

## 0.94.1

### Patch Changes

- ef4945a: `Dialog` や `Drawer` の中で開いた面を Escape で閉じると、外側の `Dialog` や `Drawer` まで一緒に閉じてしまう不具合を、次の 9 部品で直しました。1 回目の Escape は中の面だけを閉じ、次の Escape で外側が閉じます。

  - `CommandPalette` / `ContextMenu` / `Menubar` / `Tour` / `Kanban`（カードの移動の一覧）/ `Mentions`（候補の一覧）/ `JsonViewer`（値の編集）/ `ScheduleView`（「+N more」の一覧）
  - `HamburgerMenu` は、外側だけが閉じてメニューが開いたまま残っていました

## 0.94.0

### Minor Changes

- f41147d: `Combobox` に `onInputChange` を足しました。入力欄の文字が変わるたびに、その文字を渡します（入力・選択肢の選択・クリア・フォームのリセット）。選択肢に無い値を React のコードで受け取れるようになります。`onChange` は、これまでどおり選択肢を選んだときだけ呼ばれます。
- 3b517bd: `SortableList` の各項目に「移動」ボタンを足しました。開くと「上へ」「下へ」を選べます。ドラッグも矢印キーも使えないとき（スクリーンリーダーがページを読み進めているとき、指で操作するときなど）でも並べ替えられます。ボタンは、ふだんは見えず、マウスを載せるかフォーカスが入ると項目の右端に出ます。指で操作する画面では、いつも見えます。

  見た目と構造で変わる点: ボタンの場所をいつも空けておくので、項目の中身に使える幅がその分だけ狭くなります。項目の中身は `display: contents` の `span` で包まれます（配置は変わりませんが、`li > *` のように直下の要素を指す CSS は当たらなくなります）。

  項目の中の入力欄やボタンで矢印キーを押したとき、項目が動いてしまう不具合も直しました。

### Patch Changes

- 45c3904: `CalendarHeatmap` の不具合を 3 つ直しました。日本など UTC より進んだ地域で、マスが 1 日ずれた曜日の行に入っていました。また、土曜に始まるうるう年（2028 年など）では、最後の日が表示されていませんでした。マスにはキーボードで届くようになり、Tab で止まるのは全体で 1 回、左右の矢印キーで 1 週間、上下で 1 日、Home / End で最初と最後の日へ動き、フォーカスしたマスの詳細がツールチップに出ます。英語で固定だったツールチップと読み上げの文は、表示言語に合わせて出ます（英語の文も「2024-01-01, activities: 5」の形に変わります）。
- d905c5f: `CreditCardInput` が、判別したカードブランドの名前（Visa など）を欄の右側にカードの絵の代わりに表示し、変わったときにスクリーンリーダーへ告げるようになりました。2221〜2720 で始まる Mastercard も判別し、渡した `className` も付きます。`CreditCardInput` と `InputMask` の `onChange` には本物のイベントが届くようになり、`e.target.name` / `e.target.id` / `e.preventDefault()` が使えます。
- c97444c: `GanttChart` の不具合を 2 つ直しました。同じ画面に 2 つ以上置いたとき、上下の矢印キーで 1 つ目のグラフへフォーカスが飛んでいたのを、自分のグラフの中で動くようにしました。また、日付をブラウザの言語ではなく WIM UI の表示言語（`setWimLocale` / `WimProvider` の `locale`）で書きます。対象は、棒の読み上げ用の名前と、週表示・月表示の見出しです。週表示の見出しは、これまで言語によらず「月/日」の順でした。
- fb2877a: `HoverCard` を Escape キーで閉じられるようにしました。Dialog の中で開いているときは、最初の Escape でカードだけが閉じます。`CodeDiffViewer` と `JsonDiffViewer` は、`view="unified"` を渡しても幅が 768px 以上だと左右に並ぶ表示になっていました。渡した値のとおりに表示します（768px 未満では、これまでどおり 1 列です）。
- 3b517bd: `Breadcrumb`・`AvatarGroup`・`Toolbar` の畳んだ項目の一覧を `Dialog` や `Drawer` の中で開いたとき、Escape を 1 回押すと外側まで閉じていたのを、一覧だけが閉じるように直しました。

  「…」のボタンを押している間の見た目も付けました。

- ba60ffa: `PasswordStrength` の強さが、スクリーンリーダーにも伝わるようになりました。強さが変わると、入力が止まってから「パスワードの強度: 強い」のように告知します。棒の部分は `role="meter"` になり、スコアと強さの名前を持ちます。見た目は変わりません。
- 84b24ee: `SortableList` の項目の読み上げ用の名前が、どれも「ドラッグして並べ替え」になっていたのを、項目の中身の文字に直しました。矢印キーで並べ替えられることは補足の説明として残り、動かすと「2 番目に移動しました」のように新しい位置を告知します。`SortableList.Item` に `aria-label` を渡しているときは、その名前を使います。見た目と操作は変わりません。
- 80b7150: `TreeView` に `nodes` を渡したとき、読み上げ用の「何個中の何番目」（`aria-setsize` / `aria-posinset`）を、見えている全部の行ではなく、同じ階層の中で数えるようにしました。検索で絞り込んでいるときは、見えている項目だけを数えます。見た目と操作は変わりません。

## 0.93.1

### Patch Changes

- aa92e93: `NOTICE` に、`dist/styles.css` に同梱している React Flow（`@xyflow/react`）の CSS の著作権表示と MIT ライセンス文を足しました。0.93.0 までは載っていませんでした。FullCalendar の CSS も、同梱の一覧に載せました。コードと CSS の中身は変わりません。

## 0.93.0

### Minor Changes

- 3419593: `ScheduleView` を FullCalendar 7 で作り直しました（T451）。

  - **破壊的変更: `ScheduleView` の peer が変わりました。** `@fullcalendar/core` / `@fullcalendar/daygrid` / `@fullcalendar/timegrid` / `@fullcalendar/interaction` は要らなくなり、`@fullcalendar/react`（`^7.1.0`）と `temporal-polyfill`（`^1.0.7`）を入れます。`npm uninstall @fullcalendar/core @fullcalendar/daygrid @fullcalendar/timegrid @fullcalendar/interaction` のあと、`npm install @fullcalendar/react@7 temporal-polyfill` を流してください。FullCalendar が要る CSS は `wimui/styles.css` に入っているので、CSS を足す必要はありません。
  - **破壊的変更: `engines.node` を `>=22.12.0` にしました。** FullCalendar 7 は ES モジュールだけで配られていて、`wimui/data-display/schedule-view` を CommonJS（`require`）で読むと、Node.js 22.0〜22.11 では読み込めません（`ERR_REQUIRE_ESM`）。bundler を通して使う場合は影響しません。
  - `ScheduleView` から再公開している型（`EventClickArg` / `EventDropArg` / `DateSelectArg` / `EventChangeArg` / `EventInput` / `EventApi`）は、同じ名前のまま使えます。FullCalendar 7 では `EventClickInfo` などに改名されましたが、古い名前を別名として残しました。
  - 見た目は FullCalendar 7 の classic テーマを土台に、色をすべて `--wim-*` のトークンに繋いでいます。罫線や余白の細部が v6 と少し変わります。
  - 読み上げ: 「Today」ボタンの名前が、見えている文字と揃うようになりました（FullCalendar 7 の既定では、今の期間を表示中に「This Week」と読まれていました）。ビューの切り替えは、FullCalendar 7 がタブ（`tablist`）として出します。
  - `styles.css` は約 3.4 kB（gzip）大きくなります（FullCalendar の骨組みとテーマの CSS）。

## 0.92.3

### Patch Changes

- 17d218f: 同梱している `@radix-ui/react-slot` を 1.5.3 に上げました。`asChild` の子が遅延要素（`$$typeof` が `react.lazy` の要素。サーバーコンポーネントから渡るものなど）のとき、React の `use` で中身を取り出してから重ねます。そのために `@radix-ui/utils`（MIT）も同梱します（NOTICE に記載）。gzip で約 0.1 kB 増えます。
- 16a0715: `Button` / `SplitButton` / `PromptInput`: 読み込み中（`loading`）や送った直後に、押した要素からフォーカスが落ちないようにした。`disabled` 属性を付けるのをやめ、押せないことは `aria-disabled` で伝え、押下は部品の中で止める（`type="submit"` の送信も止める）。`PromptInput` の入力欄は読み込み中に読み取り専用になる。見た目は変わらない。読み込み中の `Button` を `toBeDisabled()` で確かめているテストは、`aria-disabled="true"` を見る形に変える。
- 0d15e41: `Chip`（と、それを使う `MultiSelect`）・`JsonViewer`・`QueryBuilder`・`ThreadList`: 並んだ項目ごとの削除ボタンの名前に、何を消すかを入れた。以前はどの項目でも同じ名前（「Delete」「Delete item」「Remove」「Delete conversation」）で、読み上げではどの項目を消すボタンか区別できなかった。`Chip` は中身（「Delete Design」・ja「Design を削除」）、`ThreadList` は会話の題、`QueryBuilder` のルールはフィールドの表示名、`JsonViewer` は行のパス（「Delete items[0].id」）を名前に入れる。中身やフィールド名が文字でないときは「Delete」になる。上書きの `deleteAriaLabel`・`labels.delete`・`labels.removeRuleAriaLabel` を渡したときは、これまでどおりその文字をすべてのボタンに使う。ボタンを `"Delete item"` や `"Remove"` の名前で引いているテストは、新しい名前に合わせる。
- 2f2fc1b: 押した結果、押した要素自身が押せなくなるボタンで、フォーカスが落ちないようにした。`Pagination` の前へ・次へ（端のページで）とジャンプの「Go」（`DataGrid` のページ送りも同じ）・`Video` のプレイリストの「Next track」（最後の曲で）・`NodeGraph` の「Delete」（選択が無くなる）・`ChatUI` の送信（入力欄が空に戻る）・`Transfer` の移すボタン（選んだ項目が無くなる）・`CodeDiffViewer` の Apply（`isApplying` / `isApplied` のあいだ）。以前は `disabled` 属性を付けていたため、キーボードで押した直後にフォーカスが body へ落ち、次の Tab がページの先頭から始まっていた。押せないことは `aria-disabled` で伝え、押下は部品の中で止める。見た目は変わらない。`ChatInput` は空のとき Enter でも送らない（以前は空の文字列で `onSend` を呼んでいた）。`Button` は `aria-disabled="true"` を渡すと、`disabled` と同じ見た目になり、ポインターでは押せなくなる（キーボードの押下は使う側のハンドラで止める）。これらのボタンを `toBeDisabled()` で確かめているテストは、`aria-disabled="true"` を見る形に変える。

## 0.92.2

### Patch Changes

- 7bb9639: `Audio` のタグ読み取りに使う optional の peer `music-metadata` で、13 を受け付けるようにしました（範囲は `^11.0.0 || ^12.0.0 || ^13.0.0`）。13 で、題名・アーティスト・表のジャケットが読めることを Node と Chromium で確かめています。

## 0.92.1

### Patch Changes

- 13686d4: 読み込み中と読み込み後で、部品の大きさが変わらないようにしました（T446）。

  - `Button` / `SplitButton`: `loading` のスピナーを文字の横に足すのをやめ、中身（文字とアイコン）を見えなくして場所を残し、真ん中に重ねます。幅が伸びて隣の要素が動くことがなくなります（読み上げの名前は「保存 読み込み中」のまま）。`asChild` のときは、これまでどおりアイコンの位置に出します。
  - `DataGrid`: データの無い最初の読み込み（`data=[]` と `loading`）で、空の行を 1 ページぶん（`pagination.pageSize`、ページ送りが無いときは 5 行）置いて場所を取ります。
  - `Image`: `width` と `height` が両方とも数か px のとき、読み込み前からその縦横の比で場所を取り、幅が狭ければ比のまま縮みます。これまでは高さを固定していました。`height` だけのときは、これまでどおり固定の高さです。

- 690ea17: `Dropdown` の引き金を Enter / Space で押したとき、ほかのボタンと同じくクリックとして扱うようにしました。これまでは開閉だけが起き、`onClick` を付けた `Card` や表の行の中に置くと、クリックでは外側の `onClick` が呼ばれるのに、Enter / Space では呼ばれず、揃っていませんでした。押せる面の中に置いた引き金で外側を動かしたくないときは、引き金に渡した要素の `onClick` で `e.stopPropagation()` を呼んでください（`docs/design/composition.md` の必須ルール 17）。

## 0.92.0

### Minor Changes

- cab6efe: 公開 API の穴を 3 つ埋めました（T440）。

  - **破壊的変更: `MarkdownRenderer` の `withAnchors` を削除しました。** 型と説明にはありましたが、どこからも読まれておらず、渡しても何も変わりませんでした。渡しているコードは、その prop を消してください（見た目も動きも変わりません）。
  - `useToast().show()` と `useNotification().show()` が、出した通知の id を返すようになりました。`remove(id)` に渡すと、その通知を自分で閉じられます。
  - `DataGrid` は、行が 0 件のときに既定の文（「データがありません」/ "No data"）を出すようになりました。これまでは `emptyMessage` を渡さないと何も出ず、見出しだけの表になっていました。何も出したくないときは `emptyMessage={null}` を渡してください。読み込み中（`loading` が `true` / `"blocking"`）は、行がまだ来ていないだけなので、空の文を出しません（`emptyMessage` を渡した場合も同じ）。

### Patch Changes

- 7f2e498: `Popover` の面の上限の幅を 448px（`--wim-overlay-max-width-md`）にしました。これまでは画面の幅いっぱいまで伸び、長い文では 1 行が 100 字を超えていました。狭い画面では、これまでどおり画面の幅が上限です。448px より広い面が要るときは、`PopoverContent` に `style={{ maxWidth: ... }}` を渡してください。

## 0.91.2

### Patch Changes

- 9034c18: Pagination: 現在のページにフォーカスがあるときの輪を、塗られた項目の外へ離して描くようにした。以前は輪の色（フォーカスの色）と現在のページの塗りがどちらも primary で、中のボタンに重ねた輪がほとんど見えなかった。強制カラーでは Highlight で描く。
- a2737c5: PullToRefresh: キーボードで更新できるようにした。Tab でフォーカスが来たときだけ、中身の上に「更新」ボタンが現れ、Enter か Space で `onRefresh` を呼ぶ。更新中も押したボタンにフォーカスが残る（`aria-disabled` で二度押しを止め、`disabled` にはしない）。マウスやタッチの見た目は変わらない。ドラッグができないポインタの利用者には、アプリ側に見える更新のボタンを別に置く（WCAG 2.5.1。ドキュメントに追記）。
- 711239d: Tag（と、それを使う TagInput）: 削除ボタンの名前に、何を消すかを入れた（「Delete Design」・ja「Design を削除」）。以前はどのタグでも「Close」で、並べると読み上げでは区別できなかった。中身が文字でないときは「Delete」になる。

## 0.91.1

### Patch Changes

- 83502e0: Menu: 開いているサブメニューを Escape で閉じ、フォーカスをサブメニューの見出しへ戻すようにした。中の項目で押しても閉じる。縦の並び（`vertical` / `inline`）では、中の項目の ← も同じ動き。以前は見出しの上の ← だけが効いた。何も開いていないときの Escape は、これまでどおり外側（Drawer など）へ届く。
- 0fbb296: 長い文が面や画面からはみ出していたのを直した（T439）。

  - Tooltip: 長い文は 300px（HoverCard と同じ上限）で折り返す。以前は 1 行のまま伸び、216 文字で 1280px の画面の右端を越えた。短い文は今までどおり 1 行
  - FileUpload: ボタンとファイル名が横に入りきらなければ、ファイル名を次の行へ送る
  - ToggleGroup: 複数選択（`selectionMode="multiple"`）では、入りきらない項目を折り返す。単一選択は今のまま
  - Stepper: 縦並び（と、狭い幅で縦に組み替えた横並び）の段の文を、残りの幅で折り返す
  - EmptyState などの操作のボタン: 横に入りきらなければ折り返す

  どれも、pt の 390px の画面で横スクロールが出ていたもの。広い画面の見た目は変わらない。

## 0.91.0

### Minor Changes

- b836fff: Combobox・ToggleGroup: `name` を受けるようにした。素の `<form>` の送信（React 19 のフォームの action・サーバーアクションを含む）に値が入る。

  - Combobox: 入力欄の文字を送る。これまでも残りの props として入力欄へ渡っていたが、型に無かった
  - ToggleGroup: 選んだ値を送る（`selectionMode="multiple"` では選んだ値ごとに 1 つ。`FormData.getAll` で読む）。これまでは `name` を受けず、フォームへ値を送らなかった。囲んでいるフォームの `reset` で、制御していないときは `defaultValue` へ戻る。`disabled` のときは送らない

### Patch Changes

- f982d14: Gallery: 選択のツールバーを `Toolbar` の上に作り直した。Tab の停止点は 1 つになり、中のボタン（`renderActions` で足したボタンと、選択の解除）は ← → と Home / End で移る。以前は `role="toolbar"` を名乗るだけで、ボタンがどれも Tab の停止点で、矢印キーは効かなかった。見た目は変わらない。
- b67d660: Input: react-hook-form の `register` をそのまま渡すと、既定値（`defaultValues`）も `reset(values)` の値も画面に出なかったのを直した。制御していないときは、値を入力欄そのものに持たせる。`value` を渡して制御している使い方は変わらず、`value` を `undefined` に戻したときも、以前と同じく空の欄になる。
- 5cb3e72: Video: 設定と再生リストのメニューを、キーボードと読み上げで操作できるようにした（`advancedControls`）。

  - 項目が `menuitem`（画質・速度・表示の選択肢と再生リストの曲は、選ばれているかを持つ `menuitemradio`）を名乗る。戻る・閉じるボタンに名前を付けた
  - 開くと中の項目へフォーカスが移る。↑ ↓・Home / End・文字で項目を移り、→ で設定の一覧を開き、← で戻る。Escape は一覧から設定へ戻り、設定と再生リストでは閉じる。Tab でも閉じる。閉じるとフォーカスは開いたボタンへ戻る
  - 引き金のボタンが `aria-haspopup="menu"` と `aria-expanded` を持ち、開いているときは引き金の Escape でも閉じる
  - 操作ボタンにフォーカスがあるときの Space は、そのボタンを押す。以前は再生の切り替えが押下を止め、設定と再生リストのボタンが Space で開かなかった。メニューの中のキーは、再生のショートカット（Space・M・F・矢印など）に取られない

## 0.90.2

### Patch Changes

- 9a3a87c: InputMask / SmartSearchInput / ColorInput / OtpInput / DatePicker: 囲んでいるフォームの `reset` で、入力した値や選んだ日が残っていたのを直した。制御していないときは既定の値へ戻る（`Input` と同じ）。`OtpInput` は `value` を渡さないとき、空へ戻る。
- c8255d1: Menu / ContextMenu: `Menu.Item` と `ContextMenu.Item` を `Popover` や `Popconfirm` の引き金にすると、押したときに例外で落ちていたのを直した。`onClick` にイベントを渡す（`Dropdown.Item` と同じ）。
- b5bed2c: Splitter: 取っ手にフォーカスして矢印キーを押しても、面の幅が変わらなかったのを直した。横並びは ← →、縦並びは ↑ ↓ で 5% ずつ動き、Home / End で前の面を最小・最大へ寄せる（文書に書いてあった操作）。`minSize` / `maxSize` はドラッグと同じく守る。
- b184185: Tooltip: `Tooltip.Trigger` の `asChild` に、自分の `ref` を持つ子を渡すと、ツールチップが画面の左上に出ていたのを直した。子の `ref` はそのまま届く。
- 33af75c: TreeView: 項目の `label` に置いたボタンや入力欄で Enter / 空白を押すと、その要素が動かず、項目のほうが選ばれていたのを直した。中の要素のキーは、その要素に任せる。項目そのものの Enter / 空白は、今までどおり選ぶ。

## 0.90.1

### Patch Changes

- 00ee840: ContextMenu: 領域の中のボタンや入力欄で Enter / Space を押すと、その要素が動かず（空白も打てず）メニューが開いていたのを直した。キーでメニューを開くのは、領域そのものにフォーカスがあるときだけになる。
- 996dee6: Dropdown: `Dropdown.Item` を `Popconfirm` や `Popover` の引き金にすると、押したときに例外で落ちていたのを直した。項目を選ぶとメニューは閉じるので、確認を出すときはメニューの外の `Dialog` を状態で開く。
- 7b8171d: Input / NumberInput / PasswordInput / SearchInput / TimePicker / ColorPicker / Combobox / Mentions: 囲んでいるフォームの `reset` で、入力した値が既定の値へ戻らなかったのを直した。`value` で制御しているときの値は、これまでどおり利用者が持つ。
- d20a09b: TagInput: タグの削除ボタンが Enter / Space で押せなかったのを直した。キーを押した瞬間にフォーカスが入力欄へ移り、ボタンに届いていなかった。あわせて、削除したあとにフォーカスが文書へ落ちていたのを直し、キーでもマウスでも入力欄へ移るようにした。

## 0.90.0

### Minor Changes

- f6e544e: Sidebar: `onMobileClose` を渡したドロワーが開いている間、ドロワーを名前付きの `dialog` にし、背面を `inert` にして読み上げと操作から外す。`showMobileCloseButton={false}` の構成では、閉じる口になる引き金だけは操作できるまま残す。ヘッダーのほかのボタンは、ドロワーが開いている間は押せなくなる。`onMobileClose` を渡さない場合の動きは変わらない。

### Patch Changes

- f6e544e: Sidebar: `md` 以下で閉じているドロワーの項目が、画面外のまま Tab の停止点になり、読み上げにも出ていたのを直した（0.86.0 から）。閉じている間は `visibility: hidden` にする。

## 0.89.0

### Minor Changes

- 417cf96: DataGrid: `selection.type: "radio"` が効くようにした。行の先頭がラジオボタンになり、選べるのは常に 1 行になる。これまではチェックボックスのまま複数行を選べていたので、この指定で複数行を選んでいた画面は 1 行しか選べなくなる。複数行を選ぶ場合は `type: "checkbox"`（既定）を使う。

## 0.88.0

### Minor Changes

- 0021283: DataGrid: PageUp / PageDown で 1 画面分移動できるようにした。行の選択が有効なときは、Shift+Space で今の行の選択を切り替え、Ctrl+A（Cmd+A）で今のページの全行を選ぶ。セルの中の文字の入力欄では、これらのキーは入力欄のものとして扱う。
- 77a2e62: DataGrid: 列の定義に `rowHeader` を追加した。付けた列のセルは `role="rowheader"` になり、行を移動するときに読み上げがその行の名前を添えられる。付けない場合の動きは変わらない。

## 0.87.0

### Minor Changes

- fc7db9d: Navbar: `Navbar.Menu` を `position="left"` にしたとき、狭い幅で `Navbar.Toggle` がバーの左端に寄るようにした。この指定を使っている画面では、ヘッダーの並びが変わる。ほかの `position` の見た目は変わらない。
- 955b8ed: ToastProvider: 通知が出ている間、F8 で最新のトーストへフォーカスを移せるようにした。Escape でトーストを閉じずに元の場所へ戻り、フォーカスのあるトーストを閉じると次のトーストか元の場所へ戻る。通知が出ている間、領域は名前付きの `region` になる。アプリ側で F8 を使っている場合は、通知が出ている間だけ F8 をこちらが受ける。

## 0.86.0

### Minor Changes

- c9a9cfc: Sidebar: `onMobileClose` を追加した。渡すと、`md` 以下で開いたドロワーに閉じるボタンと Escape が加わり、開いている間はフォーカスがドロワーの中に留まり、閉じると引き金へ戻る。渡さない場合の動きは変わらない。引き金が見えたまま閉じる役も持つ構成（AppShell のヘッダーのハンバーガーなど）では、`showMobileCloseButton={false}` でドロワーの閉じるボタンを消せる。
- fa68628: Sidebar.Item: キーボードで操作できるようにした。`role="button"` と Tab の停止点を持ち、Enter と Space で押せる。`active` は `aria-current="page"` になり、`disabled` では `onClick` が呼ばれなくなる。折りたたんだ状態でも項目の名前は読まれる。項目の中にリンクやボタンを置いている場合は、入れ子の操作要素にならないよう `role` と `tabIndex` を渡して上書きする。

### Patch Changes

- 5d8c946: Kanban: カードの移動先の一覧が、開いた直後の約 150ms だけ後ろのカードの下に描かれていたのを直した。

## 0.85.0

### Minor Changes

- 3610b3e: `DatePicker`（`DateRangePicker` を含む）の暦と、`TreeSelect` の一覧も、body に描くようにした（`Select` などと同じ）。外側に `overflow` で中身を切る箱があっても切れない。見た目の位置は変わらない。どちらの面も開くとフォーカスを面の中に閉じ込める（`role="dialog"`）ので、Tab の順は変わらず、Escape で面だけを閉じて引き金へ戻る（`Dialog` の中に置いても同じ）。

  **DOM の上の位置が変わる**: 面（`role="dialog"`）は、部品の要素の中ではなく body の末尾にある。利用者のテストで、部品の要素の中から日付や木の項目を探している箇所は、`screen` から探す形にする必要がある。

- ef45374: `Menubar` のメニューも、body に描くようにした（`Select` などと同じ）。外側に `overflow` で中身を切る箱があっても、メニューが切れない。見た目の位置（`align="end"` の右寄せを含む）と、キーボードの操作（矢印キーでの隣のメニューへの移動・Tab で閉じて次へ進む・Escape で引き金へ戻る）は変わらない。

  **DOM の上の位置が変わる**: メニュー（`role="menu"`）は、部品の要素の中ではなく body の末尾にある。利用者のテストで、部品の要素の中から項目を探している箇所は、`screen` から探す形にする必要がある。

### Patch Changes

- 2eac436: body に描く一覧・暦・メニュー（`Select`・`MultiSelect`・`Combobox`・`PhoneInput`・`ModelSelector`・`Cascader`・`DatePicker`・`TreeSelect`・`Menubar`）が、開いたまま引き金の上の中身の高さが変わったとき（スクロールせずに引き金が動いたとき）にも、引き金についていくようにした。これまでは元の位置に残り、引き金に重なった。

## 0.84.0

### Minor Changes

- 1bca5a2: `Cascader` の開いた一覧も、body に描くようにした（`Select`・`MultiSelect` などと同じ）。外側に `overflow` で中身を切る箱があっても、一覧が切れない。見た目の位置は変わらず、フォーカスは引き金に残る。

  **DOM の上の位置が変わる**: 一覧（`role="listbox"`）は、部品の要素の中ではなく body の末尾にある。利用者のテストで、部品の要素の中から選択肢を探している箇所は、`screen` から探す形にする必要がある。

### Patch Changes

- 5732e34: `Cascader` で、キーボードで選んだ項目が一覧の見える範囲の外にあるとき、一覧がスクロールして項目を見せるようにした。一覧を body に描くようにした変更のあと、項目を部品の要素の中から探していて見つからず、矢印キーで下へ進んでもスクロールしなかった。
- f760b8e: `Toolbar`・`AvatarGroup`・`Breadcrumb` の畳んだ一覧（「…」「+N」から開く一覧）が、外側に中身を切る箱（`overflow` が `visible` でない箱）の中にあるとき、その箱の余白で開く向きを決めるようにした。これまでは画面の余白だけを見ていて、箱の下端が近くても下へ開き、一覧が箱で切れた。一覧はボタンのすぐ後ろ（DOM の同じ位置）に描いたままで、Tab の順・閉じる判定・読み上げの順は変わらない。箱が上下どちらにも狭いときは、広いほうへ開く（切れは残りうる）。

## 0.83.0

### Minor Changes

- 2c56f51: `ModelSelector` の開いた一覧も、body に描くようにした（`Select`・`MultiSelect` などと同じ）。外側に `overflow` で中身を切る箱があっても、一覧が切れない。見た目の位置と、開閉のアニメーション（一覧の上端を中心に拡大する）は変わらない。フォーカスは引き金に残る。

  **DOM の上の位置が変わる**: 一覧（`role="listbox"`）は、部品の要素の中ではなく body の末尾にある。利用者のテストで、部品の要素の中から選択肢を探している箇所は、`screen` から探す形にする必要がある。

- d82dd14: `MultiSelect`・`Combobox`・`PhoneInput` の開いた一覧も、`Select` と同じく body に描くようにした。外側に `overflow` で中身を切る箱（スクロールする `Dialog` の本文、カードなど）があっても、一覧が切れない（`Dialog` の中の `MultiSelect` で、4 項目のうち 2 つしか見えなかった）。見た目の位置は変わらず、フォーカスは引き金（または入力欄）に残る。

  **DOM の上の位置が変わる**: 一覧（`role="listbox"`）は、部品の要素の中ではなく body の末尾にある。利用者のテストで、部品の要素の中から選択肢を探している箇所は、`screen` から探す形にする必要がある。

## 0.82.0

### Minor Changes

- 14f369b: `Select` の開いた一覧を、body に描くようにした。これまでは引き金の隣に描いていて、外側に `overflow` で中身を切る箱（スクロールする `Dialog` の本文、カードなど）があると、一覧がその箱で切れた。body には引き金と同じ位置と大きさの透明な箱を置き、一覧はその中に、これまでと同じ間隔・向き・横のずれで描く。見た目の位置は変わらない。フォーカスは引き金に残り、検索欄からの Tab は Select の次の要素へ、Shift+Tab は引き金へ進む（これまでと同じ行き先）。

  **DOM の上の位置が変わる**: 一覧（`role="listbox"`）は、部品の要素の中ではなく body の末尾にある。利用者のテストで、部品の要素の中から選択肢を探している箇所（`within(select).getByRole("option")` など）は、`screen` から探す形にする必要がある。外側の要素から一覧を指定している CSS も効かなくなる（部品の `styles.dropdown` などの指定は、これまでどおり効く）。

## 0.81.1

### Patch Changes

- ae2ec47: `InlineEdit` の鉛筆のアイコン（編集できる場所だと分かる手がかり）を、キーボードでフォーカスが乗ったときと、タッチ端末（`hover: none` かつ `pointer: coarse`）でも見せるようにした。これまではホバーでしか見えなかった。キーボードではフォーカスを拾う指定がアイコンの箱に付いていて一度も効かず、タッチ端末では文字をタップした瞬間に編集へ移るので、一度も出なかった。
- 91cfa17: `JsonViewer` の行の操作ボタン（追加・削除など）が、キーボードでフォーカスが乗ったときも見えるようにした。これまでは行のホバーでしか見えず、Tab で乗ったボタンは箱ごと透明のままで、フォーカスの輪も見えなかった。タッチ端末（`hover: none` かつ `pointer: coarse`）では常に見せる。これまでは見えないまま押せた。
- 5e9bb72: `AppShell` で、`Sidebar` を `AppShell.Body` に直接置く組み方（`AppShell.Sidebar` の枠を通さない）でも、狭い幅のドロワーと暗幕がヘッダーの下から出るようにした。0.81.0 では枠の中に置いたときだけ効き、直接置くとヘッダーを覆ってハンバーガーで閉じられなかった。

  `AppShell` の外でも同じ挙動にできるよう、CSS 変数 `--wim-sidebar-drawer-position` を文書に載せた。ヘッダーの下の箱に `position: relative` を付け、この変数を `absolute` で置くと、ドロワーと暗幕はその箱の中に置かれる。あわせて、ドロワーの幅の上限を画面の幅（`100vw`）ではなく基準の箱の幅（`100%`）から引くようにした。狭い箱の中でも、暗幕の帯が残る。

- 5554990: `Table`（`DataGrid` を含む）の固定見出しを、固定表示の層に下ろした。見出しは `--wim-z-sticky` + 10、固定列と交わる角のセルは + 20（本文の固定列は従来どおり `--wim-z-sticky`）。これまでは見出しが `--wim-z-overlay`（Dropdown・Popover と同じ層）、角のセルがその + 20 で、同じ画面のその場に描く一覧（`Select` など）が見出しの下に潜り、角のセルは `Dialog` の面より上に出ていた。表の中の上下の順（固定列 < 見出し < 角のセル）は変わらない。

  `Kanban` の移動先の一覧の `z-index` を `10` から `--wim-z-overlay` にした。同じ画面の固定表示の下に潜っていた。

## 0.81.0

### Minor Changes

- 4a89f52: 0.80.1 で紫（`sf20` `#5c5791`）に変えた既定のアクセントを、青（`v16` `#055d87`）に戻した。紫は Soft プリセットのアクセントと同じ値で、既定と Soft の区別が角丸だけになっていた。戻したのは `primary`・`primary-fill`・`text-accent`（ライト `#04436e` / ダーク `#97cbe0`）、ダークの `primary-soft`・`primary-subtle`（アルファ 0.145）、Badge などの淡い塗りの共通アルファ（0.14 から 0.13）。0.80.1 で変えたページの地とパネルの枠はそのままです。

  `primary` を上書きしていないアプリでは、ボタンやリンク、フォーカス表示の色が 0.80.0 以前の青に戻ります。

- e2a2b25: `Header` の左右の組が 1 行に入りきらないとき、後ろの組を次の段へ落とし、右に寄せるようにした。以前は折り返さず、組の中の文字が詰まって何行にも折れていた（390px で見出しと右の文が 2 行になった）。すべてが入る幅では 1 段のまま。

  あわせて、組と組の間に `--wim-spacing-md` の間隔を入れた。これまでは組どうしが隙間なく接していたので、伸び縮みする組（中央の組など）は、その分だけ幅が縮む。2 段になったときに端へ貼り付かないよう、上下に `--wim-spacing-sm` の余白を足した（1 段では最小の高さ 64px の内側に収まる）。中央の組（`align="center"`）があるヘッダーでは、後ろの組を右に寄せる指定を付けない。

### Patch Changes

- 624d52f: `AppShell` の中で使う `Sidebar`（`responsive`）のドロワーと暗幕を、狭い幅ではヘッダーの下（本文の枠）から出すようにした。ヘッダーは暗幕に覆われず、ハンバーガーはその場で閉じるボタンになる（`Navbar` と同じ閉じ方）。これまでは暗幕がヘッダーも覆い、ハンバーガーは押せず、閉じ方は暗幕を押すことだけだった。暗幕を押して閉じる操作も、そのまま使える。`AppShell` の外で使う `Sidebar` は変わらない（画面全体を基準にする）。基準は CSS 変数 `--wim-sidebar-drawer-position`（既定 `fixed`。`AppShell` は `md` 未満で `absolute` を渡す）で切り替わる。
- 1fa5bd6: 狭い幅でハンバーガーから開いたメニューの上端が、ヘッダーの下に入って押せなかったのを直した。

  - `Navbar.Menu`: バーは開いている間も面より上に残り、トグルが閉じるボタンになる。面の上の余白（35px）がバー（64px）より低く、先頭の項目がバーの下に入っていた。余白をバーの高さ＋`spacing-xl` にした。
  - `AppShell` の `sidebar`: 枠の z-index（90）が重なりの文脈を作り、中の `Sidebar`（`responsive`）のドロワーと暗幕が、ヘッダーの枠（100）の下に閉じ込められていた。ドロワーになる幅（`md` 未満）では、枠の z-index を外した。

- f607192: `Sidebar`（`responsive`）のドロワーに、画面の幅から `--wim-height-xl` を引いた幅の上限を付けた。閉じる手段は暗幕を押すことだけで、暗幕はヘッダーも覆う（0.81.0 の `AppShell` の修正から）。そのため、サイドバー（既定 260px）より狭い画面ではドロワーが画面を覆い、押す場所が無くなって閉じられなかった。いまはどの幅でも、右側に暗幕の帯が残る。

## 0.80.1

### Patch Changes

- 06207e7: ページの地とパネルの枠を、階層が枠ではなく面の段で読める濃さに変えた。ライトのページは `#e5e5e5` から `#dcdcdc`（白カードとの 1.26:1 から 1.37:1）、枠は `#b6b6b6` から `#d0d0d0`。ダークのページは `#262626` から `#1e1e1e`、枠は `#646464` から `#585858`。入力欄の枠（`line`）は両テーマとも `#b6b6b6` のままです。1px の線だけが「ここに入力できる」の合図なので、パネルの枠に合わせると消えます。ダークの `neutral-subtle` は、暗いページの上で他の淡い面より濃く出ないよう、アルファを 0.195 から 0.155 にしました。

  既定のアクセントを青（`#055d87`）から Soft の紫（`sf20` `#5c5791`、両テーマ共通）に変えた。角丸は変えていません。アクセントの文字はライトが `dk20`（`#312c4c`）、ダークが `#c3c6e1` です。ダークの淡い primary 面は、別の青だったのをこの紫の 20% に揃えています。同じ紫は旧青より明るいので、ダークの `primary-subtle` はアルファを 0.145 から 0.13 にしました。Badge などの淡い塗りは、この紫がダークの一段明るい面に沈むため、共通のアルファを 0.13 から 0.14 にしています。

## 0.80.0

### Minor Changes

- 010b969: 本文へ飛ぶリンク `SkipLink` を足した（`wimui/navigation`）。フォーカスしたときだけ見え、押すと `href` の飛び先へキーボードのフォーカスを移す（WCAG 2.4.1 Bypass Blocks）。`AppShell` は既定でこれを先頭に描き、自分の `<main>`（Props API の内蔵の `<main>` と `AppShell.Main`）へ飛ばす。キーボードの人は、ページを開いて Tab を 1 回、Enter を 1 回で、ヘッダーと横の帯を通らずに本文へ着ける。

  `AppShell` を使う画面では、最初の Tab の停止点がこのリンクになる。外すときは `skipLink={false}`（その画面が自分でスキップリンクを描いている場合だけ）。`AppShell.Main` に `id` が無ければ、自動の `id` が付く。

- 309b534: `TreeView` の既定から、自分の面（背景）・枠・角丸を外した。木は横の帯（`Sidebar`）・`Card`・ポップオーバーなど、輪郭を持つ入れ物の中に置かれることがほとんどで、自分の枠を持つと入れ物の枠と二重になっていた（横の帯の中では、木の左の枠が帯の左端に貼り付き、右の枠が帯の境界線と並んでいた）。**既定の見た目が変わる**: 単独のパネルとして見せたいときは、`Card` で包む。`TreeSelect` の開いた面の見た目は変わらない（面は以前から `TreeSelect` の側が持っている）。

### Patch Changes

- 7674729: `llms.txt` / `llms-full.txt` に「Not a component — compose it from existing ones」の節を足した。他所のライブラリにはあるが、WIM では既存の部品で組めるもの 28 件（Radio Card・Collapsible・Navigation Progress・Index Filters・Contextual Save Bar など）を、他所の名前で探したときに見つかるようにし、どの部品で組むかを書いた。AI エージェントが「無いから自作する」と判断して、既存の部品を使わない実装を書くのを防ぐため。
- 0a6bcb2: `ContextMenu` を開いて文字を打つと、文字の先頭が一致する項目へ移るようになった（`Menu`・`Dropdown`・`Menubar` と同じ。無効の項目は飛ばす。同じ文字を続けて打つと、その文字で始まる項目を順に巡る）。あわせて、項目を Enter / Space で選んだときにメニューが閉じ、引き金へフォーカスが戻るようになった（以前はクリックなら閉じるのに、キーで選ぶと開いたままだった）。項目の上で押した Enter / Space が引き金の「開く」にも届き、メニューが開き直して先頭の項目へ戻っていた欠陥も直した。
- fa38681: ページ送りの `DataGrid` で、全体の行数と各行の位置が読み上げに伝わるようにした。以前は `aria-rowcount` がそのページの行数 + 見出しで、行に `aria-rowindex` が無く、2 ページ目の 1 行目も「11 行のうち 2 行目」と読まれていた。いまは `aria-rowcount` が `pagination.total` + 見出し、各行の `aria-rowindex` が全体での位置（見出しが 1）。`infiniteScroll` で続きがあるあいだは、全体が分からないので `aria-rowcount` は `-1`（ARIA の「不明」）。
- aecdfa5: `Select`・`MultiSelect`・`Cascader`・`TreeSelect`・`Rating`・`SegmentedControl`・`TagInput`・`OtpInput` に `name` を足し、素の `<form>` の送信（`FormData`・React 19 のフォームの action・サーバーアクション）に値が入るようにした。以前はこの 8 部品だけ、`name` を渡しても値が送られなかった。値は隠した `<input type="hidden">` で送り、複数の値（`MultiSelect`・`TagInput`・`Cascader` の経路・`multiple` の `TreeSelect`）は同じ `name` で並べる（`FormData.getAll` で読む）。制御していない部品は、フォームの `reset` で既定の値に戻る。`Slider` / `RangeSlider` も、フォームの `reset` で値と取っ手の位置が戻るようにした（以前は動かしたままだった）。`required` はブラウザの検証には乗らず、エラーは今までどおり各部品の `error` で出す。
- 9de2db1: daisyUI・Semi Design・Arco Design・Grommet・Vuetify・Park UI・Atlassian・Aceternity UI の部品の名前で探したときに、WIM の該当部品へ届くよう、46 部品に 57 の別名を足した（例: Collapse → `Accordion`、Verification Code → `OtpInput`、Lozenge → `Badge`、Section Message → `Alert`、Side Sheet → `Drawer`）。`Tour` に Spotlight を足し、Aceternity の照明の演出とは別物だという注記を書いた。採らない演出の一覧に Aceternity UI と daisyUI の 96 の呼び名を足し、入力欄の演出（`Animated Input Effects`）を新しく載せた。どれも `llms.txt` / `llms-full.txt` に載る。
- 0289d9a: React Aria・React Spectrum 2・Base UI・Radix・Headless UI・HeroUI・Primer・Polaris・PrimeReact の部品の名前で探したときに、WIM の該当部品へ届くよう、67 部品に 94 の別名を足した（例: Alert Dialog → `Confirm`、Preview Card → `HoverCard`、Underline Nav → `TabNavigation`、Index Table → `DataGrid`、Illustrated Message → `EmptyState`）。`Toolbar` には、Spectrum 2 の ActionBar が `SelectionBar` にあたるという注記を足した。どちらも `llms.txt` / `llms-full.txt` に載る。

## 0.79.0

### Minor Changes

- 51adb4f: **`NodeGraph`（`wimui/data-display/node-graph`）と `InteractiveGraph`（`wimui/ai/interactive-graph`）は、`@xyflow/react` 13 が要るようになった（12 は受けない）。** optional peer の範囲を `^12.0.0` から `^13.0.0` に変えた。この 2 部品を使っているなら、`@xyflow/react` を 13 に上げること。React Flow 13 の変更のうち、利用者の手元に出るもの:

  - `onNodesChange` / `onEdgesChange` は、変更の配列ではなく `NodeChangeset` / `EdgeChangeset` を受ける。`useNodesState` / `useEdgesState` の handler をそのまま渡しているなら、書き換えは要らない。NodeGraph の追加・削除のボタンも、この形で渡す
  - `fitViewOptions.padding` の数は px として読まれる（12 までは独自の単位）。割合で指定するなら `"10%"` のように渡す。`fitView` の既定の余白は 5% になった
  - グラフの色は、WIM の `data-theme` を React Flow が自分で読んで合わせる（InteractiveGraph は `colorMode` を渡すのをやめた）

  あわせて、2 部品とも背景の点の模様と地の色が上の 150px にしか出ていなかった欠陥を直した。

### Patch Changes

- f16c960: Blueprint の部品の名前で探しても見つかるよう、15 部品に 15 語の別名を足した（`llms.txt` / `llms-full.txt` の索引に載る）。`Alert` に Callout、`EmptyState` に Non-Ideal State、`CommandPalette` に Omnibar、`Combobox` に Suggest、`InputGroup` に Control Group、`KeyboardShortcuts` に Hotkeys、`DatePicker` に Date Input、`DateRangePicker` に Date Range Input など。Blueprint の DatePicker / DateRangePicker はその場に出す暦の面（WIM の `Calendar` / `RangeCalendar`）なので、`DatePicker` と `DateRangePicker` には取り違えの注意書きを付けた。部品の振る舞いは変わらない。
- deaa7de: Chakra UI と Ark UI の部品の名前で探しても見つかるよう、15 部品に 15 語の別名を足した（`llms.txt` / `llms-full.txt` の索引に載る）。`CopyButton` に Clipboard、`CommandPalette` に Command、`DescriptionList` に Data List、`InlineEdit` に Editable、`Title` に Heading、`Stepper` に Steps、`TagInput` に Tags Input など。Ark UI の Presence（出入りのアニメーション）と、Radix・shadcn/ui・Ark UI の Toggle（押したままになるボタン）は WIM の同じ名前の部品と中身が違うので、`Presence` と `Switch` に取り違えの注意書きを付けた。部品の振る舞いは変わらない。
- 5a99bf4: `DataGrid` を Tab で通り抜けるとき、止まるのが「いまのセル」とその中身だけになった。以前は表の本体も止まり先で、セルの中のチェックボックス・ボタン・リンクも全部 Tab に残っていた（8 行の表で Tab 35 回 → 2 回）。セルの間は矢印で移り、セルの中の操作には、そのセルにいるときに Tab で入る。利用者の `render` の中身にも効く。あわせて、選択の列（`selection`）がある表で、矢印が選択の列で 1 回空振りし、最後の列に届かなかった欠陥を直した。キーを続けて押したときに、フォーカスが遅れて戻る競合も直した。
- 877fdb9: Magic UI の部品の名前で探しても行き先が分かるよう、`llms.txt` / `llms-full.txt` の索引を足した。6 部品に別名（`ProgressRing` に Animated Circular Progress Bar、`AvatarGroup` に Avatar Circles、`TreeView` に File Tree、`CodeDiffViewer` に Code Comparison、`ThemeToggle` に Animated Theme Toggler、`Highlight` に Highlighter）。演出の部品は「採らない」（Not in scope）に 7 つのまとまりで足し、代わりに使う部品を添えた（動く文字・飾りの背景模様・光るボタン・光るカード・機器の枠・情報を運ばない動き・外部の投稿の埋め込み）。部品の振る舞いは変わらない。
- ab72270: `OtpInput` が、端末の SMS のコードの自動入力を受けるようになった。最初の欄に `autocomplete="one-time-code"` を付け、全部の欄に `inputmode="numeric"`（タッチ端末で数字の鍵盤）を付けた。英字を含むコードには、新しい `inputMode="text"` を渡す。自動入力や入力の補完でコード全体が 1 つの欄に入ったときは、貼り付けと同じく各欄へ分ける（以前は最後の 1 桁しか残らなかった）。1 文字ずつ打つ動きは変わらない。

## 0.78.0

### Minor Changes

- ebc25fd: `Persona` を足した（`wimui` / `wimui/data-display`）。人を 1 つのまとまりで出す部品で、アバター（`avatar={{ src, initials, icon }}`）・名前（`name`）・補足 2 行まで（`description` / `secondaryDescription`）を並べる。`size`（sm / md / lg）がアバターの大きさと、名前・補足の文字の大きさと間隔を決める。`textPosition` は `after`（右・既定）/ `below`（下）。名前は 1 回だけ読まれる ── アバターは支援技術から隠し、代替テキストに名前を入れない。`presence` を渡すと、アバターに在席の点を出し、状態は名前のすぐあとに読まれる（「Priya Raman、オンライン」）。部位名は `name` / `description` / `secondary-description`。

## 0.77.0

### Minor Changes

- 514529f: `AILabel` を足した（`wimui` / `wimui/ai`）。値やまとまりが AI の出力であることを示す、「AI」と書いた小さなボタンで、押すと、使う側が渡した説明（`children`）が Popover で開く。読み上げの名前は「AI が作成」（言語ごと。見えている「AI」を含む）。`size` は `sm`（入力欄の `suffix` や表のセルの中）/ `md`（既定・見出しの隣）/ `lg`。押せる範囲は `sm` でも 24 × 24 px。部位名は `mark` / `content` / `title`。文言は新しい名前空間 `ai` に置いたので、AILabel を読まない入口の翻訳は増えない。
- 0f44c98: `PageHeader` を足した（`wimui` / `wimui/layout`）。ページの頭で、パンくず（`breadcrumb`）・題（`title`）・状態（`status`）・説明（`description`）・操作（`actions`）・タブ（`tabs`）を、決まった順番と間隔で並べる。題はいつも `h1` で、大きさは 1 つ（`Title` の `lg`）。長い題は省略せずに折り返す。幅が足りないと、操作は題の下の行へ回る（コンテナクエリは使わないので、中身で幅が決まる器でも潰れない）。根は `header` ではなく `div` で、ランドマークを作らない。部位名は `breadcrumb` / `title` / `status` / `description` / `actions` / `tabs`。

### Patch Changes

- 514529f: `PopoverTrigger asChild` に渡した子が自分の `ref` を持っていると、面が引き金の隣ではなく画面の左上に出ていたのを直した。React 19 では子の `ref` も props に入るため、子の props を後から渡すと、位置合わせに使う ref が上書きされていた。子の `ref` には、これまでどおり要素が入る。

## 0.76.3

### Patch Changes

- 53f58ef: 内蔵の翻訳キーの型（`WimI18nKey` の一部）に `common.tertiary`（Tertiary / ターシャリ / Terciário）を足した。文書の表の訳のためで、部品の振る舞いと実行時に同梱される翻訳は変わらない。

## 0.76.2

### Patch Changes

- ca0f6a1: Carbon の部品の名前で探しても見つかるよう、31 部品に 35 語の別名を足した（`llms.txt` / `llms-full.txt` の索引に載る）。`CodeBlock` に Code Snippet、`SegmentedControl` に Content Switcher、`DataGrid` に Data Table、`Stepper` に Progress Indicator、`Drawer` に Side Panel、`Card` に Tile、`AppShell` に UI Shell、`Popover` に Toggletip、`Spinner` に Inline Loading / Loading、`List` に Contained List / Ordered List / Unordered List など。部品の振る舞いは変わらない。
- fb92ffa: `Popover` と `Dropdown` を開いたまま引き金が見えなくなったら（`display: none` などで大きさが 0 になった・文書から外れた）、面を閉じるようにした（T412）。これまでは、面が引き金から離れて画面の左上に浮いたまま残った（画面幅で引き金を隠すツールバーや、タブを切り替えて引き金が消える画面で起きる）。スクロールして引き金が画面の外へ出ただけでは閉じない。props は変わらない。

## 0.76.1

### Patch Changes

- 11ed76b: `Combobox` で項目をクリックして選んだあと、フォーカスが入力欄に残るようにした（T411）。これまでは、押した瞬間に入力欄からフォーカスが外れ、一覧が閉じると文書（`body`）へ落ちて、次の Tab が文書の先頭から始まった。キーボードで選んだときは、今までどおり入力欄に残る。props は変わらない。
- 9846e27: `Slider` と `RangeSlider` で、PageUp / PageDown が効くようにした（T410）。1 回に動く幅は、範囲の 10 分の 1 を `step` の倍数に丸めたもので、`step` より小さくはしない（0〜100 なら 10、0〜1・step 0.1 なら 0.1、0〜1000・step 50 なら 100）。端では止まる。これまでは矢印キー（1 目盛り）と Home / End（端）しか効かず、0 から 70 へ動かすのに矢印を 70 回押していた。props は変わらない。

## 0.76.0

### Minor Changes

- f329db1: コードから確認を尋ねて答えを待つ `ConfirmProvider` と `useConfirm` を足した（T387）。`ConfirmProvider` をアプリの根の近くに 1 回置くと、`useConfirm()` が `confirm({ title, description?, confirmLabel?, cancelLabel?, intent? })` を返し、確認で `true`、取り消し・Escape・Provider が外れたときは `false` で終わる `Promise` になる。中身は `role="alertdialog"` の `Dialog` で、最初のフォーカスは確認のボタン（`intent: "danger"` のときは取り消しのボタン）。続けて呼ぶと順に開き、最後に閉じたあと、開く前にフォーカスがあった要素へ戻す。確認のボタンの既定の文言に、共通の翻訳 `action.ok` を足した。
- 0bb99c6: 部品の内側の要素に、CSS で狙える部位名 `data-part` を付けた（T384）。まず `Calendar`（`header`・`prev-button`・`next-button`・`title`・`title-button`・`day-grid`・`weekday`・`day`・`month-grid`・`month`・`year-grid`・`year`）、`Select`（`trigger`・`value`・`dropdown`・`search`・`search-input`・`list`・`option`・`group-label`・`separator`・`empty`）、`Kanban`（`column`・`column-header`・`column-title`・`column-count`・`column-body`・`card`・`card-content`・`move-button`・`move-menu`・`move-option`）。部品の CSS は `@layer component` の中なので、レイヤーの外に書いた `.my-calendar [data-part="day"] { … }` が詳細度に関係なく勝つ。状態は部位名ではなく、既存の `aria-selected` などで狙う。部位名は変えない約束で、各部品の文書の Anatomy 節と `dist/llms/<Component>.md` に載る。props は変わらない。

### Patch Changes

- e603b3b: `Dialog`・`Drawer`・`BottomSheet` の中で開いた一覧・暦・メニュー・ダイアログに Escape を押したとき、閉じるのは一番上の面だけにした（T408）。これまでは `Select`・`MultiSelect`・`Combobox`・`DatePicker`・`Dropdown`・入れ子の `Dialog` で、外側のダイアログも同じ Escape で閉じ、入力中のフォームがダイアログごと消えた。中の部品が閉じているとき（引き金にフォーカスがあるとき）の Escape は、今までどおり外側のダイアログを閉じる。props は変わらない。
- 331ef56: Fluent UI の部品の名前で探しても見つかるよう、18 部品に別名を足した（`llms.txt` / `llms-full.txt` の索引に載る）。`Alert` に Message Bar、`SearchInput` に Search Box、`Progress` に Progress Bar、`HamburgerMenu` に Hamburger、`Toast` に Toaster、`MultiSelect` に Tag Picker、`ColorPicker` に Swatch Picker、`Tour` に Teaching Popover / Coach Mark、`Rating` に Rating Display、`TreeView` に Tree / Flat Tree、`Tabs` に Tab List、`OverflowList` に Overflow、`FieldTemplate` に Field、`Popover` に Info Label / Info Button、`Drawer` に Overlay Drawer、`Dropdown` に Menu Button、`Tag` に Interaction Tag、`Sidebar` に Nav Drawer。部品の振る舞いは変わらない。
- e428af5: `TagInput` に貼り付けた文字を、コンマ・改行・タブで分けてタグにするようにした（T409）。これまでは「react, vue, svelte」を貼り付けて Enter を押すと、コンマを含んだ 1 つのタグになった（打ったときはコンマで分かれる）。前後の空白は除き、空のものと重複は捨て、`maxTags` に入りきらない分は入力欄に残す。Enter で確定するときも、入力欄の文字を同じ区切りで分ける。区切りを含まない貼り付けは今までどおり入力欄に入る。props は変わらない。

## 0.75.2

### Patch Changes

- 4a3492c: フォーカスの輪が、`overflow` で切り取る親に切られて見えなくなっていた部品を直した。既定の輪は外側に描くので、親の端に接した要素では 0〜1 辺しか見えていなかった。

  - スクロールする領域（Tab の停止点）: `CodeBlock`・`CodeDiffViewer` / `JsonDiffViewer` の本文と左右の面・`Terminal` のログ・`AppShell` の本文・`Splitter` の面・`Tabs` の tablist は、輪を内側に描く。`TabNavigation` は tablist の代わりにスクロールする根の内側に、`DataGrid` は表の代わりに根の外側に描く（固定した列と見出しの下に隠れないように）
  - 端に接した項目: `Table` / `DataGrid` の見出しとセル・`CodeDiffViewer` の表示切り替え・`Splitter` の取っ手・`SwipeAction` のボタン・`Tag` の閉じるボタン（`TagInput` の札）・`GanttChart` の棒は、輪を内側に描く。面が塗られている `SwipeAction` と `Tag` は文字の色の輪、`GanttChart` の棒は輪の色と地の色の 2 色の輪にした。`Carousel` は矢印と点を外に出す形（`controlsOutside`）で、根に輪のぶんの余白を取った
  - `ToggleGroup` の 1 つ選ぶ形で、選択中の項目の輪がスライダーの色（primary）に溶けて見えなかったのを、白の輪にした（複数選ぶ形と同じ）

  強制カラー（Windows のコントラスト テーマ）でも、輪は outline のまま描かれる。

- 06d1b9d: `Popover` が最初の描画から開いているとき（`defaultOpen`、または `open` を最初から `true` で渡したとき）、フォーカスを面の中へ移さないようにした。これまでは、ページを開いた瞬間にフォーカスと読み上げが面へ移り、キーボードの利用者は次の Tab でページの途中へ飛ばされていた。引き金を押して開いたときは、これまでどおり面の中の最初の要素へ移る。一度閉じたあとに開き直したときも同じ。`modal` の `PopoverContent` は、最初から開いていても、これまでどおりフォーカスを面へ移す（閉じ込めるため）。

## 0.75.1

### Patch Changes

- 3df5319: `@xyflow/react` の peer の範囲を `>=12.0.0` から `^12.0.0` に絞った。2026-11-16 に出た React Flow 13 では、`NodeGraph` と `InteractiveGraph` が動くかをまだ確かめていない。13 を入れていると、インストールのときに peer の警告が出る ── `@xyflow/react@12` を入れること。12 を使っている場合は何も変わらない。部品のコードは変えていない。

## 0.75.0

### Minor Changes

- 3ac374b: 開いた面の最初のフォーカス先を、`data-autofocus` の印で選べるようにした（T399）。`FocusTrap` は、有効になったとき、印を付けた要素へフォーカスを置き、印が無ければ今までどおり DOM の最初のフォーカスできる要素へ置く。`FocusTrap` を使う `Dialog`・`Drawer`・`BottomSheet`・`CommandPalette` などに効く。props は増えない。印を付けた要素がフォーカスを取れないときは、印が無いのと同じに扱う。
- 8e87959: **破壊的変更（型だけ）**: `Menu` の `defaultSelectedKeys` と、`MenuItem` の `itemKey` を型から外した（T396）。どちらも型に宣言してあるだけで、実装は一度も読んでいなかった ── 渡しても何も起きず、`MenuItem` の `itemKey` は DOM へそのまま流れていた。挙動は変わらない。渡しているコードは、その prop を消すだけでよい。

  `SubMenu` の `itemKey`（開閉の状態の鍵）と、`Menu` の `defaultOpenKeys` は今までどおり。

### Patch Changes

- 2d0ecc5: 型の `.d.ts` の相対 import に拡張子を付けた（#1188）。`moduleResolution: "node16"` / `"nodenext"` の TypeScript で、ルートの export 864 個のうち 844 個が見えず、残りは `any` になっていた（`"bundler"` では見えていた）。あわせて、アイコン（`AlertCircleIcon` など 88 個）の型が、どの設定でも `any` になっていたのを直した（配布物に無い `*.svg?react` の宣言を参照していた）。JavaScript の出力は変わらない。
- 114429e: `Presence` の 4 つの状態を、色だけでなく形でも描き分けるようにした（T397）。オンライン＝塗りの丸・離席中＝右半分を抜いた丸・取り込み中＝横棒を抜いた丸・オフライン＝輪。色を除いても（WCAG 1.4.1）、強制カラーでも見分けられる。オフラインの輪は、地の線の色では細くて消えるので、文字の 3 番手の濃さ（`--wim-color-text-tertiary`）で描く。props は変わらない。

## 0.74.2

### Patch Changes

- c62d23a: `Anchor` の別名に Table of Contents / TableOfContents を足した（Mantine の `TableOfContents` に当たる部品）。同梱の `llms.txt` と `llms/Anchor.md` に `aka` として出るので、その名前で探しても `Anchor` に届く。
- 2396c31: 強制カラー（Windows のコントラスト テーマ）で、`ScheduleView` の表示切替（月・週・日）のうち、表示中のビューのボタンが見分けられるようにした（T391）。通常の表示は変わらない。
- 8254e04: `Kanban` の「列へ移動」の一覧で、項目のフォーカスの輪が一覧の端で切れていたのを直した。輪を項目の内側に描くので、どの項目でも四辺が見える。

## 0.74.1

### Patch Changes

- cd68023: `Dashboard` のウィジェット、`ThreadList` の会話、`SwipeAction` の行を、キーボードで消したあと、フォーカスが文書へ落ちないようにした（T402）。消す処理は使う側にあるので、消える単位が外れるときに、その外の直前の停止点へ渡す。行が残る操作は、今までどおり行の内容へ戻る。

## 0.74.0

### Minor Changes

- e9c1696: `ColorPicker` に `swatches` を足した。ブランドの色のような決まった色を、ネイティブの選ぶ面の隣に見本として並べ、押すとその色が値になる（`onChange` もネイティブで選んだときと同じに呼ばれる）。見本はラジオグループで、矢印キーで選べ、`label`（無ければ値）で読み上げられる。グループの名前は `swatchesLabel` で変えられる。あわせて `ColorPicker` が `ref` を入力欄へ転送するようにした。
- 07793f3: `Calendar` / `RangeCalendar` / `DatePicker` の週の始まりの既定を、ロケールから決めるようにした（T388）。`weekStartsOn` を渡さないとき、`setWimLocale`（または `WimProvider` の `locale`）に渡したロケールの週の始まりに従う（`en-GB`・`de` は月曜、`en`・`ja`・`pt` は日曜）。これまでは常に日曜だったので、`de` や `en-GB` を渡している画面では月曜始まりに変わる。日曜のままにしたいときは `weekStartsOn={0}` を渡す。土曜始まりのロケールと、`Intl.Locale` の週の情報を持たないブラウザ（Firefox 152 以前など）は日曜。

  あわせて、`setWimLocale("en-GB")` の地域を暦に使うようにした。文言はこれまでどおり内蔵の言語（`en`）で引くが、曜日名と月名は `en-GB` の書き方になる。

### Patch Changes

- 05e3c7e: 入力欄の消去ボタンを押したあと、フォーカスがその欄（入力欄、または選択系の引き金）へ移るようにした（T392）。消去ボタンは値が空になると消えるので、これまではキーボードで押すとフォーカスが文書へ落ち、次の Tab がページの先頭から始まっていた。`Input`・`SearchInput`・`Select`・`MultiSelect`・`Combobox`・`Cascader`・`TreeSelect`・`DatePicker`・`TimePicker` が対象。
- 94472ee: `Alert`・`Notification`・`Banner`・`Toast`・`Snackbar` の閉じるボタンが、フォーカスを持ったまま消えるとき、フォーカスが部品の直前のフォーカスできる要素へ移るようにした（T392）。前に無ければ、ページの最初の要素へ移る。これまではフォーカスが文書へ落ち、次の Tab がページの先頭から始まっていた。

  行き先を変えたいときは、`onClose` の中でフォーカスを移す（使う側が移していれば、部品は何もしない）。

  ```tsx
  <Alert onClose={() => saveButtonRef.current?.focus()} />
  ```

- 58b1825: 強制カラー（Windows のコントラスト テーマ）で、選択中の項目が見えるようにした（T391 の 3 本目）。対象は Tabs の縦並び、Pagination、Calendar（範囲の中の日を含む）、TreeView、Carousel の点、ThreadList、TreeDiagram、AIResponseFeedback、Reaction、CodeDiffViewer と JsonDiffViewer の表示切替、Radio と Checkbox のカード。通常の表示は変わらない。
- 705bd1e: 強制カラー（Windows のコントラスト テーマ）で、背景色だけで描いた図形が見えるようにした（T391 の 4 本目）。対象は AgentStatus、Anchor、BottomSheet のつまみ、CalendarHeatmap、GanttChart、HamburgerMenu、ImageCompare の仕切り、Indicator、Loader（LoadingOverlay の印も同じ）、Presence、Progress、RangeSlider、Slider、StreamingText、ThoughtProcess、ThreadList の未読点、Timeline、UsageMeter。通常の表示は変わらない。
- cc24009: 強制カラー（Windows のコントラスト テーマ）で、`ToggleGroup`・`TabNavigation`（pills / contained）・`ThemeToggle`（segmented）・`Toolbar` の中の切り替えの、選択中の項目が見えるようにした（T391 の 2 本目）。`Tabs`・`TabNavigation` の選択の下線も、強調色で描かれる。通常の表示は変わらない。
- 8284494: 強制カラー（Windows のコントラスト テーマ）で、`Switch`・`Radio`・`SegmentedControl` の選択・オンの状態が見えるようにした（T391 の 1 本目）。これまでは、背景の色だけで示していたので、`Switch` は部品ごと地に溶け（ラベルの文字だけが残る）、`Radio` は選択の点が消え、`SegmentedControl` はどれが選ばれているか分からなかった。システムの色（`Highlight` / `HighlightText` / `ButtonText` / `GrayText`）で塗り直す。通常の表示は変わらない。
- 49164b3: `NumberInput` の `allowDecimal={false}`（既定）が、小数をコンマで書く言語のブラウザでも効くようにした（T394）。これまでは `.` のキーだけを止めていたので、表示言語が pt-BR や de のブラウザでは、`1,5` と打つと値が 1.5 になっていた。`,` も止める。あわせて、キーで止めている文字（指数の `e`、`allowNegative` でないときの `-` / `+`、`allowDecimal` でないときの `.` / `,`）を含む貼り付けも受け取らないようにした。
- 468d342: Dialog、Drawer、BottomSheet、Lightbox を開いても、ページがスクロールバーの幅だけ横にずれないようにした（T395）。スクロールを止めている間は `body` の `scrollbar-gutter` を外し、画面のスクロールバーが消えた分だけ余白を足す。面を重ねて開いたときは、最後の 1 枚を閉じるまでスクロールを止めたままにする。
- 74d344d: `QueryBuilder` のルール・グループの削除ボタンと、`JsonViewer` の項目の削除ボタンを押したあと、フォーカスが部品の中に残るようにした（T392）。削除ボタンは自分の行ごと消えるので、これまではキーボードで押すとフォーカスが文書へ落ち、次の Tab がページの先頭から始まっていた。行き先は、隣の行の削除ボタン（続けて消せる）。隣が無ければ、`QueryBuilder` はそのグループの「ルールを追加」、`JsonViewer` は親の「追加」。
- d744836: `Toast` の自動で消えるタイマーが、ポインターが載っている間と、フォーカスが中にある間は止まるようにした（T393）。離れると、残り時間から再開する。これまでは止める手段が無く、読んでいる途中でも、閉じるボタンにフォーカスを置いたままでも `duration`（既定 3 秒）で消え、フォーカスが文書へ落ちていた。

  あわせて、`ToastProvider` で新しいトーストを出すと、前から出ているトーストの残り時間が最初から数え直されていたのを直した。それぞれのトーストは、出てから `duration` で消える。

- a8c55d1: アイコンだけのボタンで、Tooltip の文がボタンの名前と同じときは、その文を説明としては読み上げに渡さないようにした（T398）。名前と違う文のツールチップは、これまでどおり説明として結ぶ。

## 0.73.0

### Minor Changes

- fed5064: `Calendar` と `DatePicker` で、月と年を直接選べるようにしました。見出し（たとえば「2026 / 11」）を押すと、その年の 12 か月の一覧へ、もう一度押すと 12 年の一覧へ上がります。年や月を選ぶと 1 段ずつ下ります。これまでは 1 か月ずつ送るか、Ctrl / Shift + PageUp で 1 年ずつ送るしかなく、生年月日のような遠い日付は何十回も押す必要がありました。

  - 月と年の一覧も、日と同じく Tab の停止点は 1 つで、矢印キー・Home / End で動きます。`minDate` / `maxDate` の外の月と年は選べません。
  - 一覧の中の Escape は、選ばずに 1 段下ります。`DatePicker` の日の表示での Escape は、これまでどおりカレンダーを閉じます。
  - 見出しが Tab の停止点に加わりました（前の月 → 見出し → 次の月 → 日）。

- 259d51e: **破壊的変更**: `useDialog`・`useDrawer`・`useLightbox` を公開しないようにしました。どれも部品の内側の状態を読むための関数で、部品の外で呼ぶと例外を投げ、文書にも載っていませんでした。ダイアログやドロワーを中から閉じるときは、`Dialog.Close` / `Drawer.Close` を使ってください。

  公開している hooks（10 個）を文書にしました。

  - Storybook に「Guides/Hooks」のページを足しました。import の行・シグネチャ・例は、ソースの JSDoc から生成します。
  - `llms.txt` / `llms-full.txt` に「Hooks」の節を足しました。これまで llms に出ていた hook は `useToast` だけでした。
  - `useToast`・`useSnackbar`・`useNotification` に JSDoc を、`useAutoResize`・`useTableSort`・`useWim` に使い方の例を足しました。

- d5b059f: `useAnnounce` を公開しました（`import { useAnnounce } from "wimui"`）。操作の結果（「保存しました」「3 件」など）をスクリーンリーダーに告げる hook です。返ってくる `region` を最初の描画から置いたままにして、`announce(text)` を呼びます。WIM UI の部品が使っているのと同じ形で、実機のスクリーンリーダー（ナレーター + Chrome）で読まれることを確かめています。型 `AnnounceRole` / `AnnounceOptions` も公開しました。

### Patch Changes

- b102761: `Kanban` のカードを、キーボードとドラッグしないマウスでも動かせるようにしました。これまで移動ボタンはタッチ端末でしか表示されず、キーボードの利用者にはカードを動かす手段がありませんでした。

  - マウスなどの端末では、移動ボタンをカードの右上の角に置き、ホバーかフォーカスで表示します。カードの高さは変わりません。タッチ端末（と `forceMobileUI`）では、これまでどおりカードの下の帯です。
  - 移動先の一覧は、盤のスクロール領域で切れないように開きます。Escape や外側の押下で閉じ、Escape ではフォーカスを移動ボタンへ戻します。
  - 動かしたあとは、移った先のカードの移動ボタンにフォーカスが残り、移動先の列を読み上げます（ドラッグで動かしたときも読み上げます）。
  - 移動先の一覧のロールを、`listbox` / `option` から、押すボタンの並び（`group`）に直しました。

## 0.72.0

### Minor Changes

- f3b12cb: `List.Item` で `ListItem` を書けるようにしました。ほかの「親.子」の部品（`Card.Header`・`SortableList.Item` など）と同じ書き方です。`ListItem` の import も、これまでどおり使えます。

  `Lightbox.Trigger` / `Lightbox.Content` / `Lightbox.Gallery` を、型のエラーなしで書けるようにしました。実行時には以前から動いていましたが、`Lightbox` の型に子が載っておらず、tsc が落ちていました。`LightboxRoot` はこれまでどおり使え、`Lightbox` と同じものです。

### Patch Changes

- b48db8d: AI エージェント向けのファイル（`llms-full.txt` と `dist/llms/<Component>.md`）で、prop の型を別名のまま書かず、受け付ける値を並べるようにしました。たとえば `Input` の `intent` は、`FieldIntent` ではなく `"default" | "danger"` と書かれます。`Extract<ComponentSize, "sm" | "md" | "lg">` のような型も、`"sm" | "md" | "lg"` と書かれます。

## 0.71.0

### Minor Changes

- 4620d86: パッケージに、部品ごとの AI エージェント向けファイル `dist/llms/<Component>.md` を同梱した（T368）。`wimui/llms/Select.md` のようにサブパスでも引ける。

  - 1 つの部品の、すべての prop の型と既定値・子の部品（`Dialog.Content` など）・読むデザイントークンを載せる。`llms-full.txt`（約 260 KB）を丸ごと読ませずに、その部品の分だけを渡せる。
  - 入れた版そのものの内容。公開サイトの `llms.txt` は main を追うので、入れた版より先行することがある。`llms.txt` / `llms-full.txt` の末尾と「Using with AI」のページに、この置き場を書いた。

### Patch Changes

- 5fba319: 条件で差し込まれる表示の読み上げを直した（T353。ナレーター + Chrome で 8 か所を聞いた結果）。

  - `DataGrid` の空の表示・`Combobox` の該当なし: 表示ごと `role="status"` / `aria-live` を差し込む形は読まれなかった。表示は飾りのまま差し込み、文字は部品が描かれた時点から在る領域で告げる。
  - `Transfer` の空の表示: 読まれない `aria-live` を外した。空になるのは項目を移したときだけで、そのことは移動の告知（「Moved to selected: 2」）が言う。
  - `InfiniteScroll`: `loader` に既定が無く、読み込み中は中身の無い `role="status"` だけが差し込まれていた（何も見えず、何も読まれない）。既定の読み込み表示（Spinner と「Loading more…」。ja / pt あり）を持たせ、読み込みが始まったときに告げる。
  - `StreamingText`: 流れている途中に `aria-live` で読ませていたため、書き足すたびに読み直し、言語の切り替えや箇条書きの位置を挟み続けていた。途中は `aria-busy` だけにし、流れ終わったら書き上がった本文を 1 回だけ告げる。
  - `Spinner`（`label` あり）: 表示ごと `role="status"` を差し込む形をやめ、空の領域と一緒に現れて 0.5 秒後に文を入れる。中身ごと告げる親（`InfiniteScroll`）の中では告げない。

- 354c587: 器の幅で形を変える 2 部品の切り替え幅を、ブレイクポイントのトークンから読むようにした（T375）。

  - `CodeDiffViewer`: 左右並べから 1 列へ切り替える幅を、どのトークンにも無い 640px から md（768px）にした。**640〜767px の器では、これまで左右並べだったのが 1 列になる。** `JsonDiff` も同じ。
  - `Gallery`: 列数を 1 / 2 に減らす幅（480px / 576px）を、直書きから `BREAKPOINTS.xs` / `.sm` に置き換えた。値は同じなので見た目は変わらない。

## 0.70.0

### Minor Changes

- 27aa4d4: リスト系の部品のキー操作をそろえた（T370）。

  - **文字での先頭一致**: Select（`searchable` でないとき）・MultiSelect・ModelSelector・Transfer・Cascader・Menu・Dropdown・Menubar で、文字を打つとその文字で始まる次の項目へ移る。同じ文字を続けて打つと、その文字で始まる項目を順に巡る。無効の項目は飛ばす。閉じている Select・MultiSelect・ModelSelector では、開いて移る。
  - **Cascader**: 列の中の上下の矢印キーが、端で止まらず反対の端へ折り返すようにした（ほかのリスト系の部品とそろえた）。
  - **直した欠陥**: MultiSelect が矢印キーと開いたときの先頭で、無効の項目に止まっていた。Select が Home / End で無効の項目に止まっていた。Cascader が無効の選択肢に止まっていた（矢印キー・Home / End・開いたとき・子の列へ入ったとき）。
  - `wimui/ai` 全部の予算を 52 → 53 kB にした。

## 0.69.1

### Patch Changes

- 348e6a1: ページ内に置く 3 部品を、画面の幅ではなく置かれた器の幅で切り替えるようにした（T374）。広い画面の中の狭い領域（サイドバーの横など）で崩れていた。

  - `FAQSection`（`layout="left"`）: 見出しと一覧を横に並べるかを、部品の幅で決める。1280px の画面に置いた 360px の器では横並びのままで、見出しが単語の途中で折れていた。見出しと一覧を包む入れ物を 1 段足した（根の `section` と、渡した `className` の位置は変わらない）。
  - `InteractiveGraph`: 狭いときにミニマップを隠すかを、部品の幅で決める。狭い器では、ミニマップがキャンバスの約 3 分の 1 を塞いでいた。
  - `Video`: 操作ボタンの並び（再生位置のバーを上の段へ・音量のつまみを隠す）を、映像の幅で決める。狭い器では、再生位置のバーが潰れ、全画面のボタンがはみ出していた。
  - 広い画面と狭い画面そのものでの見た目は、これまでと同じ。`FAQSection` と `InteractiveGraph` の根には、横並びに置かれても潰れないよう `min-width: var(--wim-width-sm)` を持たせた。

- 1cf4baf: 件数を差し込む内蔵の文言を、数で語形が変わらない形にした（T373）。内蔵の翻訳は複数形を選ばないため、数によって文が崩れていた。

  - `Gallery` の選択数: 2 件以上で「3 item selected」と出ていたのを「3 selected」に（pt は「Selecionados: 3」）。
  - `Reaction` のボタンの読み上げの名前: 1 件で「Thumbs up, 1 reactions」になっていたのを「Thumbs up, reactions: 1」に（pt も同じ形）。
  - `DataGrid` のフッターの選択数（pt）: 1 件で「(1 selecionados)」になっていたのを「(selecionados: 1)」に。
  - `Transfer` の移動の告知: 「2 item(s) moved to selected」を「Moved to selected: 2」に（pt も同じ形）。
  - どの部品も使っていない内蔵のキー（`gallery.selected_count_plural`・`code_block.lines`）を消した。

## 0.69.0

### Minor Changes

- cb842f4: `SelectionBar` を足した（T362）。表の上に置き、選んだ行の数・その行への操作・選択の解除を 1 本のバーに出す。

  - 受け取るのは件数（`count`）だけで、選択の状態は呼ぶ側（`DataGrid` の `selectedRowKeys` など）が持つ。件数が 0 より大きいあいだバーを出し、操作（`children`）を `Toolbar` に並べる。`onClear` を渡すと末尾に「選択を解除」のボタンが出る。
  - 件数を、いつも在る status 領域で告知する（変わると「3 selected」、0 に戻ると「Selection cleared」。初回は告知しない）。告知を届けるため、何も選んでいないあいだも置いたままにする。
  - バーにフォーカスが入ったあとで閉じると（解除のボタン・バーから開いた `Popconfirm` で確定したとき）、フォーカスを `returnFocusRef` か、バーの後ろで最初にフォーカスできる要素（`DataGrid` なら表）へ移す。ページの先頭へは落ちない。
  - 内蔵の文言は en / ja / pt。`aria-label`・`countLabel`・`clearLabel` で差し替えられる。
  - `wimui/data-display` 全部の予算を 90 → 92 kB にした（土台の `Toolbar` が束に入った分）。

- 3c5b721: `Toolbar` に `overflow="collapse"` を足した（T361）。横向きのツールバーを 1 行に保ち、入らない後ろの子を「…」のボタンへ移す。

  - 「…」を押すと、同じコントロールが隣の面に開く（状態もハンドラもそのまま）。畳む単位は直下の子 1 つで、`Toolbar.Group` は丸ごと畳み、区切りは面に入れない。面へ移るときにコントロールは作り直されるので、状態は制御（controlled）で持つ。
  - 「…」は行の最後のコントロールとして矢印キーで届き、開いた面の中へもそのまま矢印で進める。Escape・外側を押す・フォーカスが外へ出ると閉じ、Escape ではボタンへ戻る。
  - ボタンの読み上げの名前は、内蔵の翻訳の「Show hidden tools (n)」（ja / pt あり）。`moreLabel(count)` で差し替えられる。
  - 縦向きと `asChild` では畳まない。既定は `overflow="wrap"`（これまでどおり折り返す）。

### Patch Changes

- 4aaa680: `DataGrid` / `Table` の選択の列（チェックボックスの列）が、画面が広いと広がっていたのを直した。

  - 選択の列は、チェックボックスと左右の余白の幅（既定の密度で 45px、compact で 41px）に止まり、表の余りはほかの列へ回る。これまでは 60px を指定していたが、表は `table-layout: auto` で、余りが指定の幅に比例して配られるため、1280px の画面では 130px まで伸びていた。
  - 左右の余白を、ほかのセルと同じ `--wim-table-cell-padding-x` にした（これまでは 0）。
  - `DataGrid` で左に固定した列（`fixed: "left"`）の位置を、決め打ちの 60px ではなく、選択の列を測った幅から積むようにした。密度を切り替えても、固定した列は選択の列に隙間なく接する。

- 674b301: `SimpleGrid` の間隔を、shorthand の `gap` と longhand の `rowGap` を並べる形から、`columnGap` と `rowGap` の 2 つで渡す形にした。見た目は変わらない。これまでは var() を含む `gap` を `rowGap` で上書きしていたため、`column-gap` が空の宣言で書き出され、React が再描画のたびに衝突として警告していた。
- 6706e42: 読み上げの告知を、部品の内部の 1 本のフック（`useAnnounce`）にまとめた（T367）。公開 API は変わらない。

  - 対象は 9 部品: DataGrid（並べ替え）・Pagination・Carousel・Lightbox・FileUpload・Transfer・Toast（単体と `ToastProvider`）・Snackbar・SelectionBar。どれも、先に在る画面に見えない status 領域の文字を書き換える形のまま。
  - `ToastProvider` で、同じ文のトーストを続けて出したときも読まれるようにした（これまでは領域の文字が変わらず、2 回目は読まれなかった）。
  - Transfer の告知の領域を `aria-live="polite"` から `role="status"` にした（どちらも控えめに告げる。ほかの 8 部品とそろえた）。

## 0.68.0

### Minor Changes

- 279e25d: `AvatarGroup` に `overflow="collapse"` を足した（T361）。器の幅に入るだけのアバターを並べ、残りを「+N」のボタンにまとめる。

  - 「+N」を押すと、隠れた人が名前（各 `Avatar` の `alt`。無ければ `initials`）で並ぶ（一覧のアバターは飾りにし、名前は文字で読む）。Escape・外側を押す・フォーカスが外へ出ると閉じる。
  - ボタンの名前は、見えている「+N」に、内蔵の翻訳の「Show everyone」（ja / pt あり）を続けたもの。
  - この形では `max` と `total` は使わない。既定は `overflow="count"`（これまでどおり `max` / `total` で切り、「+N」は文字）。

  `OverflowList` は、項目の外側の余白（マージン）も足して幅を数えるようにした。負のマージンで重ねる並び（AvatarGroup）は、幅だけを足すと実際より広く見積もり、入る項目まで畳んでいた。

- 10088da: `Breadcrumb` に `overflow="collapse"` を足した（T361）。1 行に入らないパスは、先頭の階層と現在のページを残し、間の階層を「…」のボタンにまとめる。

  - 「…」を押すと、畳んだ階層がリンクとして並ぶ（disclosure。面は引き金の隣に開き、画面の端では上へ返す・内側へ寄せる）。Escape・外側を押す・フォーカスが外へ出ると閉じ、Escape ではボタンへ戻る。矢印キーの移動先にも「…」が入る。
  - ボタンの読み上げの名前は、内蔵の翻訳の「Show hidden levels (n)」（ja / pt あり）。`moreLabel(count)` で差し替えられる。
  - 既定は `overflow="wrap"`（これまでどおり折り返す）。

  `OverflowList` に 2 つ足した。

  - `collapseFrom="middle"`: 先頭の 1 つを残し、2 つ目から畳む。「+N」は先頭のすぐ後ろに置く。
  - `listElement="ul" | "ol"`: 行をリストとして描く（`renderItem` / `renderOverflow` は `<li>` を返す）。これまでは行が `div` で、リストの中に置けなかった。

- a3bf8c8: `OverflowList` を足した（T361）。項目を 1 行に並べ、入らない分を「+N」にまとめる。

  - 並べる行と各項目の幅を測り、入る分だけを描いて、残りを `renderOverflow(hiddenItems)` に渡す。行や項目の幅が変わるたびに数え直すので、広がれば畳んだ項目は戻る。
  - `collapseFrom="end"`（既定。先頭の項目を残す）と `"start"`（最後の項目を残す。パスで今いる場所を残す形）。`minVisibleItems` / `alwaysRenderOverflow` / `onOverflow` / `gap`。
  - 「+N」に何を出すか（件数・Popover・Menu）は使う側が決める。畳んだ項目は DOM から外れるので、「+N」を名前付きのボタンにして、開いた先に隠れた項目を並べる。
  - 器の幅いっぱいに広がり、最小は 0（ほかの要素と横に並べたときは 120px）、望む幅は全項目を 1 行に並べた幅。表のセルや inline-block の中でも畳み、広がれば戻る。

## 0.67.0

### Minor Changes

- 74366bc: カードで選ぶ・カード全体を押す形を足した（T365）。

  - `RadioGroup` / `CheckboxGroup` に `variant="card"` を足した。選択肢を 1 枚ずつのカードで描き、カードのどこを押しても選べる（カードが選択肢の `<label>`）。矢印キーとグループの意味はこれまでどおり。
  - 選択肢に `description` を足した（両方の variant で使える）。名前の下に 2 行目として出し、入力の名前は名前の文字だけ（`aria-labelledby`）、説明文は `aria-describedby` で読む。
  - `Card.Link`（`CardLink`）を足した。カードの主のリンクをカード全体に広げ、カードの中のほかのボタンやリンクは、その上で別に押せる（リンクの中に操作要素を入れ子にしない）。フォーカスの輪はカードの形に出る。`asChild` で router の Link などを渡せる。

### Patch Changes

- 4f0a8d2: `Tabs`: 矢印キーで無効のタブを選ばないようにした。以前は矢印で無効のタブが選ばれ（中身も切り替わり）、フォーカスだけが元のタブに残っていた。無効のタブは飛ばし、Home / End も無効のタブには止まらない。あわせて、並んだボタンの矢印キーの計算（Tabs / TabNavigation / Toolbar / Stepper / SegmentedControl / ToggleGroup）を内部で 1 つにまとめた。ほかの 5 部品の動きは変わらない。

## 0.66.0

### Minor Changes

- 14f1cd8: `ChatUI` に、ツールの呼び出しとシステムメッセージを足した（T363）。

  - `ChatToolCall`: アシスタントがツールを 1 回呼び出したことを、名前・状態（`waiting` / `running` / `done` / `error`。`AgentStatus` と同じ語）・要約で 1 行に示し、開くと引数（`input`）と結果（`output`）が出る。文字列を渡すと等幅の面で描く。状態は開閉ボタンの名前に含まれ、変わっても読み上げない。
  - `ChatSystemMessage`: 誰の発言でもない通知（会話の開始・モデルの切り替え・答えの失敗）を、吹き出しを使わずに一覧の中央へ置く。`intent` は `default` / `warning` / `danger`、`action` に再試行などのボタンを置ける。
  - `ChatMessage` の `metadata`: モデル名・トークン数・所要時間などを、`timestamp` と同じ行に並べる。

## 0.65.2

### Patch Changes

- aed4b8f: `HoverCard`: `align="left"` のとき、出てくるアニメーションの間だけ引き金との間隔が 0 で描かれ、終わりに跳んでいたのを直した。ほかの配置と同じく、間隔を保ったまま現れる。

## 0.65.1

### Patch Changes

- 7c4339c: `wimui/rhf` の optional peer `@hookform/resolvers` の範囲を `^5.1.0 || ^6.0.0 || ^7.0.0` に広げた。7.0.0 の破壊的変更は typebox リゾルバーだけで、`wimui/rhf` が使う zod リゾルバーには当たらない。開発とテストは 7 で行う。
- d691a16: `RichTextEditor`: `format="markdown"` でタスクリスト（`- [ ] task`）を読んだとき、項目の先頭に空行が入らないようにした。@tiptap/markdown 3.32.2 以降で起きていた（3.32.0 までは起きない）。どちらの版でも、項目は文字だけの段落になる。

## 0.65.0

### Minor Changes

- 8058e50: **0.64.14 は npm に出していない。** その版の変更（字間のトークンの定義・`Spinner` / `Image` の飾りの svg・`TabBar` の `badge={0}`・`CodeDiffViewer` のファイル名）も、この版で初めて届く（下の 0.64.14 の節）。

  受け取るだけで何もしていなかった prop を整理した。

  - **破壊的変更**（0.x のため minor）: `PopoverContent` から `side` と `align` を外した。位置は以前から親の `Popover` の `placement`（例: `"top-start"`）で決まっていて、この 2 つは受け取っても無視されていた。渡している場合は消し、位置は `<Popover placement="…">` で指定する。
  - `HoverCardContent` の `sideOffset` が効くようにした（引き金との間隔・px）。渡さなければ、これまでどおり `--wim-spacing-md`。
  - `Video` の `width` が効くようにした（数は px、文字列はそのまま。親の幅を超えない）。渡さなければ、これまでどおり 100%。**これまで `width` を渡していた場合、幅いっぱいだった表示が、その幅までに変わる**（広い画面で狭くなる）。
  - `PaginationPage` の `page` を非推奨にした。表示される番号は子の文字で決まり、この prop は使われていない。今後の版で外す（`renderPage` が受け取る `page` は、リンクを作るために残る）。

## 0.64.14

### Patch Changes

- 50bb6a2: 字間のトークンの定義を 1 か所にした。`--wim-letter-spacing-wide` はトークンの定義では 0.02em だったが、別のファイルが 0.05em で上書きしていて、実際に効いていたのは 0.05em だった。定義を 0.05em に揃え、上書きを消した。`--wim-letter-spacing-extra-wide`（0.1em）も同じファイルにしか無かったので、トークンの定義へ移した。どちらも効いている値は変わらない。型 `WimLetterSpacingKey` に `"extra-wide"` が加わる。
- 279e92b: 小さい修正を 3 つ。

  - `Spinner` の回る図形と、`Image` の `duotone` のフィルタ定義用の svg に `aria-hidden` を付けた。名前の無い「画像」として読み上げの木に残っていた。
  - `TabBar.Item` に `badge={0}` を渡すと、バッジの枠の外に素の「0」が描かれていた。0 件のバッジは出さない（`FloatButton` と同じ）。
  - `CodeDiffViewer` が `filename` を小文字にして表示していた（`Button.tsx` が `button.tsx`）。小文字にするのは、ファイル名が無いときに出す言語名だけにした。

## 0.64.13

### Patch Changes

- 6d6ab5f: `Toolbar`: `size` の説明から「`--wim-toolbar-*` の CSS 変数に伝わる」を消した。そういう変数は無く、`size` は段ごとのクラスで余白と間隔を決めている。動作は変わらない。

## 0.64.12

### Patch Changes

- fc4ec3e: 大文字で見せている見出しを、支援技術には元の大小のまま渡すようにした。対象は `Menu` / `ContextMenu` / `CommandPalette` / `Select` のグループ見出しと、`JsonViewer` / `KeyboardShortcuts` の題。`text-transform: uppercase` は見た目の指定だが、Chrome は大文字に変えたあとの文字（「MAIN PAGES」）を名前として渡しており、読み上げソフトによっては略語として 1 文字ずつ読まれうる。見た目は変えていない。グループの名前は、これまでの `aria-labelledby` に代えて `aria-label` で付く。あわせて、`ContextMenu` / `JsonViewer` / `KeyboardShortcuts` / `CodeBlock` / `CodeDiffViewer` の字間を生の値から `--wim-letter-spacing-wide` に揃えた（効いている値は同じ）。

## 0.64.11

### Patch Changes

- 880a383: `DatePicker`: `minDate` / `maxDate` / `disabledDates` が効くようにした。これまでは 3 つとも受け取るだけで中の `Calendar` に渡しておらず、範囲外の日や無効にした日も選べていた。いまは、その日のボタンが押せなくなる（`Calendar` に同じ prop を渡したときと同じ）。

## 0.64.10

### Patch Changes

- f36deac: 和文の出し分けを、一番近い `lang` で決めるようにした（`:lang(ja)`）。これまでは祖先のどこかに `lang="ja"` があれば和文の値になり、`<body lang="ja">` の中に置いた `<section lang="en">` の部品も、和文の書体・行高・字間になっていた。対象は `Title`・`Alert`・`Toast`・`ThoughtProcess` と、`reset.css`（素の `h1`〜`h6` の行高、言語ごとの書体・禁則・ハイフネーション）。あわせて次の 2 点が変わる:

  - `lang="ja-JP"` のような地域つきの値も、和文（`pt-BR` はポルトガル語）として扱う。これまでは `lang="ja"` ちょうどのときだけだった。
  - `reset.css` は、body の中で `lang` を切り替えた区画に、その言語の書体・行高・ハイフネーションを配る（`@layer base` に置くので、部品が自分で宣言した値が勝つ）。body に `lang` が無いページの見た目は変えない。

## 0.64.9

### Patch Changes

- bafbba5: `Title`: 行高を段ごとの比率にした。大きい段ほど比率を下げる（欧文は xs 1.35 〜 4xl 1.11、和文は xs 1.50 〜 4xl 1.18）。これまでは xs〜lg が 1.33 / 和文 1.5、xl〜 が 1.2 / 和文 1.4 の固定で、字が大きいほど行の間の空きも比例して開いていた。中くらいの段（md〜lg）と大きい段の複数行の見出しは、行の間が詰まる。トークン（`--wim-line-height-*`）の値と、`reset.css` が素の `h1`〜`h6` に当てる行高は変えていない。

## 0.64.8

### Patch Changes

- a15fbab: `wimui/form/rich-text-editor` の optional peer `@tiptap/*`（7 つ）の下限を `^3.7.0` に上げた。RichTextEditor は `@tiptap/markdown` を必ず読み込み、`@tiptap/markdown` の最初の stable 版は 3.7.0 で、どの版も `@tiptap/core` / `@tiptap/pm` の 3.7.0 以上を要求する。これまでの `^3.0.0` のうち 3.0〜3.6 は実際には組み合わせて入れられなかったので、動いていた組み合わせは外れない。

## 0.64.7

### Patch Changes

- 54bce52: `wimui/rhf` の optional peer `@hookform/resolvers` の範囲を `^5.1.0 || ^6.0.0` に広げた。6.0.0 の破壊的変更は effect-ts リゾルバーだけで、`wimui/rhf` が使う zod リゾルバーには当たらない。開発とテストは 6 で行う。
- c4ac970: `wimui/rhf` の optional peer `react-hook-form` の下限を `^7.55.0` に上げた。`wimui/rhf` が許す `@hookform/resolvers`（5.1.0 以降・6 系）はどの版も `react-hook-form ^7.55.0` を要求するため、これまでの `^7.43.0` のうち 7.43〜7.54 は実際には組み合わせて入れられなかった。動いていた組み合わせは外れない。

## 0.64.6

### Patch Changes

- 1cff816: `FloatButton`: `badge={0}` のとき、バッジを出さないようにした。以前は、バッジの代わりに素の「0」がボタンの中に描かれ、読み上げの名前も「Notifications 0」になっていた。数のバッジは 1 以上のときだけ出し、名前にも足す。

## 0.64.5

### Patch Changes

- cdaff56: 見えている文字を、読み上げの名前にも含めるようにした（WCAG 2.5.3 Label in Name。axe-core 4.14 で `label-content-name-mismatch` が既定で走るようになり、検出された）。見えている文字で音声操作（「H1 をクリック」など）ができなかった箇所を直す。

  - `RichTextEditor`: 見出しボタンの名前を「Heading 1」から「H1 Heading 1」にした
  - `Button`: 文字のあるボタンを `loading` にしたとき、名前を「Loading」に置き換えず、見えている文字の後ろに「Loading」を足すようにした（アイコンだけのボタンは、これまでどおり「Loading」）
  - `FileUpload` / `Dropzone`: ラベル・`aria-labelledby`・`aria-label` で名前を付けるとき、ボタン（領域）に見えている文字を名前の後ろに残すようにした
  - `InlineEdit`: `aria-label` / `aria-labelledby` を渡したときも、表示中のボタンの名前にいまの値を残すようにした（`label` を渡したときと同じ形）
  - `FloatButton`: 数のバッジを、名前の後ろに足すようにした（「Notifications 3」）
  - `SourceCitation`: リンクのとき、内蔵の名前（「Source 1」）を付けず、中身の文字で名前を付けるようにした。`aria-label` を渡したときは、これまでどおりそれが名前になる
  - `TreeDiagram`: 項目の名前に、見えている文字を見えている順に並べるようにした（アバター・名前・説明・閉じているときの「+3」）。閉じた項目の開閉ボタンの名前に、見えている数を足した（「Expand Kenji Watanabe +3」）
  - `SegmentedControl` / `ToggleGroup`: 文字のある選択肢に、同じ文字の `aria-label` を重ねて付けないようにした（名前は中身から付く。アイコンだけの選択肢は、これまでどおり `value` が名前）
  - `ScheduleView`: 月表示で予定のある日のセルは、日付だけを名前にせず、中身（日付と予定）で名前を付けるようにした

## 0.64.4

### Patch Changes

- c96bd14: `FileUpload` と `DataGrid` で、操作の結果がスクリーンリーダーに読まれるようになりました（ナレーター + Chrome の実機で、どれも読まれないことを確認して直したものです）。

  - **`FileUpload`**: ファイルを選ぶと、「選択したファイル: report.pdf」と告げます。選んだファイルの名前は、ボタンの説明としても結び付けました（ボタンに着いたときに読まれます）。これまでは、名前の表示がボタンと結び付いておらず、選んでもボタンの名前しか読まれませんでした
  - **`DataGrid` の並べ替え**: 見出しを押すと、「名前 を昇順で並べ替えました」「降順で並べ替えました」「並べ替えを解除しました」と告げます。これまでは、`aria-sort` は切り替わっていましたが、フォーカスが見出しに残るので、何も読まれませんでした
  - **`DataGrid` の行の選択**: 行のチェックボックスの名前を、行ごとに「1 行目を選択」「2 行目を選択」にしました。これまでは、どの行も同じ「行を選択」で、どの行のチェックなのかが分かりませんでした

  どれも、画面に見えない要素（`role="status"`）が 1 つ増えます。見た目は変わりません。

  テストで、`DataGrid` の行のチェックボックスを `Select row` の名前で引いていた場合は、`Select row 1` のように行の番号が付きます。`FileUpload` のボタンは、何も渡さなくても `aria-describedby`（ファイルの名前）を持つようになります。

## 0.64.3

### Patch Changes

- 6c0e7d5: `Lightbox` で、表示の直後に引き金（`src` を渡した `LightboxTrigger`）を押すと、同じ画像が 2 回登録されるのを直しました。

  1 枚しか無いのに「前へ」「次へ」が出て、送っても同じ画像のまま、という状態になっていました。引き金が、押された時点の古い一覧を見て「未登録」と判断していたためです（`LightboxGallery` の登録が、まだ描画に届いていない瞬間に押すと起きます）。登録済みかどうかを、その時点の最新の一覧で見るようにしました。

## 0.64.2

### Patch Changes

- de544e2: `RichTextEditor` のツールバーのボタンをキーボードで押したとき、フォーカスがボタンに残るようになりました。

  これまでは、太字などのボタンを Enter や Space で押すと、フォーカスが編集欄へ移っていました。押したボタンの状態（オン・オフ）がスクリーンリーダーに読まれず、続けて別のボタンを押すにも、ツールバーへ戻り直す必要がありました（ナレーター + Chrome の実機で確認）。

  - キーボードで押したとき: フォーカスはボタンに残ります。矢印キーで隣のボタンへ移れます。`Tab` で編集欄へ移ると、選んだ書式で打てます
  - マウスで押したとき: これまでどおり、フォーカスは編集欄に残ります

## 0.64.1

### Patch Changes

- 8a08f82: `Toast` と `Snackbar` は、出たときに、文がスクリーンリーダーに読まれるようになりました。

  これまでは、見えている通知そのものを読み上げの領域（`role="status"` / `role="alert"`）にして、中身ごと画面に差し込んでいました。スクリーンリーダーは「領域が現れた」としか見ず、文を読みませんでした（ナレーター + Chrome の実機で無音）。画面に見えない読み上げの領域を先に置いておき、通知が出たときにその文字を書き換える形にしました。

  - `ToastProvider` は、読み上げの領域を 1 つ持ちます。`show()` のたびに、題と説明を「題: 説明」の形で告げます
  - 単体の `Toast` は、閉じているあいだも読み上げの領域だけを置きます。**`open` を切り替えて使ってください。** `{show && <Toast />}` のように、出すときに部品ごと置く使い方では、領域も一緒に差し込まれるので、これまでどおり読まれません
  - `Snackbar` も同じです。`SnackbarProvider` は、最初のメッセージの前から Snackbar を置くようになりました
  - 見えている通知からは、`role="status"` / `role="alert"` が外れます（読み上げの領域へ移りました）。`Toast` に `aria-label` / `aria-labelledby` を渡したときは、`role="group"` で名乗ります
  - `Snackbar` は、閉じているあいだも、透明な包みの要素を 1 つ描きます（クリックは通します）。見た目は変わりません

  テストで、通知を `getByRole("status")` や文字で引いていた場合は、画面に見えない領域のほうに当たります。見えている通知は、`.wim-toast` / `.wim-snackbar` で引いてください。

## 0.64.0

### Minor Changes

- 60649aa: `Carousel` の「前へ」「次へ」のボタンが、Tab で届くようになりました。

  これまでは `tabIndex={-1}` で、キーボードでは、スライドの領域にフォーカスして左右の矢印キーを押す形だけでした。スクリーンリーダーで使うと、見えているボタンに届かないのが分かりにくかったため、ボタンも Tab の停止点にしています（2026-10-05 の「今のまま」の判断を、実機で使った結果から変更）。

  - Tab の順は、スライドの領域 → 前へ → 次へ → インジケーター です
  - ループしないとき、端に着いて消えるボタンにフォーカスがあれば、スライドの領域へ移します（フォーカスを失いません。領域では、左右の矢印キーで続けて操作できます）
  - 左右の矢印キーでの操作は、これまでどおりです

  Tab の停止点が 2 つ増えるので、Tab の回数を数えているテストは、数え直してください。

### Patch Changes

- 60649aa: `Lightbox` と `Carousel` は、画像・スライドを送ったことをスクリーンリーダーに告げるようになりました。

  これまでは、「次へ」やインジケーターを押してもフォーカスが同じボタンに残り、何も読まれませんでした（ナレーター + Chrome の実機で確認。`Pagination` と同じ形です）。

  - `Lightbox`: 「3 枚中 2 枚目: （画像の題か代替テキスト）」と告げます。開いたときは告げません（ダイアログの名前が読まれます）
  - `Carousel`: 「4 枚中 3 枚目のスライド」と告げます。利用者が送ったとき（前へ・次へ・インジケーター・左右の矢印キー）だけで、自動再生では告げません。文言は `labels.slideStatus` で差し替えられます
  - どちらも、画面には見えない要素（`role="status"`）が 1 つ増えます。見た目は変わりません

## 0.63.6

### Patch Changes

- 8dd868d: `CommandPalette` の面の角丸を、Dialog と同じトークン（`--wim-radius-container`。既定で 12px）にそろえました。

  `CommandPalette` は、画面の中央に出て操作を止める面で、影は Dialog と同じ（`--wim-shadow-modal`）なのに、角丸だけが浮く面のトークン（`--wim-radius-overlay`。8px）でした。キーボードで操作しているときに検索欄に出る枠も、面の角に合わせて同じ角丸になります。

## 0.63.5

### Patch Changes

- 6315375: `CodeDiffViewer` / `JsonDiffViewer` の表示切替（分割・統合）で、選択中のボタンの地を 1 段濃くしました（`--wim-color-ghost-bg-active`）。

  これまでは、選択中のボタンと、選択中でないボタンをホバーした姿が同じ地（`--wim-color-ghost-bg-hover`）で、ホバーしているあいだ、どちらが選ばれているかが見分けられませんでした。

- 97f7edf: `Pagination` は、ページが変わったことをスクリーンリーダーに告げるようになりました（「5 ページ中 2 ページ目」）。

  これまでは、「次のページへ」を押してもフォーカスが同じボタンに残り、何も読まれませんでした。変わるのは利用者が置いた中身（表の行など）なので、押して何が起きたかが分かりませんでした（ナレーター + Chrome の実機で、`DataGrid` のページ送りが無音）。`Pagination` を中で使う `DataGrid` も、同じように告げます。

  - 告げるのは、ページが変わったときだけです。最初の表示では、何も告げません
  - 文言は `labels.pageStatus`（現在のページと、全体のページ数を受け取る関数）で差し替えられます
  - 画面には見えない要素（`role="status"`）が 1 つ増えます。見た目は変わりません

- 0f182ba: `Tour` の吹き出しの影を、浮く面のトークン（`--wim-shadow-overlay`）にそろえました。

  吹き出しは、対象の隣に出る小さな面で、角丸は浮く面のトークン（`--wim-radius-overlay`）なのに、影だけが画面を止める面のトークン（`--wim-shadow-modal`）でした。Popover やメニューと同じ影になり、これまでより浅く見えます。

## 0.63.4

### Patch Changes

- 89430b0: `Icon` は、名前を渡していないアイコンを、読み上げの対象から外すようになりました（`aria-hidden="true"`）。

  これまでは、何も付けない素の SVG を描いていたので、ボタンの中のアイコンが「名前の無い画像」として残り、スクリーンリーダーの項目移動で「グラフィック」とだけ読まれていました（ナレーター + Chrome の実機で、`Toolbar` の中の `IconButton` と `ToggleGroup`）。`Icon` を中で使う部品（`IconButton`・`Button`・`ToggleGroup` など）のアイコンも、同じように外れます。

  - `aria-label` か `aria-labelledby` を渡したアイコンは、その名前を持つ画像（`role="img"`）として読まれます
  - `aria-hidden` や `role` を自分で渡した場合は、渡した値が優先します
  - 見た目は変わりません

  テストで、名前の無いアイコンを役割（`img`）で引いていた場合は、引けなくなります。`aria-label` を渡すか、`data-testid` などで引いてください。

## 0.63.3

### Patch Changes

- a6d98dd: `Tour` で次のステップへ進んでも、スクリーンリーダーが前のステップの文を読むのを直しました。

  これまでは、同じダイアログの要素のまま、題と説明だけを差し替えていました。フォーカスが「次へ」のボタンに残るので、読み上げは新しいステップを拾えませんでした（ナレーター + Chrome の実機で確認）。ステップごとにダイアログを作り直すようにしたので、進む・戻るのたびに、フォーカスが新しいダイアログのボタンへ入り直し、そのステップの題と説明が読まれます。

  見た目と、キーボードの操作は変わりません。

## 0.63.2

### Patch Changes

- c476e11: `Anchor` の現在地が、スクロールせずに節が動いたときにも付いていくようにしました。

  これまでは scroll のイベントでしか計算せず、途中の中身の高さが変わったとき（開いたアコーディオン・遅れて読み込まれる画像）と、窓の大きさが変わって文が折り返したときに、現在地が元の節のまま残っていました。

- d514f81: `AppShell` と `Sidebar` に `style` を渡すと、幅の指定（`maxWidth` / `width`）が効かなくなるのを直しました。渡した `style` と、部品の幅の指定の両方が残ります。

## 0.63.1

### Patch Changes

- 384ccb0: 部品に、部品が自分で使っているのと同じ名前のイベント（`onClick`・`onKeyDown` など）を渡すと、部品の処理が丸ごと消えるのを直しました（T347）。

  これまでは、たとえば次のようになっていました。`onClick={undefined}` を渡しただけでも、同じでした。

  - `Tabs.Trigger` に `onClick` を渡すと、タブが切り替わらない
  - `AccordionTrigger` に `onClick` を渡すと、開かない
  - `Navbar.MenuItem` に `onClick` を渡すと、メニューが閉じない
  - `ImageCompare` に `onPointerDown` を渡すと、つまみが動かない

  直したあとは、**渡した処理を先に呼び、続けて部品の処理を呼びます**。部品の動きを止めたいときは、渡した処理の中で `event.preventDefault()` を呼んでください（部品の処理を呼びません）。

  対象は 23 部品です: Accordion・Audio・Cascader・ChatUI・DatePicker・Image・ImageCompare・InteractiveArea・Navbar（MenuItem）・Popover（Close）・PullToRefresh・RangeSlider・Rating・Slider・SmartSearchInput・SortableList・SpeedDial・Splitter・SwipeAction・Tabs・TimePicker・Transition・Video（と、重なりの面の土台）。

## 0.63.0

### Minor Changes

- b8593a0: `Button` は、アイコンだけ・名前なしのとき、アイコン名を名前として付けなくなりました（T345）。

  これまで `<Button icon="CopyIcon" />` は `aria-label="CopyIcon"` で出て、スクリーンリーダーでは「CopyIcon、ボタン」と読まれていました。名前が付いている扱いになるので、検査（axe の `button-name`）は通り、書いた側は気づけませんでした。

  - アイコンだけのボタンには、`aria-label`（または `aria-labelledby`）を渡してください
  - 名前の無いアイコンだけのボタンは、開発時に `console.warn` で知らせます（本番では出ません）
  - **既存のコードへの影響**: 名前を渡していないアイコンだけの `Button` は、名前なしのボタンになります。axe などの検査で、新しく `button-name` が出ることがあります ── それが、直す場所です

  文字の子があるボタン、`aria-label` / `aria-labelledby` / `title` を渡しているボタンは、変わりません。

### Patch Changes

- 6c4070e: `Affix` と `Tour` が、スクロールせずに動いた相手に付いていくようにしました（T344）。

  これまでは scroll と resize でしか位置を測り直さず、上にある中身の高さが変わったとき（遅れて読み込まれる画像・開いたアコーディオン）に、固定された要素が元の場所に残っていました。

  - `Affix`: 置き場が画面の中へ戻ったら、固定が解けます
  - `Tour`: 対象が動いたら、ハイライトと吹き出しも付いていきます

- 0b73593: `Dropdown` と `Menubar` の、引き金と面に渡した `id` / `aria-labelledby` が、黙って内部の値に置き換わるのを直しました（T346）。

  - `DropdownTrigger` / `Menubar.Trigger` に渡した `id` は、そのまま付きます。面の `aria-labelledby` も、その `id` を指します
  - `DropdownMenu` / `Menubar.Content` に渡した `id` は、そのまま付きます。引き金の `aria-controls` も、その `id` を指します
  - `DropdownMenu` / `Menubar.Content` に渡した `aria-labelledby` は、引き金の名前より優先されます（外の見出しで、メニューを名付けられます）

  何も渡していないときの出力は変わりません。

- 2c55d09: `Navbar.Menu`（`NavbarMenu`）に渡した属性（`id`・`aria-*`・`data-*`・イベント）が、開いた面に届くようにしました。これまでは、型では `div` の属性を受けるのに、全部捨てていました（`aria-label` を渡しても、メニューの名前は変わりませんでした）。
- e572955: `style` を渡すと、部品が自分で入れた値が消える 4 部品を直しました。

  - `Button`: `justify` / `backgroundColor` / `animateWidth` が効かなくなっていました
  - `Textarea`: `width`（数値・CSS の値）が効かなくなっていました
  - `ImageCompare`: `width` / `height` が効かなくなっていました
  - `DashboardWidgetCard`: 幅と行の指定（`span` / `rowSpan`）が効かなくなっていました

  どれも、渡した `style` と、部品の値の両方が残るようになります。`style` を渡していないときの出力は変わりません。

## 0.62.2

### Patch Changes

- a3b90df: `Gallery` に `columns={0}` や負の数を渡すと、描画が戻ってこなくなる（行に分けるループが進まず、メモリを使い切る）のを直しました。列数は 1 以上の整数にそろえます（0 以下・`NaN` は 1 列、小数は切り捨て）。

## 0.62.1

### Patch Changes

- 761e25f: `ScrollProgress` が、スクロールしなくても進み具合を計算し直すようにしました。これまでは scroll のイベントでしか計算せず、中身の高さが変わったとき（遅れて読み込まれる画像・開いたアコーディオン）と、窓の大きさが変わったときに、値が古いまま残っていました（半分まで送ったあとに中身が 2 倍に伸びても、50% のまま）。

## 0.62.0

### Minor Changes

- 932296b: `CommandPaletteContent` が、`aria-labelledby` と `aria-describedby` を受けるようにしました。これまでは `aria-label` だけを受け、参照で渡した名前と説明は捨てていました。`aria-labelledby` を渡したときは、内蔵の `aria-label` を出しません。

  何も渡していないときの出力は変わりません。

## 0.61.0

### Minor Changes

- 5637843: 渡した `aria-label` / `aria-labelledby` / `aria-describedby` が読まれる要素に届かなかった 4 部品を直しました（定期点検で描けずに残っていた部品を、描き直して見つけたもの）。

  - `BottomSheetContent`: `aria-label` / `aria-labelledby` / `aria-describedby` を受けるようにしました。`BottomSheetTitle` を置かないシートに、名前を付けられます。渡した説明は、`BottomSheetDescription` と一緒に読まれます
  - `ModelSelector`: 名前と説明が、包みの `div` ではなく、引き金（combobox）に付くようにしました。標準の `aria-label` は、`labels.triggerAriaLabel` より優先されます
  - `SplitButton`: `aria-label` か `aria-labelledby` を渡すと、根が `role="group"` になり、名前がそこに付きます（これまでは、ロールの無い包みに付いて、読まれませんでした）
  - `Anchor`: `aria-label` / `aria-labelledby` を受けるようにしました。渡すと、根が `navigation` のランドマークになります

  どれも、名前を渡していないときの出力は変わりません。

### Patch Changes

- f0a33ad: `Menubar` のメニューと `HoverCard` のカードが、画面の端で外へ出ないようにしました。

  - `Menubar.Content`: 下に余地が無いときは上へ開き、左右の端からはみ出す分は内側へ寄せます（これまでは、右下の隅で右へ 26px・下へ 186px はみ出していました）
  - `HoverCard.Content`: 左右の端からはみ出す分を内側へ寄せます（これまでは、左右の端で 129px はみ出していました）。向きは `side` で指定したままで、変えません

  画面に収まっているときの位置は、これまでと同じです。

## 0.60.1

### Patch Changes

- 2c03bb5: 開いた面（リスト・カレンダー）が、画面の端で外へ出ないようにした（8 部品: `Select` / `MultiSelect` / `Combobox` / `Cascader` / `TreeSelect` / `DatePicker` / `ModelSelector` / `PhoneInput`）。

  - **下に余地が無く、上のほうが広いときは、上へ開く。** これまでは、画面の下端の近くに置いても下へ開き、面が画面の外へ出ていた（`Select` で約 200px、`PhoneInput` で約 320px）
  - **左右へはみ出す面は、画面の端から 10px 内側へ寄せる。** `PhoneInput` の国のリストと `DatePicker` のカレンダーは、右端の近くに置くと右へ出ていた
  - 画面に収まっているときの位置は、変わらない。面は、これまでどおり引き金の隣に描く（Tab の順は変わらない）

  面には、開いている向きを表す `data-side="bottom" | "top"` が付く。

## 0.60.0

### Minor Changes

- 589f469: 名前が意味を持つロールの根で、標準の `aria-label` と `aria-labelledby` を受けるようにした（10 部品）。これまでは、名前を付ける口の形が部品ごとに違い（`ariaLabel` / `labels` の中 / `title` など）、`aria-label` を渡しても型エラーにならずに捨てられていた。

  - `DataGrid`（grid）/ `TreeView`（tree）/ `Pagination`（navigation）/ `SignaturePad`（キャンバス）/ `SourceCitation`（group とリンク）/ `FAQSection`（section）/ `Notification`（alert）/ `Toast`（status）/ `Menu`（menu）/ `CommandPaletteList`（listbox）
  - 既にある口（`ariaLabel`・`labels.treeAriaLabel`・`labels.navAriaLabel`・`canvasAriaLabel`）は残る。**両方を渡したときは、標準の属性が勝つ**
  - `aria-labelledby` を渡したときは、`aria-label` を出さない（参照が名前になる）
  - `SignaturePad` は、見えるラベル（`label`）があるときは、それが名前のまま

  `CommandPaletteList` は、何も渡さなくても名前が付くようになった（パレットと同じ内蔵の名前）。これまでは、名前の無い `listbox` が出ていた。

## 0.59.0

### Minor Changes

- 7e92f35: 利用者が渡した `aria-label` / `aria-labelledby` / `aria-describedby` が、読まれる要素に届くようにした（入力系以外の 11 部品。0.57.0 の続き）。名前は、部品のラベルが無いときだけ通す。説明は、エラーがあれば、利用者の説明とエラーの両方が並ぶ。

  **包みに落ちていた部品**（ロールの無い `div` に付いていて、読まれなかった）

  - `PromptInput`: 入力欄に付く
  - `ImageCompare`: つまみ（slider）に付く
  - `ThemeToggle`（アイコンの形）: ボタンに付く。いまのモードは、名前の後ろに残る（例: `aria-label="Appearance"` → "Appearance (Light)"）
  - `Terminal`: ログ（`role="log"`）に付く。`aria-label` を渡せば、`title` の代わりに名前になる
  - `ImageCropper`: 名前を渡すと、根が `role="group"` になり、そこに付く（中の操作は、内蔵の名前のまま）

  **渡しても捨てられていた属性**（受ける口が無かった）

  - `CopyButton` / `BackTop`: `aria-labelledby` と `aria-describedby` を受けるようになった
  - `VirtualList`: `aria-describedby` を受けるようになった
  - `Dropzone` / `FileUpload` / `QueryBuilder`: 3 つとも受けるようになった。`QueryBuilder` は、`aria-label` が `labels.regionAriaLabel` より優先される

  包みの要素を `[aria-label]` などで引いている CSS やテストは、当たらなくなる。

## 0.58.1

### Patch Changes

- ee2eef5: `InlineEdit`: `label` を渡したとき、見えるラベルが操作要素の名前になるようにした。これまでは、ラベルは表示されるだけで操作要素と結ばれておらず、編集中の入力欄は名前が空だった（`aria-label` を渡せば付いた）。

  - 編集中の入力欄: ラベルが名前になる
  - 表示中のボタン: ラベルのあとに、いまの値が続く（例: "Title Draft"）。**テストでボタンを値だけの名前で引いている場合は、名前が変わる**（`label` を渡しているときだけ）
  - `label` を渡していないときの `aria-label` / `aria-labelledby` は、これまでどおり

## 0.58.0

### Minor Changes

- c6c2585: `asChild` を付けると描画で例外になるか、部品のクラスが渡した要素に付かなかった 12 部品を直した。`asChild` を付けないときの出力は、変わらない。

  - **例外で落ちていた 11 部品**: `Mentions` / `Select` / `CheckboxGroup` / `RadioGroup` / `SwitchGroup` / `Slider` / `DatePicker` / `Stepper` / `FieldTemplate` / `Timeline` / `Carousel`（`Slot failed to slot onto its children` など）
  - **例外は出ないが、渡した要素が根にならなかった 1 部品**: `OtpInput`（部品の中の `div` が根になり、渡した要素はその中に描かれていた）

  どの部品も、`asChild` を付けると、渡した要素が根になり、部品のクラス（`wim-*`）と根の属性がその要素に付く。

  - `FieldTemplate`: 渡した要素の子（入力欄）が、ラベルとエラーのあいだの枠に入る
  - `Timeline` / `Carousel`: 渡した要素の子を、項目・スライドとして描く
  - `Stepper`: `children` を受けるようになった（`asChild` のときに根になる要素。`asChild` を付けないときは使わない）。これまでは、型が子を受けなかった
  - `Breadcrumb`: `asChild` を付けると、渡した要素が根（`nav` の代わり）になり、項目のリストがその中に描かれる。これまでは、中の `ol` が根になって `nav` が消え、渡した要素は使われなかった。`children` を受けるようになった（Stepper と同じ）
  - `Mentions`: `asChild` のとき、入力欄用の props（`label` / `placeholder` など）と `id` を、根の要素には広げなくなった（入力欄にだけ付く）

## 0.57.2

### Patch Changes

- 78e3eaf: `ModelSelector`: 項目の中の札（コンテキスト長・料金）に、行間を指定した（1.4 → 1.5）。札は背景を持つが、箱（17.7px）が文字の矩形（18px）より低く、文字が背景から上下にはみ出していた。札の高さが 17.7px → 19px になり、項目 1 つの高さが約 1.3px 増える。

## 0.57.1

### Patch Changes

- 9eadb2e: `Mentions`: `id` を渡すと、包みの `div` と入力欄の両方に同じ `id` が出ていたのを直した。`id` は入力欄にだけ付く（`Textarea` / `Input` と同じ）。同じ `id` の要素が 2 つあると HTML として不正で、外に置いたラベルの `htmlFor` や `aria-labelledby` の参照先がブラウザ任せになっていた。

  包みを `#id` で引いている CSS やテストは、`.wim-mentions` で引く形に変える。

## 0.57.0

### Minor Changes

- a6e10e1: 利用者が渡した `aria-label` / `aria-labelledby` / `aria-describedby` が、読まれる要素に届くようにした。行き先の決め方は 1 つで、**説明は、部品がエラーの参照を付けている要素と同じところに並べる**（エラーがあれば、利用者の説明とエラーの両方が並ぶ）。名前は、部品の `label` を渡していないときだけ通す。

  **包みに落ちていた部品**（ロールの無い `div` に付いていて、読まれなかった）

  - `Slider` / `RangeSlider`: `aria-describedby` が、つまみに付く（`RangeSlider` は両方）
  - `Cascader`: `aria-labelledby` と `aria-describedby` が、引き金（combobox）に付く
  - `InlineEdit`: `aria-labelledby` と `aria-describedby` が、表示中のボタンと、編集中の入力欄に付く
  - `OtpInput`: 名前（`aria-label` / `aria-labelledby`）は桁をまとめる `role="group"` に、`aria-describedby` は全部の桁に付く
  - `PhoneInput`: 3 つとも、番号の入力欄に付く（国の引き金は、内蔵の名前のまま）
  - `Mentions`: 3 つとも、入力欄にだけ付く（以前は、包みの `div` にも同じ値が付いていた）

  **渡しても捨てられていた部品**（口が無かった）

  - `DateRangePicker` / `SegmentedControl` / `Transfer`: `aria-label` / `aria-labelledby` / `aria-describedby` を受けるようになった。`role="group"`（`SegmentedControl` は `role="radiogroup"`）に付く。見えるラベルを置かずに、外の見出しを名前にできる

  **`RangeSlider` の 2 つのつまみが、区別できる名前を持つようになった。** 以前は、`label` を渡すと両方が同じ名前（例: "Price"）で読まれ、`aria-label` だけを渡したときも同じだった。今は "Start Price" / "End Price" と読まれる（`aria-labelledby` を渡したときは、外の名前のあとに "Start" / "End" が続く）。**テストでつまみを名前で引いている場合は、名前が変わる。**

  包みの要素を `[aria-describedby]` などで引いている CSS やテストは、当たらなくなる。

- 3f64ef3: 見出しの段を、置いたページに合わせられるようにした。

  - **`Toast`: 題を見出しとして出さなくなった**（`h5` → `div`）。出て消えるたびにページの見出しの一覧が変わり、置いたページの見出しの順とも合わなかった。`role="status"` の中身なので、題は今までどおり読み上げられる。見た目は変わらない。**テストで Toast の題を `getByRole("heading")` で引いている場合は、`getByText` か `getByRole("status")` に変える。**
  - **`ThoughtProcess`: `titleLevel`（2〜6・既定 3）を足した。** `isCollapsible={false}` のときの題の見出しの段を決める。既定は今までと同じ 3。
  - **`Dashboard`: `label` の見出しが、`titleLevel` の 1 つ上の段で出るようになった**（以前は `h2` 固定）。既定の 3 と、2 を渡したときは、今までと同じ `h2`。変わるのは 4 以上を渡したときで、`h2` の次が `h4` になって段が飛んでいたのが、`h3` → `h4` と続くようになる。

## 0.56.2

### Patch Changes

- a2f3517: `LoadingOverlay`: 読み上げる領域（`role="status"`）に固定で付けていた `aria-busy="true"` を外した。この属性は、支援技術に「更新が終わるまで伝えるのを待ってよい」と伝える印で、読み上げる領域そのものに付いていると、文言の読み上げを遅らせる向きに働く。オーバーレイは表示が終わると要素ごと消えるので、待ちが解ける瞬間も無かった。

  オーバーレイを `[aria-busy]` で引いている CSS やテストは、`.wim-loading-overlay` か `role="status"` で引く形に変える。前と同じ出力が要るときは、`<LoadingOverlay aria-busy="true" />` と自分で渡せば出る。読み込み中であることを示す `aria-busy` は、オーバーレイが覆っている側の要素に付ける。

## 0.56.1

### Patch Changes

- 2c2ada8: `ImageCropper` の画像を、タッチでも動かせるようになりました（T335）。これまでドラッグはマウスのイベントで組んでいて、タッチ端末では画像の位置を動かせませんでした。画像の領域を指でなぞったときは、ページがスクロールせず、画像が動きます。マウスでの動きは変わりません。
- d82eacc: `LoadingOverlay` が、`message` を渡さないときにも読み上げる中身を持つようになりました（T332）。オーバーレイは `role="status"` の領域ですが、スピナーは飾りで文字を持たないので、これまで `message` なしでは中身が空で、面が覆われて操作できない理由が支援技術に伝わりませんでした。

  - `message` も `children` も渡さないとき、内蔵の「Loading」の文言（en / ja / pt）が、画面には出さずに読み上げ用として入ります。
  - `message` を渡したときは、これまでどおりその文言だけです。
  - 自前の `children` を渡したときは、何も足しません。読ませる文言は、渡す中身に入れてください。

  見た目は変わりません。

## 0.56.0

### Minor Changes

- 1525076: `ImageCropper` が、切り抜いた画像を返すようになりました（T334）。これまで `onCrop` / `onApply` に渡っていたのは、**切り抜く前の `src` そのもの**でした（位置・拡大・回転は画面の上で動くだけで、結果に反映されていませんでした）。

  **動きが変わります。** `onCrop` / `onApply` の第 1 引数は、枠の中に見えている範囲を切り抜いた画像の data URL になります。受け取った値を「元の画像の URL」として使っていた場合は、`src` に渡した値を使ってください。

  - **出力は、元の画像の解像度で切り抜きます**（画面に出ている大きさではありません）。長いほうの辺の上限は `maxOutputSize` で決められます。
  - **第 2 引数に、切り抜きの数値が渡ります**（位置・拡大・回転・枠と出力の大きさ）。サーバーの側で同じ切り抜きをやり直せます。
  - **`onCropError`** を足しました。画像を作れなかったとき、`onCrop` / `onApply` の代わりに、理由と同じ数値を引数に呼び出されます。多い原因は、別のオリジンの画像を CORS の許可なしで描いたことです。
  - **`crossOrigin`** を足しました。別のオリジンの画像を切り抜くときに指定します（配信する側が CORS のヘッダーを返す必要があります）。
  - **`outputType`**（既定は `"image/png"`）と **`outputQuality`**（既定は `0.92`）で、出力の形式と画質を選べます。
  - `circular` のときも、出力は円を囲む正方形です。丸くするのは、表示する側で行います。

  ```tsx
  <ImageCropper
    src="/avatars/original.png"
    maxOutputSize={512}
    onApply={(dataUrl, detail) => uploadAvatar(dataUrl, detail)}
    onCropError={(error, detail) => cropOnServer(detail)}
  />
  ```

### Patch Changes

- 0e7d0d7: `Anchor` の現在地の印が、リンクの大きさや位置が変わったあともリンクに重なるようになりました（T331）。これまで印は、現在地が変わったときにしか測り直していなかったので、フォントの読み込み・表示言語の切り替え・入れ物の幅の変化のあと、印がリンクからずれたまま残ることがありました。

## 0.55.0

### Minor Changes

- e3930a7: `ImageCropper` の画像の位置を、キーボードで動かせるようになりました（T330）。これまで位置を動かす手段はドラッグだけで、キーボードだけの利用者は、画像の中央しか切り抜けませんでした。

  - 画像の領域に Tab で届きます。矢印キーで 10px、Shift を押しながらだと 50px 動きます。Home で中央に戻ります。
  - 領域は `role="application"` で、名前（「Image position」）と、キーの使い方の説明を持ちます。文言は en / ja / pt を内蔵しています。
  - フォーカスしているあいだ、領域の内側に輪が出ます。
  - ドラッグの動きと、フォーカスしていないときの見た目は、これまでと同じです。

### Patch Changes

- 33e44aa: 利用者が渡した `aria-labelledby` / `aria-describedby` / `aria-label` が、出力から消えていたのを直しました（T328）。ラベルやエラーを部品の prop で渡さず、外の見出しや説明文を参照で結び付ける使い方が、これまでは効いていませんでした。見た目は変わりません。

  - **CheckboxGroup / SwitchGroup / RadioGroup / CounterTextarea**: `label` を渡さないとき、`aria-labelledby` がそのまま出ます。`aria-describedby` は、部品のエラーの参照と並べて出ます。
  - **ToggleGroup**: `aria-describedby` を受けるようになりました。
  - **TagInput**: `aria-label` / `aria-labelledby` / `aria-describedby` が入力欄に出ます。そのほかの属性（`data-*` など）は根の要素に出ます。これまでは、型では受けるのに、どこにも出ていませんでした。
  - **Kanban**: `aria-label` か `aria-labelledby` を渡すと、盤の名前になります。これまでは内蔵の名前で上書きしていたので、盤を 2 つ置くと同じ名前が並びました。
  - **Dialog / Drawer**: `DialogContent` / `DrawerContent` に渡した `aria-labelledby` を、自分のタイトルの id で上書きしなくなりました。`aria-describedby` は、自分の説明の参照と並べて出ます。`DrawerContent` に渡した `role` も、そのまま出ます。

  何も渡さないときの出力は、これまでと同じです。

## 0.54.0

### Minor Changes

- ca197ae: `Dialog` に `role` を足しました。削除の確認のように、応答するまで先へ進めないダイアログを `role="alertdialog"` で伝えられます（T327）。

  ```tsx
  <Dialog role="alertdialog">
    <DialogTrigger>Delete project…</DialogTrigger>
    <DialogContent>
      <DialogTitle>Delete this project?</DialogTitle>
      <DialogDescription>This cannot be undone.</DialogDescription>…
    </DialogContent>
  </Dialog>
  ```

  - 既定は `"dialog"` で、これまでと変わりません。
  - `role="alertdialog"` のとき、`closeOnOverlayClick` の既定が `false` になります（外側を押しただけでは閉じません）。`closeOnOverlayClick` を渡せば、その値が優先されます。Escape では閉じます。
  - `DialogContent` に直に渡した `role` も、そのまま出るようになりました。これまでは、型では受けるのに `"dialog"` に上書きしていました。

## 0.53.1

### Patch Changes

- 2e345df: ドキュメントが書いていたのに実装に無かった、読み上げ向けの情報を 2 つ足しました。見た目は変わりません。

  - **Anchor**: 現在地のリンクに `aria-current="location"` が付くようになりました。これまで現在地は、色と印でしか示していませんでした。
  - **Kanban**: 列の中身がカードだけのとき、列の本体が `role="list"`、各カードが `role="listitem"` になりました。カードの枚数と、何枚目かが読み上げられます。空の列と、カード以外（追加ボタンなど）を混ぜた列、カードを自前の部品で包んだ列は、これまでどおりです。

- 3d5c6ca: `llms.txt` / `llms-full.txt` に、他のライブラリでの呼び名を別名として足しました。他所の語彙で探した人と AI が、既にある部品へたどり着けます。部品の API は変わりません。

  - `Combobox`: Autocomplete
  - `OtpInput`: Pin Input / Input OTP
  - `Toast`: Message / Sonner
  - `Stats`: Statistic / Stat
  - `Splitter`: Resizable / Split Pane
  - `FileUpload`: Upload / File Input
  - `TabBar`: Bottom Navigation

## 0.53.0

### Minor Changes

- 74acc4d: 部品の既定の見た目から、定型の飾りを 3 つ外しました。どれも、置いただけで見た目が変わります。

  - **Leaderboard**: 1〜3 位の順位の丸を、既定では金・銀・銅で塗らなくなりました。これまでの見た目に戻すには `showMedals` を渡します（`<Leaderboard entries={…} showMedals />`）。順位は数字と並び順が既に伝えていて、金・銀・銅はトークンの役割（良し悪し）の外の色でした。
  - **Result**: `intent="default"`（既定）で `icon` を渡さないとき、アイコンを描かなくなりました。これまでは意味を持たない灰色の円が出ていました。`success` / `danger` / `warning` / `info` と `status` のアイコンは変わりません。アイコンが要るときは `icon` を渡します。
  - **ThoughtProcess**: ステップ名を大文字にせず、字間も広げなくなりました。ラベルは渡した綴りのまま出ます（幅 576px 以下では、これまでも外していました）。大文字で出したいときは、大文字のラベルを渡します。

## 0.52.9

### Patch Changes

- 6b81ff3: CodeBlock: `maxLines` で畳んだときに、指定した行数ちょうどで切れるように直しました。

  これまでは、畳んだ高さを外側の箱の文字の大きさ（16px）から出していて、コードの行の高さ（14.224px × 1.6）と合っていませんでした。`maxLines={10}` は 11 行と 12 行目の上 4 割を、`maxLines={5}` は 5 行と 6 行目の上 8 割を見せ、最後の行が途中で切れていました。

  畳んだ CodeBlock は、これまでより低くなります（`maxLines={10}` で 268px → 235px）。展開したあとの高さは変わりません。

## 0.52.8

### Patch Changes

- 8f57d3b: Link: `asChild` を付けたとき、子の要素がリンクそのものになるように直しました。

  これまでは、子ではなく Link の内側の span が根になり、`href` もクラスもその span に付いていました。React Router や Next.js の Link に Link の見た目を付ける、という案内どおりの使い方が動いていませんでした。

  ```tsx
  <Link asChild iconName="CircleIcon">
    <RouterLink to="/docs">Docs</RouterLink>
  </Link>
  ```

  - 子の要素に、Link のクラスと、Link に渡した属性（`id`・`aria-*`・`data-*`・`target` など）が付きます。
  - 中の作り（アイコン・ラベル・外部リンクの印）は、`asChild` なしのときと同じで、子の中に描かれます。
  - `label` を渡すと、子の中身の代わりに `label` を描きます。
  - `href` は、子に書いた値が残ります。

  `asChild` を付けていない Link の出力は、変わりません。

## 0.52.7

### Patch Changes

- a384442: `asChild`: 親と子の両方に `aria-describedby` があるとき、両方をつないで出すようになりました。

  `asChild` の土台の `@radix-ui/react-slot` を 1.3.3 から 1.4.0 に上げました。変更点はこの 1 つです。

  ```tsx
  <Button asChild aria-describedby="hint">
    <a href="/next" aria-describedby="status">
      次へ
    </a>
  </Button>
  ```

  これまでは子の値だけが残り（`aria-describedby="status"`）、親に渡した説明は読み上げられませんでした。これからは `aria-describedby="status hint"` になります（子が先・重複する ID は 1 つにまとめます）。

  どちらか片方にだけ書いている場合の出力は、変わりません。DOM の属性の値を文字列で比べているテストやスナップショットは、両方に書いている箇所で値が変わります。

## 0.52.6

### Patch Changes

- aded752: Audio（`showMetadata`）: optional の peer の `music-metadata` で、12 を確かめたうえで受け入れました。

  peer のレンジを `>=11.0.0` から `^11.0.0 || ^12.0.0` に変えました。11 と 12 のどちらでも動きます。これまでのレンジは上限が無く、確かめていない将来の major まで受け入れる書き方でした。

  `music-metadata` 12 は Node.js 22 以上を求めます（wimui の `engines` と同じです）。12 では、画像が複数あるときに表のジャケットが選ばれます（11 は先頭の画像を選んでいました）。

## 0.52.5

### Patch Changes

- 8513924: ButtonGroup（joined）: solid のボタンどうしの境目に、区切りの線を入れました。

  solid は面が同じ色なので、つなげると 3 つのボタンが 1 枚の面に見えていました。SplitButton と同じ区切り（上下に余白のある 1px の線）を、solid どうしが隣り合う所に入れます。outline は重ねた枠が境目になるので、これまでどおりです。

  合わせて、狭い幅で縦に積んだときの崩れを 2 つ直しました。

  - 中の段の上の角と、最初の段の左下の角が、丸いまま残っていました。丸めるのは、いちばん上の段の上 2 つと、いちばん下の段の下 2 つだけにしました。
  - 下の段の影が、上の段の面へはみ出していました。

- 4ef8797: 押すと縮む操作要素の縮みを、トランジションに乗せました。

  0.52.2 で足した押下の見た目のうち、縮むもの（Carousel の前へ・次へ / Banner・Notification の閉じる / HamburgerMenu / Rating の星 / Spoiler の開閉 / Comment の操作 / JsonViewer・PivotTable の開閉の印 / TabNavigation の下線型のタブ）は、大きさが瞬時に変わっていました。Carousel の前へ・次へで特に目立ちました。縮む量は変えていません。

- 90d2605: 押下（`:active`）の見た目を、既定のストーリーに出ない操作要素にも付けました。

  0.52.2 で足した押下の見た目は、部品ごとに既定のストーリー 1 本で測って付けたものでした。全ストーリーを開いて測り直すと、次の要素が押しても変わらないままでした。

  - **地が濃くなるもの**: PromptInput の添付ボタン / PhoneInput・ModelSelector の開いたリストの項目 / JsonViewer の編集できる値 / ImageCompare のつまみ
  - **少し縮むもの**: Audio・Video の操作ボタン / Stepper の押せるステップの印 / ThemeToggle の segment 型 / JsonViewer の追加・削除 / Chip の削除（MultiSelect の中のチップも同じ）/ CodeDiffViewer・JsonDiffViewer の適用・却下 / RangeCalendar の範囲の中の日

  縮むものは、トランジションに乗せてあります。見た目だけの変更で、API は変わりません。

## 0.52.4

### Patch Changes

- 03af214: ButtonGroup（joined）と InputGroup: 並んだ面の境目に、隣のボタンの影が落ちていたのを直しました。

  solid のボタンは影を持ちます。面をつなげて並べると、後ろのボタンの影が手前の面（ボタンや入力欄）に落ちて、ダークで境目に上下いっぱいの暗い線が出ていました（ライトでは影が薄く、ほぼ見えません）。SplitButton と同じ形で、左へはみ出す影だけを切りました。フォーカスの輪は切りません。

## 0.52.3

### Patch Changes

- 4b2977e: SplitButton: 主ボタンとトグルの境目に、線が 2 本見えていたのを 1 本にしました。

  - **outline**: 2px の枠どうしが 1px しか重なっておらず、境目だけ 3px の帯になっていました。枠の太さぶん重ねて、外周と同じ 2px にしました（部品の幅が 1px 縮みます）。区切りの線は描きません（ダークでだけ、枠の隣にもう 1 本見えていました）。
  - **solid**: トグルの影が主ボタンの面に落ちて、ダークで上下いっぱいの暗い線になっていました。影が主ボタンの側へ落ちないようにしました。境目は、上下に余白のある区切りの線だけです。
  - **ghost**: 区切りの線が白で、ライトでは見えていませんでした。文字の色で引くようにしました。

## 0.52.2

### Patch Changes

- 2b727e9: 開いた面（リスト・メニュー・カレンダー）の枠・角丸・影を、全部品で同じトークンに揃えました。

  - **枠の色**: Select / MultiSelect / PhoneInput のリストの枠を、入力欄の線（`--wim-color-line`）からパネルの枠（`--wim-color-border`）へ。ライトでは同じ色ですが、ダークではこの 3 部品だけ枠が明るく出ていました。Select の検索欄の下の線とグループの区切りも同じ色にしました。
  - **角丸**: Select / MultiSelect / PhoneInput / Combobox / ModelSelector / DatePicker / DateRangePicker / Mentions の開いた面を、`--wim-radius-component`（4px）から `--wim-radius-overlay`（8px）へ。Dropdown・Menubar・Cascader・TreeSelect などは元から 8px でした。
  - **影**: ModelSelector のリストを `--wim-shadow-md` から `--wim-shadow-overlay` へ。

  見た目だけの変更で、API は変わりません。`--wim-radius-overlay` を上書きしているテーマでは、上の部品の開いた面もその値に従うようになります。

- fb7c150: 押すとその場で何かが起きる操作要素に、押下（`:active`）の見た目を付けました。

  これまで押下で見た目が変わるのは、Button を土台にする部品と Pagination・Reaction など数部品だけで、隣に並ぶタブや閉じるボタンは押しても変わりませんでした。次の要素が、押しているあいだ沈みます。

  - **地が濃くなるもの**: Tabs・TabNavigation のタブ / ToggleGroup・SegmentedControl の項目 / Calendar・RangeCalendar の日と月送り / Accordion（FAQSection）の見出し / Menubar の項目 / 入力欄の中のボタン（PasswordInput の表示切替など）/ PhoneInput の国の引き金 / Tag の閉じる / InlineEdit / TabBar / ThemeToggle / ModelSelector と CommandPalette の引き金 / CodeBlock・Terminal・CodeDiffViewer・JsonDiffViewer の Copy と切替 / RichTextEditor のツール / NodeGraph のツール / ThoughtProcess の見出し / ThreadList の行 / TreeDiagram の選べるノードと開閉 / AIResponseFeedback
  - **少し縮むもの**: Carousel の前へ・次へ / Banner・Notification の閉じる / HamburgerMenu / Rating の星 / Spoiler の開閉 / Comment の操作 / JsonViewer・PivotTable の開閉の印

  リンク（Link・Breadcrumb・Navbar・SourceCitation）には付けていません。押すと移動する要素は、下線と色で役割が伝わっているためです。

  見た目だけの変更で、API は変わりません。

## 0.52.1

### Patch Changes

- 0c58310: SpeedDial: キーボードで開いてアクションを実行したら、閉じて引き金へフォーカスを戻すようにしました。

  既定の `trigger="hover"` をキーボード（Enter / Space）で開いた場合、アクションを実行しても開いたまま残っていました。`trigger="click"` では閉じていましたが、フォーカスを持ったアクションが操作の対象から外れ、フォーカスの行き先がありませんでした。どちらも、実行すると閉じて、引き金へフォーカスが戻ります（Dropdown と同じ形）。

  ポインタを載せて開いているあいだ（`trigger="hover"`）は、これまでどおりアクションを押しても閉じません。

## 0.52.0

### Minor Changes

- b6365d3: 入力系の部品の高さを、ボタンと同じ段に揃えました。**見た目が変わります（入力欄が 2px 低くなります）。**

  - **入力欄は 44px → 42px**（密度 compact では 38px → 36px）。Input / NumberInput / PasswordInput / SearchInput / InputMask / CreditCardInput / Select / MultiSelect / Cascader / TreeSelect / TagInput（1 行のとき）/ DatePicker / DateRangePicker / TimePicker / ColorInput / ColorPicker と、これらを中に持つ部品（Pagination の件数の選択など）が対象です。これまでは、中身の下限（42px）の外に枠の 1px × 2 が足されていて、ボタンの md（42px）と横に並べると 2px ずれました。Combobox と PhoneInput は、もともと 42px です。
  - **MultiSelect**: 項目を選んでチップが出ているときも 42px です（これまでは 44px）。上下の余白を、ほかの入力欄と同じにしました。
  - **ModelSelector**: sm / md / lg を 32 / 42 / 48px にしました（これまでは 31.8 / 35 / 40.4px）。密度 compact では 28 / 36 / 40px です。

  入力欄の高さを 44px と決め打ちして位置を合わせている箇所（重ねたアイコン・隣に置いた独自の要素など）があれば、42px（`var(--wim-height-md)`）に直してください。

- 4081a88: キーボード操作と読み上げの名前を 3 部品で直しました。**利用者のテストに響く変更があります。**

  - **FloatButton**: 名前を渡さなかったときに、アイコン名（「PlusIcon」など）を読み上げの名前にするのをやめました。`aria-label` も文字列の `label` も無いときは、名前を付けずに、開発時だけ警告を出します（アクセシビリティの自動検査でも落ちるので、付け忘れに気づけます）。アイコンだけで使っている箇所には、動作を表す `aria-label` を渡してください。`getByRole("button", { name: "PlusIcon" })` のようにアイコン名で引いているテストは、渡した名前で引く形に直してください。
  - **Toolbar**: Tab の停止点を 1 つにまとめました（roving tabindex）。Tab で入ると最後に使ったコントロール（最初は先頭）に着き、次の Tab でツールバーを出ます。中は矢印キーで動き、Home / End で端へ移ります。これまでは、中のボタンが全部 Tab で止まりました。文字の入力欄・select・スライダーは対象外で、自分の Tab の停止点と矢印キーを持ったままです（これまでは、入力欄で矢印キーを押すと、フォーカスが隣のコントロールへ移りました）。ToggleGroup のような入れ子の部品は 1 つのコントロールとして数え、交差する軸の矢印キーでその中を動きます（主軸の矢印と Home / End は Toolbar が受けるので、Toolbar の `onKeyDown` には届きません。先に受けたいときは `onKeyDownCapture` を使ってください）。
  - **HamburgerMenu**: `onOpenChange` を足しました。ボタンを押すと次の開閉状態で呼ばれ、開いているあいだに Escape を押すと `false` で呼ばれて、フォーカスがボタンへ戻ります。`open` は制御された値なので、Escape で閉じるには `onOpenChange` を渡してください（`onClick` だけの使い方は、これまでどおり動きます）。Navbar の `Navbar.Toggle` は、この形に切り替えてあります。

  Calendar と DatePicker の文書は、無効の日の扱いを実装に合わせて直しました（標準の `disabled` 属性で無効にしていて、矢印キーは無効の日を飛ばします。実装は変えていません）。

- cd168f8: ThemeToggle の `size` が効くようになりました。**既定の大きさが変わります（24px → 42px）。**

  - これまでは、`size` に sm / md / lg のどれを渡しても 24px でした（指定していた 12 / 16 / 22.4px が、当たり判定の下限 24px に切り上げられていました）。
  - sm / md / lg を、ボタンと同じ 32 / 42 / 48px にしました（密度 compact では 28 / 36 / 40px）。IconButton の隣に置くと、同じ高さで並びます。`variant="segmented"` は、外の器がこの高さになります。
  - 中のアイコンも `size` に合わせて大きくなります。

  これまでの小ささに近づけたいときは `size="sm"`（32px）を渡してください。

### Patch Changes

- 25674d1: 内蔵の翻訳を、部品が使う分だけ同梱するようにしました。**使う部品が少ないほど、バンドルが小さくなります。**

  これまでは、全部品の文言（279 キー × 英語・日本語・ポルトガル語）を 1 つの塊で同梱していたので、`import { Button }` だけでも全部品の文言を受け取っていました。翻訳を名前空間ごとに分け、部品が自分の使う分だけを読む形にしました。

  | 使い方                               | これまで | 今回     |
  | ------------------------------------ | -------- | -------- |
  | `import { Button }` だけ             | 15.15 kB | 9.51 kB  |
  | Button / Input / Card / Stack / Text | 21.02 kB | 17.58 kB |
  | フォームの入力 7 種                  | 24.24 kB | 20.94 kB |
  | `wimui/layout` 全部                  | 31.36 kB | 29.09 kB |
  | `wimui/ai` 全部                      | 51.58 kB | 48.9 kB  |

  （gzip 後。）全部品を 1 つに読む使い方（UMD・ルートから全部を import）は、0.1〜0.6 kB 増えます。

  API と表示される文言は変わりません。表示言語の切り替えは、これまでどおり `setWimLocale` か `WimProvider` の `locale` です。

## 0.51.2

### Patch Changes

- ffba2fa: 英語で固定だった既定の文言を、表示言語（`setWimLocale` / `WimProvider`）に従うようにしました。対象は 11 部品です: ChatUI（送信ボタン・アバターの代替テキスト）/ ThreadList / ModelSelector / Carousel（`aria-roledescription`）/ NodeGraph / ScheduleView / RangeSlider（つまみの名前）/ ThemeToggle / Transfer / Audio / ImageCompare / Video。

  - `labels` や `aria-label` で渡した文言は、これまで通り優先されます。
  - **英語の既定の文言が変わるもの**:
    - Transfer の一覧の題: 「Source」/「Target」→「Available」/「Selected」（移動ボタンの「Move to selected」と揃えました）。空のときの文言は「No Data」→「No data」
    - ChatUI のアバターの代替テキスト: 「User Avatar」→「User avatar」
  - 単位の表記（ModelSelector の `/1M`、Video の `s`）と、Audio のスリープタイマーの文言は、変えていません。

  内蔵の翻訳が増えたので、翻訳を読む入口は一律に約 1.3 kB（gzip）増えます（`import { Button }` 単体で 13.8 → 15.2 kB）。

- 7f4ddb2: 密度（`data-density="compact"`）に追従していなかった操作系の部品を、追従させました。**既定（comfortable）の見た目は、OtpInput を除いて変わりません。**

  - **Tabs**: タブの上下・左右の余白
  - **Accordion**（FAQSection も）: 見出し（押す行）の余白
  - **Transfer**: 一覧の見出しの余白
  - **RangeSlider**: 根の高さ（Slider と同じ決め方に揃えました。24 → 20px。つまみの当たり判定は 24px のまま）
  - **OtpInput**: セルの大きさ。**既定の見た目も変わります** ── セルは 40px → 42px（入力欄・ボタンの md と同じ高さ）。compact では 36px。`fullWidth` などで広いときは 48px（compact で 40px）

  追加したトークン: `--wim-accordion-trigger-padding-y`（Accordion の見出しの縦の余白。compact で小さくなります）。

  Pagination・Menubar・Calendar の日・CheckboxGroup / RadioGroup は、compact でも変わりません（当たり判定の下限にいる、または項目のあいだの間隔のため）。

- 7a1029c: Tour を、キーボードと支援技術で使えるようにしました（吹き出しをダイアログとして扱います）。

  - **開くと、フォーカスが「次へ」のボタンへ移ります**。これまでは開始のボタンに残り、吹き出しの中へ届くには、画面全体のマスクを Tab で越える必要がありました。
  - **Escape で閉じます**（`onClose` が呼ばれます）。閉じると、フォーカスは開いたときの要素へ戻ります。
  - **Tab は、ツアーの中を回ります**（戻る・次へ・閉じる）。開いているあいだ、後ろのページへは出ません。
  - 吹き出しは `role="dialog"`（`aria-modal`）になり、名前はステップの題、説明はステップの本文です。支援技術に、出たことと中身が伝わります。

  見た目は変えていません。

## 0.51.1

### Patch Changes

- 5127c81: SegmentedControl で、Home / End キーが効くようにしました（最初・最後の選択肢へ移ります）。ToggleGroup / Tabs / Rating と同じ操作です。

## 0.51.0

### Minor Changes

- 8086453: 入力欄の中のボタンと、TreeSelect / TreeView のキー操作を直しました。

  - **TreeView（`nodes` を渡す形）と TreeSelect**: 矢印キーで 2 つ目より先へ進めませんでした。`tabIndex` だけが次の項目へ移り、実際のフォーカスが元の項目に残っていたためです。フォーカスが項目に付いて動きます。
  - **TreeSelect**: フォーカスがパネルの中にあると、Escape で閉じられませんでした。閉じて、引き金へ戻ります。
  - **TreeView**: Escape の伝播を止めていました。ツリーが使わないキーなので止めません（Modal などの中に置いたツリーから、外側の面を Escape で閉じられます）。
  - **無効の入力欄**: `disabled` の Combobox / TreeSelect / DatePicker / TimePicker（と、アイコンに `onClick` を渡した Input / InputBase）で、中のアイコンのボタンが押せて Tab で届くまま残っていました。入力欄と一緒に無効になります。
  - **Combobox / TreeSelect / DatePicker の山形と、TimePicker の時計**: Tab の停止点と読み上げから外しました（クリックはこれまで通り）。入力欄そのものがキーで同じ操作を持っているのに、停止点が 2 つあり、2 つ目は「Perform action」としか読まれていませんでした。**名前でこのボタンを引いているテストは、入力欄（`combobox`）を引く形に直してください。**
  - **追加**: `InputBase` の `rightIcons[].decorative` と `Input` の `rightIconDecorative`。押せるアイコンを、同じ扱い（Tab の停止点と読み上げから外す）にできます。入力欄がキーで同じ操作を持つときに使います。

### Patch Changes

- 58f230e: Calendar / RangeCalendar（と、DatePicker / DateRangePicker の中のカレンダー）を、矢印キーで操作できるようにしました。

  - **矢印キーで日を移動できます**: ← → で 1 日、↑ ↓ で 1 週。Home / End で週の端。月をまたぐと、表示も送ります。無効の日は、進む向きに飛ばします。これまでは、日の上で矢印を押しても何も起きませんでした。
  - **日は、1 つだけが Tab の停止点になります**（選択中の日。無ければ今日）。これまでは 42 個の日が全部停止点で、カレンダーを抜けるのに Tab が 40 回以上かかっていました。カレンダーは「前の月・次の月・日」の 3 つの停止点になります。
  - **Page Up / Page Down は、フォーカスのある日ごと月を送ります**（同じ日付。送り先に無ければ月末）。年の送りは、Ctrl に加えて Shift でもできます。
  - 日のボタンに `data-date`（`2024-1-15` の形）が付きます。

  Tab で日を 1 つずつ辿っているテストは、矢印キーに直してください。

## 0.50.4

### Patch Changes

- ee869e4: キーボードで操作したときに、フォーカスを失う・見えない要素に着く不具合を 3 部品で直しました。

  - **CommandPalette**（と、FocusTrap を使う面）: Escape や項目の選択で閉じると、フォーカスが開いたボタンへ戻らず `body` へ落ちていました。FocusTrap が「開く前のフォーカス」を覚える時点が遅く、中身が自分でフォーカスを取る部品では、戻り先が閉じたときには消えている要素になっていました。
  - **Menubar**: 項目を選んで閉じると、フォーカスが `body` へ落ちていました。引き金へ戻します。開いたメニューで Tab を押すと、メニューが開いたままフォーカスだけ移っていたのも直しました（閉じて、次の項目へ進みます）。
  - **SpeedDial**:
    - 閉じているあいだ、アクションのボタンが Tab の停止点のまま残っていました（見えないボタンに着き、Enter でそのまま実行される）。閉じているあいだは、操作と読み上げの対象から外します。
    - 既定（`trigger="hover"`）では、キーボードで開く手段がありませんでした。引き金の Enter / Space で開閉し、開いたら最初のアクションへフォーカスを移します。Escape で閉じて引き金へ戻り、フォーカスが外へ出ると閉じます。
    - **引き金の既定の名前が変わります**: `aria-label` を渡さないと、名前がアイコン名（「PlusIcon」/「CloseIcon」）になっていました。「Open menu」/「Close menu」（ja / pt は翻訳）になります。アイコン名で要素を引いているテストは、`aria-label` を渡すか、新しい名前に直してください。

## 0.50.3

### Patch Changes

- 598355e: Dropdown（と、Dropdown を使う SplitButton）で、メニューを閉じたときにフォーカスを失うのを直しました。

  - **Escape / 項目の選択**: メニューの中にフォーカスがあるまま閉じると、フォーカスがどこにも無い状態（`body`）になっていました。閉じるときに、引き金へ戻します。
  - **Tab**: メニューは `body` 直下に描かれるので、開いたメニューで Tab を押すと、フォーカスが文書の末尾へ飛んでいました。引き金の次の要素へ進むようになります。
  - メニューの外にフォーカスがあるとき（外側のクリックで閉じたときなど）は、フォーカスを動かしません。
  - **↓ で開く**: 引き金にフォーカスして ↓ を押すと、メニューが開いて最初の項目へ移ります（これまでは Enter と Space だけでした）。

## 0.50.2

### Patch Changes

- 477c107: ModelSelector と PhoneInput で、読み上げのときに文字がつながるのを直しました。見た目は変わりません。

  - **ModelSelector**: モデル名とバッジが区切りなく読まれていました（「GPT-4o」と「New」が「GPT-4onew」）。引き金と、開いたリストの各項目（名前・バッジ・説明・コンテキスト長・価格）の間に、文字としての区切りを入れました。
  - **PhoneInput**: 開いたリストの各項目で、国名と国番号の間に区切りを入れました。

- 268f040: 訳語を見直し、PhoneInput の頭文字の検索を、表示言語によらず使えるようにしました。

  - **QueryBuilder（日本語）**: 演算子のラベルを「次」で始まる形に揃えました（「等しい」→「次と等しい」、「含む」→「次を含む」、「で始まる」→「次で始まる」、「より大きい」→「次より大きい」、「より後」→「次より後」など）。「以上 / 以下 / 以降 / 以前 / 空である / 空でない」は変わりません。
  - **QueryBuilder（ポルトガル語）**: 「É nulo / Não é nulo」を「Está vazio / Não está vazio」にしました。
  - **PhoneInput**: 文字を打って国へ移動する操作が、表示している国名に当たらないとき、英語の国名、国コード（`jp` など）の順に照合します。日本語の表示では国名を直接打てなかった（IME の変換中のキー入力は届かない）ので、`j` で日本、`kr` で韓国へ移動できるようになります。表示名で当たるものが先です（英語の表示で `g` は Germany）。

## 0.50.1

### Patch Changes

- 10e49ec: 英語で固定だった既定の文言を、表示言語（`setWimLocale` / `WimProvider` の `locale`）に従うようにしました。en / ja / pt を同梱しています。英語の表示は変わりません。

  - **QueryBuilder**: 演算子のラベル（「Equals」「Greater than or equal」など 15 種）。`labels.operators` で渡した文言は従来どおり優先されます。
  - **PhoneInput**: 国名（10 か国）。文字を打って国へ移動する操作は、表示している言語の国名で照合します。
  - **Carousel**: 前へ・次へ・スライドの名前・「スライド N へ移動」。`labels` で渡した文言が優先されます。

  文言が増えたぶん、翻訳を読む部品を使うバンドルが 0.2〜0.8 kB（gzip）増えます。`wimui/charts` は変わりません（GanttChart の既定の名前は英語のままです。変えるときは `labels` で渡してください）。

## 0.50.0

### Minor Changes

- e088ea9: PhoneInput の国の選択で、文字を打って国へ移動できるようにしました。

  - 国の引き金にフォーカスがある状態で文字を打つと、その文字で始まる国へ移動します（閉じていれば開きます）。続けて打つと絞り込み（`united k` → United Kingdom）、同じ 1 文字を続けて打つと該当する国を順に巡ります（`u` → United States → United Kingdom）。
  - 数字（先頭の `+` は無視）を打つと、国番号で移動します（`44` → United Kingdom）。
  - 0.5 秒あくと、新しい検索として扱います。検索の途中の Space は文字として扱い、選択にはなりません。
  - 照合するのは、リストに表示している国名（英語）です。

### Patch Changes

- 1458488: モーダルの面の中で、フォーカスが外へ出ることがあるのを直しました。

  - **FocusTrap**: 端の要素を数えるとき、Tab で届かない要素（`tabindex="-1"` のボタンや入力欄）まで含めていました。末尾がそういう要素だと、折り返しが起きずにフォーカスが外へ出ていました。Tab で届く要素だけを数えます。フォーカスが `tabindex="-1"` の入れ物にあるときも、進む方向に停止点が無ければ折り返します。最初のフォーカスも、Tab で届く最初の要素になります。
  - **TreeView**: 項目が Tab のキー入力の伝播を止めていました。外側でキー入力を聞く処理（FocusTrap や、利用者の `onKeyDown`）に Tab が届くようになります。矢印キーなど、ツリーが扱うキーは従来どおり止めます。
  - **TreeSelect**: 上の 2 つの結果、開いたパネルから Tab / Shift+Tab でフォーカスが外へ出なくなりました。

- 7e20ca0: Select で、開いたリストが Tab のあとも開いたまま残るのを直しました。

  - 開いた状態で Tab を押すと、リストを閉じて、フォーカスはそのまま次の要素へ進みます（MultiSelect / Combobox / Cascader と同じ挙動）。以前は、フォーカスが外へ出てもリストが開いたままで、閉じるには Esc か外側のクリックが必要でした。

## 0.49.0

### Minor Changes

- 65d28eb: PhoneInput の国の選択を、キーボードで操作できる `combobox` にしました。**引き金の役割が `button` から `combobox` に変わるので、テストで `getByRole("button", { name: "Select country" })` を使っている場合は `getByRole("combobox", …)` に直してください。**

  - **以前**: 開いたリストの各項目が Tab の停止点で、矢印キーも Esc も効きませんでした（Tab で 1 つずつ進み、Enter / Space で選ぶだけ）。
  - **今**: フォーカスは引き金に残り、キーは引き金で受けます。↑ / ↓ で開く・移動、Home / End で最初・最後、Enter / Space で選択、Esc で変更せずに閉じる、Tab で閉じて次へ。いまの項目は `aria-activedescendant` で伝えます。
  - **名前**: `label` を渡したとき、国の引き金まで `label`（例:「電話番号」）で読まれていました。`label` は番号の入力欄の名前なので、国の選択は常に「Select country」（ja:「国を選択」/ pt:「Selecionar país」）になります。値は国番号（例: `+81`）です。

### Patch Changes

- 95b6ef2: 開いた面のアクセシビリティを直しました。開いた姿を初めて自動で検査して見つかったものです。

  - **BottomSheet**: 開いたシート（`dialog`）に名前がありませんでした。`BottomSheetTitle` を名前、`BottomSheetDescription` を説明として結び付けます（Dialog / Drawer と同じ形）。
  - **Lightbox**: 開いたビューア（`dialog`）に名前がありませんでした。いまの画像の `title`、無ければ `alt`、どちらも無ければ既定の名前（「Image viewer」。en / ja / pt）を使います。`LightboxContent` に `aria-label` / `aria-labelledby` を渡した場合はそちらが優先です。
  - **ContextMenu**: 開いているあいだ、背後のページ全体が `aria-hidden` になっていました（中にフォーカスできる要素が残る形）。メニューをモーダルにするのをやめ、背後を隠さないようにしました。**開いたメニューで Tab を押すと、メニューを閉じて、開く前の場所へフォーカスを戻します**（以前は Tab がメニューの中を回っていました）。メニューが、存在しない要素を `aria-labelledby` で指していたのも外しました。

## 0.48.0

### Minor Changes

- bebb4c1: ModelSelector の引き金を `role="combobox"` にしました（読み上げで、選択中のモデルと、いま指している項目が伝わるようにするため）。**役割が変わるので、テストで `getByRole("button")` を使っている場合は `getByRole("combobox")` に直してください。**

  - **以前**: 引き金はボタンで、`aria-label` が中の文字を上書きしていたので、選択中のモデル名が読まれませんでした。いまの項目を示す `aria-activedescendant` は、フォーカスの無いリスト側に付いていました。
  - **今**: 引き金が combobox（名前は `labels.triggerAriaLabel`、値は選択中のモデル名）で、`aria-activedescendant` も引き金に付きます。フォーカスは引き金に残ります。
  - **キー操作は引き金で全部受けます**: ↑ / ↓ で開く・移動（無効な項目は飛ばす）、Home / End で最初・最後、Enter / Space で選択、Esc で閉じる、Tab で閉じて次へ。以前は、クリックで開いたあと矢印キーが効かず、Tab でリストに入る必要がありました。
  - 開いたリストは Tab の停止点ではなくなりました。

### Patch Changes

- 8bedf4e: PhoneInput の国の選択の読み上げ名を、表示言語に合わせるようにしました。

  - `label` を渡さないとき、国の引き金と開いたリストの名前が英語の「Select country」で固定でした。`setWimLocale` / `WimProvider` の `locale` に従います（ja: 「国を選択」/ pt: 「Selecionar país」）。英語は変わりません。

## 0.47.10

### Patch Changes

- 6f12b12: Snackbar（`intent` なし）のダークでの見え方を直しました。

  - **ダーク**: 地がページの地と同じ色（`#262626` 相当）で、薄い枠だけで浮いて見えていました。Tooltip と同じく、明るい面に暗い文字（反転）にしました。閉じるボタンとアクションのボタンも、面に合わせて暗い色になります。ライトは変わりません。
  - `intent`（`success` / `danger` / `warning` / `info`）つきは、どちらのテーマでも色の面に白い文字のままです。
  - 部品変数 `--wim-snackbar-fg`（文字の色）を足しました。枠・閉じるボタン・アクションのボタンの色はここから作ります。`--wim-snackbar-bg` を自分の色で上書きしている場合は、文字の色も `--wim-snackbar-fg` で合わせてください（ダークの既定の文字は暗い色になりました）。

## 0.47.9

### Patch Changes

- e9d28ad: 開いたリストのアクセシビリティを直しました。開いた姿を初めて自動で検査して見つかったものです。

  - **PhoneInput / Cascader / ModelSelector**: 開いたリスト（`listbox`）に名前がありませんでした。引き金と同じ名前を付けました。
  - **DatePicker / DateRangePicker / TreeSelect**: 見える `label` を渡さない使い方（外側の `<Label>` で包む、`aria-label` だけを渡す）で、開いたパネル（`dialog`）に名前がありませんでした。DatePicker は `aria-label` があればそれを、無ければ既定の名前（「日付を選択」。en / ja / pt）を使います。TreeSelect は引き金と同じ名前を使います。
  - **Combobox**: スクロールする要素を、リスト本体（`listbox`）にしました。以前は外側の枠がスクロールしていて、支援技術からは「キーボードで届かないスクロール領域」に見えていました。見た目は変わりません。
  - **ModelSelector**: 開いたリストに Tab で入れるようにしました（スクロールする領域にキーボードで届くようにするため）。矢印キーの操作は従来どおりです。

## 0.47.8

### Patch Changes

- 888261a: Tooltip の見え方を 2 点直しました。

  - **ダーク**: 既定の Tooltip の地が、ページの地と同じ色（`#262626`）でした。影と文字だけで浮いて見えていたので、明るい面に暗い文字（反転）にしました。ライトは変わりません。
  - **`variant="glass"`**: 矢印が本体と違う暗い色になっていました。矢印も本体と同じ面と枠の色になります。

## 0.47.7

### Patch Changes

- c091356: Blockquote の `color` に intent を指定したとき、左の線を文字と同じ色にしました。

  - 以前は intent の塗りの色で、ダークでは primary・success・info の線が暗い面に沈んでいました。
  - ライトでは、線が以前より一段落ち着いた色になります（たとえば warning はオレンジから茶色寄りに）。
  - intent を指定しないときの線の色は変わりません。

- 5265322: 強制カラー（Windows のコントラスト テーマ）で、入力欄のフォーカスの輪を強調色にしました。

  - Input / Select / Textarea などは、フォーカスの輪が文字と同じ色（枠と同じ色）で出ていて、「枠が少し太くなった」ようにしか見えませんでした。ほかの部品と同じ、システムの強調色（Highlight）で出るようにしました。
  - 通常の表示（ライト / ダーク）は変わりません。

- f227475: Tooltip と HoverCard が、アニメーションを止めた環境で表示されなかったのを直しました。

  - 既定の不透明度が 0 で、入場アニメーションの終わりの状態で見えるようにしていました。アニメーションが無効にされると（`animation: none` を当てるテストやスタイル）、開いても透明のままでした。
  - 既定を「見えている」にし、入場は透明から始める形にしました。通常の見え方（ふわっと現れる）は変わりません。

## 0.47.6

### Patch Changes

- 2b2a998: 操作できる Badge / Tag / Chip と FloatButton で、ホバーしたときに面を暗くする量を揃えました。

  - **Badge**（`interactive`）はホバーで**明るく**なっていました（ほかの部品と向きが逆）。暗くなるようにしました。
  - 量は Button と同じ（明度 0.85 倍）に揃えました。以前は Tag 0.95、Chip と FloatButton 0.9 でした。
  - 押しているあいだは、ホバーと同じ色のまま縮みます（さらに暗くはしません）。
  - ホバー中と押下中の文字のコントラストを実測し、ライト・ダークとも AA（4.5 以上）を満たすことを確認しています。

- 934f339: Link のホバーの下線を、文字の下線（`text-decoration`）にしました。

  - 以前はリンクの 6px 下に 2px の棒を置いて横に伸ばしていました。段落の中に置くと、棒が次の行の文字の上端に接していました。
  - 下線は行の中に収まり、折り返したリンクでは各行に付きます。ホバーで色が透明から文字色に変わります（横に伸びる動きはなくなります）。太さは 1px です。

## 0.47.5

### Patch Changes

- 1f342ba: 同じ役割なのに見え方が割れていた部品を揃えました。**どれも既定の見た目が変わります。**

  - **Accordion**: 閉じた見出しの地を面の色（`surface`）にしました。以前は休止時からホバーと同じ色で、ホバーしても変化がありませんでした。ホバーと開いた見出しは従来どおり淡い色です。
  - **Tabs**: 選択中のタブを太字にするのをやめました。選択のたびにタブの幅が数 px 動いていました。選択は文字色と下線で示し、面は塗りません（以前は「選択中」と「未選択をホバー」が同じ面でした）。
  - **TreeView**: 選択行を、List の選択行と同じ淡い面にしました。以前は primary のベタ塗り＋白文字でした。
  - **Snackbar / Notification**: 角丸と影を Toast と同じ（`radius-overlay` / `shadow-overlay`）にしました。Snackbar は角丸 4px → 8px、影が一段軽くなります。浮かせた Notification も同じです。
  - **Drawer**: 見出しのサイズと余白を Dialog に合わせました（見出し `xl` → `lg`、余白 10px → 16px）。
  - **Pagination / TreeView の無効**: 文字色だけで示すようにしました。以前は文字色に加えて透明度も掛かり、ほかの部品の無効より一段薄く見えていました。
  - **押したときの縮み**: 小さいボタン用のトークン `--wim-scale-active-sm`（0.9）を足し、Toast / Snackbar / Alert の閉じるボタンで使います（Alert は 0.95 → 0.9）。Pagination は既定の `--wim-scale-active`（0.98）にしました。

## 0.47.4

### Patch Changes

- ba1281d: Blockquote の `color` に intent（`primary` / `success` / `warning` / `danger` / `info`）を指定したとき、ダークで文字がほぼ読めなかったのを直しました。

  - 文字色を intent の塗りを暗くして作っていたため、もともと暗いダークの塗りがさらに沈んでいました（面に対するコントラスト 1.01〜3.81）。テーマごとに読める色（`text-*` のロール）に替えました。ダークで 8.6〜11.21、ライトで 6.33〜10.35 です。
  - ライトでは色味が少し変わります（以前より明るめの、ほかの部品の文字色と同じ色になります）。左の線の色は変わりません。
  - ScheduleView のツールバーのボタンで、キーボードのフォーカスが灰色の淡い輪だったのを、ほかの部品と同じフォーカス色の輪にしました。
  - Tag の閉じるボタンの角丸が、テーマのプリセット（Soft / Bold / Minimal）に付いていくようになりました。既定の見た目は変わりません。

## 0.47.3

### Patch Changes

- afc9490: テーマのプリセット（Soft / Bold / Minimal）で、角丸が動かない部品があったのを直しました。

  - プリセットが動かすのは `--wim-radius-component` / `-container` / `-overlay` の 3 つです。値のトークン（`--wim-radius-md` など）を直接使っていた Tag、SegmentedControl と ToggleGroup（トラックと中の項目）、Tooltip、Tour のハイライト、QRCode、枠つきの DescriptionList は、プリセットを替えても角が元のままでした。役割のトークンに載せ替えたので、ボタンや入力欄と一緒に動きます。
  - Card の `radius="xl"` / `"2xl"` も同じ理由で動かず、Soft では `lg`（16px）より `xl`（12px）が小さくなっていました。`xl` は container、`2xl` は container に 1 段足した値にしました。
  - **プリセットを使っていなくても、次の 4 つは既定の見た目が変わります**（文書の役割どおりに揃えた結果です）。
    - Tag: 角丸 2px → 4px
    - Tooltip: 角丸 4px → 8px、影が Popover や Menu と同じ強さに
    - 枠つきの DescriptionList: 角丸 8px → 12px（Card と同じ）
    - グラフのツールチップ（ホバーで出る値の吹き出し）: 角丸 4px → 8px
  - SegmentedControl / ToggleGroup / Tour / QRCode / Card は、既定の見た目は変わりません。

## 0.47.2

### Patch Changes

- d2c4e42: 強制カラー（Windows のハイコントラストなど）で、キーボードのフォーカス表示が消えていたのを直しました。

  - 影（box-shadow）でフォーカスの輪を描いていた部品は、強制カラーでは影が描かれないため、フォーカスしても何も変わりませんでした。対象は Pagination / Link / Menu / ContextMenu / Menubar / Tabs / TabNavigation / Accordion / SegmentedControl / ToggleGroup / Slider / RangeSlider / Banner / Spoiler / TreeView / Carousel / Gallery / GanttChart と、入力欄（Input / Textarea / Select / MultiSelect / PhoneInput / OtpInput ほか）です。
  - 同じ位置に透明の outline を敷きました。強制カラーではシステムの色で輪が出ます。
  - 通常の表示（ライト / ダーク）の見た目は変わりません。

## 0.47.1

### Patch Changes

- ba31cad: Anchor で、現在地の印が 1 フレーム遅れて出るのを直しました。

  - これまでは、表示の直後に「現在地のリンクがまだ無い」「リンクは現在地だが印が無い」という途中の姿が 1 フレームずつ描かれていました（実測: 80 回の表示のうち 66 回）。現在地の判定と印の位置の計測を、描画の前に済ませるようにしました。最初の描画から、現在地のリンクと印が揃って出ます。
  - 落ち着いたあとの見た目と、prop は変わりません。

## 0.47.0

### Minor Changes

- e2915c7: PivotTable で列のグループを折りたためるようにしました。あわせて、行の開閉の prop を改名しました（破壊的変更）。

  - 列のグループの見出しに開閉ボタンが付きます。折りたたんだグループは列を 1 本だけ残し、その列では `getValue` にグループのキーが渡されます。`columnSubtotals` を付けていなくても同じです。列のグループを持つ表では、`getValue` が列のグループのキーに答えるようにしてください（答えが無いと、折りたたんだ列は空になります）。
  - 列の開閉は `expandedColumnValues` / `defaultExpandedColumnValues` / `onExpandedColumnChange` で扱います。行とは別々に、制御・非制御を選べます。
  - **改名**: 行の開閉の prop は `expandedValues` → `expandedRowValues`、`defaultExpandedValues` → `defaultExpandedRowValues`、`onExpandedChange` → `onExpandedRowChange` になりました。古い名前は残していません。
  - 列のグループの見出しはボタンの中に描かれます。行と同じく、リンクなどの操作できる要素は入れないでください。
  - 配下のグループをすべて折りたたむと、見出しの段が減ります（空の段は残しません）。
  - `columnSubtotals` の小計の列は、開いているグループにだけ付きます。
  - `virtualized` の列幅は、列の位置ではなく列ごとに覚えます。列のグループを折りたたんでも隣の列に幅が移らず、開き直すと元の幅に戻ります。

## 0.46.0

### Minor Changes

- 574b478: PivotTable で行の多い表を扱えるようにしました（行の仮想化）。

  - `virtualized` を付けると、見えている行とその前後の数行だけを描きます。スクロールの高さは空の行で保つので、スクロールバーの長さは全行を描いたときと同じです。`maxHeight` と一緒に使います。
  - 992 行 × 11 列（約 1 万セル）の表での実測: 表が現れるまで 949ms → 489ms、グループを畳んだときの再描画 118ms → 20ms、表の中の要素は 13,975 個 → 298 個。
  - 行はすべて同じ高さである必要があります。見出しも値も 1 行に収めてください。
  - 読み上げ: 行の総数と各行の位置を伝えます（`aria-rowcount` / `aria-rowindex`）。流れて消えたグループの名前は、配下の行の見出しの中に見えない形で入るので、行の経路はこれまでどおり読み上げられます。
  - フォーカスのある行は、見えない位置にあっても描いたままにします。スクロールでフォーカスを失いません。
  - 列の幅は描かれている行で決まります。桁の多い値が初めて見える位置に来たときに列が広がり、そのあとは狭く戻りません。

## 0.45.0

### Minor Changes

- 4f1a79c: PivotTable の行のグループを折りたためるようにしました。

  - 行のグループは、見出しの中に開閉ボタンを持ちます（Enter / Space）。折りたたむと配下の行が隠れ、グループ自身の行は残るので、小計は見えたままです。
  - 最初はすべて開いています。最初に開くグループは `defaultExpandedValues` で選べます。制御するには `expandedValues` と `onExpandedChange` を渡します（TreeDiagram と同じ形）。
  - ボタンの名前は見出しの文字そのものです。セルが `headers` で見出しを読み上げるときも、読まれるのは見出しの文字だけです。
  - 行のグループの `label` はボタンの中に描かれます。リンクなどの操作できる要素は入れないでください。
  - 列のグループの折りたたみは、この版には含まれません。

- eb04743: PivotTable の見出しを固定できるようにしました。

  - `maxHeight` で高さを限ると、表は自分の枠の中で縦にもスクロールします。
  - `stickyHeader` を付けると、縦にスクロールしても列見出しが残ります。多段の見出しは、全段が順に積まれたまま残ります（`maxHeight` と一緒に指定したときだけ効きます）。
  - `stickyRowHeaders` を付けると、横にスクロールしても行見出しが残ります。列を固定するのは、見えている幅の半分以下に収まっているあいだだけです。それより狭い置き場では、値が読めるように、ほかの列と一緒に流れます。
  - 罫線の描き方を変えました（線はセルが自分で持ちます）。固定を使わない表でも、行の高さと見出しの高さが 1px 前後変わります。

### Patch Changes

- 54e35e5: Video: アンマウントしたあとに、タップの判定や画質・再生リストの切り替えのタイマーが残らないようにしました。消えたコンポーネントの状態を更新しにいくことがなくなります。

## 0.44.0

### Minor Changes

- b11aeef: PivotTable を追加しました。集計済みのデータを、多段の行見出し・列見出しと小計・総計を持つ表として描画します（`wimui` / `wimui/data-display`）。

  - 行の軸と列の軸を木（`{ key, label, children? }`）で渡し、セルごとに `getValue(rowKey, columnKey)` で値を返します。集計は部品の外で行います ── グループのキーが渡されたらそのグループの小計を、`null` が渡されたらその軸の総計を返してください。
  - 列のグループは、まとめている列に掛かる見出しになります。枝ごとに深さが揃っていなくても構いません。行のグループはアウトライン形式（1 列の中の字下げ）で、グループ自身の行に小計が入ります。
  - `columnSubtotals` で列グループごとの小計の列を、`totalRow` / `totalColumn` で総計の行と列を足せます。
  - 値のセルは、行の経路と列の経路の見出しを `headers` 属性に並べます。スクリーンリーダーは、その値がどの行・どの列のものかを読み上げます。
  - 表が置き場より広いときは、自分の枠の中で横にスクロールします。スクロールする領域は、はみ出しているあいだだけ Tab の停止位置になり（矢印キーでスクロールできます）、表と同じ名前で読み上げられます。収まっているあいだは停止位置を増やしません。
  - 行の折りたたみ・見出しの固定・行の仮想化は、この版には含まれません。

## 0.43.0

### Minor Changes

- 9f6ef05: `RichTextEditor`（`wimui/form/rich-text-editor`）に画像の埋め込みを足しました。

  - ツールバーに `"image"` を足すと、URL と代替テキストで画像を挿入できます。画像のボタンは既定のツールバーには入れていないので、今の画面の見た目は変わりません。
  - `onImageUpload?: (file: File) => Promise<string>` を渡すと、画像のダイアログに「ファイルを選ぶ」が出て、エディタに貼り付け・ドロップした画像ファイルもアップロードして挿入します。エディタはアップロード先を持たず、返ってきた URL だけを入れます。
  - 画像の URL は `http:` / `https:` と相対 URL に限ります。`data:` / `blob:` / `javascript:` などの `src` を持つ画像は、読み込み時（`defaultValue` / `value` / 貼り付け）に取り除かれ、ダイアログとアップロードではエラーになります。
  - 新しい optional peer: `@tiptap/extension-image`（`^3`）。`wimui/form/rich-text-editor` を使っている場合は追加してください。

  ```bash
  npm install @tiptap/extension-image
  ```

- c0017ee: `RichTextEditor`（`wimui/form/rich-text-editor`）に Markdown の入出力を足しました。

  - `format="markdown"` を渡すと、`value` / `defaultValue` / `onChange` が HTML ではなく Markdown になります。既定は `"html"` で、今の使い方は変わりません。
  - 出力に出るのはツールバーで作れるものだけです。Markdown には下線の記法が無いので、Markdown の形式では下線を持ちません（下線のボタンは出さず、`<u>` や貼り付けた下線は本文だけが残ります）。`<u>` で書くと、生の HTML を描かない表示（wimui の `Markdown` を含む）でタグが文字のまま出るためです。
  - Markdown の入力も HTML と同じスキーマと URL の規則を通ります。`javascript:` のリンク、`data:` の画像、スキーマが許さない生の HTML は取り除かれます。ツールバーで作れない構造（コード・表・引用・h4 以下の見出し・タスクリスト）は本文を段落として残します。`++文字++` は下線として読みません（`C++` が壊れないように）。
  - `format` はエディタを作るときに読みます。後から変えても中身は変換されません。
  - 新しい optional peer: `@tiptap/markdown`（`^3`）と `marked`（`^17`。エディタごとに独立した marked を使い、同じページのほかの Tiptap エディタが共有の marked に足した記法の影響を受けないようにするため）。`wimui/form/rich-text-editor` を使っている場合は追加してください。`format="markdown"` を使わない場合も必要です。

  ```bash
  npm install @tiptap/markdown marked
  ```

- 185365a: **破壊的変更: `RichTextEditor` の import 元が `wimui/form/rich-text-editor` に変わりました。** 中身を自前の contentEditable から Tiptap（ProseMirror）に置き換えたためです。Tiptap は optional peer なので、`wimui` / `wimui/form` からは外しています（peer を入れていない利用者でも、ルートや `wimui/form` の import が壊れないようにするため）。

  移行は import の書き換えと、Tiptap のパッケージの追加だけです。props は変わりません。

  ```diff
  - import { RichTextEditor } from "wimui";
  + import { RichTextEditor } from "wimui/form/rich-text-editor";
  ```

  ```bash
  npm install @tiptap/core @tiptap/pm @tiptap/react @tiptap/starter-kit @tiptap/extensions
  ```

  変わったこと:

  - **日本語の変換（IME）・元に戻す / やり直す・貼り付けを Tiptap が担います。** 変換を確定する Enter で段落が増えることはなく、Ctrl+Z / Ctrl+Y は書式の操作も入力も 1 つの履歴で戻せます。
  - **入力はすべてスキーマに通して組み立て直します。** `defaultValue` / `value` / 貼り付けた HTML から、`script` / `style` / `iframe` / `img`・`on*` 属性・許可していないタグや属性は取り除かれます。リンクの URL は `http:` / `https:` / `mailto:` と相対 URL に限り、リンクのダイアログはそれ以外の URL をエラーにします（ラベルは `labels.linkInvalid` で変えられます）。
  - **空のエディタは `""` を返します**（Tiptap の既定の `<p></p>` ではなく）。
  - **ツールバーがキーボードで届くようになりました。** これまでボタンはすべて `tabIndex={-1}` で、キーボードではツールバーに入れませんでした。Tab で 1 回だけ止まり、矢印キーと Home / End でボタンを移ります（WAI-ARIA の toolbar）。
  - 出力の HTML は、これまでと同じタグ（`<p>` / `<h1>`〜`<h3>` / `<strong>` / `<em>` / `<u>` / `<s>` / `<ul>` / `<ol>` / `<a href>`）です。

### Patch Changes

- 7eab7f2: `Snackbar` の左右の余白をそろえました。閉じるボタンが無いときも右だけ 16px（左は 8px）空いていたのを、左と同じ 8px にしています。閉じるボタンがあるときの右 28.8px（ボタンの置き場）は変わりません。

## 0.42.0

### Minor Changes

- 8493b92: `ButtonGroup` を素で置いたときの揃えを、中央から左寄せに変えました。あわせて、寄せ方を選ぶ `justify` prop（`start` / `center` / `end` / `stretch`）を追加しました。

  - これまでの既定は `width: 100%` と `justify-content: center` で、ほかのボタンと同じ横並びに置いても 1 行を丸ごと占めて次の行へ落ち、ボタンがその中央に寄っていました。
  - 既定の `justify="start"` では、グループの幅がボタンの幅だけになり、行の先頭に置かれます。
  - `center` / `end` / `stretch` のときは行を丸ごと取ります。`stretch` はすべてのボタンを伸ばして行を分け合います。
  - **これまでの見た目（行いっぱいで中央寄せ）を保つには `justify="center"` を渡してください。**
  - `joined` を狭い幅で縦に積むときは、これまでどおり行を丸ごと取ります。

### Patch Changes

- a846bc1: `Popover` の開いた中身（`role="dialog"`）に、既定で読み上げの名前が付くようにしました。これまでは `PopoverContent` に `aria-label` / `aria-labelledby` を渡さない限り名前が無く、axe の `aria-dialog-name`（serious）に当たっていました。

  - 名前を渡さないときは、トリガーの文字が名前になります（`aria-labelledby` がトリガーを指します）。トリガーに `id` を渡している場合（`asChild` の子に付けた `id` を含む）は、その `id` をそのまま使います。
  - `aria-label` か `aria-labelledby` を渡したときは、渡した名前が優先されます（`Popconfirm` はこれまでどおりタイトルが名前になります）。

## 0.41.0

### Minor Changes

- 8e64aac: TreeDiagram を追加しました。組織図・サイトマップ・分類のような木を、座標を渡さずデータだけから並べます（`wimui` / `wimui/data-display`）。

  - 親は子の中央に置かれ、兄弟の部分木は重なりません。向きは上から下（`vertical`・既定）と左から右（`horizontal`）を選べます。
  - 部分木は折りたためます。折りたたんだノードの開閉ボタンには、隠れている人数が「+3」のように出ます。開閉は制御（`expandedValues`）と非制御（`defaultExpandedValues`。既定は全部開く）の両方に対応します。
  - 既定では読み取り専用です。`onSelect` を渡すと、クリック・Enter・Space でノードを選べます。
  - キーボード操作は `TreeView` と同じ WAI-ARIA の tree です（上下・左右・Home / End）。各カードは階層・兄弟の中の位置・開閉の状態を持つ `treeitem` です。
  - カードの大きさは固定で（`nodeWidth` / `nodeHeight`）、何かを測る前に配置が決まります。図が置き場より広ければ、ページを押し広げずに自分の箱の中でスクロールします。
  - 扱うのは木だけです。親が 2 人いる形（家系図）は対象外です。

## 0.40.0

### Minor Changes

- 9e697c7: SwipeAction: 行を端まで引き切ると、外側の端の操作をタップせずに実行できる `fullSwipe` を追加しました（`"left"` / `"right"` / `"both"`。左は `leftActions[0]`、右は `rightActions` の最後）。

  - 閾値を越えると、外側の操作が行いっぱいに広がります。指を離す前に、何が実行されるかが分かります。
  - 行の外で指（ポインタ）を離すと、実行されません。
  - 既定では無効です。操作はボタンとしても残るので、キーボードやスクリーンリーダーの利用者はこれまでどおりボタンから操作できます。

## 0.39.0

### Minor Changes

- 45888c7: `SwipeableList` を公開しました（`wimui` / `wimui/data-display`）。`SwipeAction` の行を包むと、開いている行を常に 1 つまでに保ちます（`exclusive`、既定 `true`）。スワイプで開いても、キーボードで操作にフォーカスして開いても、ほかの行は閉じます。これまでも実装はありましたが、どこからも export されておらず、利用者は使えませんでした。

  ```tsx
  import { SwipeableList, SwipeAction } from "wimui";

  <SwipeableList>
    <SwipeAction rightActions={[...]}>...</SwipeAction>
    <SwipeAction rightActions={[...]}>...</SwipeAction>
  </SwipeableList>
  ```

### Patch Changes

- f059197: SwipeAction: キーボードで操作ボタンにフォーカスすると、その側が開いてボタンが見えるようにしました。これまでは、操作ボタンは Tab でフォーカスが当たるのに行の内容に完全に覆われていて、キーボードの利用者には何を押そうとしているのか見えませんでした。

  - フォーカスが行の外へ出ると閉じます（同じ行の操作どうしの移動では閉じません）。
  - 操作を実行して行が閉じたあとは、隠れたボタンにフォーカスを残さず、行の内容へ戻します。
  - DOM の順を「行の内容 → 操作」にしました。読み上げが行の中身より先に「削除・編集」を読んでいたためです。見た目は変わりません。

## 0.38.0

### Minor Changes

- b58d1b8: `VoiceVisualizer` fits its container, stops dimming finished audio, and shows playback progress.

  **破壊的変更**（0.x のため minor）。

  - **棒の本数の既定を、置き場所の幅から決める形にしました**（`barCount="auto"`）。棒の幅 4px・間隔 3px は変わらず、幅いっぱいに並びます。これまでは既定 24 本（165px）の塊が箱の中央に浮いていました。前の見た目にするには、`barCount={24}` のように数を渡してください。`data` の値は、棒の本数に線形補間で引き直します。
  - **`isActive={false}` で薄くするのをやめました。** 止まった姿を、そのままの濃さで描きます。録音が終わった音声（分析済みの波形など）まで「使えない」ように見えていたためです。音声を取り込めない・再生できない（マイクの許可が無いなど）ことを示すには、新しい `disabled` を使ってください。

    ```diff
    - <VoiceVisualizer isActive={false} />   // マイクの許可が無い
    + <VoiceVisualizer isActive={false} disabled />
    ```

  - **`barCount` の型が `number | "auto"`、`height` の型が `number | "fill"` に広がりました。** 値を渡すだけのコードはそのまま動きますが、props の型を読んで `number` として扱うコードは型エラーになります。
  - **`height="fill"`** を足しました。高さの決まった親に合わせて描きます。
  - **`progress`（0〜1）** を足しました。録音済みの音声（`data` あり）の再生位置より手前をセンチメントの色、後ろを中立色（`--wim-color-text-disabled`）で描きます。
  - 待機中の棒の脈は、24 本で 1 周期の波として流れるようにしました。本数が幅で決まるようになったため、以前の割り振り（全本数に 0〜0.5s）のままでは、幅いっぱいが左の低い棒から右の高い棒への 1 本の坂になっていました。

### Patch Changes

- 3eb26e7: DataGrid: 固定列の境界の影を `border-image` で描くように変えました。見た目は変わりません。これまでは影の疑似要素が背景を持っていたため、固定列にボタンや短い見出しを置くと、axe の `color-contrast` が背景色を判定できず「要確認（incomplete）」を出していました。

## 0.37.4

### Patch Changes

- ee1097d: VoiceVisualizer の棒表示が縦に潰れていたのを直しました。

  - 待機中（`data` なし・`isActive`）の棒は、高さ 40px の箱で 0.6〜2.6px しか出ていませんでした。全高の棒を縮める形にし、棒自身の下端を基準に伸び縮みするようにしました。
  - 棒の幅が表示幅に比例して伸びていた（幅 1244px で 1 本約 28px）のを、4px 固定にしました。棒は全幅に等間隔で並びます。
  - `isActive={false}` のときにかかっていた、ほぼ見えない不透明度と横幅の揺れをやめ、静止させるようにしました。

## 0.37.3

### Patch Changes

- a312755: GanttChart で、行がすべて収まっているのにタイムラインに縦スクロールが出ていたのを直しました。本体の最小の高さがスクロール領域全体に設定されていたため、上のヘッダー 1 行分（既定 40px）が常にはみ出していました。
- 407376b: Snackbar のアイコンが、メッセージの 1 行目より約 3px 上に寄って見えていたのを直しました。アイコンの箱の上端は 1 行目にそろっていましたが、行高 1.4 の行の中ではアイコンの中心が上にずれていました。1 行でも折り返した長文でも、アイコンの中心が 1 行目の中心と一致します。

## 0.37.2

### Patch Changes

- 4a1e466: InteractiveArea（と、それを使う Dropzone / Result）のアイコンの箱が、CSS の読み込み順によって縦に伸びることがあったのを直しました。アイコンの子要素の display が Icon 側の規則と同じ詳細度で競合していたため、バンドラーのチャンク順が変わると 25px ほど高くなっていました。

## 0.37.1

### Patch Changes

- 1f692ce: dark テーマで、部品ごとのフォーカス表示が見えにくかった問題を直しました。

  Tabs・Textarea・Select・Checkbox・Switch・Slider・Radio・Accordion など 36 部品は、キーボードでフォーカスしたときの枠や輪を、自前で primary の色を使って描いていました。dark の面（#393939）に対する primary（#055d87）のコントラストは 1.61:1 しかなく、ほとんど見えませんでした。これらをフォーカス専用の色 `--wim-color-focus-outline` に揃えています。

  - light では、フォーカス色は primary と同じ値なので、見た目は変わりません。
  - dark では淡い青（`--wim-color-text-accent`・面に対して 6.56:1）になります。

- c6debf3: キーボードのフォーカス表示が見えなかった、または二重に出ていた部品を直しました。

  - **`Audio` / `Video`**: プレーヤーにフォーカスしても、枠が外側の角丸の切り取り（`overflow: hidden`）で隠れて見えませんでした。Audio は完全に、Video は縁の細い線だけが見える状態でした。枠をプレーヤーの外周（角丸に沿う形）に出すようにしています。
  - **`NodeGraph` / `InteractiveGraph`**: React Flow の既定の CSS が、ノードとエッジのフォーカスの枠を消していました。代わりに出ていたのは、0.5px の暗い線と、線の色のわずかな変化だけでした。ノードにはフォーカス色の枠を、エッジには線をフォーカス色の 2px にする表示を足しています。
  - **`Checkbox` / `Switch` / `Radio`**: フォーカス時に、同じ色の枠と輪が二重に出ていました。枠だけにしています。

- 869a087: データ表示とナビゲーションの部品で、`transition: all` をやめ、動かすプロパティを列挙しました（24 箇所）。

  対象は Accordion / Badge / Card / Chip / JsonViewer / List / Reaction / Tag / TreeView / BackTop / CommandPalette / Link / Pagination / SpeedDial / Stepper / TabBar / Tabs です。

  - 色・背景・枠・影・outline の色・透明度に加えて、状態で変わるものも列挙しています。押したときの縮小、開閉（Accordion の高さ・SpeedDial の展開・TreeView の矢印の回転）、無効時の `filter` です。
  - 開閉などの動きはこれまでどおりです。密度を切り替えたときに余白や幅がふわっと動くことは無くなります。

- 2e894d9: フォーム系の部品で、`transition: all` をやめ、動かすプロパティを列挙しました。対象は Button / Input / Textarea / Select / MultiSelect / TreeSelect / Cascader / Transfer / RichTextEditor / QueryBuilder / PhoneInput / OtpInput / InlineEdit / InputBase の 18 箇所です。

  列挙したのは色・背景・枠・影・outline の色・透明度で、必要な箇所だけ `transform` と `fill` も含めています。時間と曲線は変わりません。以前は密度を切り替えたときに、ボタンなどの余白や幅までふわっと動いていましたが、これが止まります。ホバーなどの色の変化は、これまでどおりなめらかに動きます。

- 404ab7b: レイアウト・フィードバック・メディア・文字組みの部品で、`transition: all` をやめ、動かすプロパティを列挙しました（21 箇所）。

  対象は Sidebar / Navbar / Header / Footer / Dashboard / BentoGrid / InteractiveArea / Toast / Snackbar / Notification / Banner / Alert / Lightbox / Spoiler / Blockquote と、リストの行の共通部品です。

  - 色・背景・枠・影・outline の色・透明度に加えて、状態で変わるものも列挙しています。Sidebar の折りたたみの幅、Navbar / Header の固定表示の位置、Snackbar の出入りの `transform`、押したときの縮小です。
  - これらの動きはこれまでどおりです。密度を切り替えたときに余白や幅がふわっと動くことは無くなります。

## 0.37.0

### Minor Changes

- 7786924: ## 既定値の変更（利用者の画面が黙って変わる）

  `Button` の solid のホバーを少し強めました。地の色を暗くする割合を 0.9 から 0.85 にしています。静止時とホバー時の面どうしの差がコントラスト比で約 1.2 しかなく、見分けにくかったためです（0.85 で約 1.3）。

  暗くするほど白い文字とのコントラストは上がります。dark の danger（黒い文字）は下がりますが、5.18:1 あり、4.5:1 を超えています。

## 0.36.0

### Minor Changes

- 27d4998: ## 既定値の変更（利用者の画面が黙って変わる）

  キーボードのフォーカス表示を、どのテーマでも見えるように作り直しました。

  - **既定のフォーカス表示を outline（2px の実線・外側に 2px 空ける）にしました。** 以前は白 2px と primary 50% を重ねた `box-shadow` の輪でした。
    - light では白い面に白の内輪が溶け、外側の primary 50% が面に対して 2.39:1 しかありませんでした（フォーカス表示に求める 3:1 に届かない）。
    - Windows のハイコントラスト表示（`forced-colors`）では `box-shadow` が消されるため、何も表示されていませんでした。
    - 部品が自分の `box-shadow`（影）を持っていると、フォーカスの輪がその影に負けて消えていました。
  - **dark のフォーカス色を明るくしました。** `--wim-color-focus-outline` は light と同じ primary（#055d87）で、dark の面（#393939）に対して 1.61:1 しかありませんでした。dark では `--wim-color-text-accent`（#97cbe0）を使います（面に対して 6.56:1 / 一段明るい面に対して 4.66:1 / アプリの地に対して 8.60:1）。
  - **`--wim-shadow-focus` と `--wim-shadow-focus-ring` をフォーカス色の 2px の実線にしました。** 以前はそれぞれ「白 2px ＋ primary 50%」「primary 15% の 3px のにじみ」でした。これらのトークンで自前のフォーカス表示を作っている場合も、両テーマで見えるようになります。
  - **`TreeView`** のルートでフォーカスの表示が消えないようにしました。

  自前で `outline: none` を書いてフォーカス表示を消している場合、新しい既定の outline も消えます。その場合は `--wim-color-focus-outline` を使った表示を用意してください。

- a38ce19: ## 既定値の変更（利用者の画面が黙って変わる）

  `Terminal` の既定の見た目から、飾りを 2 つ外しました。

  - **タイトルバーの 3 つの丸（赤・黄・緑）を既定で出さないようにしました。** 押しても何も起きない、macOS のウィンドウ操作ボタンの模倣でした。表示したい場合は、新しい prop の `showWindowControls` を指定してください。
  - **影（`--wim-shadow-md`）を外しました。** ページ内に置く部品なのに、枠と影を両方持っていました。輪郭は枠が作ります。

  タイトル・コピー・クリアのボタンが並ぶ見出しの帯はそのままです。あわせて、既定の文言 "No Data"（`form` の `no_data`）を、ほかの既定の文言と同じ "No data" に揃えました。

### Patch Changes

- 27d4998: キーボードのフォーカス表示が見えにくかった部品を直しました。

  - **`ThreadList` の会話項目と削除ボタン、`ThemeToggle` の segmented** — 既定のフォーカス枠を消して、primary 15% の淡い 3px のにじみだけを出していました。面とのコントラストは light 1.27 / dark 1.05 で、ほぼ見えませんでした。ほかの部品と同じ既定のフォーカス表示（`--wim-shadow-focus`）に揃えています。
  - **`ThemeToggle` の segmented の選択中の項目** — 選択中の項目の影が既定のフォーカス表示を上書きしていて、フォーカスしても何も表示されませんでした。フォーカス中は既定の表示が出るようにしました。
  - **`Audio` の読み込み中のきらめき** — ここだけ primary の色を使っていたので、`Image` と同じ無彩色（`--wim-color-skeleton-bg` / `--wim-color-skeleton-shine`）に揃えました。

## 0.35.0

### Minor Changes

- 1c3d1a6: ## 既定値の変更（利用者の画面が黙って変わる）

  `Button` の solid から光沢を外しました。静止時は上から白 8% のグラデーション（`--wim-glass-gradient`）と上辺 1px の白いハイライト（`--wim-inner-highlight`）を、ホバー時もハイライトを重ねていました。面の色に意味を足さない装飾だったためです。

  - 面は `intent` の色だけになります。静止時の影（`--wim-shadow-sm`）とホバーで地色を暗くする合図は変わりません。
  - 押したとき（`:active`）の見た目も変わりません。
  - `--wim-glass-gradient` / `--wim-inner-highlight` のトークンは残しています。自分の部品で使っている場合も影響はありません。

### Patch Changes

- 65d0812: キーボードのフォーカス表示が見えにくかった部品を直しました。

  - **`ThreadList` の会話項目と削除ボタン、`ThemeToggle` の segmented** — 既定のフォーカス枠を消して、primary 15% の淡い 3px のにじみだけを出していました。面とのコントラストは light 1.27 / dark 1.05 で、ほぼ見えませんでした。ほかの部品と同じ既定のフォーカス表示（`--wim-shadow-focus`）に揃えています。
  - **`ThemeToggle` の segmented の選択中の項目** — 選択中の項目の影が既定のフォーカス表示を上書きしていて、フォーカスしても何も表示されませんでした。フォーカス中は既定の表示が出るようにしました。
  - **`Audio` の読み込み中のきらめき** — ここだけ primary の色を使っていたので、`Image` と同じ無彩色（`--wim-color-skeleton-bg` / `--wim-color-skeleton-shine`）に揃えました。

## 0.34.0

### Minor Changes

- 8e894f7: ## 既定値の変更（利用者の画面が黙って変わる）

  `Gallery` で選択中の写真を拡大しないようにしました。以前は選択中もホバーと同じ `scale(1.04)` で拡大していて、選択中の合図が「枠線・角丸・拡大」の 3 つ重なっていました。そのうえ、選んでいない写真にカーソルを乗せると、写真の部分は選択中と見分けがつきませんでした。

  選択中の合図は枠線（と角丸）だけになります。ホバーの拡大はこれまでどおりです（枠の中で写真が寄るだけで、タイルの位置と大きさは変わりません）。props は変わりません。

## 0.33.0

### Minor Changes

- 6affd08: `Button` のホバーを静かにしました。以前はホバーのたびに「上へ浮く・大きい影が出る・行き過ぎて戻る easing で弾む」を重ねていて、画面で一番多い部品が跳ねていました。

  - **solid** — 合図は地色を暗くすることだけです。影は静止時と同じ `--wim-shadow-sm` のままになります。ホバーで影を強くしたいテーマは、これまでどおり `--wim-button-shadow-hover` で差し替えられます（既定が `--wim-shadow-lg` から `--wim-shadow-sm` に変わりました）。
  - **outline** — 地色が変わらないため、影（`--wim-shadow-md`）を合図として残しました。浮き上がりと弾みは外しています。
  - **ghost** — 合図は地色と枠です。影・浮き上がり・弾みは外しました。

  押したとき（`:active`）の縮みは、押したことの合図なので残しています。props と CSS 変数の名前は変わりません。

- 3428adb: ## 既定値の変更（利用者の画面が黙って変わる）

  ページ内に置く部品と通知が、既定ですりガラス（半透明の面＋背後のぼかし）になっていたのをやめました。すりガラスを既定にすると、それがライブラリの見た目になり、しかも最も没個性な見た目になります。

  - **`Alert` / `Banner`** — intent 無しの既定の面を、半透明（`--wim-color-frosted-bg` / `--wim-color-overlay-soft`）から不透明な `--wim-color-surface` へ変えました。背後のぼかしも外しています。intent 付き（`info` / `success` / `warning` / `danger`）の面は変わりません。
  - **`TreeView`** — 面を `--wim-color-glass-bg` から `--wim-color-surface` へ、枠を `--wim-color-glass-border` から `--wim-color-border` へ変え、ぼかしを外しました。あわせて部品変数 `--wim-tree-blur` は効かなくなります。
  - **`Toast`** — 浮く面なので、`Popover` の既定と同じ形（`--wim-color-surface` ＋ `--wim-shadow-overlay`）にしました。以前は `--wim-color-glass-bg` ＋ glass の影＋ぼかしでした。
  - **`Snackbar`** — 面はもともと不透明だったので、効いていなかったぼかしだけを外しました。部品変数 `--wim-snackbar-blur` は効かなくなります。

  すりガラスが欲しい画面では、これまでどおり `Card` / `Popover` / `Tooltip` の `variant="glass"`、`Header` / `Navbar` / `TabBar` の `glass` prop を使えます。

- 649f129: ## 既定値の変更（利用者の画面が黙って変わる）

  押せる面がホバーで上へ浮く・拡大する動きをやめ、ホバーの合図を 1 つに絞りました。合図が重なると、画面のどこにカーソルを置いても何かが跳ねます。

  - **`Card`（`interactive`）** — どの variant でも浮き上がりを外しました。`elevated` の合図は影で、ホバー時の影を `--wim-shadow-lg` から `--wim-shadow-md` に弱めています。`outline` は枠の色、`flat` / `glass` は面の色が合図です。
  - **`Badge` / `Tag`（`interactive`）・`Chip`（クリックできるもの）・`InteractiveArea`（`clickable`）** — 浮き上がりを外しました。面の色（`InteractiveArea` は枠の色も）が合図です。
  - **`Lightbox`** — 上部の操作ボタンの浮き上がりと、前後ボタンの拡大を外しました（面の色が合図）。画像が入ってくる動きは、行き過ぎて戻る曲線から `--wim-easing-emphasized-decelerate` へ替えています。
  - **`FloatButton`** — 浮いている部品なので、ホバーで浮く動きは残しています。変えたのは、行き過ぎて戻る曲線（`--wim-transition-spring`）を `--wim-transition-base` へ替えた点だけです（長さは同じ 0.25 秒）。

  押したとき（`:active`）の縮みは残しています。props と CSS 変数の名前は変わりません。

## 0.32.1

### Patch Changes

- 908c9fa: `Divider` の線の太さの既定を、`1`（px の直書き）からトークンへ移しました。`thickness` を渡さない場合、太さは SCSS のフォールバック `var(--wim-border-width-thin)` から取ります ── **線の太さを変えたテーマに、区切り線も追従するようになります**（既定のテーマでは同じ 1px なので見た目は変わりません）。`thickness` の型と渡し方は変わりません。

## 0.32.0

### Minor Changes

- fd10fb6: レイアウト部品の既定が「AI が置いたまま」に見えていた 3 点を、画面側ではなく既定と API の側で直しました。

  - **`BentoGrid` に `columns`（`2 | 3 | 4`・既定 `3`）** — 列数が CSS に焼き付いていたため、中身が 3 つでない画面では「この部品を使わない」しか逃げ道がありませんでした。あわせて `BentoGridItem` の `span` が `4` まで取れるようになり、**`columns` を超える `span` は列数まで丸めます**（丸めないと grid が暗黙の列を作ってレイアウトが壊れます）。`span` の型が `1 | 2 | 3` から `1 | 2 | 3 | 4` へ**広がります** ── 値を渡す側は影響を受けませんが、`BentoGridItemProps["span"]` を自分の型として使っている場合は代入先を見直してください。
  - **`InteractiveArea` に `align`（`"start" | "center"`・既定 `"center"`）** — 中央揃えに固定されていたので、カードや表の中に置いた領域だけが周りの文章から浮いていました。既定は変えていません（`Dropzone` / `Result` のように領域を丸ごと占める使い方が本来の用途のため）。`StatusContent` / `EmptyState` と同じ形です。
  - **`Group` の `gap` / `Masonry` と `SimpleGrid` の `spacing` の既定を `16`（px 直書き）からトークン `"2xl"` へ** — `--wim-spacing-*` を差し替えたテーマでも、ここだけ 16px のまま残っていました。`2xl` = `1rem` なので、既定の root font-size では見た目は変わりません。

## 0.31.0

### Minor Changes

- 199ee70: `EmptyState` の既定の揃えを左へ変え、`Stats.Trend` / `Carousel` / `Dropdown` に prop を足した。**`EmptyState` は素で置いたときの見た目が変わるため、0.x の慣例に従って minor に載せる。**

  ## 既定値の変更（利用者の画面が黙って変わる）
  - **`EmptyState` の既定の揃えが中央 → 左（`align="start"`）**（T250 ③・#674）。以前は md / lg で中央揃えに固定されていて、カードや表の中に置いた空状態だけが中央に寄った塊になっていた。**以前の見た目に戻すには `align="center"` を渡す**。中央揃えは、ページ全体の検索結果のように、その領域に空状態しか無いときに使う

  ## 追加（既定は変わらない）
  - **`Stats.Trend` に `intent`（`"success"` | `"danger"` | `"neutral"`）**（T250 ④・#674）。色を矢印の向き（`direction`）から切り離す。コストやエラー率のように上昇が悪い知らせになる指標は `direction="up" intent="danger"` と書く。**`intent` を省くと従来どおり `direction` から色が決まる**（up = success / down = danger）
  - **`Carousel` に `controlsPlacement`（`"overlay"` | `"outside"`）**（T263・#657）。`outside` は矢印を表示領域の外へ、ドットを下へ出し、文字だけのスライドの上に操作が乗らないようにする。**既定は `overlay` のまま**
  - **`Dropdown` に `defaultOpen` / `open` / `onOpenChange`**（T264・#659）。開いた状態で始める・外から開閉する、ができるようになった。形は `Popover` / `HoverCard` と同じ

  ## 修正
  - **`EmptyState` に渡した `id` / `role` / `aria-*` などの div 属性がルート要素に届くようになった**（#674）。型では受け付けていたのに、内部で捨てられていた

### Patch Changes

- 63edc17: ## 修正

  - **`Marquee` がキーボードのフォーカスで止まるようになった**（T265・#678）。以前は止める手段がホバー（`pauseOnHover`）だけで、キーボードでは中のリンクへ Tab で移っても流れ続けた（WCAG 2.2.2）。フォーカスが中にある間は、`pauseOnHover` の設定に関係なく止まる。中にフォーカスできる要素が無い（画像だけ等）場合はキーボードでは止められないので、その形はマーケティングのページにとどめる
  - **`Marquee` の中身が支援技術に二重に読まれなくなった**（#678）。途切れずに流すため中身を `repeat` 回描いているが、以前は複製にも何も付いておらず、スクリーンリーダーは同じ内容を `repeat` 回読み、中のリンクには Tab で `repeat` 回止まっていた。2 つ目以降の複製に `aria-hidden` と `inert` を付けた

## 0.30.0

### Minor Changes

- 93f82cf: 既定値を「静かなほう」へ寄せ、型はあるのに効いていなかった `BentoGrid` の `span` を実装した。**素で置いたときの見た目が変わるため、0.x の慣例に従って minor に載せる。**

  ## 既定値の変更（利用者の画面が黙って変わる）
  - **`Badge` / `Tag` / `Chip` の既定 `intent` が `primary` → `neutral`**（T250 ①・#615）。指標は「目立たせるために置く」ものではなく「状態を言う」ものなので、既定が着色されていると**意味の無い強調が画面中に散る**。強調したい箇所では `intent="primary"` を明示する
  - **`Card` / `Stats` の既定 `variant` が `elevated` → `outline`**（T250 ②・#617）。実測では `<Card>` 89 箇所のうち `variant` を明示しているのは 21 箇所で、残りはすべて既定の影に乗っていた。影は「面が浮いている」ことを意味する語彙なので、既定は枠線にする。影が要る箇所では `variant="elevated"` を明示する

  ## 効いていなかった prop が効くようになる
  - **`BentoGrid.Item` の `span` / `rowSpan`**（T249・#616）。型は `span?: 1 | 2 | 3` を受け取るのに、**定義する CSS が 1 行も無いまま 8 箇所から渡されていた**。`classNames` は解決しない文字列をそのまま出すので DOM にはクラスが載り、型も lint も VRT も鳴らなかった。今回 CSS を実装したので、**`span` を渡していたタイルは実際に複数カラムを占める**

  ## 描画が変わらないもの
  - `BentoGrid` の header にあった `primary` の斜めグラデーションを、サーフェス階層のトークン（`surface-subtle`）に置き換えた（T248・#612）。部品の既定に入っていたため、`BentoGrid` を素で置いた画面すべてに出ていた
  - `Audio` の `135deg` グラデーションを単色へ畳んだ（T248・#612）。2 つの停止点が同じトークン（`surface-inverse`）を指しており、**絵としては元から単色**だったので 1 画素も変わらない
  - `Skeleton` の wave から `will-change: transform` を外した（T258 ⓐ・#627）。VRT が同じコミットで撮り直すと再現しなかった原因で、描画そのものは変わらない

  ## 利用者への影響

  **コードを変えなくても見た目が変わる。** 既定のまま使っている場合:

  | 部品                     | これまで                | これから                  | 戻し方                      |
  | ------------------------ | ----------------------- | ------------------------- | --------------------------- |
  | `Badge` / `Tag` / `Chip` | primary の色が付く      | 無彩色（`neutral`）       | `intent="primary"` を明示   |
  | `Card` / `Stats`         | 影で浮く（`elevated`）  | 枠線（`outline`）         | `variant="elevated"` を明示 |
  | `BentoGrid.Item`         | `span` は無視されていた | `span` / `rowSpan` が効く | 渡していた値を見直す        |

## 0.29.10

### Patch Changes

- 557f715: `ScheduleView` の optional peer（`@fullcalendar/*`）のレンジを `>=6.0.0` から `^6.0.0` に狭めた。**いままで FullCalendar 7 を許容すると宣言していたが、7 では動かない。**

  実測（2026-09-12）:

  - **プラグイン 3 つに 7 の安定版が無い。** `@fullcalendar/daygrid` / `timegrid` / `interaction` は `latest` が **6.1.21** のままで、7 系は `7.0.0-rc.0` 止まり。`ScheduleView` はこの 3 つを import している
  - **ロケールの import 先が消えている。** `ScheduleView` は `@fullcalendar/core/locales/{ja,pt,pt-br}` を読むが、**`@fullcalendar/core@7.1.0` の tarball には `locales/` が 1 file も入っていない**（6.1.21 には `locales/ja.*` がある）。`exports` も `.` と `./protected-api` だけ
  - **新しい必須 peer が 2 つ増える。** `temporal-polyfill@^1.0.1` と `@full-ui/headless-calendar@7.1.0`

  つまり `>=6.0.0` は**検証していない major を許容していた**だけでなく、**成立しない組み合わせを許容していた**。7 を入れた利用者は `ScheduleView` が壊れる（プラグインは stable が無く、ロケールは解決できない）。範囲を実態に合わせる。

  利用者への影響: FullCalendar 6 のままなら何も変わらない。7 を入れている場合はインストール時に peer の不一致として出る（そもそも動作しない組み合わせ）。

## 0.29.9

### Patch Changes

- d049546: `ScheduleView` の自前スタイルを、他と同じ `@layer component` の中へ入れた（T243 の最終弾）。**これで全 212 個のスタイルシートがカスケードレイヤーの中に入った。**

  `InteractiveGraph` / `NodeGraph`（React Flow）と同じく、**FullCalendar（`@fullcalendar/*`）の見た目を上書きしている部分だけはレイヤーの外に残している**。FullCalendar が配る CSS はどのレイヤーにも属さないため、レイヤーの中から上書きすると詳細度に関わらず負ける（実際に層へ入れて測ると、4 つの表示でレイアウトが崩れ、ツールバーのボタンが FullCalendar 既定の紺色に戻った）。

  **描画は変わらない**（light / dark の両方で、`ScheduleView` と可視化・パターンの 108 ストーリーを撮り比べて差分ゼロ）。

  > **上書きしている場合は確認を。** `ScheduleView` 自身の幅・最小高さを自前の CSS で上書きしていた場合、**これまで効かなかった上書きが効くようになる**。FullCalendar 側の見た目の優先順は変わらない。

## 0.29.8

### Patch Changes

- ec49659: `MarkdownRenderer` と `StreamingText` のスタイルを、他と同じ `@layer component` の中へ入れた（T243 の第 7 弾）。

  どちらもカスケードレイヤーの外にあったため、**利用者が書いた CSS がこれらの内部スタイルに勝てなかった**。

  **描画は変わらない**（AI・タイポグラフィ系の 157 ストーリーを撮り比べ、アニメーションを持つ 3 ストーリーの揺れを対照で除いたうえで差分ゼロ）。

  > **上書きしている場合は確認を。** これらを自前の CSS で上書きしていた場合、**これまで効かなかった上書きが効くようになる**。とくに `MarkdownRenderer` は見出し・リスト・コードブロックなど素の要素に当てているので、同じ要素を狙った指定がある場合は見え方が変わりうる。

## 0.29.7

### Patch Changes

- 0166ab5: `Dashboard` のスタイルを、他と同じ `@layer component` の中へ入れた（T243 の第 6 弾）。

  `Dashboard` はカスケードレイヤーの外にあったため、**利用者が書いた CSS が `Dashboard` の内部スタイルに勝てなかった**。

  **描画は変わらない**（`Dashboard` とレイアウト・パターンの 109 ストーリーを撮り比べて差分ゼロ）。

  > **上書きしている場合は確認を。** `Dashboard` を自前の CSS で上書きしていた場合、**これまで効かなかった上書きが効くようになる**。

- f5ec3fd: `NodeGraph` の自前スタイルを、他と同じ `@layer component` の中へ入れた（T243 の第 5 弾）。

  `InteractiveGraph` と同じく、**React Flow（`reactflow`）の見た目を上書きしている部分だけはレイヤーの外に残している**。`reactflow` が配る CSS はどのレイヤーにも属さないため、レイヤーの中から上書きすると詳細度に関わらず負ける。

  **描画は変わらない**（light / dark の両方で、`NodeGraph` と可視化カテゴリの 52 ストーリーを撮り比べて差分ゼロ）。

  > **上書きしている場合は確認を。** `NodeGraph` 自身の枠・背景・角丸やツールバーを自前の CSS で上書きしていた場合、**これまで効かなかった上書きが効くようになる**。React Flow 側の見た目（ノード・辺・コントロール・ミニマップ・背景）の優先順は変わらない。

## 0.29.6

### Patch Changes

- 2d9168b: `InteractiveGraph` の自前スタイルを、他と同じ `@layer component` の中へ入れた（T243 の第 4 弾）。

  **React Flow（`reactflow`）の見た目を上書きしている部分だけは、これまでどおりレイヤーの外に残している。** `reactflow` が配る CSS はどのレイヤーにも属さないため、レイヤーの中から上書きすると**詳細度に関わらず負ける**（実際に層へ入れて測ると、ズームボタンが 44px の箱から既定の小箱に縮み、ノードのハンドルの色とグラフの線・帰属表示のコントラスト対策がまとめて外れた）。

  **描画は変わらない**（`InteractiveGraph` と AI カテゴリの 85 ストーリーを撮り比べて差分ゼロ）。

  > **上書きしている場合は確認を。** `InteractiveGraph` 自身の枠・背景・角丸を自前の CSS で上書きしていた場合、**これまで効かなかった上書きが効くようになる**。React Flow 側の見た目（ノード・辺・コントロール・ミニマップ）の優先順は変わらない。

## 0.29.5

### Patch Changes

- 407c92d: `DataGrid` のスタイルを、他と同じ `@layer component` の中へ入れた（T243 の第 3 弾）。

  `DataGrid` はカスケードレイヤーの外にあったため、**利用者が書いた CSS が `DataGrid` の内部スタイルに勝てなかった**。0.29.2 で直したカード表示の固定列のずれ（行が 10px ずれてカードからはみ出す）も、元をたどればこれが原因だった。

  **描画は変わらない**（`DataGrid` / `Table` / `List` と、それらを使う画面の 93 ストーリーを撮り比べて差分ゼロ）。

  > **上書きしている場合は確認を。** `DataGrid` を自前の CSS で上書きしていた場合、**これまで効かなかった上書きが効くようになる**。

## 0.29.4

### Patch Changes

- 6b4866c: `List` のスタイルを、他と同じ `@layer component` の中へ入れた（T243 の第 2 弾）。

  `List` はカスケードレイヤーの外にあったため、**利用者が書いた CSS が `List` の内部スタイルに勝てなかった**。実例として、このリポジトリ自身のストーリーが `padding-left: 3.5rem` を指定していたのに、`List` の `ul` 側の `2rem` に詳細度で負けて**一度も効いていなかった**。

  これからは、レイヤーの外にある利用者の指定が通る。**描画は変わらない**（カタログの該当ストーリーを撮り比べて差分ゼロを確認済み）。

  > **上書きしている場合は確認を。** `List` を自前の CSS で上書きしていた場合、**これまで効かなかった上書きが効くようになる**。特に `padding-left` / `padding-inline-start` を当てていた場合は、意図した値に変わる。

## 0.29.3

### Patch Changes

- c1fee1b: 25 コンポーネントのスタイルを、他と同じ `@layer component` の中へ入れた（T243 の第 1 弾）。

  これまで一部のコンポーネントだけがカスケードレイヤーの外にあり、**レイヤーの外の宣言はレイヤーの中より常に強い**（詳細度は比較にすら入らない）ため、次の 2 つが起きていた。

  - **ライブラリ内部で衝突する** — 実例として、カード表示の `DataGrid` で固定列の解除が効かず、行が 10px ずれてカードからはみ出していた（0.29.2 で個別に修正済み）
  - **利用者側の上書きが効かない** — 自分で書いた CSS が、これらのコンポーネントの内部スタイルに勝てないことがあった

  今回入れた 25 個は、**カタログ 204 画面を撮り比べて描画が変わらないことを確認済み**。

  対象: `ArtifactsOverlay` / `PromptInput` / `Autosave` / `ButtonGroup` / `CounterTextarea` / `QueryBuilder` / `TagInput` / `Transfer` / `BentoGrid` / `Box` / `Center` / `Divider` / `Flex` / `Footer` / `Header` / `Masonry` / `ScrollArea` / `Sidebar` / `Splitter` / `Transition` / `VisuallyHidden` / `Watermark` / `Gallery` / `KeyboardShortcuts` と内部の共有パーツ 1 つ。

  > **上書きしている場合は確認を。** これらのコンポーネントを自前の CSS で上書きしていた場合、**これまで効かなかった上書きが効くようになる**（レイヤー外の指定が勝つため）。逆に、レイヤーを使って意図的に弱めていた指定は今までどおり。

  残りの 8 コンポーネント（`ScheduleView` / `DataGrid` / `NodeGraph` / `Dashboard` / `InteractiveGraph` / `StreamingText` / `MarkdownRenderer` / `List`）は描画が変わるため、この版では動かしていない。

## 0.29.2

### Patch Changes

- 988da74: `Table` / `DataGrid` の見出し行まわりを 3 点直した。

  **見出しと本文の区切り線の太さを 2px に揃えた。** これまでは指定した prop によって **1px / 2px / 3px / 4px の 4 通り**に描かれていた（画素で実測）。`bordered` を付けると見出しの 2px がセルの罫線 1px に上書きされ、`stickyHeader` は別に影で線を描くので border と足し算になっていた。これからは見出しの下線を 1 つの機構（内側の影）だけが描く。**スクロール中に線が細る問題も併せて解消**する（border はスクロールすると 2px が 1px になっていた）。

  **カード表示（`mobileCard`）で、固定列（`fixed`）の行だけがずれてカードからはみ出していたのを直した。** 実測で 10px 右へ入り込み、右端はカードの枠を 9px 超えていた。列見出しのラベルも表示されるようになった。通常幅での固定列の挙動は変わらない。

  **見出し行の背景指定を削除した。** 指定はあったが行の背景に隠れて**一度も描画されていなかった**。仮に有効にしても `striped` の奇数行と同じ色なので、見出しと 1 行目が区別できなくなる。区切りは上記の下線が担う。

  > **視覚スナップショット（VRT など）を持っている場合、`Table` / `DataGrid` を含む画面はほぼすべて差分が出る。** 見出しの下線の太さが変わるため。API は変わらない。

## 0.29.1

### Patch Changes

- 5983a72: ラベルの文字を持たない `Checkbox` / `Radio` / `Switch` が、置かれた場所の中心から左へずれていたのを直した。

  `DataGrid` / `Table` の行選択のように**文字ラベルを持たない**使い方をすると、塗られた箱の中心が親の中心より **3.2px 左**に出ていた（実測。列幅 60px・`text-align: center` の選択列で、`<label>` 自体は正しく中央にあるのに中の箱だけがずれる）。原因は 2 つが重なったもの:

  - 文字ラベルとの間隔（`margin-right`）が、**ラベルが無いときも残っていた**
  - 当たり判定として確保している 24×24（WCAG 2.5.8）の中で、**18px の箱が左端に寄っていた**

  これからは、`children` を渡していないときだけ間隔を落とし、当たり判定の中央に箱を置く。**文字ラベルがあるときの間隔（6.4px）と見た目は変わらない。**

  > **視覚スナップショット（VRT など）を持っている場合、裸のチェックボックス・ラジオ・スイッチの位置が最大 3.2px 動く。** 代表的な影響箇所は表の行選択列、`Gallery` の選択、`Transfer` の一覧。API は変わらない。

## 0.29.0

### Minor Changes

- 7feeb31: チャートを 4 種追加した（`wimui/charts`）。**新しい依存は増えていない** ── いずれも既存の peer である recharts の範囲で描いている。

  既存 16 種では描けなかった 4 つの形を埋める。

  - **`SankeyChart`** ── 量が段を移りながら分かれ・合流する図。**帯の太さがそのまま流れた量**で、これは `NodeGraph` では表せない（辺が流量の幅を持たない）。
  - **`WaterfallChart`** ── ある数が別の数になるまでの増減の内訳。各段の棒はその段の前後の running total の間に浮く。
  - **`BoxPlot`** ── 群ごとの分布（五数要約）。平均が同じでも散らばりが違えば違って見える。
  - **`CandlestickChart`** ── 期間ごとの四本値。1 本が 4 つの数を運ぶので、終値だけの折れ線では落ちる「どこまで動いたか」が残る。

  ```tsx
  import { SankeyChart, WaterfallChart, BoxPlot, CandlestickChart } from "wimui/charts";

  <SankeyChart
    title="Where sign-up traffic comes from"
    nodes={["Search", "Direct", "Pricing page", "Left", "Signed up"]}
    links={[{ source: "Search", target: "Pricing page", value: 2840 }]}
  />

  <WaterfallChart
    data={[
      { name: "Revenue", value: 1840 },
      { name: "Cost of sales", value: -620 },
      { name: "Profit", value: 0, total: true },
    ]}
  />
  ```

  **色が唯一の手がかりにならないようにしてある。** `SankeyChart` は印そのものにノード名を描き、`WaterfallChart` は符号つきの値を棒ごとに描き、`CandlestickChart` は上げを中を抜いた枠・下げを塗りつぶしと**形**で分ける。グレースケールでも色覚の違いでも区別が残る。

  分布と四本値の軸は **0 起点にしない**（0 を入れると図の大半が空白になり形が潰れる）。軸の端は切りのいい数へ丸める。

  4 種とも、描画は支援技術から隠して**同じ値をデータ表で併記**する（`SankeyChart` は 1 行が 1 本の流れ、`BoxPlot` は五数要約、`CandlestickChart` は OHLC）。

- 7feeb31: 議論の 1 件を描く `Comment` を追加した（`wimui` / `wimui/data-display`）。返信を入れ子で持てる。optional peer には依存しない。

  ```tsx
  import { Comment, RelativeTime, Tag } from "wimui";

  <Comment
    id="c1"
    author={{ name: "Ngozi", initials: "NO", badge: <Tag size="sm">Author</Tag> }}
    timestamp={<RelativeTime date={postedAt} />}
    replyingTo={openId}
    onReply={(id) => setOpenId(id)}
    composer={<ReplyForm onSubmit={…} />}
    replies={[
      <Comment key="c2" id="c2" author={{ name: "Bruno" }}>Agreed.</Comment>,
    ]}
  >
    本文（任意のノード ── Markdown でもメンションでも添付でも）
  </Comment>
  ```

  **返信欄と編集欄は状態ではなく差し込み口。** どれが開いているかを外から渡し（`replyingTo` / `editingId`）、欄そのものも外から渡す（`composer` / `editor`）。下書き・検証・送信は製品ごとに違うのでアプリに残り、この部品が引き受けるのは**どの製品でも同じで、しかも間違えやすい部分**だけ ── 見出しの構造、入れ子の意味づけ、編集されたコメントがそう名乗ること。

  a11y は 4 点:

  - 1 件ずつが**著者名で名づけられた `article`**。読み上げは入った時点で「誰のコメントか」を言う
  - 返信は**入れ子のリスト**。字下げは目にしか届かないので、深さを渡すには構造が要る
  - 組み込みの操作ボタンには著者名を目に見えない形で足す ──「返信」とだけ読めるボタンが並ぶと声では区別が付かない
  - アバターは装飾扱い（名前は既に見出しに出ているため、`alt` を付けると同じ名前を 2 回読む）

  `edited` を立てると「編集済み」を表示する。黙って書き換わったコメントは、最初からそう書いてあったように読まれる。

- 7feeb31: `Barcode` の EAN-13 を、規格どおりの印字レイアウトで描くようにした。

  これまでは 13 桁をバーの下に中央でまとめて印字していた。読み取りには影響しないが、店頭の商品と見比べると別の物に見える。これからは:

  - **ガードバーが数字の帯の底まで伸びる**（左・中央・右の 3 組）
  - **先頭桁がシンボルの左外**に出る
  - 残り 12 桁が**左右半分の下に 6 桁ずつ**、各桁が自分の 7 モジュールの真下に付く

  **モジュール列は 1 文字も変わっていない**ので、スキャナが読む値も読み取りやすさも同一。凍結してあるテストでそれを確かめてから描画だけを変えた。Code 128 は従来どおり（割り付けを持たない体系なので、値はバーの下に 1 本で置く）。

  > **見た目は変わる。** API は変わらないので minor だが、**EAN-13 の視覚スナップショット（VRT など）を持っている場合は差分が出る。** `showValue={false}` にしている場合は変化しない。

  印字の色はバーと同じ固定色で塗る（この部品はテーマに追随せず、常に明るい地に暗い印字 ── 反転はレーザー式・CCD 式のスキャナが安定して読めない）。1 文字の SVG テキストは axe がコントラストを測れないため、色が揃っていることを別の検査で縛ってある。

## 0.28.0

### Minor Changes

- 54a0530: `Barcode` を追加した（`wimui` / `wimui/data-display`）。Code 128 と EAN-13 の
  1 次元シンボルを SVG で描く。**新しい依存は増えていない** ── 符号化はリポジトリ内に
  実装してあり、`QRCode` のような optional peer は要らない。

  決めたことが 3 つある。

  - **テーマに追随しない。** 反転したシンボルもバーコードには見えるが、レーザー式・
    CCD 式のスキャナは安定して読めない。バーは light / dark のどちらでも
    「明るい地に暗いバー」のまま（`--wim-color-white` / `--wim-color-surface-void`）。
  - **表現できない値は描かない。** 13 桁の EAN-13 はチェックディジットを検算し、
    合わなければシンボルを出さずに理由をテキストで出す（開発時はコンソール警告も）。
    12 桁を渡せばチェックディジットは計算する。
  - **器に合わせて縮小しない。** 縮めるとモジュール幅が黙って細くなり、見た目は
    同じまま読めなくなる。狭い器では縮まずにスクロールし、そのときだけ
    タブ位置になる（スクロールできる領域はキーボードで辿れる必要があるため）。

  アクセシブル名は符号化した値そのもので、`label` で上書きできる。

## 0.27.0

### Minor Changes

- 176d83b: 在席を示す `Presence` を `data-display` に追加した（T225 ④）。ルートの `wimui` バレルと `wimui/data-display` の両方から使える（optional peer に依存しない）。

  ```tsx
  <Presence status="online">
    <Avatar src={user.avatar} alt={user.name} />
  </Presence>

  <Presence status="away" showLabel />
  ```

  これまで在席のドットは `Indicator` の手組みだった。手組みだと「`online` は `success`」という対応を呼び出し側が覚えることになり、画面ごとにずれる。`Presence` が持つのは 2 つだけ:

  - **状態の語彙と色の対応** ── `online` / `away` / `busy` / `offline` の 4 つに固定し、表はコンポーネント側に 1 つだけ置く。
  - **状態の名前** ── 色付きのドットは色だけで意味を運ぶので、状態名を必ずテキストとして描画する。`showLabel` を付ければ見え、付けなくても支援技術には読める（`VisuallyHidden`）。`Avatar` を囲んだ場合はアバターの名前 → 状態名の順に読まれる。

  ドット自体は `Indicator` をそのまま使うので、サイズ・角の位置・サーフェスの縁取りは既存の実装を通る。`children` を渡さなければドットは行内に並び、名前の隣にも置ける。

  `Avatar` の API は変えていない（`status` prop を生やす案は、アバター以外の場面で使えず、`Avatar` が「誰か」に加えて「どういう状態か」まで持つことになるため採らなかった）。

  あわせて `check:prop-api` の誤報を直した。**新規コンポーネントの必須 prop を「必須の prop が増えました（既存の呼び出しが落ちます）」と報告していた** ── スナップショットにその部品が 1 つも無ければ、落ちる既存の呼び出しは存在しない。ライブラリの利用者には影響しないが、新しい部品を出すたびに嘘の破壊的変更が記録される状態だった。

## 0.26.1

### Patch Changes

- 1ec2017: 同梱している `llms.txt` / `llms-full.txt` が、docs サイトと違う説明文を 9 部品ぶん載せていたのを直した（T231）。

  `scripts/generate-llms.js` は `descKey` を解決するとき、ロケールのファイルを `readdirSync` の順に走査して**後から来たファイルで上書き**していた。readdir はアルファベット順で、i18next が引く `ALL_NAMESPACES` もアルファベット順 ── **前者は「最後に見つけたほう」、後者は「先に見つけたほう」を返す**ので、同じキーが複数のロケールファイルに在ると**必ず逆の値が勝つ**。

  その結果、`wimui/llms.txt` を読むエージェントと、docs サイトを読む人間とで、部品の説明が食い違っていた:

  | 部品            | 同梱の llms.txt                                             | docs サイト                                                                                        |
  | --------------- | ----------------------------------------------------------- | -------------------------------------------------------------------------------------------------- |
  | `IconButton`    | Icon-only button                                            | A square button containing only an icon without a text label.                                      |
  | `NodeGraph`     | Interactive node-based flowchart and pipeline editor        | Visualizes complex networks and relationships between nodes.                                       |
  | `ScheduleView`  | Time-grid calendar with drag-and-drop scheduling            | Displays tasks or events on a chronological timeline or calendar view.                             |
  | `PromptInput`   | Auto-resizing prompt input with send and attachment actions | Interactive input optimized for AI prompt engineering with multi-line support and action triggers. |
  | `StreamingText` | Streaming Markdown renderer for AI-generated responses      | Renders text with a typewriter-like animation, ideal for AI chat responses.                        |

  ほかに `InteractiveArea` / `ImageCropper` / `PasswordStrength` / `TagInput`。**どちらも「正しい説明」のつもりで書かれた文**なので、片方が明らかな誤りという形ではなく、読む経路によって違うものが出ていた。

  解決順そのものを `scripts/lib/locale-keys.js` の `resolveLocale()`（i18next と同じ先勝ち）に寄せた。**このモジュールは同じ誤りを直すために書かれていた**が、`generate-llms.js` だけ移行されていなかった。事例 9 件を個別に直すのではなく入口を 1 つにしたので、まだ残っているロケールの複製にも同じズレは起きない。

  あわせて `wimui/locales/*` から `btn.page_transition`（`form.json`）と `table.header_usage`（`data-display.json`）が消える。どちらもドキュメント頁の表の見出しで、**同じキーが `components.json` にも在り、i18next の解決ではそちらが勝っていた**ので、実際に出る文字列は変わらない。

  コンポーネントの API・スタイル・実行時の文字列は変更していない。

## 0.26.0

### Minor Changes

- 77eb959: チャート 10 件（`AreaChart` / `BarChart` / `FunnelChart` / `GaugeChart` / `Heatmap` / `LineChart` / `PieChart` / `RadarChart` / `ScatterChart` / `Treemap`）に、アクセシブル名と値のテキスト代替を入れた（T230）。

  これまでこの 10 件は `role` も `aria-*` も持たず、支援技術からは名前の無い図形にしか見えなかった。`aria-label` を渡しても props 型に無いため実装が受け取らず、**型検査は通るのに DOM へ届かない**状態だった（TypeScript はハイフンを含む JSX 属性を props 型と突き合わせないため、エラーにもならない）。

  - 根の要素が `role="figure"` になり、`title` から名前を取る。`aria-label` prop を新設したので、可視の見出しが無い場合や見出しだけでは足りない場合はそちらで渡せる。
  - recharts の描画は `aria-hidden` で隠し、**同じ値を目に見えない表**として併記する。列はチャートごとの `data` の形に対応する（系列型は `xAxisKey` + `keys`、対型は名前と値、`Heatmap` は行列、`ScatterChart` は点ごと）。
  - `GaugeChart` だけは表を足さない。値が既に可視のテキストとして描かれており、同じ数字を 2 つ置くと 2 回読み上げられるため。足りていなかった名前だけを足した。

  表は `aria-label` で名前を付けており `<caption>` は使わないので、**DOM のテキストは増えない**（`getByText(title)` は従来どおり 1 件）。

## 0.25.0

### Minor Changes

- 488796e: `Footer.Section` と `KeyboardShortcuts` に `titleLevel` を足した。**渡したときだけ** `title` が見出し（`h2`〜`h6`）として描かれる。

  見た目は見出しなのに素の `p` だと、スクリーンリーダーの見出しジャンプから辿れない。axe には「見た目が見出しなのに見出しでない」を咎める規則が無いので、この穴は赤にならないまま残っていた。

  **既定は変えていない**（`p` のまま）。ライブラリ側が段を決め打つと、ページに `h1` / `h2` がある場合に段が飛んで `heading-order` の違反を作るため ── かつて `Footer.Section` が `h4` 固定だった頃に実際に踏んでいる。段を決めるのは**ページの構造を知っている呼び出し元**の仕事なので、`Alert` の `titleTag`（既定 `div`）と同じオプトインの形にした。

  ```tsx
  <Footer.Section title="Product" titleLevel={3}>…</Footer.Section>
  <KeyboardShortcuts title="Editing" titleLevel={3} shortcuts={…} />
  ```

  既定のままなら描画も見た目も一切変わらない。

## 0.24.4

### Patch Changes

- 68ca30e: `Kanban` の列・`ContextMenu` のグループ・`CommandPalette` のグループが、**支援技術から名前のある区切りとして辿れるようになった**。

  いずれも見出しのように見えるテキストが素の `div` で、グループ自体にロールや名前が無かったため、読み上げでは中身が一続きに読まれていた（どのカードがどの列のものか、どの候補がどの分類のものかが分からない状態）。

  - `Kanban` の列 … `role="group"` と列タイトルによる名前を付けた
  - `ContextMenu` のグループ … `role="group"` はあったが名前が無かったので `aria-labelledby` を足した
  - `CommandPalette` のグループ … `role="group"` ごと無かったので足した（`listbox > group > option` の形になる）

  **見出し（`h2`〜`h6`）にはしていない。** メニューやカンバンの列は文書の節ではないので、ARIA のパターンとしては「グループに名前を付ける」のが正しく、同じ形が `Menu` の `MenuItemGroup` に既にあった。そちらに揃えている。

  見た目は変わらない。公開 API の変更も無い。

## 0.24.3

### Patch Changes

- 02367fb: solid のボタンで、**面の上に乗るシーンまで含めると 4.5:1 を割っていた** 2 つの色を一段深いトーンに差し替えた。

  solid のボタンは地色の上に `--wim-glass-gradient`（白 0.08 → 透明）が重なる。**素の地では通るのに、白が乗る上側で落ちる**という形で、宣言も導出も正しいまま欠陥になっていた。

  - `--wim-color-success` … `#28853f` → **`#306f42`**（PCCS の Strong → Deep）。素 4.65 → 6.04、シーン込み 4.04 → **5.06**。緑は Vivid トーンだと白文字に対して構造的に明るすぎる（3.29）ため、他の intent と違って Vivid を使えない。Deep にすることで danger のシーン込み 5.08 とほぼ同じ位置に着く。
  - `soft` プリセットの accent … `#6a64ae` → **`#5c5791`**（Bright → Soft）。素 5.19 → 6.51、シーン込み 4.40 → **5.38**。くすんだ紫という preset の性格は保っている。

  `--wim-color-success` は 24 コンポーネント（Alert / Badge / Toast / Progress / Timeline など）から参照されているので、**成功を表す緑がわずかに濃くなる**。`soft` プリセットを使っている場合はアクセントの紫も同様。

  `danger` / `primary` / `warning` / `info` と、`bold` / `minimal` プリセットは変更していない。

  あわせて `check:contrast-scene` を追加した。従来の `check:contrast` は塗りとサーフェスまでしか見ておらず、**その上に乗るものを勘定に入れる場所がどこにも無かった**（旧 success のコメントが「4.65:1（AA）」と素の値だけを根拠にしていたのがその証拠）。

## 0.24.2

### Patch Changes

- 723ad71: `ImageCompare` を `orientation="vertical"` で使ったとき、**「後」側のラベルが見えなくなっていた**のを直した。

  ラベルは DOM 上「前」側のレイヤーより前にあり、どちらも `position: absolute` で `z-index` を持たないため、**「前」側のレイヤーが後から上に描かれる**。横向きのときは「前」側の切り抜きが**左**を覆うので右上のラベルは無事だが、縦向きの切り抜きは**上**を覆うため、上端に置かれたラベルが「前」の画像の下に完全に隠れていた。

  縦向きでは「後」の画像は**下半分**なので、ラベルもそちら側（下端）に置くようにした。ラベル自身の下敷き（70% の黒）も併せて見えるようになり、コントラストは実測で 2.24 → 21 になっている。

  横向きの表示は変わっていない。

## 0.24.1

### Patch Changes

- 98ca3a0: チャートの**軸の目盛り**と**凡例のラベル**の文字色を、非テキスト用に設計された色からテキスト用トークンに変えた。

  どちらも「非テキスト用の色を文字に使っている」という同じ形だった。

  **軸の目盛り**: recharts は目盛りラベルを `fill: stroke` で描くため、軸線のための色（`--wim-color-text-disabled` ＝**無効状態のための色**）がそのまま文字色になっていた。実測は light 3.45 / dark 3.34（通常テキストに必要なのは 4.5）。

  **凡例のラベル**: recharts の `<Legend>` は既定でラベルの文字色に**系列色**を使う。系列パレットは「細いマークが見分けられること」＝ 3:1 を前提に設計してあるので、文字に使うと構造的に 4.5 へ届かない（light の secondary で 2.02）。色を選び直しても解けない（3:1 を満たす彩度のある色はたいてい 4.5 を割る）ため、**文字色だけを `--wim-color-text-secondary` に寄せ、色による系列の識別は凡例のスウォッチに任せる**ようにした。

  あわせて**軸線と目盛り線の色**も上げた（`--wim-color-text-disabled` → `--wim-color-text-tertiary`）。線は非テキスト（WCAG 1.4.11 の 3:1）だが、**チャートは自分の背景を塗らない**ので、Card に入れずページ地に直接置くと light で 2.74 まで落ちていた。この 2 つの間に 3:1 を通るトークンは無く（border 系はすべて届かない）、通るうちで一番軽いものを採っている。

  **グリッド線と系列の色は変えていない。** グリッド線は読み取りの補助で、無くてもデータは読める＝装飾のため。

  `AreaChart` / `BarChart` / `LineChart` / `PieChart` / `RadarChart` / `ScatterChart` / `Heatmap` の見た目が変わる ── **目盛りと凡例の文字、および軸線が濃くなる**。公開 API に変更は無い。

  実測: 凍結してある `color-contrast` の incomplete を実ブラウザで測り直したところ、この変更前は 512 ノード中 365 件が 4.5 を割っていた（軸の目盛り 300 件・凡例のラベル 65 件）。変更後は 0 件。

## 0.24.0

### Minor Changes

- b514144: 素の見出し（`h1`〜`h6`）の行間を、本文用の比率ではなく見出し用のトークンで決めるようにした。

  `line-height` は単位なし＝比率なので、宣言が無ければ子孫が自分の font-size に掛ける。`reset.css` は `body` に `--wim-line-height-normal`（1.4 / `[lang="ja"]` は 1.6）を配っており、**素の見出しはその本文比率のまま**だった。実測で `<h1>`（UA 既定 2em＝32px）は行送り 44.8px / ja 51.2px ＝ 字の見た目の高さ約 22px の 2 倍以上まで開いていた。

  `reset.css` の `@layer base` に素の見出しの規則を追加した ── 欧文 `--wim-line-height-snug`（1.33）、`[lang="ja"]` は `--wim-line-height-snug-jp`（1.5）。値は `Title` コンポーネントの判断に合わせてある（`tight` 系は `Title` ではディスプレイ段＝max 2.6rem ≒ 41.6px から使うもので、素の見出しの UA 既定は h1 の 32px が最大＝`Title` の `lg` と同じ帯）。

  **`reset.css` を読み込んでいる場合、素の `<h1>`〜`<h6>` の行送りが縮む**（h1 で en 44.8px → 42.56px、ja 51.2px → 48px）。本文（`p` など）の行間は変えていない。`@layer base` に置いてあるので、自分で `line-height` を宣言しているクラスやコンポーネントの指定は一切上書きしない。

  あわせて、base の規則が届かない 3 か所を見出し用トークンに揃えた:

  - `Toast` のタイトル（`<h5>` だが自前で本文用トークンを宣言していたため base が届かない）
  - `Alert` のタイトル（同上。`titleTag` で `h1`〜`h6` も取れる）
  - `ThoughtProcess` のヘッダ（`role="heading"` だが要素は `div` / `button` なので base のセレクタが構造的に届かない）

## 0.23.17

### Patch Changes

- 4d3c8e8: `ScheduleView` の月表示で、前後の月の日付（`fc-day-other`）が読めない濃さだったのを直した。FullCalendar 既定の `.fc-day-other .fc-daygrid-day-top { opacity: .3 }` が効いており、実測でコントラストは light 2.07:1 / dark 2.67:1（WCAG 2.1 AA の 4.5:1 に対して SERIOUS）。不透明度で薄くするのをやめ、`--wim-color-text-secondary` で「弱い文字」を表すようにした。見た目の弱さは保ったまま AA を満たす。
- 4d3c8e8: `Video` の根要素（`figure`）から `role="region"` を外した。`figure` に許されるロールは `figure` / `group` / `none` / `presentation` だけで、`region` は ARIA in HTML 違反にあたる（axe-core 4.13 の `aria-allowed-role` が検出）。`aria-label` はそのまま figure ロールの名前として残るので、読み上げの手がかりは失われない。`Audio` / `Image` も `figure` だが、どちらも元からロールを付けていない。

## 0.23.16

### Patch Changes

- aae8136: **T199** `NodeGraph`: キャンバス上でノードを足せる（名前を入れてから）。選択したノードと線は削除でも消せる。Delete キーも Backspace と同じ。

## 0.23.15

### Patch Changes

- bdb8454: InteractiveArea sizes a bare SVG in the icon slot. The barrel's SVG exports have no width, and font-size alone does not give them one.

## 0.23.14

### Patch Changes

- 3b2264f: Footer section titles stay out of the heading outline. Tour's dismiss mask has a name, and Back / Next / Finish follow the built-in locale. Tour does not restart scroll or animate the spotlight when step copy updates. Tour waits until the target is measured (and fonts have loaded) before painting, and does not scroll a target that is already on screen. The spotlight mask uses inset instead of 100vw. The mask is committed before the hole is measured. Tour loads the target's font face before placing the spotlight, instead of trusting a page-level fonts.ready that already resolved.

## 0.23.13

### Patch Changes

- ab5fbe1: Size `ScheduleView` to its slots when the parent has no height, make overflowing scrollers keyboard reachable, give default events AA contrast, theme FullCalendar's page background, and wrap the toolbar by group as width allows.

## 0.23.12

### Patch Changes

- e2a8e38: Put `wim-pagination` on the default root, and hide the mobile page indicator when the container is wider than `md`.

## 0.23.11

### Patch Changes

- 40f2b2f: Align the Banner icon to the first line of text, not the top of the icon box.
- 40f2b2f: Align the Notification icon to the first line of the title, independent of the page locale's body line-height.

## 0.23.10

### Patch Changes

- d9a8cb4: Give StreamingText and MarkdownRenderer lists the same font-relative marker gutter as Markdown.

## 0.23.9

### Patch Changes

- 9aa94e0: Clip long FloatButton labels with ellipsis, give Markdown lists a font-relative marker gutter, and keep List bordered markers on the first line when the child is a block.

## 0.23.8

### Patch Changes

- 424367e: `Affix` の `ref` は、流れに残る placeholder（外側）を指します。貼ると中身だけ `position: fixed` になるので、子どもを測ると `getBoundingClientRect().top` が画面上端になり、測り直すたびに位置が流れます（T176）。`onChange` は従来どおり真偽だけです。

## 0.23.7

### Patch Changes

- 3ee6e8c: `SpeedDial` のアクション `intent` が内側の `FloatButton` に届くようにしました。型にはもともとあり、渡しても黙って捨てていたのが欠陥です（T173）。

  `aria-label` はトリガーボタンの名前になります。これまではラッパーの `div` に落ち、トリガーはアイコン名（`PlusIcon` / `CloseIcon`）のままでした（T174）。省略時は従来どおりアイコン名です。

  `up` / `down` のアクションはトリガーの inline-end に揃えます。ラベルの長さは言語で変わるので、短いコピーに逃げるのではなく、長いボタンが trailing の隅からはみ出さない向きへ伸ばします（T175）。

## 0.23.6

### Patch Changes

- bed617d: `Gallery` の `selectable` で、写真クリックが選択になって `onItemClick` が届かない穴を直しています。チェックで選び、写真クリック（と Enter）は `onItemClick` です。Space はチェックのキーボード相当。Shift 範囲選択はチェック側に残しています。

  **`selectable` で写真をクリックして選んでいた画面は、チェックを押す操作に変わります。** チェックは常時出しています。型にはもともと `onItemClick` があり、`selectable` を付けると黙って捨てていたのが欠陥です（T171）。

  `Lightbox.Gallery` はサムネイル帯のままです。`Gallery` を中に入れないことだけ JSDoc に書きました（T172③）。帯の CSS は動かしていません。

  見た目の追随: `Gallery` のチェックは常時表示で tap 下限の箱、`Header` の中身は `min-height` で縦中央、`Carousel` は無効な前後を隠しアクティブ印を円のまま、`Audio` のキャプションはプレイヤー幅に揃えます。

## 0.23.5

### Patch Changes

- f448569: Add `baseLevel` to MarkdownRenderer so embedded markdown headings can sit under a page or panel title without outgrowing it. The default stays `2xl`.

## 0.23.4

### Patch Changes

- 97dc17a: `VoiceVisualizer` は既定で装飾（`aria-hidden`、role なし）になり、`ariaLabel` を渡したときだけ `role="img"` として名前を持ちます。

## 0.23.3

### Patch Changes

- 8b92ad0: `Terminal` の長い行が単語の途中で折り返さなくなりました。実端末と同じく、狭い幅では内部で横スクロールします。

## 0.23.2

### Patch Changes

- 19e1408: `NodeGraph` がダークテーマに追随するようになりました。**それまでダークではノードのラベルが 1 文字も見えていませんでした。**

  ノードの見た目を一切指定しておらず、React Flow 既定の白背景がそのまま出ていました。文字色だけはテーマの `--wim-color-text-primary`（ダークでは白）を継ぐため、**白の上に白＝コントラスト 1:1** になっていました。

  ```
                    canvas     node       ラベルのコントラスト
  before  light     #fff       #fff       21:1
  before  dark      #393939    #fff        1:1   ← 見えない
  after   light     #e5e5e5    #fff       21:1
  after   dark      #262626    #393939    11.55:1
  ```

  キャンバスを `--wim-color-surface-app`、ノードを `--wim-color-surface` に変えています（`InteractiveGraph` と同じ組み合わせで、DESIGN.md の「灰のキャンバス＋白のカード」にあたります）。**ライトテーマでもキャンバスの色が変わります** — 以前はキャンバスもノードも白で、既定の枠だけが両者を分けていました。

  辺のラベル（`.react-flow__edge-text`）も両テーマとも黒文字・白背景で固定されていたので、テーマに追随させました。`NodeGraph` と `InteractiveGraph` の両方に入れています。

## 0.23.1

### Patch Changes

- 9c89ef1: `NodeGraph` と `InteractiveGraph` の辺が、地に対して読める濃さになりました。

  WCAG 1.4.11 は「内容の理解に必要な図形」に 3:1 を要求します。ノードグラフの辺はまさにそれで、辺が読めなければグラフは絵でしかありません。**4 通り測って 3 通りが未達**でした。

  ```
                              theme  before            after
  NodeGraph / Default         light  2.13:1  ✗         4.54:1  ✓
  NodeGraph / Default         dark   5.41:1  ✓         3.71:1  ✓
  InteractiveGraph / Default  light  1.25:1  ✗         3.61:1  ✓
  InteractiveGraph / Default  dark   2.25:1  ✗         5.92:1  ✓
  ```

  原因は 2 系統ありました。`InteractiveGraph` は面を仕切る線用のトークン（不透明度 10%）を辺に当てていました。`NodeGraph` は**辺を一切スタイルしておらず**、React Flow 既定の `#b1b1b7` がそのまま出ていました（白地の前提で選ばれた色なので、dark では偶然通っていただけです）。

  **見た目が変わります** — どちらのコンポーネントも辺がはっきり見えるようになります。ノード・背景・コントロールは変わりません。

  辺の色をテーマから変えたい場合は `--wim-comp-graph-edge` を上書きしてください（コンポーネント専用トークンなので公開トークン契約の外です）。上書きする場合も、グラフを載せる面に対して 3:1 を保ってください。

## 0.23.0

### Minor Changes

- bc56629: `ArtifactsOverlay` が import できるようになりました。併せて狭幅の欠陥を 2 件直しています。

  **`ArtifactsOverlay` は資料に載っていながら、どのバレルからも export されていませんでした。** `src/data/components.json`（ai カテゴリ）にも `docs/Hierarchy.mdx` にも MDX にも専用ストーリーにもあるのに、0.22.0 の `dist/ai.d.ts` / `dist/index.d.ts` に名前がありません（実測 0 件）。実装は配られているのに到達できない状態でした。

  ```tsx
  import { ArtifactsOverlay } from "wimui"; // ルートバレル
  import { ArtifactsOverlay } from "wimui/ai"; // ai バレル
  ```

  optional peer は持たない（`Drawer` の上に載るだけ）ので、両方から届きます。

  **サイズ影響**: `wimui/ai` が 45 kB → 47.21 kB（+2.21 kB）。`dist/ai.js` にこれまで `Drawer` が 1 本も入っていなかったため、`OverlayBase` ごと引き込みます。ルートバレルは `wimui/overlay` 経由で既に `Drawer` を含むので +0.43 kB のみ。全 13 予算とも緑ですが、**`wimui/ai` は上限 50 kB に対し残り 2.79 kB** といちばん薄いので、次に ai へ足すときは先にサイズを測ってください。

  ***

  **`CodeDiffViewer`** — 行番号が狭い幅で潰れ、2 桁が 1 桁ずつ折り返していました。**10 行を超える差分すべて**で起きます。`width: 3em` は下限ではないため、390px では中身が 7.57px しか残らず（数字 1 文字が 7.59px）、`10` が `1` と `0` に割れてその行だけ高さが 2 倍になり、差分の行揃えが崩れていました。`min-width` を足しています。**見た目が変わるのは狭い幅だけ**で、768px 以上は変化ありません。

  **`Badge`** — 文字の太さを `Tag` / `Chip` と同じ `medium` に揃えました。ここだけ 400 で、同じサイズ・同じ文字色・同じ面でも細く見えていました（とくに `warning` の solid は面が明るく文字が黒固定なので、細さがそのまま読みにくさになります）。**`Badge` を使っている箇所は文字がわずかに太くなります。** 色・寸法・レイアウトは変わりません。

## 0.22.0

### Minor Changes

- d028b49: `SignaturePad` and `Rating` stop stretching to the width of the field they sit in.

  **見た目が変わります**（API は変わりません。0.x のため minor）。この 2 つを幅の広い場所に置いている画面は、確実に動きます。

  - **何が起きていたか。** どちらの根も `display: inline-flex` ＝ 内容幅に縮む意図で書かれていました。ところが `FieldTemplate` の `.content` は flex の縦並びなので、根は flex アイテムになります。**flex アイテムの `display: inline-*` は `flex` へ blockify されて黙って捨てられ**、既定の `align-items: stretch` で親いっぱいに引き伸ばされていました。書いてある宣言が効いていないので、`display` を書き直しても何も変わりません。
  - **実測（1280px のビューポート・親 1260px）。** `SignaturePad` の根は **1152px**（`max-width: 90vw` だけが効いている状態）まで伸び、`width={400}` で描いた canvas の右端から **690px 離れたところに `Clear` ボタンが座って**いました。`Rating` の根は **1260px** で、星の右側に押しても何も起きない空白が広がっていました。
  - **直し方は `width: fit-content`。** `align-self: flex-start` でも幅は直りますが、行方向の flex 親（`Group align="center"` など）に置いたときに**交差軸の揃えまで変えてしまう**ので採っていません。`fit-content` は `ToggleGroup` と `FieldTemplate` の色欄で既に使っている手で、`max-content` と違って**幅が足りなければ折り返します**（`Rating` は `children` を受け取れるので、この違いが効きます）。
  - **直った後。** `SignaturePad` は `width` prop のとおり（400 なら 400、600 なら 600、800 なら 800）、`Rating` は星の実寸（sm 128 / md 176 / lg 236）に収まります。`Clear` は canvas の内側に戻ります。

  利用者側にこの伸びを止める手段はありませんでした（field の根の幅を決める prop が無く、`width` は canvas 専用）。外側にラッパーを置いて幅を作っていた画面は、そのラッパーを外せます。

  **この欠陥は単体ストーリーでは出ませんでした。** どちらも `layout: "centered"` で枠が 432px しかなく、canvas とほぼ同じ幅だったためです。VRT にも a11y にも映らなかったので、広い親に置いた `In Wide Field` ストーリーを両方に足しました。

- d028b49: `Treemap` tiles that are too narrow for their name now show a shortened one instead of none.

  **見た目が変わります**（API は変わりません。0.x のため minor）。狭いタイルを含むツリーマップは、これまで無名だった場所に名前が出ます。

  - **なぜこれが直すべきものか。** `Treemap` が凡例を持たないのは、**タイルが面の上で自分の名前を出す**からです（折れ線と違い、マークから系列へ戻る道が色しかないという事情がありません）。名前が消えると、残るのは Tooltip ＝ ホバーが要るので、**静止画でも印刷でもキーボードでも読めなくなります**。「色だけを手がかりにしない」という約束が、狭いタイルでだけ静かに破れていました。
  - **2 つ直しました。** ①入らないときは**省略して見せます**（`Rwanda` → `Rwa…`）。省略記号は「まだ続きがある」と言うので、黙って消えるより落差が小さくなります。②**ラベルの余白をタイル幅の 12% で頭打ち**にしました。8px 固定だと 46px のタイルでは左右あわせて 16px ＝ 幅の 3 分の 1 を余白が食い、2 文字も置けませんでした。大きいタイルではこれまでどおり 8px です。
  - **実測。** 5 産地のダッシュボードで、1440 / 1280 / 1024 / 800 の 4 幅とも**名前を失うタイルは 0 件**になりました（修正前は 1440 で 1 件、1280 で 2 件）。どう詰めても 2 文字＋省略記号が入らないタイルだけは、これまでどおり隠して Tooltip に任せます。

  省略の判定は文字を**実際に描いて測って**います（`getComputedTextLength`）。文字数やフォントサイズからの推定ではないので、書体や言語が変わっても境目がずれません。

## 0.21.0

### Minor Changes

- 76d6b00: Charts let you set the axis range, and `Dashboard` lets you set the widget heading level.

  **追加のみ**（既定は変わりません）。

  - **`yDomain` / `xDomain`** — `AreaChart` / `BarChart` / `LineChart` / `ScatterChart`。既定は据え置きです（棒は長さが値そのものなので、軸を切ると棒どうしの比が嘘になります。折れ線と面も 0 起点を期待する使い方があります）。値の幅が狭くて動きが潰れる図では `["auto", "auto"]` を渡してください。散布図だけは既定を data 依存にしてあります — 2 つの実測値の関係を見る図で 0 に意味はないためです。

    ```tsx
    <LineChart
      data={rows}
      keys={["yield"]}
      indexKey="week"
      yDomain={["auto", "auto"]}
    />
    ```

  - **`Dashboard` の `titleLevel`（2〜6、既定 3）** — ウィジェットの見出しは `h3` 固定でした。`h1` の直後に置くと段が飛び、axe の `heading-order` が鳴ります。ページ側の構造に合わせてください。見た目はクラスが持っているので、段を変えても描画は変わりません。

    ```tsx
    <h1>Roastery floor</h1>
    <Dashboard titleLevel={2} widgets={widgets} />
    ```

- 76d6b00: Chart series get a palette you can actually tell apart, and large fills stop shouting.

  **色が変わります**（API は変わりません。0.x のため minor）。チャートを使っている画面は、見た目が確実に動きます。

  - **系列の 5 色相を選び直しました。** 以前の組は隣り合う系列の分離が足りず、色覚特性のある読み手には並んだ 2 本が同じ色に見える組み合わせがありました。新しい値は light が `#1aa28e` / `#396bb0` / `#307a25` / `#d97610` / `#9a0f50`、dark は danger を `#ed3b6b`、中立を `#b6b6b6` に振り分けています。手で選んだのではなく、このライブラリ自身の PCCS ランプの中から、明度帯・彩度の下限・色覚特性下の分離・地に対する 3:1 を満たす組を探索して決めました。条件は `npm run check:chart-palette` が見張ります。
  - **塗りの上に載る文字色を測り直しました。** light の success と danger は黒から白へ変わります。以前は塗りだけ差し替えて文字色を据え置いていたため、読みにくい組が残っていました。
  - **大きな面には、細いマーク用の彩度を使わなくなりました。** 5 色相は「2px の線・8px の点が地に対して 3:1 出る」ことを条件に選んであります。大面積にはこの要求が逆に働くので、`Treemap` は 1 色相の濃淡になりました。ツリーマップのタイルは面の上に自分の名前が書いてあり、折れ線と違って「マークから凡例へ戻る道が色しかない」わけではありません。面積が表しているのは量なので、色も量を表します。
  - **`CalendarHeatmap` が族の色相に揃いました。** ここだけ手で選んだ緑 5 段で、しかも **dark では濃さの順が壊れていました** — level3 が `#7fc97e`（輝度 .483）、level4 が `#32a65d`（.288）で、いちばん多い日が 2 番目より暗く出ていました。`chart-primary` の混ぜ率にしたので、順序は式が保証し、明暗の反転は surface が引き受けます。level0（データ無し）は中立のままです。
  - **接する面の間に 2px あきました。** `PieChart` の扇、積み上げ `BarChart` の段、`Treemap` のタイル。目が「境目」として読むのはこの隙間で、無いと隣り合う色が混ざって別の色に見えます。`PieChart` の `paddingAngle` はやめました — 角度で開けると donut と円で開き方が変わり、内周と外周でも食い違うためです。
  - **面グラフとスパークラインの縦グラデーションをやめました。** フェードは値と無関係で、積み上げでは帯の中で値が変わって見え、下の帯の濃い上端と上の帯の薄い下端が隣り合って境目が紛れていました。塗りは 1 段階（積み上げ 0.9 / 重ね 0.18 / `Sparkline` 0.15）になり、形は 2px の線が持ちます。

  `--wim-color-chart-*` はトークンなので、自分の色に差し替えられます。差し替えても残す必要がある条件は Storybook の Components → Visualization → Charts の「系列の色」に書きました。

- 76d6b00: `Dashboard` stops offering an edit mode it cannot deliver, and four charts start using the space they were given.

  **既定の挙動が 1 つ変わります**（0.x のため minor）。

  - **`Dashboard` の編集トグルは、渡された機能から決まるようになりました。** `showEditToggle` の既定は `true` で、読み取り専用の画面にも「Edit」が出ていました — 押しても `onRemove` が無ければ何も起きないボタンです。これからは、編集状態を渡しているか（`editable` / `defaultEditable`）、消す・足す手立てがあるとき（`onRemove` / `onAdd`）だけ出ます。**どれも渡していない `Dashboard` からはトグルが消えます。** 以前の挙動が必要なら `showEditToggle` を明示してください。

    ```diff
    - <Dashboard widgets={widgets} />                    {/* Edit が出ていた */}
    + <Dashboard widgets={widgets} showEditToggle />     {/* 出したいなら明示 */}
    ```

  - **`Sparkline` の既定幅が `"100%"` になりました。** 100px 固定だったので、タイルに置くと左端しか使いませんでした。数値を渡していた場合の挙動は変わりません。
  - **`RadarChart` の塗りが 0.6 から 0.18 に、輪郭線が 2px になりました。** 0.6 では 2 系列目が 1 系列目を覆って後ろが読めませんでした。レーダーは軸ごとの形を線で比べる図です。半径軸の目盛りは中央付近で回転して重なり読めなかったので、既定で消しました（絶対値は Tooltip が出します）。
  - **`BarChart` が棒の名前を間引かなくなりました。** 幅 279px の枠で 4 本中 2 本が無名になっていました。棒の名前は凡例で代替できません。
  - **`FunnelChart` の段が 1 色相の濃淡になりました。** 1 つの量が減っていく図で段ごとに色相が変わると、別のものに見えます。左右の余白も広げ、段のラベルの見切れを直しました。
  - **軸の目盛りとプロット領域の間の無駄な余白を詰めました。** `AreaChart` / `BarChart` / `LineChart` / `ScatterChart` で、左の軸の数値のぶんグラフが右へ寄って見えていました。

## 0.20.0

### Minor Changes

- 789f403: Chips stop shouting, the header stops hiding what does not fit, and three small alignment fixes land.

  **見た目が変わります**（API は変わりません。0.x のため minor）。

  - **`TagInput` / `MultiSelect` chips are `neutral` by default.** They were pinned to
    `intent="primary"` with no way to change them, so a field with three tags put
    three accent surfaces on the page — against this library's own rule that an
    accent belongs in one or two places per screen, and that ordinary values are
    `neutral`. What goes into these two components is an ordinary value: a word you
    typed, an option you picked.
  - **`Header` grows instead of overflowing.** Its `height` is now a `min-height`. The
    default still measures 64px, but content that does not fit used to escape the
    header rather than wrap or clip — measured at 12px past the edge at 768px and
    29px at 390px. **If your header has been overflowing without you noticing, it will
    now be taller at narrow widths**, which is the state you were already in.
  - **Right-hand icons sit where the left ones do.** The icon slot inside `InputBase`
    read a different token than the text padding (6.4px against 10px) and ignored
    density; both sides now follow `--wim-field-padding-x`.
  - **`SmartSearchInput`'s leading icon aligns to the first line.** It was centred on
    the box, so once the field grew past one line the icon drifted down with it.
  - **Editable surfaces stop hyphenating.** `hyphens: auto` for `en` and `pt` reached
    inputs, textareas and rich-text editors, so text you typed came back to you as
    `fol-lowing`. Prose keeps its automatic hyphenation.
  - **Destructive ghost buttons get a red hover instead of a red fill with a blue
    border.** New tokens `--wim-color-danger-surface-hover` and
    `--wim-color-danger-border-hover` mirror the existing primary-based pair, and
    `Button` applies them for `intent="danger"` `variant="ghost"`.

- 789f403: `QueryBuilder` operators are typed, and `ColorInput` becomes what its name says.

  **破壊的変更**（0.x のため minor）。

  ```diff
    <QueryBuilder
      fields={fields}
      defaultQuery={{
        id: "root", combinator: "and", not: false,
        rules: [
  -       { id: "r-1", field: "years", operator: "greater_equal", value: 2 },
  +       { id: "r-1", field: "years", operator: ">=", value: 2 },
        ],
      }}
    />
  ```

  `QueryRule.operator` was `string`, while the implementation only understood the
  `value` side of its operator table — symbols (`=`, `!=`, `>`, `<`, `>=`, `<=`) plus
  a few words (`contains`, `starts_with`, `ends_with`, `is_null`, `is_not_null`).
  Neither the type nor the documentation said so, and **an operator outside that set
  rendered an empty select with no error, no warning and no console output**. The
  type is now derived from the table itself (`QueryOperator`, exported), so adding a
  value to the table extends the type, and a value that slips past the type — plain
  JS, an `as` cast, a query loaded from a server — logs once in development naming
  the values that field type accepts. The MDX now lists them.

  `ColorInput` rendered `<Input type="color">`: a swatch, nothing else. Its
  documentation said it was the one for _entering_ an exact colour as text, while
  `ColorPicker` was the one for finding a colour visually — but both produced the
  same control, differing by two pixels of height. `ColorInput` is now a hex text
  field with a swatch beside it. The text you type is kept as you type it and only
  commits once it reads as a colour, so `#7a1f` on the way to `#7a1f1f` no longer
  fires `onChange`. `value` / `defaultValue` / `onChange` keep their shapes.
  `ColorPicker` is unchanged.

### Patch Changes

- 789f403: `DateRangePicker` gives its two inputs an accessible name, and stops throwing away `startProps` / `endProps`.

  The component rendered `<DatePicker {...startProps} label={undefined} error={undefined}>`.
  The type accepts `label` — `startProps` is `React.ComponentProps<typeof DatePicker>` —
  and the implementation then overwrote it. The outer `label` only reaches the
  `role="group"` wrapper through `aria-labelledby`, so **both inputs shipped with no
  accessible name at all** (axe `label`, critical, in light and dark).

  Anything you pass through `startProps` / `endProps` now reaches the inner picker.
  If you were passing `label` and wondering why nothing appeared, it appears now.

  When you pass no visible label, each input falls back to a built-in name
  (`Start date` / `開始日` / `Data inicial`), so the default spelling is no longer an
  a11y violation and no `aria-label` workaround is needed:

  ```jsx
  <DateRangePicker
    label="Applications open"
    startProps={{ defaultValue: opensAt }}
    endProps={{ defaultValue: closesAt }}
  />
  ```

  An explicit `aria-label` still wins over the built-in name, and a visible `label`
  suppresses it — a field carrying both ends up with `aria-label` and
  `aria-labelledby` at once, where the accessible name comes from the latter while
  the former lingers in the DOM.

## 0.19.0

### Minor Changes

- 7960c1b: `ScrollProgress` and `TimelinePoint` take `intent`, matching their siblings.

  **破壊的変更**（0.x のため minor）。

  ```diff
  - <ScrollProgress color="success" />
  + <ScrollProgress intent="success" />

  - <TimelinePoint variant="danger" />
  + <TimelinePoint intent="danger" />
  ```

  Both props were painting the intent colours — `.primary` resolved to
  `--wim-color-primary`, `.success` to `--wim-color-success`, and so on — under a
  different name. `Progress` and `ProgressRing` already call this `intent`, so
  `ScrollProgress` was the odd one among its own siblings, and `TimelinePoint`
  was carrying meaning on a prop that `Foundation/Variants` defines as loudness.

  **`secondary` is gone from both**, since it was removed from the intent
  vocabulary in 0.18.0. Use `neutral`:

  ```diff
  - <TimelinePoint variant="secondary" />
  + <TimelinePoint intent="neutral" />
  ```

  That word had survived here precisely because these props were not typed as
  intents, so the 0.18.0 removal never reached them. `ThoughtProcess` was still
  producing it internally for pending steps; it now uses `neutral`.

  **Both gain `warning`, `info` and `neutral`**, which they could not express
  before. Their colours now come from `tokens/intents.json` rather than
  hand-written rules, so the two stay in step with the intent vocabulary.

- 032b951: Three props stop borrowing vocabulary that is not theirs.

  **破壊的変更**（0.x のため minor）。

  ```diff
  - <ChatAvatar color="s5" />
  + <ChatAvatar tone="s5" />
  ```

  `ChatAvatar`'s scale is PCCS tone — steps of lightness and saturation, not
  colours — so it shared a prop name with a different axis. `LoadingOverlay`'s
  `loaderColor` now takes `"currentColor" | WimColor`, the same type as the
  `Spinner` and `Loader` it hands the value to; it had its own closed set, so the
  same value passed through three different types on the way down.

  `FeedbackIcon` is internal, so this affects no one's code: its `color` is now
  `tinted?: boolean`. It used to take the intent vocabulary, which made
  `intent="success" color="danger"` expressible. Both places that passed it were
  passing the intent's own value.

- dd660f6: `Drawer.Trigger` / `Drawer.Close` require `asChild`, and `EmptyState` drops `variant`.

  **破壊的変更**（0.x のため minor）。

  ```diff
  - <Drawer.Trigger>開く</Drawer.Trigger>
  + <Drawer.Trigger asChild>
  +   <Button>開く</Button>
  + </Drawer.Trigger>

  - <Drawer.Close>閉じる</Drawer.Close>
  + <Drawer.Close asChild>
  +   <Button variant="outline">閉じる</Button>
  + </Drawer.Close>

  - <EmptyState variant="simple" title="…" />
  + <EmptyState title="…" />
  ```

  Both components referenced class names their stylesheet never exported.
  `styles.foo` is `undefined` when `.foo` is missing, and `classNames` drops
  `undefined` without a word — so the type checker passed, the linter stayed
  quiet, and VRT recorded the unstyled result as correct.

  `Drawer.Trigger` and `Drawer.Close` pointed at empty placeholder rules, so
  without `asChild` they shipped a bare `<button>` carrying the browser's default
  chrome. Giving those rules real declarations was not an option: every real
  usage passes `asChild`, and `Slot` merges `className` onto the caller's own
  element, where our styling would fight theirs. `asChild` is now required, and
  the caller supplies the button.

  `EmptyState.variant` accepted `"default" | "simple"` and did nothing at all —
  `empty-state.module.scss` exported no classes whatsoever. The documentation
  described `simple` as "a simpler design that eliminates borders and background
  colors"; that appearance never existed. The prop, its story, its docs section
  and its translations are gone.

  `check:class-references` now asks Vite what each `.module.scss` actually
  exports and fails on references that resolve to nothing. It runs in
  `audit:lib`.

- d38e073: `Drawer` gains `DrawerBody`, and `VirtualList` rows get the list padding tokens.

  `DrawerHeader` and `DrawerFooter` both carry `spacing-lg`, but there was nothing
  for the content between them, so anything placed there sat against the drawer
  edges. The only way out was a wrapper with hardcoded padding — which is what
  Drawer's own six stories were doing, in px.

  ```diff
    <DrawerHeader>…</DrawerHeader>
  - <div style={{ padding: "20px" }}>…</div>
  + <DrawerBody>…</DrawerBody>
    <DrawerFooter>…</DrawerFooter>
  ```

  `DrawerBody` also takes the remaining height and scrolls, so long content no
  longer pushes the footer off the panel.

  `VirtualList` had the same gap: rows had no horizontal padding, so their content
  touched the edges and the right side ran into the scrollbar. Its own three
  stories worked around it with `padding: "0 16px"`. Rows now use
  `--wim-list-item-padding-y` / `-x`, the same tokens `List` and list items
  already use, so **rows gain inset padding**; drop any wrapper that was adding it.

  Rows also clip their overflow now. They are absolutely positioned at a fixed
  `itemHeight`, so content that wrapped used to bleed into the row below and the
  text overlapped — visible at 320px.

- d99bde7: `FloatButton`: `variant` and `position` say what they do.

  **破壊的変更**（0.x のため minor）。

  ```diff
  - <FloatButton variant="primary" />
  + <FloatButton />                      // 同じ見た目。variant は不要だった

  - <FloatButton variant="default" />
  + <FloatButton variant="outline" />    // 枠線のある見た目

  - <FloatButton position="static" />
  + <FloatButton position="inline" />
  ```

  `variant` had three values and all three were wrong. `primary` fell through to
  the same rule as no variant at all, so it never did anything. `default` was not
  the default look — it produced the outlined one, while omitting `variant`
  produces the intent fill. And the stylesheet still carried a `.default_intent`
  class that nothing applied, left behind under a comment reading "temporary name".

  `variant` is now `"outline" | "glass"`, which is the loudness axis
  `Foundation/Variants` describes, with the intent word gone from it.

  `position="static"` applied `position: relative`, so it was a CSS keyword that
  did not mean what that keyword means. It is `inline` now — the button sits in
  the normal flow instead of floating.

- ed45a1e: `ChatMessage`, `Header` and `Footer`: values renamed to say what they do.

  **破壊的変更**（0.x のため minor）。

  ```diff
  - <ChatMessage variant="primary" />   // 送信側
  + <ChatMessage variant="sent" />
  - <ChatMessage variant="secondary" /> // 受信側
  + <ChatMessage variant="received" />

  - <Header background="primary" />
  + <Header background="surface" />
  - <Header background="secondary" />
  + <Header background="surface-variant" />

  - <Footer background="dark" />
  + <Footer background="inverse" />
  ```

  None of these were intent values, despite reading like them. `ChatMessage`'s
  `primary` and `secondary` resolved to `--wim-comp-chat-bubble-sent` and
  `-received`; the `background` values on `Header` and `Footer` resolved to
  `--wim-color-surface`, `-variant` and `-inverse`. The names now match the
  tokens they reach.

  `ChatMessage.variant` overrides the colour that `position` already implies —
  `left` is the received colour and `right` the sent one — so it is only needed
  for the exception, such as a right-aligned bubble in the received colour. That
  is easier to see now that the values are not borrowing the intent vocabulary.

### Patch Changes

- b50fff2: Fix `color` values that never became a colour, and guard the class of mistake.

  `color="tertiary"` appeared in 15 places and painted nothing in any of them.
  There is no `--wim-color-tertiary` token — the text colours are `text-primary`,
  `text-secondary` and `text-tertiary` — and `getColorValue` returns an unknown
  string unchanged, so the element received `color: tertiary`, which the browser
  drops. The text kept whatever colour it inherited, which is why it looked
  merely a little off rather than broken.

  `color="text-accent"` failed the same way for the opposite reason: the token
  exists, but the key was missing from the hand-written list in `getColorValue`.
  It is there now.

  Nothing could have caught this. The type is `WimColor`, which allows any string
  so that raw CSS colours work; VRT recorded the uncoloured render as correct; and
  axe does not read colour names. `check:color-values` now resolves every literal
  against both paths a colour can take — the `mappedColors` class and
  `getColorValue` — and fails when neither would produce a colour.

- 1c4910d: `Kanban`: make the scrollable board reachable by keyboard.

  The board root is `role="region"` with `overflow-x: auto`, but it could not take
  focus. When the columns are wide enough to scroll and the cards contain nothing
  focusable, a keyboard user had no way to reach the columns off-screen — axe
  reports this as `scrollable-region-focusable` at serious impact.

  It never showed up in the component's own stories, because those do not scroll
  far enough and focusable card content makes the rule inapplicable. It surfaced
  in the seventh composed screen (`Patterns/Newsroom`), where four columns sit
  inside an `AppShell`.

  The board now carries `tabIndex={0}`, which adds one tab stop per board.

- e08736f: `Carousel`: the slide indicators are large enough to see and to press.

  The dots were 4.8×4.8, well under the 24×24 that WCAG 2.5.8 (AA) asks for and
  small enough to be awkward with a thumb. They are 24×24 now, and the active
  indicator widens to match.

  **The dots are visibly larger.** Extending only the hit area was considered and
  does not work here: adjacent dots sit 4.8px apart, so 24px targets would overlap
  each other.

- e8d20d0: `Checkbox` and `Radio` meet the WCAG minimum tap target when they carry no label.

  Both render a `<label>` around their input, so the label is what you click. With
  text beside the box the label is already at least 24px tall from its line
  height; without text — a row-selection checkbox in a table, a bare radio in a
  list — it collapsed to the 18×18 of the box itself, below the 24×24 that WCAG
  2.5.8 (AA) asks for.

  The minimum now sits on the label, so the painted box stays 18px and centred.
  Bare checkboxes and radios claim a little more room; labelled ones are
  unchanged.

- ad3a2ea: More controls reach the WCAG minimum tap target, including under `compact`.

  `Pagination` buttons, `ThemeToggle` segments and `JsonViewer` node actions were
  under 24×24 at every density. `Calendar` day cells and `Switch` were only under
  it in `compact`, because both sized themselves from `--wim-height-xs`, which
  drops from 24px to 20px there.

  Most of these keep their appearance — the minimum sits on a transparent box or,
  for `Switch`, on the `<label>` that wraps the input, so the track stays the size
  it was. Two change: `TreeView`'s checkbox grows from 16px, and `Calendar` rows
  get taller under `compact`.

  `TreeView`'s checkbox carried a comment calling 16px "the minimum operable size
  for a native checkbox". It is not; WCAG 2.5.8 asks for 24.

- 88aacbf: Give icon-only controls the WCAG minimum tap target.

  Four controls were smaller than the 24×24 CSS pixels WCAG 2.5.8 (AA) asks for:
  the clear button inside inputs (20×20), Snackbar's close button (14.2×14.2),
  TreeView's expand toggle (22.4×22.4) and Notification's close button
  (23.8×23.8). All four are transparent buttons whose paint is the icon inside,
  so `min-width` and `min-height` raise the hit area without changing how they
  look at rest.

  The minimum comes from a new `--wim-tap-target-min` token, fixed at 24px and
  deliberately **not** density-aware: `--wim-height-xs` drops to 20px under
  `compact`, which is below the floor it would be enforcing.

  Nothing was measuring this. axe does not implement the rule, and a smaller
  button screenshots fine.

- e08736f: `Carousel`, `Slider`, `RangeSlider` and `Rating`: controls you press are large
  enough to press.

  Four controls painted themselves smaller than the 24×24 WCAG 2.5.8 (AA) asks
  for: carousel dots at 4.8×4.8, both slider thumbs at 18×18, and rating stars at
  16×16 on `size="sm"`. **All four now look bigger** — the paint is the target
  here, so the hit area cannot grow on its own.

  Growing only the hit area was the alternative and it does not survive contact
  with the carousel: its dots sit 4.8px apart, so 24px targets would overlap and
  make mis-taps more likely.

  **`Rating`'s whole scale moves up**, from 16/24/32 to 24/32/42. Its bottom two
  steps were under the floor — `sm` at 16px, and `md` at 20px under `compact` —
  and raising only those would have made `sm` and `md` render identically, leaving
  a size value that changes nothing. Under `compact` the three stay distinct at
  24/28/36.

  `RangeSlider`'s thumb had a documented 3:1 ratio to its 6px track. The ratio
  loses to the floor: a thumb you cannot grab is not improved by being
  proportionate.

## 0.18.0

### Minor Changes

- 212be0e: Remove the `secondary` intent — use `neutral` instead

  **破壊的変更**（0.x のため minor）。`Badge` / `Chip` / `Tag` / `Progress` などの
  `intent="secondary"` が使えなくなります。

  ```diff
  - <Badge intent="secondary">Draft</Badge>
  + <Badge intent="neutral">Draft</Badge>
  ```

  `WimIntent` と `IndicatorIntent` から `secondary` を削除しました（`ButtonIntent` /
  `FeedbackIntent` / `FieldIntent` には元から含まれていません）。TypeScript を使っていれば
  コンパイルエラーで検出できます。

  **理由**: `secondary` と `neutral` はライトテーマで**まったく同じ色**でした（どちらも
  `{pccs.gy7-5}` = `#b6b6b6`、文字も同じ `#000`）。`solid` と `outline` では**背景・文字・枠
  すべてが一致**し、2 つの intent が同じものを描いていました。

  加えて WIM の intent 語彙は `success` / `warning` / `danger` / `info` という**意味**の軸ですが、
  `secondary` だけが**階層**の語で軸が異なります。バリアント（`solid` / `outline` / `subtle`）
  という別軸が既にあるため、intent 側に階層語を置くと概念が二重になっていました。

  **`variant="secondary"` は影響を受けません。** これは intent とは別の語彙で、
  `ChatMessage` と `TimelinePoint` の `variant` では `secondary` が**今も有効**です
  （それぞれチャットバブルの受信色と `--wim-color-line` を指しています）。
  この変更が影響するのは **`intent="secondary"` だけ**です。

  **トークン `--wim-color-secondary` も残ります。** ただし**正式名は
  `--wim-color-line` になりました**（線・マーク用の灰色。枠・スピナー・トラック・
  ドットで 31 箇所が参照しています）。`--wim-color-secondary` は同じ値を指す
  **エイリアスとして残す**ので、テーマをカスタマイズしている場合もこれまでどおり
  動きます。新しく書くときは `--wim-color-line` を使ってください。
  `--wim-color-neutral-fill` とはダークテーマで値が分岐するため、統合はしていません。

### Patch Changes

- 265408b: `AppShell`: warn in development when the `sidebar` prop is mixed with the Composition API.

  With structural children (`AppShell.Main`, `AppShell.Sidebar`, …), only the props-API branch renders `sidebar`, so the prop was dropped with no signal. Development builds now warn once and point at `<AppShell.Sidebar>` inside `<AppShell.Body>`.

- 2111453: Make `Button` の `variant="ghost"` fully transparent at rest

  `ghost` は「静止時は透明、ホバーで背景」という変種ですが、`Button` だけが静止時から
  薄い塗り（黒 3%）と枠（黒 8%）を持っていました。同じ `ghost` でも `FieldVariant` の側は
  背景・枠とも `transparent` で、**同じ名前が 2 つの別物を指していた**状態です。

  `Field` と一般的な定義に揃えました。ホバー時の背景は従来どおりです。

  **ツールバーやリスト行など、静止時のボタンが薄く見えていた箇所の見た目が変わります。**

- cc27263: Fix `Calendar` showing Japanese weekday headers regardless of locale

  `Calendar`（および `RangeCalendar` / `DatePicker` など内部で使う全て）の曜日ヘッダが
  **UI の言語に関係なく `日 月 火 水 木 金 土`** と表示されていました。

  原因は実装内のローカル定数で、prop も i18n も経由しないため**消費者側から差し替える
  手段がありませんでした**。英語のアプリを作ると、カレンダーの曜日だけ日本語になります。

  `Intl.DateTimeFormat` で現在のロケールから導くようにしました。**内蔵リソースの
  3 言語（en / ja / pt）に限らず**、`setWimLocale("de")` ならドイツ語の曜日が出ます。

  ```
  locale=ja: 日 月 火 水 木 金 土
  locale=en: Sun Mon Tue Wed Thu Fri Sat
  locale=pt: dom. seg. ter. qua. qui. sex. sáb.
  ```

  **曜日ヘッダの文字数が言語で変わります**（`日` の 1 文字に対し `Sun` は 3 文字）。
  カレンダーの列幅を独自に狭めている場合は確認してください。

- a0392dd: `CommandPalette`: the dialog now has an accessible name.

  `CommandPaletteContent` rendered `role="dialog" aria-modal="true"` with nothing to name it, which axe reports as `aria-dialog-name` (serious) for every consumer — the palette has no heading to borrow a name from. It now defaults to the built-in translation (`command_palette.label`, en/ja/pt) and accepts `aria-label` to override.

- a0392dd: `ContextMenu`: `asChild` no longer merges the container's `display: inline-block` onto the child element.

  Wrapping a `<Table.Row>` needs `asChild` so the trigger becomes the `<tr>` instead of putting a `<div>` under `<tbody>`. Before this change `asChild` fixed the markup but not the rendering — the container class carried `display: inline-block`, so the rows flowed inline and the header no longer lined up with any column. The disabled styles moved out of `.container` so they still apply in both modes.

- 6c75d36: Align the icon with the first line of text in `Banner`, `Notification` and `Snackbar`

  アイコンが**テキストの 1 行目ではなく、テキスト塊の中央**に置かれていました。内容が
  1 行に収まるうちは 1 行目とほぼ一致するので気付きにくく、**折り返すほどアイコンが
  下へ落ちます**。`Alert` は既に修正済みで（0.16.x）、今回は残りへの横展開です。

  実測（アイコンの top − 1 行目の top）:

  - `Banner` の長文: 1280px で 13.2px、390px で **45.2px** → **-1.0px**
  - `Notification`: title + description が常に 2 段のため**短文でも 20.7px** → **0.0px**
  - `Snackbar` の長文: 1280px で 12.8px、390px で 22.8px → **0.0px**

  短い内容でも悪化しません。

  **アイコンの位置が変わるため、これらを含む画面の見た目が変わります。**
  `Banner` / `Notification` / `Snackbar` を独自にレイアウトしている場合は確認してください。

- bce97c7: Table: drop the outer `card` frame when rows become mobile cards; Patterns narrow follow-ups; GanttChart timeline scrolls as one.

  `container-type` and the card border lived on the same wrapper, so the border could not be cleared by the mobileCard container query (same reason DataGrid splits root/container). IntakeQueue uses `mobileCard="md"`; ComparisonTable stacks below 768; composition docs match the sm-default break; Dashboard / Starter copy polish. GanttChart puts header + body in one `overflow: auto` scrollport so narrow timelines are reachable (sticky header on vertical scroll). SortableList demo uses `min(100%, 400px)` so the story no longer forces page horizontal scroll. Story demo copy drops Bento/Doe hype; `check:slop` hype scan covers all `docs_stories_*` locales. Audit table samples use real names (placeholder keys keep `John Doe`). `elevated` (Card/Stats variant) is a hype false-positive for `elevate`.

- 3e8ffea: Give `intent="neutral"` a real `subtle` surface instead of reusing its solid fill

  `Badge` / `Tag` / `Chip` で `variant="subtle"` と `intent="neutral"` を組み合わせると、
  **`variant="solid"` とまったく同じ面**が塗られていました（文字色だけが違う状態）。
  `subtle` の役割は「`solid` より淡い面」なので、これでは変種として機能していません。

  原因は intents SSOT で `neutral` の `subtle` が `neutral-fill`（＝ `solid` と同じ値）を
  指していたことです。専用トークン `--wim-color-neutral-fill-subtle` を追加して、そちらを
  指すようにしました。

  値は総当たりの実測で選んでいます。`neutral` は base 自体がサーフェス寄りの灰色なので、
  他 intent と同じ「base の 13%」では **dark の `surface-variant` 上で消えます**（知覚距離
  0.0038、基準 0.015）。既存トークンにも条件を満たすものは無く、`surface-void` の
  ヴェールに落ち着きました。

  **アルファはテーマで逆向きに効く**ため、light 0.06 / dark 0.30 と分けています。light は
  面が白いので薄いほど `solid` から離れ、dark は面が暗いので濃いほど離れます。結果、素の面の上で
  `solid` との知覚距離は light 0.1780 / dark 0.1803 と両テーマで揃います。

  **見た目が変わるのは `neutral` の `subtle` だけ**で、他の intent と他の variant は変わりません。

- c87eb05: Playground: stack Billing / Members tables as cards on narrow widths.

  Both recipes used `Table` without `mobileCard` and Cell `label`s, so four-column tables were clipped inside the Playground cards. Same shape as the Captions fix (T97).

- 6ef9ecf: Add `--wim-color-line` as the name for the border/mark grey (`--wim-color-secondary` stays as an alias)

  `--wim-color-secondary` は枠・区切り線・トラック・ドットに使う灰色ですが、
  `secondary` intent の廃止によって**語彙の中に参照先を失った名前**になっていました。
  実態に合わせて `--wim-color-line` を追加し、ライブラリ内部の参照 36 箇所を移しました。

  **旧名 `--wim-color-secondary` はそのまま残ります。** `--wim-color-line` を指すエイリアスで、
  値は従来と同一です。独自にテーマを組んでいる場合、これまでどおり `--wim-color-secondary` を
  上書きすれば同じように効きます。

  **`--wim-color-neutral-fill` とは統合していません。** dark で値が分岐しており
  （line は `#b6b6b6` のまま / neutral-fill は `#575757`）、`surface-variant` 上の知覚距離は
  0.3487 対 0.0292 です。1px の枠やスピナーの線を後者で描くとダークでほぼ消えます。

  あわせて、`secondary` intent の廃止時に残っていた到達不能な CSS（`Avatar` / `Progress` /
  `ProgressRing` の `.secondary`）を削除しました。型から消えているためクラスは生成されず、
  見た目に影響はありません。

- 56df4f4: Fix text contrast on avatars, leaderboard medals and short-label controls

  **1 文字のテキストは axe が色コントラストを測りません**（`Element content is too short to
determine if it is actual text content`）。そのため、以下の違反が検出されないまま出荷されていました。

  - **`ChatUI` のアバター**: 全 13 色で白文字固定。**light 3 色・dark 9 色**が WCAG AA を割っており、
    ダークの `s7` は **1.52**（基準 4.5）。スウォッチごとに文字色を対にし、白／黒のうち
    コントラストが高い側を機械的に選びました（全 26 通りで最小 4.60）
  - **`Leaderboard` のメダル**: 2 位 2.88 / 3 位 3.76。メダル色は変えず文字を暗くして
    7.28 / 5.59（1 位は元からその形）

  **アバターとメダルの文字色が変わります。**

- 0e463ec: Redraw `subtle` as a fill without a ring, so it stops colliding with `outline`

  `Badge` / `Tag` / `Chip` の `variant="subtle"` を **面のみ**（塗り＋透明枠）に戻し、
  `outline` を **輪郭のみ**（透明背景＋枠）のままにして、2 つを補集合にしました。

  直前の実装（濃い色の 2px 枠＋太字）は `outline` とほぼ同じ見た目になっていたうえ、
  **枠 2px・太字で 3 変種のうち最も目立つ**という逆転を起こしていました
  （`outline` は枠 1px）。`subtle` を名乗る変種が一番強く出るのは意味が破綻しています。

  その前の実装（塗り＋同色の薄いリング）に単純に戻したわけではありません。**リングは
  落としました** — 塗りと同色の枠を添える形は Tailwind の `bg-x-100 text-x-800
border-x-200` と同じ定型で、`outline` へ先祖返りする原因そのものだったためです。

  塗りのアルファは `check:contrast`（189 組 × light/dark）の実測で **13%** に決めました。
  通る範囲は 0.12〜0.15 しかありません: これより薄いと塗りが面と見分けられなくなり
  （0.10 で 0.0133 < 基準 0.015）、濃いと文字が AA を割ります（0.16 で 4.46 < 4.5）。

  外寸は変わりません（枠は 1px のまま透明にしただけ）。`font-weight` の上書きも外したので、
  `Tag` / `Chip` は `medium`、`Badge` は `normal` という各コンポーネントの既定に戻ります。

- 5cf9631: Tokens: make every `--wim-color-*-subtle` fill land at a consistent, visible tint, and stop using fill tokens as borders.

  The alphas were uniform (0.1, with `primary` at 0.04), but a fixed alpha does not produce a fixed appearance — how far a tint moves a surface depends on its hue and on how light the surface is. Measured against `surface` and `surface-app`, the perceived tint varied 5× across intents: `info-subtle` sat at 0.0188 while `warning-subtle` reached 0.0955, so a `danger` panel read as clearly stronger than an `info` one, and five combinations fell below the project's own visibility floor of 0.015 — in dark, `primary-subtle` was 0.0063, barely a third of it.

  Because light and dark respond to alpha in opposite directions, one value cannot serve both. Each intent now carries a per-theme alpha chosen so the perceived tint lands near 0.022; all 24 theme × intent × surface combinations now fall between 0.0222 and 0.0388. **Subtle fills change appearance slightly in both themes** — most visibly `primary-subtle` and `info-subtle` in dark, which were previously close to invisible.

  Four places used a fill token for `border-color`. `SortableList` (hover) and `Dashboard` (edit mode) now use border tokens. `Gallery`'s toolbar drew its border in its own background colour, so it only made the toolbar look 1px larger; it now has a real edge. `Dashboard`'s add-button hover was erasing the visible dashed outline it starts with, and now strengthens it instead.

  `check:subtle-tokens` keeps this from drifting, checking the floor, an upper bound, and the spread between intents.

- a0392dd: `Table card`: horizontal overflow is reachable again.

  The card variant set `overflow: hidden` to clip the rounded corners, which also made the overhang unreachable — measured at 390px with a 5-column table, the container was 364px against a 443px table, so the last column sat outside with no scrollbar, wheel or touch panning (only scripts could move `scrollLeft`). It is now `overflow-x: auto` with `overflow-y: hidden`; the 12px radius clipping is unchanged.

  This does not give `Table` a narrow-width mode — that is still `DataGrid mobileCard` only.

- bf52514: Table mobile cards: border-only elevation and `radius-component` to match toolbar/pagination chrome.

  Also wire `one_elevation_stance` / `one_radius_stance` into `judge:slop` (they were DESIGN rules without a `judge` rubric).

- b1b5491: `Tag` / `Chip`: `asChild` actually works (and `check:aschild` now renders to prove it).

  Both advertised `asChild` but always threw: `Tag` passed a children array into `IndicatorBase`'s `Slottable`, and `Chip` wrapped `Slottable` inside a label `<span>` so `Slot` never found it. `asChild` + `onDelete` is rejected with an explicit error. The static `check:aschild` gate now also runs a render smoke test so this class of failure cannot go green again.

## 0.17.0

### Minor Changes

- eda8789: `subtle` を淡い塗りから濃い輪郭に描き直した（`Badge` / `Tag` / `Chip`）。**見た目が変わる変更**。

  背景色を外し、文字と 2px の枠を同じ濃い色（AA 可読の text ロール）に揃えた。15% の淡い塗りは意味を運ばないわりに、同じ画面に複数並ぶと全部同じ薄さでぼやけるため。

  **外寸はほぼ据え置き**: 枠が 1px 太くなる分をパディングから返しているので、実測で高さは変わらない（Tag 24.2px / Badge 21.2px のまま）。幅は太字のぶん 1.8〜2.7px 増える。

- eda8789: `DataGridColumn` に `maxWidth` を追加した。

  `width` は従来どおり**列幅の下限**（表は `table-layout: auto` なので、内容や余りに応じて広がる）。**中身を止めたいときは `maxWidth`** を使う ── これを宣言した列でだけ、セルの内側が頭打ちになり、`Text truncate` がグリッドの中で初めて省略記号を出す。

  `maxWidth` は**中身の上限であって列幅の上限ではない**（表は余った幅を配り続けるので、`maxWidth: 200` の列が 523px で描かれ、テキストだけ早く止まることがある）。JSDoc に実測値付きで記載した。

### Patch Changes

- eda8789: `Card` に `position: relative` を持たせた。

  `LoadingOverlay` は既定（`fixed={false}`）が `position: absolute` なので、覆うのは「包んだ要素」ではなく**位置を持つ最も近い祖先**。`Card` が `static` だったため、`<Card><LoadingOverlay /></Card>` と素直に書くと**画面全体が覆われていた**（実測 1280x800 に対しカードは 1248x75）。

  `z-index` を伴わない `relative` は重ね合わせコンテキストを作らないので、影響は「カード内の絶対配置要素が何を基準にするか」に限られる。**カード内に絶対配置した要素をカードの外へはみ出させていた場合は、位置が変わる。**

- eda8789: `HoverCard` が、ポインタがカードへ向かっている間は閉じなくなった（セーフトライアングル）。

  トリガーからカードへは斜めに移動するのが自然だが、従来は**トリガーを外れた瞬間**に閉じていたため、カードに着く前に消えていた。Floating UI の `safePolygon()` に載せ替え、ポインタとカードを結ぶ三角形の中にいる間は閉じない。カードから離れる向きでは従来どおり閉じる。

  自前の開閉タイマー 2 本は削除。`openDelay` / `closeDelay` の意味は変わらない。

- eda8789: 複数行のとき、`Alert` と `Toast` のアイコンが 1 行目に揃うようになった。

  どちらも `.root` が「1 行目に揃える」と宣言しているのに、アイコン側の `align-self: center` がそれを打ち消しており、**内容が伸びるほどアイコンが下へ落ちていた**（Alert: 塊 68px で 24px ずれ / Toast: 塊 100px で 43px ずれ）。

  あわせて `CodeBlock` / `Terminal` / `Code` で `hyphens: manual` を指定し、コードが単語の途中でハイフン分割されないようにした（en / pt で `hyphens: auto` を継承していた）。散文側の設定は変えていない。

- eda8789: - `LoadingOverlay` の `loaderSize="xl"` が `lg` に潰れていたのを修正（内部の対応表が `xl` を `lg` に落としていた）
  - `ErrorBoundary` の既定フォールバックが生の色（`rgba(0, 0, 0, 0.05)`）を直書きしていたのをサーフェストークンへ。固定の黒 5% だったため dark テーマで意図どおり沈まなかった

## 0.16.0

### Minor Changes

- ac26732: Attribution the package should have carried from the first release, plus the
  icon and animation fixes that came out of establishing it.

  **Read this part first: the icons look different**

  The icon set is largely derived from Feather (MIT) and Lucide (ISC). Nothing
  in the published package said so — there was no `NOTICE`, no mention in the
  README, and no dependency to point at. **This release adds `NOTICE` and ships
  it in the tarball**, which is what both licences ask for.

  Establishing that meant matching every shipped icon against its possible
  source by path data rather than by name, and once that was done, a number of
  icons were moved onto the upstream shape they were already almost identical
  to. **If you have visual snapshots, they will need updating.** What changed:

  - **12 icons were replaced with the upstream original** they differed from by
    a few coordinates: `phone`, `home`, `menu`, `document`, `thumb-down`,
    `paperclip`, `columns`, `repeat`, `maximize`, `project`, `send`, `settings`.
    The difference was never a design decision, and an exact match is something
    the notice can actually describe.
  - **`align-justify` is now four lines, not three.** It was a byte-for-byte copy
    of `menu` — the name said "justified text", the shape said "hamburger". It is
    used for list and inline-diff toggles, where rows of text is the right idea.
    `MenuIcon` keeps the hamburger.
  - **`square` is now an outline, not a filled block**, and moved out of the
    filled group in the docs. The set is line art at `stroke-width: 2`; `circle`,
    `play` and `pause` remain filled on purpose (a media transport reads as
    solid), but a plain square had no such reason.
  - **`skip-forward` now points forward.** It was shipped as a copy of
    `skip-back` with only the triangles flipped, so the arc still wound
    backwards. There is now a check that every mirrored pair actually mirrors.
  - **`pdf` and `grid` were redrawn** — `pdf` to the same stroke width as the
    rest, `grid` to a shape that is not Feather's `grid`.

  **New icons**: `alert-triangle`, `arrow-up`, `arrow-down`, `arrow-left`,
  `arrow-right`, `bold`, `italic`, `underline`, `strikethrough`, `link`,
  `unlink`, `list`, `list-ordered`, `eraser`. Most were previously drawn inline
  inside `RichTextEditor`, where nothing could see or reuse them.

  **`CloseSmallIcon` is deprecated.** It was identical to `CloseIcon` at every
  size the library uses, and the components that were supposed to distinguish
  them did not. It still exports the same glyph; it will be removed in the next
  major. `Terminal`, `Dashboard`, `Gallery` and `Popover` now use `CloseIcon`.

  **Two things that were carrying meaning in colour or in text**

  - **`warning` and `danger` now use different glyphs.** Both were a circle with
    an exclamation mark, separated only by colour — so in greyscale, in mono
    print, or for someone with a colour vision deficiency, they were the same
    state. `warning` is now a triangle. Affects anything built on the shared
    feedback icon: `Alert`, `Toast`, `Notification`, `Result` and friends.
  - **`Stats.Trend` draws an icon instead of the characters `↑ ↓ →`.** Typed
    arrows change shape and optical weight with the font and never matched the
    rest of the set. **The DOM changed**: the trend span now contains an `<svg>`
    and is `aria-hidden`, where it used to contain a text node. If you assert on
    its text content, that assertion will fail.

  **Enter animations now actually animate**

  `Transition` was applying its `enterTo` classes for the whole of the enter
  phase, so the browser had no before-change style to interpolate from and every
  entrance was instant. `Drawer` and anything else built on `Transition` snapped
  into place; `BottomSheet` appeared to work only because it carried its own
  `@keyframes` alongside. **Overlays that appeared instantly will now slide and
  fade in.** If you disable animations in tests, keep doing so; if you did not
  need to before, you may now.

  `BottomSheet` also no longer jumps sideways just after opening. On viewports
  at `sm` and up it was centred with `left: 50%` plus a transform, which the
  slide transform then overwrote for one frame — measured at 224px of lateral
  travel. It is centred with auto margins now.

  **Components that are narrow because their container is narrow**

  `CodeBlock` and `ChatUI` decided how to wrap from the **viewport** width, so
  inside a device-width frame, a split pane or a preview panel — narrow element,
  wide window — the narrow-width handling never applied. `CodeBlock` measured
  216px wide with 270px of content hidden in a scroll. Both now use container
  queries against their own width. `CodeBlock` also takes `--wim-width-sm` as a
  floor so it cannot collapse.

  **`TabBar`**

  `fixed` still defaults to `true` and still pins to the viewport — that is
  correct for the phone-shaped screens it is for, and `AppShell.withNavbar`
  reserves room for it. It is now documented that the pin leaves any container
  you put it in, which nothing warns you about, because `position: fixed` does
  not widen the document and so no overflow check ever notices. Pass
  `fixed={false}` for a bar that belongs to a container.

  Items are also taller (the previous padding was tight enough that labels
  crowded the top edge), the bar uses `min-height` rather than a fixed height so
  it grows with its content, and the width cap is now its own token,
  `--wim-tab-nav-max-width`, instead of borrowing the one meant for status
  description text.

  **`Lightbox.Trigger` has an accessible name that does not depend on loading**

  Its name came only from the `alt` of the nested image — but `Image` does not
  render an `<img>` until it intersects the viewport, so before that the trigger
  was a button with no name at all. The name now resolves from data: your
  `aria-label` / `aria-labelledby`, then the new `alt` prop, then the gallery
  item's `alt`, then a generic "Open image". **Note that an `aria-label` beats
  child text**, so if you put your own text inside the trigger, pass
  `aria-label` explicitly.

  **Bare `<code>`, `<kbd>`, `<samp>` and `<pre>`**

  These fell through to the UA stylesheet's generic `monospace` keyword, which
  browsers render at their own default size — measured at 13px against 16px body
  text, and in a different typeface from every `Code` component on the same
  page. They now take the library's mono token and `font-size: 1em`. This is in
  `@layer base`, so it does not touch any component's own styling.

  **Provenance is checked, not asserted**

  `npm run check:icons:provenance` matches every shipped icon against Feather,
  Lucide, Heroicons, Bootstrap Icons and Tabler and fails if an icon is added or
  changed so that `NOTICE` no longer describes it — including SVG written inline
  inside a component, which is how four Feather icons had been sitting in
  `RichTextEditor` unattributed. The six icons that match nothing were checked
  once against the whole of Iconify (236 sets, 328,420 icons) as well.

## 0.15.0

### Minor Changes

- 17f1f4b: `ChatMessage`'s actions are now visible without hovering.

  **What changes**: `actionsVisible` defaults to `true` instead of `false`. If you
  pass `actions` to a `ChatMessage`, those controls are now drawn at full opacity
  from the start on pointer devices, not revealed on hover. Touch devices already
  behaved this way and are unaffected.

  **Why**: hover-reveal does not hide a control, it hides the fact that the control
  exists. Someone reading a reply with a mouse has no way to learn that they can
  rate it until they happen to point at it, and the tooltips added alongside do not
  help — they wait for the same hover, so they only reach people who already found
  the buttons.

  **If you want the old behaviour**, pass `actionsVisible={false}`. That still
  reveals on hover and on `:focus-within`, and still shows the actions
  unconditionally on touch (`@media (hover: none)`), because `opacity: 0` does not
  disable a control — a hidden thumbs-down remains tappable.

  Storybook's `IconGallery` blocks in the icon documentation also render correctly
  in dark mode now; they were drawing white icons on a white specimen tile.

## 0.14.0

### Minor Changes

- 1e0a4a5: Eight fixes that mostly show up as things no longer collapsing, plus one bundle
  that got bigger on purpose.

  **Read this part first: what looks different, and what to check**

  - **Components no longer shrink below a readable width.** Placed side by side in
    a flex row, form fields, tables, grids and navigation used to collapse to a
    sliver — measured at 24px, and 0px for `Gallery` and `Dashboard`, with text
    wrapping one character per line. `MarkdownRenderer` went from 1160px tall to
    6950px. They now stop at `--wim-width-sm` (180px). **If you place any of these
    in a container narrower than 180px, it will now overflow rather than shrink.**
    Affected: `InputBase`, `Textarea`, `Select`, `RichTextEditor`, `OtpInput`,
    `Transfer`, `Label`, `Code`, `Menu`, `MarkdownRenderer`, `Tabs`, `Stepper`,
    `Pagination`, `Gallery`, `Grid`, `SimpleGrid`, `BentoGrid`, `Dashboard`,
    `Table`, `DataGrid`, `DescriptionList`, `GanttChart`, `TreeSelect`,
    `DateRangePicker`, `QueryBuilder`, `Banner`, `ThreadList`, `ThoughtProcess`,
    `ChatUI`.

  - **`AppShell`'s composition API produces a different DOM.** Passing
    `AppShell.Header`, `.Sidebar` or `.Main` as children used to place all of them
    inside an implicit `<main>`, giving you two `<main>` elements nested. Children
    carrying a structural part are now rendered as given. The props API
    (`header={…} sidebar={…}`) is unchanged.

  - **Hover-only controls now appear on touch devices.** `ChatUI`'s message
    actions, `Gallery`'s selection checkbox and `FloatButton`'s description were
    revealed on `:hover`, which never fires on a phone — so they were invisible,
    and `opacity` does not stop a control being tapped. They now show whenever
    there is no hover, and on keyboard focus.

  - **`wimui/ai` grew from 25.6 kB to 45.0 kB gzipped.** The feedback buttons got
    tooltips, which pulls in `@floating-ui/react`. If your app already renders a
    `Dropdown`, `Popover`, `ContextMenu` or `Tooltip` the module is shared and the
    real cost is close to zero; if you import `wimui/ai` and nothing else, this is
    a genuine increase.

  **New**

  - `ChatMessage` takes `actionsVisible` to keep its actions on screen instead of
    waiting for hover — useful on the latest reply. Touch devices show them either
    way.
  - `AIResponseFeedback`'s three buttons carry tooltips whose text matches their
    `aria-label`, so sighted mouse users get what screen readers already had. They
    appear on focus as well as hover.
  - `--wim-drop-shadow-xs`: the same shadow as `--wim-shadow-xs` expressed for
    `filter`, so an element and its pseudo-element fall as one shape.

  **Fixed**

  - The speech bubble's tail no longer shows a seam against the bubble on displays
    with fractional device pixel ratios, which is most Android phones. Two causes:
    the triangle abutted the bubble instead of overlapping it, and the bubble's
    `box-shadow` was drawn across the tail's root.
  - `Select`'s `width` prop works again in narrow layouts — the readable floor is
    now capped by the width you asked for, so `width="xs"` renders at 120px rather
    than being overridden to 180px.

## 0.13.0

### Minor Changes

- aeacad7: `Card` no longer accepts `padding` and `radius` values it never styled. This is
  the only change in this release, on purpose: it is the one that stops
  compiling, and mixing it with anything visual would leave you unable to tell
  which change caused what.

  **What breaks**

  `padding="4xl"`, `padding="5xl"`, `radius="xs"`, `radius="3xl"`, `radius="4xl"`
  and `radius="5xl"` no longer type-check:

  ```
  Type '"5xl"' is not assignable to type '"none" | "sm" | "md" | "lg" | "xl" | "2xl"'.
  ```

  Nothing changes at runtime. Those six values never had a CSS class behind them,
  so a `Card` written with one rendered exactly as if the prop had been omitted —
  `radius="5xl"` gave you the default radius, silently. If your code stops
  compiling, it was already not doing what it said; delete the prop or pick a
  value from the union the error prints.

  There is no `--wim-radius-xs`, `-3xl`, `-4xl` or `-5xl` token, so those four
  were never going to mean anything without inventing a new radius scale first.

  **Why it will not come back**

  The prop types are now derived from the same list the component checks at
  runtime, and a test reads `card.module.scss` off disk and fails if that list
  stops matching the stylesheet. Adding a size to the union without adding the
  class is now a failing test rather than a value that quietly does nothing.

  The development-time warning stays. Types only exist at compile time, so
  JavaScript consumers and anyone reaching for `as any` can still pass a value
  with no styles, and they still get told why nothing happened.

## 0.12.0

### Minor Changes

- 0cd93f1: Four contrast fixes you will see in dark mode, and the documentation now has to
  compile before it ships.

  **What looks different**

  - **Notification badges on `TabBar` and `FloatButton` take their text colour
    from the surface they sit on.** They painted a `danger` background and then
    asked `--wim-color-text-on-primary` for the text. In light both happen to be
    white, so it looked correct; in dark, `danger` is `#fb7482` and white on it
    measures 2.65:1. The text is now `--wim-color-text-on-danger`, which inverts
    to black in dark.

  - **`Timeline` dot glyphs use text-weight intent colours.** `.primary` already
    used `--wim-color-text-accent`; the other three used the fill colours, which
    do not adapt to the theme. Measured: `secondary` 2.03:1 in light, `success`
    2.48:1 and `danger` 4.36:1 in dark. The dot borders keep the fill colours — an
    outline is not a surface.

  - **Links inside `.wim-docs-container` are `--wim-color-text-accent`.**
    `--wim-color-primary` is `#055d87` in both themes, so it never moved with the
    dark surface underneath it: 2.11:1.

  **For agents reading `llms.txt`**

  - **Three recipes did not compile.** They indexed a literal-keyed intent map
    with a `string`, which is a `TS7053` error under `noImplicitAny` — at the
    exact line the recipe exists to demonstrate. The row data is now `as const`.
    The generator claimed these were verified against the real API by hand; that
    claim is now checked by `tsc` over every example in the READMEs and both
    `llms` files.

  - **`llms.txt` has a "Not in scope" section.** Parallax scrolling, text scramble
    and spring physics are absent by decision, not by omission, and an agent
    reading a catalogue cannot tell those apart — so it builds them by hand. Each
    entry carries the reason and the supported alternative (`ScrollProgress`,
    `StreamingText`, `--wim-easing-spring`).

  Nothing about the public API changes, and no CSS custom property was added,
  renamed or removed.

## 0.11.0

### Minor Changes

- 2173663: Two new components, four new props and tokens, and a handful of changes you will
  see without going looking for them.

  **Read this part first: what breaks, and what looks different**

  - **`Progress` and `ProgressRing` now require an accessible name.** `<Progress
value={40} />` no longer type-checks; pass one of `label`, `aria-label` or
    `aria-labelledby`. Nothing changes at runtime. The type now refuses what axe
    was already reporting as a `serious` violation — a progressbar with no name —
    which the docs told you to avoid but the API happily let you write. This is
    the only breaking change.

  - **`subtle` badges, tags and chips have a border.** They were a translucent
    fill with no edge, so on any surface close to their own tint they read as a
    smudge rather than a shape. The border is `--wim-color-border-secondary` where
    the intent has a `subtle` pair, and otherwise the intent colour at 30%. To get
    the old look back, set `border: none` on the element.

  - **`Alert`, `Calendar` and `TreeView` no longer cast a shadow.** `DESIGN.md`
    reserves shadows for things that sit _above_ the page; these sit _in_ it, and
    now separate by fill and outline like every other in-page surface.
    `Notification` keeps its shadow — it moved to the toast container, which is
    the thing that actually floats.

  - **Hairlines follow whatever is behind them.** `--wim-color-border-secondary`
    changes from an opaque grey to black at 10%. The opaque value had become the
    page colour in 0.10.0, so dividers in `DescriptionList`, `ErrorBoundary` and
    `KeyboardShortcuts` vanished whenever those sat directly on the page. On a
    white card it looks the same as it did.

  - **Monospace now reaches the elements inside it.** Setting a mono family on a
    container used to stop at `code`, `pre`, `kbd` and `samp`, because the UA
    stylesheet gives each of them their own `monospace` and that beat inheritance.
    Those four now inherit wherever the library sets a mono family.

  **New**

  - **`ProgressRing`** — the circular case `Progress` could not cover. Deliberately
    the same prop vocabulary as `Progress` (`value` / `max` / `intent` / `size` /
    `label` / `showValue` / `indeterminate`), a separate component because the
    linear and circular DOM have nothing in common.

  - **`SplitButton`** — a default action with its own menu beside it. `toggleLabel`
    is required, because the toggle half draws only an arrow and would otherwise
    ship as a nameless button. The two halves share `variant`, `intent` and `size`
    by design: let them diverge and they stop reading as one control.

  - **`Text` `lineClamp`** — stop after N lines. Multi-line truncation previously
    meant `Spoiler`, which always draws an expand toggle. `truncate` still wins if
    you set both.

  - **`Result` `iconSurface`** — sits the icon on a tinted disc. Off by default,
    and it does not change the component's outer size.

  - **Four tokens**: `--wim-color-info-subtle`, `--wim-color-success-subtle`,
    `--wim-color-warning-subtle` and `--wim-color-neutral-subtle`. `primary` and
    `danger` already had theirs, so screens reaching for a soft `info` or
    `success` fill were mixing colours by hand.

  **Fixed**

  - **`Tabs` and `TabNavigation` sized their indicator against the wrong font.**
    The slider takes its width from the active item, but the `ResizeObserver`
    watched the container — which is `width: 100%` and therefore never resizes
    when the web font swaps in and the item underneath it grows. The slider kept
    whatever it measured against the fallback face. It was consistently wrong
    rather than intermittently wrong, which is why screenshots never caught it.

  - **`PullToRefresh` no longer updates state after it has been unmounted.** When
    `onRefresh` resolved it started a 50ms timer to settle back to idle, and never
    cancelled it. Unmount inside that window — navigate away while the spinner is
    showing — and the timer still fired.

## 0.10.0

### Minor Changes

- d828101: The page gets a surface of its own. `DESIGN.md` asks components to separate
  surfaces by fill and to keep shadows for things you can operate, but in the light
  theme there was nothing to separate them with: every surface you could put on the
  page landed within 1.1–1.2:1 of it, so a card's outline was in practice being
  carried by its shadow.

  **Read this part first: things that look different**

  - **The page is darker.** `--wim-color-surface-app` moves from `#f5f5f5` to
    `#e5e5e5`, so a white card now reads 1.26:1 against it instead of 1.09:1.
    `Alert`, `Card` and friends separate from the background on fill alone.
  - **The step inside a card moved up, not down.** `--wim-color-surface-variant`
    goes from `#e5e5e5` to `#f5f5f5`. It has to, or it would be the page colour.
  - **`neutral` badges, tags and chips are a distinctly darker grey.** They used to
    borrow the disabled colour (`#e5e5e5`); they now have their own token,
    `--wim-color-neutral-fill` (`#b6b6b6`), which is the one value that stays
    visible on the page, on white and on `surface-subtle`.
  - **Disabled controls are slightly lighter** — `--wim-color-disabled` goes from
    `#e5e5e5` to `#f5f5f5`. It could not stay where it was, because that is now
    exactly the page colour and a disabled input sitting outside a card vanished
    into it.
  - **Muted and accent text are a step darker.** `--wim-color-text-tertiary`
    (`#646464` → `#4f4f4f`) and `--wim-color-text-accent` (`#055d87` → `#04436e`).
    Both were failing WCAG AA once the page darkened underneath the translucent
    tints they sit on — `primary`+`subtle` badges were at 4.38:1. `text-accent` now
    follows the same rule its peers already did: `text-danger`, `text-success` and
    `text-warning` are each a step darker than the fill they name.

  **The dark theme is untouched.** It already separated its surfaces (1.85:1) and
  overrides every one of these tokens itself.

  **If you want the previous look**, set the tokens back:

  ```css
  :root {
    --wim-color-surface-app: #f5f5f5;
    --wim-color-surface-variant: #e5e5e5;
    --wim-color-disabled: #e5e5e5;
    --wim-color-neutral-fill: #e5e5e5;
    --wim-color-text-tertiary: #646464;
    --wim-color-text-accent: #055d87;
  }
  ```

  Note that restoring `surface-app` alone brings back the flat page; restoring
  `disabled` and `neutral-fill` to `#e5e5e5` on top of the new page colour will
  make disabled controls and neutral indicators disappear into it.

  `--wim-color-border-secondary` and `--wim-color-scrollbar-track` deliberately
  still sit at `#e5e5e5`. Against the old page they were already at 1.16:1 — close
  to invisible — and this release takes that to 1.00:1 where they are drawn
  directly on the background. Borders inside cards are unaffected.

- d828101: Two icons the set was missing: `menu` (three equal-length bars) and `grid`
  (a 3×3 arrangement). Both are exported from `wimui/icon` like the rest.

  Components that answer to more than one name now say so in `llms.txt`, starting
  with `Dropdown`, `HamburgerMenu` and `BentoGrid` — an agent or a reader arriving
  with "overflow menu", "kebab menu" or "waffle menu" in hand can find the
  component that actually implements it. The aliases are drawn from vocabulary in
  use elsewhere (Apple HIG, Material, ARIA APG), not invented.

### Patch Changes

- d828101: `Stats.Trend` is legible on its own. It used to tint its text with the trend
  colour and leave the background alone, which put coloured text on the card's
  surface at a contrast you had to squint at. It now paints a filled chip and puts
  the surface colour on the text, so the direction reads at a glance instead of
  depending on how the tint landed.

  `EmptyState`'s `+` is the size the rest of the set is — it was hardcoding a 48px
  inline size rather than taking it from the icon scale.

## 0.9.0

### Minor Changes

- 3c7eff0: The monospace token becomes real. `--wim-font-family-mono` has always named
  `"Noto Sans Mono"` first, but five separate defects meant the token never
  reached the text it was supposed to style — so code in this library rendered in
  whatever monospace face the reader's OS happened to pick.

  **Read this part first: things that look different**

  - **`Code` follows the token now.** It used to hardcode its own stack
    (`ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, "Liberation Mono",
"Courier New"`), which does not include Noto Sans Mono and disagreed with
    every other code component. If you have not loaded a web font, the practical
    effect is that the head and tail of the stack change: `ui-monospace` no longer
    wins on macOS (so SF Mono gives way to Monaco/Menlo), `Cascadia Code` is now
    consulted before `Consolas` on Windows, and `Liberation Mono` / `Courier New`
    are no longer named on Linux.
  - **`CodeBlock`, and `ErrorBoundary`'s stack trace, follow it too.** Both styled
    their outer element with the token, but the element actually holding the text
    is an inner `<code>` — and the UA stylesheet's `code { font-family: monospace }`
    keeps a parent's family from reaching a child whenever the author declares
    none. So the bodies were painting the generic face while the computed style on
    the wrapper said `"Noto Sans Mono"`. They inherit now.
  - **`ErrorBoundary` read the wrong custom property** — `var(--font-family-mono)`,
    missing the `wim-` prefix — so its details panel never consulted the token at
    all.

  The upshot: inline `Code`, `CodeBlock`, `Markdown`, `Terminal`, `JsonViewer` and
  the rest now agree on one family instead of two, and overriding
  `--wim-font-family-mono` actually changes all of them.

  **If you want the previous rendering**, set the token to the old stack:

  ```css
  :root {
    --wim-font-family-mono:
      ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, "Liberation Mono",
      "Courier New", monospace;
  }
  ```

  **Fonts are still not bundled**, and `styles.css` still requests none. That is
  deliberate, and the READMEs now say so out loud: each typography token names a
  preferred family and then falls back to system faces, so omitting the fonts is a
  supported choice. If you want the documentation site's exact rendering, the
  Fonts section shows the `@fontsource` opt-in — `npm i @fontsource/noto-sans
@fontsource/noto-sans-mono`, then import the weights you need before
  `wimui/styles.css`. The same fact is in `llms.txt` so agents stop inventing a
  `wimui/fonts.css` that has never existed.

## 0.8.0

### Minor Changes

- 591a637: Four fixes that came out of taking the workarounds back out of the second T32
  screen. The screen had four of them; every one pointed at something the library
  should have handled.

  **Read this part first: things that look different**

  - `SegmentedControl` no longer truncates its options. It used to clip them to
    equal columns and add an ellipsis, so `A cada duas semanas` showed as
    `A cada d…` at 390px — and the English default was clipped too, at 768px, in
    the shipped 0.7.0. Truncating is the wrong trade for this control: you pick a
    segment by reading all of them, so a label you cannot read is not an option
    you can choose. Segments now keep their content width when space runs short
    and the track scrolls horizontally instead, with the last segment cut at the
    edge to show there is more. **Equal width is unchanged whenever the options
    fit** — every existing story measures the same at 1280px, including the two
    that broke the last time this was touched (`QueryBuilder`, `Token/Density`)
    and `with-icons` at 101.6px × 3. No new prop, no extra element.
  - `<Legend label="…" />` now renders at the same weight as `<Legend>…</Legend>`.
    The two paths disagreed — 700 through children, 500 through `label`, because
    the shared field-label style forced medium. Legends are section titles, so
    both are bold now. Other field labels (`Input`, `NumberInput`,
    `CounterTextarea`) are untouched at 500.

  **Legend accepts children on their own**

  `label` is now optional. It was required, which made the component's own
  documented usage — `<Legend>Group title</Legend>` — fail to typecheck, even
  though the stories rendered exactly that. Passing children only also drops the
  wrapper the label slot needs, so the legend can hold a heading directly:
  `<legend><h2>…</h2></legend>` is valid HTML, while a heading inside the label
  slot lands in a `<span>`, which is not.

  `requiredLabel` and `optionalLabel` now reach the badge. They were accepted by
  the type and then dropped, so the badge kept its default wording and the value
  leaked into the markup as `<legend requiredlabel="…">`.

  **Fieldset**

  `variant="plain"` now also clears the legend's inline padding. That padding
  exists to cut a notch in the frame; with no frame it only pushed the section
  heading 4.8px to the right of the fields it labels.

## 0.7.0

### Minor Changes

- e76c4db: The release where defaults change. Everything here came out of building a
  multi-step form with the library — a wholesale trade application — and then
  fixing what that screen ran into.

  **Read this part first: things that look different**

  - The required marker was a filled `danger` badge. On a form where most fields
    are required, that painted the page in error colour before anyone had done
    anything wrong, in the same colour the real errors use — so the real ones
    stopped standing out. It is now `subtle`. The word and the intent are
    unchanged, only the fill: 5.97:1 in light and 6.33:1 in dark, measured after
    compositing, both clear of AA.
  - `Alert`'s title is no longer a heading. It was an `h4`, so an alert under an
    `h2` skipped `h3` and failed `heading-order`. An alert is a notice, not a
    section of the document. The default is now `div`, and `titleTag` accepts
    `div`, `p`, `strong` and `span` alongside the headings. Nothing moves: the
    title's size, weight, line-height and box are identical either way.
  - Inline `<Code>` is no longer red. It took `--wim-color-text-danger`, so a lot
    number in a table or a reference number on a success screen came out looking
    like a failure. It now uses `text-primary`, like the block variant. It also
    no longer breaks mid-token — `KR-2026-0143` used to go vertical in a narrow
    column.
  - `Icon color="secondary"` was the only Icon colour resolving to a fill token,
    and on the light canvas it measured 1.86:1 — under the 3:1 that WCAG 1.4.11
    asks of a meaningful graphic. It now resolves to `text-secondary`, matching
    what `Text` means by the same word. `Result`'s large status glyph and
    `Image`'s fallback move to `tertiary`, which stays quiet at 5.43:1.

  **New**

  - `Text` takes `nowrap` and `truncate`. A short value like `1.2 MB` split
    across two lines in a narrow column and inline styles were the only way out.
  - `Fieldset` takes `variant="plain"`, which keeps the grouping and its
    `<legend>` and drops the frame — a framed fieldset inside a `Card` draws a
    box inside a box, and the alternative was losing the grouping entirely.
  - `Input` and `NumberInput` take `suffix`, for units like `kg`, `%` or `円`.
    It sits in the flow rather than floating over the field, so a long number
    never slides underneath it, and it is announced with the field.
  - `FileUpload` and `Dropzone` take `value: string[]`. Neither could be told
    that a file already existed, so a field holding last week's upload said
    "no file selected" indefinitely and the application had to draw the list
    itself.

  **Fixed**

  - `SegmentedControl` shrinks instead of pushing the page sideways. Its tracks
    could not go below their content, so the ellipsis it already had never
    fired: at 320px the control stayed 367px wide and the page picked up 79px of
    horizontal scroll. Label length is decided by translation, so fitting in
    English proved nothing.
  - `OtpInput`'s `digitAriaLabel` receives a 1-based position. It always did;
    nothing said so, and reading it as an index produced "Digit 2" on the first
    box.
  - `Card` warns in development when given a `padding` or `radius` value that
    type-checks but has no styles behind it. Narrowing those types is a breaking
    change and waits for the release that does those.

## 0.6.1

### Patch Changes

- 3f54363: Three defects 0.6.0 shipped, found by building the second screen with it — a
  multi-step wholesale application form.

  **Accessibility**

  - `FileUpload required` put `aria-required="true"` on its trigger. The trigger is a
    `role="button"`, and that role does not permit the attribute, so axe reported a
    critical `aria-allowed-attr` violation on every required upload in the library.
    The requirement is carried by the field's description instead.

  **Correctness**

  - `OtpInput` ignored the value it was mounted with. Its derived-state sync seeded the
    previous value from the current one, so the first render always compared equal and
    the sync never ran — `<OtpInput value="418203" />` drew six empty boxes. Re-showing
    a saved code, or remounting the step that holds one, dropped it silently.
  - `Alert`, `Banner`, `Notification`, `Snackbar`, `Toast` and `Result` drew the same
    filled circle for every intent but success. `danger`, `warning` and `info` all fell
    through to it, leaving colour alone to carry the intent — while `alert-circle` and
    `info-circle` sat unused in the icon set, and the docs claimed each intent had an
    icon of its own. They now do. `warning` shares `danger`'s glyph, since the set has
    no triangle, and colour still separates the two.

  The icon change is visible: anything showing a `danger`, `warning` or `info` feedback
  component gets a different glyph in the same position and colour.

## 0.6.0

### Minor Changes

- 1785eb1: Fixes the library found by building a real screen with it — an admin table with bulk
  selection, inline editing and row menus — and two defaults that screen showed to be wrong.

  **Accessibility**

  - `Button variant="outline"` and `variant="ghost"` took their text colour from the fill
    tokens, which the design guide reserves for fills. In dark theme `intent="success"` read
    at 2.48:1 and `intent="danger"` at 4.35:1, both under the WCAG AA floor. They now use the
    `text-*` roles: 8.07:1 and 6.06:1. Borders keep the intent colour.
  - `DataGrid` printed its pager in English regardless of locale (`Displaying 8 of 34 records`,
    `(3 row(s) selected)`, `Loading more...`). Eight screen-reader labels were hardcoded too —
    `Tag`'s close button, `Kanban`'s board and card-move controls, `Calendar`'s grid and month
    arrows, `ChatUI`'s attach button, and the alt text on `Audio` cover art and `ImageCropper`.
  - `InlineEdit`'s trigger could not be named. `aria-label` landed on the wrapper, so a screen
    reader announced only the value — "A-14, button". It now reaches the trigger and the input.

  **Narrow screens**

  - `Container` had no gutter at all, so any viewport narrower than its max-width pressed the
    content against the edge. It now carries a 16px `padding-inline`. **Layouts using
    `Container` will shift by 16px per side.**
  - The card layout below the breakpoint was half-finished: the grid stayed a framed white
    panel behind the cards, the selection cell kept its desktop 60px column and sticky borders,
    rows holding a control stood taller than rows holding text, cards had no top corners
    (`border-collapse: collapse` never paints a row's radius), and the inner padding came from
    the table's compact density. All fixed.
  - Cards now start under 576px rather than 768px, so tablets keep the table. `mobileCard="md"`
    restores the old threshold.
  - A `<code>` in a table cell no longer breaks one character per line.
  - `Toolbar.Group` can wrap; a group of buttons no longer forces the page to scroll sideways.

  **Overlays**

  - `Dropdown` menus render through a portal. Opening a row menu inside a `DataGrid` used to
    extend the grid's scroll area, and inside a card it was clipped away entirely. Menus also
    gain `flip` and `shift`, so one near a viewport edge stays on screen.

  **New**

  - `DataGrid`'s `loading` accepts `"blocking"` (what `true` has always meant) or `"refresh"`,
    which announces `aria-busy` while leaving the rows readable and usable. `refresh`
    deliberately does not dim: fading drops secondary text below AA.
  - `EmptyState` icons default to a muted colour instead of full-strength text black.

## 0.5.3

### Patch Changes

- 4ac5797: Patch release after 0.5.2. `Card` now honours `padding="xs"` and `radius="xl"` / `"2xl"` — the prop types already accepted them but no CSS class existed, so they silently did nothing. This is additive: values that previously had no effect now apply `--wim-spacing-sm`, `--wim-radius-xl` and `--wim-radius-2xl` respectively. Heads-up for the next minor: the remaining values with no matching token (`Card` `radius="xs" | "3xl" | "4xl" | "5xl"` and `padding="4xl" | "5xl"`) will be narrowed out of the prop types in 0.6.0 rather than implemented, since the radius scale stops at `2xl` and the spacing scale at `5xl` — implementing the padding pair would make two distinct values render identically.

## 0.5.2

### Patch Changes

- caa3770: Patch release after 0.5.1. Card `padding` now works at `xl` / `2xl` / `3xl` — the prop type accepted them but no CSS class existed, so they silently did nothing and call sites had to reach for inline style. Badge / Tag / Chip with `intent="neutral"` and `variant="subtle"` were invisible on light surfaces (the `disabled` token painted at 15% alpha resolves to roughly `#fbfbfb` on white); the token is now painted opaque, so **that combination changes appearance** — light `#e5e5e5` with `#393939` text (8.5:1), dark `#4f4f4f` with `#e5e5e5` (6.5:1). `llms.txt` / `llms-full.txt` regenerated: the published copies had been stale since v0.3.0, listing wrong `FeedbackIntent` defaults and missing props.

## 0.5.1

### Patch Changes

- c44e30e: `ChatUI` の配色を刷新（ライトモード）

  PCCS の淡いトーンで配色し直した。背景を淡い水色（PCCS p18）、受信吹き出しを白、送信吹き出しを淡緑（PCCS lt11）に変更。あわせて、背景が淡青になったことで本文背景の上に載る `.timestamp` が text-tertiary では AA を満たさなくなるため text-secondary に一段濃くした（sender/timestamp とも背景に対して十分なコントラストを確保）。吹き出し内の文字は従来どおり text-primary で高コントラスト。ダークモードは据え置き。

- bfce64b: Patch release after 0.5.0: success fill uses Strong `s12` with white `text-on-success` (solid Button/Badge labels); a11y text-* on PasswordStrength/Icon; Calendar day padding; Title fluid display sizes; InteractiveGraph mobile controls; field/TagInput horizontal padding; Dropzone/InteractiveArea padding stack; Snackbar warning contrast.

## 0.5.0

### Minor Changes

- 7ad0ee3: `BentoGrid` に `rowHeight` prop を追加

  各行の高さ（`grid-auto-rows`）を指定できる `rowHeight` prop を追加（任意の CSS length、既定 `18rem`）。コンパクトな内容のタイルで余白が空きすぎて「ほぼ空パネル」に見えるのを防ぐ。既定は従来どおりのため非破壊。

### Patch Changes

- 7ad0ee3: `DataGrid` の loading 状態の a11y を改善

  `loading` 中はグリッド内容全体を半透明（`opacity`）にしていたが、a11y ツリーには残っていたため、フェードした内容（例: セル内の `Badge`）を支援技術/axe が過渡的に評価し、合成後の低コントラストが color-contrast 違反として検出されていた。root に `aria-busy` を付けて読み込み中を告知し、フェードする内容（テーブル本体・フッター）を `inert` にしてタブ順と a11y ツリーから外す。表示上の変更はない。

- 7ad0ee3: `Chip` / `Tag` / `Badge` の CJK テキストの縦位置を修正

  - `Chip` / `Tag`: `line-height` を `1` に固定し、`token-base` の `line-height: normal` に起因して CJK 字形が下寄りに見える問題を解消（`Badge` と同じ対処）。
  - `Badge`: 固定 `height` を `min-height` に変更し上下 padding を一段増やして、`box-sizing: border-box` で CJK テキストがはみ出すのを防止（dot 表示の `iconOnly` は従来の固定寸法を維持）。

  見た目のみの修正で、公開 API・ラテン文字の表示に変更はない。

- 7ad0ee3: `wimui/rhf` の `zod` peer 範囲を `^3.25.0 || ^4.0.0` に拡大

  `@hookform/resolvers` 自身の zod peer 範囲に合わせ、zod 3 系を含むツリー（`@hookform/resolvers` 5.x が推移的に引く `@typeschema/zod` は zod `^3.23.8` を要求）でも `npm install` が `ERESOLVE` で失敗しないようにする。`wimui` は `@hookform/resolvers/zod` の `zodResolver` を再エクスポートするのみで zod v4 固有 API は未使用。開発・テストは引き続き zod 4 を対象。

## 0.4.0

### Minor Changes

- e4d4042: `Navbar` に `fluid` prop を追加

  - `fluid` を指定すると、内部コンテンツの中央寄せ `max-width`（1200px）コンテナを無効化し、コンテンツを全幅に広げる（`Header` / `Footer` の `fluid` と同じ意味）。
  - 用途: グラス調ヒーローやサイドバー付きレイアウト等で、Navbar の内容幅を full-bleed な下部コンテンツ（main）と揃える。既定は従来どおり 1200px 中央寄せのため、既存の見た目に影響はない（非破壊）。

- 1b8b41b: テーマプリセット（ブランドキット）を追加

  1 つの属性で画面の「形（角丸）とアクセント」を切り替えられるプリセット機構を追加。`styles.css` に重なるレイヤーで、テーマ（light/dark）・密度と直交して合成し、サブツリー単位でも適用できる。

  - **公開 API**: `WimProvider` に `preset` prop を追加。命令型の `setWimPreset` / `getWimPreset`、型 `WimPreset` / `WimPresetName`、カタログ `WIM_PRESETS` を公開。
  - **属性契約**: `data-wim-preset`（`data-theme` / `data-density` と同格）。値は `minimal` / `soft` / `bold`（未指定＝既定）。
  - **内蔵プリセット**: minimal（角丸を詰めた最小限・既定アクセント維持）/ soft（丸みのある形＋periwinkle アクセント）/ bold（中程度の角丸＋赤アクセント）。アクセントはライト/ダーク両テーマで WCAG AA を満たす値のみ採用。
  - `styles.css` に `[data-wim-preset]` レイヤーを同梱（新しい基底トークンは追加せず、role トークンの上書きのみ）。

  非破壊（追加のみ・既定の見た目は不変）。

## 0.3.0

### Minor Changes

- 3882df1: `Header` / `Footer` に `fluid` prop を追加

  - `fluid` を指定すると、内部コンテンツの中央寄せ `max-width`（1200px）コンテナを無効化し、コンテンツを全幅に広げる（`Container` の `fluid` と同じ意味）。
  - 用途: AppShell のサイドバー付きレイアウト等で、ヘッダー/フッターの内容幅を full-bleed な main と揃える。既定は従来どおり 1200px 中央寄せのため、既存の見た目に影響はない（非破壊）。

- eaabe5d: LLM コーディングエージェント向けガイド `llms.txt` / `llms-full.txt` を追加

  - 新しい export を2つ追加: `wimui/llms.txt`（概要・必須セットアップ・import 規約・コンポーネント一覧・コンポジションルール）と `wimui/llms-full.txt`（＋全コンポーネントの Props / 型 / デフォルト）。`dist` に同梱し、GitHub Pages でも公開される。
  - Cursor / Claude Code 等のエージェントが、正しい import パス・`--wim-*` トークン・CSS 契約（`styles.css`）・AI っぽさを避けるコンポジション指針に沿って画面を組めるようにするための機械可読な地図。ランタイム API・既存コンポーネントの挙動には一切変更なし（追加のみ・非破壊）。
  - 生成物は既存の SSOT（`components.json` / docgen / 翻訳 / `DESIGN.md`）から `npm run llms:build` で自動生成される。

## 0.2.0

### Minor Changes

- 3868a20: Navbar / Sidebar のレイアウト崩れを修正し、未定義だった `--wim-height-xl` トークンを追加

  - `--wim-height-xl`（comfortable 64px / compact 56px）を新規定義。Navbar のバー高さ・Sidebar の折りたたみ幅がこの未定義トークンを参照しており、height/width が auto に潰れる不具合を修正（Navbar のボタンが天地に密着、Sidebar collapsed のラベルが縦潰れ）。
  - Sidebar collapsed のアイコンを中央揃え＋ラベル非表示にし、ホバー領域の上下パディングを左右と揃えた。

## 0.1.0

### Minor Changes

- f36f5f0: Initial public release
