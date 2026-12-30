---
"wimui": patch
---

フォームの中に置いた部品のボタンが、フォームを送信していたのを直した。`HoverCard` が開かない場合があったのも直した。

- `Pagination`（前へ・次へ）と `Carousel`（前後のボタン・点）: フォームの中で押すと、フォームが送信されていた。`BottomSheetTrigger`・`Lightbox`・`CommandPalette` の、`type` を省いていたボタンも同じように直した。
- `HoverCardTrigger`: `asChild` の子が自分の `ref` を持つと、面が開かなかった。
