---
"wimui": patch
---

`AreaChart` / `BarChart` / `LineChart` / `ScatterChart` / `BoxPlot` / `CandlestickChart` / `WaterfallChart`: the vertical axis is measured again when a web font arrives. It used to keep the width measured with the fallback font, so the labels and the plot could be a few pixels off.
