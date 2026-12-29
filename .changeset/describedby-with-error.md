---
"wimui": patch
---

入力の部品に `aria-describedby` と `error` を両方渡すと、片方が欄に結び付かなかったのを直した。両方が、説明・エラー文の順で結び付く。

- エラー文が落ちていた: `Input`・`Textarea`・`NumberInput`・`Combobox`・`DatePicker`・`TimePicker`・`ColorPicker`・`Mentions`・`Rating`・`SmartSearchInput`
- `aria-describedby` が落ちていた: `Select`・`MultiSelect`・`TreeSelect`・`RichTextEditor`・`SignaturePad`（後の 2 つには、受ける prop が無かったので足した）

`SmartSearchInput` は、`error` を渡しても `aria-invalid` が `true` にならなかったのも直した。
