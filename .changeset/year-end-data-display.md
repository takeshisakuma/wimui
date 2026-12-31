---
"wimui": patch
---

data-display の通読で見つけた不具合を直した。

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
