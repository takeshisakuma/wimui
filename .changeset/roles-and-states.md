---
"wimui": patch
---

役割と状態の食い違いを直しました。

- `Chip`: `onClick` と `onDelete` を両方渡したとき、ボタンの中にボタンを描いていたのを、並んだ 2 つのボタンにしました。このとき、`className`・`data-*`・`ref` はチップ全体の `span` に、`aria-*` と `tabIndex` は押すほうのボタンに付きます。`ref` でフォーカスを当てているときは、書き換えが要ります
- `TreeSelect`: 開くのは dialog なので、`aria-haspopup` を `"tree"` から `"dialog"` にしました
- `SpeedDial`: 開くのは menu ではないので、`aria-haspopup` を外しました
- `Chip`・`FloatButton`・`InteractiveArea`・`AILabel`・`SplitButton`: 渡した `aria-disabled` が、無効の見た目に出るようになりました。`SplitButton` では 2 つのボタンの両方に付き、メニューは開きません。`AILabel` の説明も開きません。`Dropdown` は、引き金が `aria-disabled` のあいだ開かなくなりました
- `JsonViewer`: 開閉のボタンの名前にデータの中の場所を入れ（「items[0]: { ... }」）、開いているかどうかを `aria-expanded` で伝えるようにしました
- `Dialog`: `className` は以前から効果が無いので、非推奨にしました。`Dialog.Content` に渡してください
