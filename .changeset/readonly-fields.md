---
"wimui": patch
---

`readOnly` を付けた欄で、値を変えられてしまう不具合を直した。

- `SearchInput`・`TimePicker`・`SmartSearchInput`・`DatePicker`、`allowClear` を付けた `Input`: 消すボタンを出さない
- `DatePicker`: カレンダーを開かない。支援技術にも読み取り専用と伝える
- `ColorPicker`・`ColorInput`: 色を選ぶ画面を開かず、見本を押しても変わらない
- `TimePicker`: 時計を押しても例外が出ない
