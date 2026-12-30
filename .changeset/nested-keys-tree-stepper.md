---
"wimui": patch
---

部品の中に置いた入力欄・ボタン・リンクのキーを、外側の部品が奪わないようにした（0.96.1 の続き）。

- `TreeView`: `label` に置いた入力欄で、矢印・Home・End を押すと、文字の間を動かず、別の項目へ移っていた。
- `TreeDiagram`: `renderNode` に置いた入力欄で、矢印・Home・End・Enter・空白が効かなかった。中のボタンで Enter を押すと、ボタンではなくノードが選ばれていた。
- `Stepper`: `title` や `description` に置いたリンクで Enter を押すと、リンクが開かず、段が切り替わっていた。
