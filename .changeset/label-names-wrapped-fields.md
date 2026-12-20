---
"wimui": patch
---

`Label` で囲んだ欄の、読み上げの名前を見出しの文字にそろえた。

- `Select`・`MultiSelect`・`Cascader`・`Slider`・`Rating`・`PhoneInput`（電話番号の欄）は、`Label` で囲んでも名前が空だった。`TreeSelect` と `TagInput` は、見出しではなく部品の既定の文字が名前になっていた。
- `Input` の `suffix`・`ColorInput`・`CreditCardInput`・`CounterTextarea`・`Combobox` は、単位・文字数・「該当なし」などが名前に混ざっていた。単位とカードのブランドは、今までどおり説明として読まれる。
- 欄に `label`・`aria-label`・`aria-labelledby` を渡しているときは、今までどおりその名前を使う。`Label` に `htmlFor` を渡しているときも変わらない。

テストで、混ざった名前（例: `"Weight kg"`）で欄を探しているときは、見出しの文字だけに直す必要がある。
