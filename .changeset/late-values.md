---
"wimui": patch
---

描いたあとに変えた値が、効いていなかったのを直した。

- `Carousel`: スライドの枚数や `loop` があとから変わると、別のスライドや空白が出ていた。
- `RichTextEditor`: `placeholder` をあとから変えても、表示が変わらなかった。
- `OtpInput`: `length` を増やしても、渡してある `value` の続きが出なかった。減らすと、消えた欄の文字までフォームで送られていた。
- `FloatButton`: `backTop` をあとから付けると、スクロールするまで消えなかった。
- `Slider`・`RangeSlider`: `min` / `max` が変わって値が範囲の外になると、つまみが線の外へ出ていた。`Slider` は、`defaultValue` が最初から範囲の外のときも同じだった。`value` を渡していないときは、値そのものを範囲の中に収める。
