---
"wimui": patch
---

あとから変えた prop が効かない・画像の順番が逆になる・通知が 2 回届く、の 3 つを直した。

- `Pagination` の `pageSize` と `Video` の `fit`: 最初の値だけを使っていて、あとから変えても表示が変わらなかった。画面で選び直した値は、これまでどおり残る。
- `RichTextEditor`: 画像を何枚かまとめてドロップすると、逆の順番で入っていた。アップロード中に文字を打つと、落とした場所からずれるのも直した。
- `JsonViewer` の `onChange`、`TreeView` の `onSelectedChange`（複数選択）と `onCheckedChange`: React の StrictMode で、1 回の操作に 2 回呼ばれていた。
