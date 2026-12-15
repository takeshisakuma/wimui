---
"wimui": patch
---

`Chip`（と、それを使う `MultiSelect`）・`JsonViewer`・`QueryBuilder`・`ThreadList`: 並んだ項目ごとの削除ボタンの名前に、何を消すかを入れた。以前はどの項目でも同じ名前（「Delete」「Delete item」「Remove」「Delete conversation」）で、読み上げではどの項目を消すボタンか区別できなかった。`Chip` は中身（「Delete Design」・ja「Design を削除」）、`ThreadList` は会話の題、`QueryBuilder` のルールはフィールドの表示名、`JsonViewer` は行のパス（「Delete items[0].id」）を名前に入れる。中身やフィールド名が文字でないときは「Delete」になる。上書きの `deleteAriaLabel`・`labels.delete`・`labels.removeRuleAriaLabel` を渡したときは、これまでどおりその文字をすべてのボタンに使う。ボタンを `"Delete item"` や `"Remove"` の名前で引いているテストは、新しい名前に合わせる。
