---
"wimui": patch
---

全部品のスタイルの通読で見つけた不具合を直した。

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
