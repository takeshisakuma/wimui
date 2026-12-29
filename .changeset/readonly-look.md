---
"wimui": minor
---

読み取り専用（`readOnly`）の欄の枠を点線にした。これまでは普通の欄とまったく同じ見た目で、打っても反応しない欄に見えていた。`Input` と同じ枠を使う部品（`NumberInput`・`PasswordInput`・`SearchInput`・`InputMask`・`TimePicker`・`DatePicker`・`ColorPicker`・`ColorInput`・`SmartSearchInput` など）と、`Textarea`（`CounterTextarea`・`Mentions`）が対象。

`readOnly` の `Input` を、押すと一覧やダイアログを開く欄として使っている場合は、`aria-haspopup`（`"dialog"` など）を付けると、これまでどおり実線になる。
