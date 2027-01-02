---
"wimui": minor
---

Progress colors are easier to see in the dark theme. In `Progress`, `ProgressRing`, `Slider`, `RangeSlider`, `UsageMeter` and `ScrollProgress`, the filled part used the primary color, whose contrast against the rest of the track was only 1.14:1. It is now a light tint of the primary color (5:1), and the `success` and `info` colors are lighter too. The light theme does not change.

To change these colors, set `--wim-comp-progress-fill`, `--wim-comp-progress-fill-success` or `--wim-comp-progress-fill-info`.
