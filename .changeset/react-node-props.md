---
"wimui": patch
---

`EmptyState` と `BentoGrid.Item` の `title`、`Badge`・`Chip`・`Tag` の `content` に、要素を渡せるようにした。説明では要素も渡せることになっているのに、文字列以外を渡すと型エラーになっていた。変わるのは型だけで、動きは変わらない。
