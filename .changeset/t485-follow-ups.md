---
"wimui": patch
---

年末の通読で見つけた残りを直した。

- `AreaChart`・`BarChart`・`LineChart`・`ScatterChart`・`WaterfallChart`・`BoxPlot`・`CandlestickChart`: 縦軸の幅を目盛りの文字に合わせる。44px の固定だったので、6 桁から左が切れていた。小さい数では軸が狭くなり、その分だけ図が広がる。
- `InputMask`・`CreditCardInput`: 途中を直しても、カーソルが末尾へ飛ばない。
- `Slider`・`RangeSlider`: 矢印キーなどで値を変えたときも、キーを離したら `onAfterChange` を 1 回呼ぶ（以前はドラッグのときだけ）。
- `Splitter`: 取っ手の動ける範囲（`aria-valuemin`・`aria-valuemax`）が、両側の面の `minSize`・`maxSize` を反映する。以前は 0 と 100 の固定だった。
