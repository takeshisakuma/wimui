---
"wimui": patch
---

入力の部品に渡した `id` が、画面のどの要素にも付かなかったのを直した。操作する要素が 1 つの `Select`・`MultiSelect`・`Cascader`・`TreeSelect`・`Slider`・`FileUpload`・`Dropzone` は、その要素に付く。複数ある `DateRangePicker`・`RangeSlider`・`Transfer`・`SignaturePad` は、まとまりの枠に付く。`DateRangePicker`・`Dropzone`・`FileUpload`・`SignaturePad`・`Transfer` には、`id` を受ける prop が無かったので足した。

`Select`・`MultiSelect`・`Cascader`・`TreeSelect` に `id="x"` を渡していたとき、引き金の要素の id は `x-trigger` から `x` に変わる。`x-trigger` を CSS やテストで指していたら、`x` に直すこと。
