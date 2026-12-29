---
"wimui": patch
---

`required` を渡すと画面には「必須」の印が出るのに、読み上げソフトには伝わらない部品があったので直した。

- `SmartSearchInput`・`PhoneInput`・`DateRangePicker`（2 つの日付の欄）・`ToggleGroup`（1 つだけ選ぶとき）: 欄に `aria-required` を付けた。
- `CheckboxGroup`・`SwitchGroup`・`ToggleGroup`（複数選ぶとき）・`Slider`・`RangeSlider`・`Transfer`・`SignaturePad`・`Dropzone`・`TimePicker`・`ColorPicker`、`Input` の `type` が日付・時刻・色のとき: `aria-required` を持てない役割なので、「必須」を説明（`aria-describedby`）として結び付けた。`Dropzone` などに付けていた、読み上げに渡らない `aria-required` は外した。

画面の見た目は変わらない。
