---
"wimui": patch
---

`Link`: the default `primary` priority now shows more of your primary color and always has a thin underline. It was close to black with an underline on hover only, so on touch screens nothing marked it as a link. The color still follows presets and a custom `--wim-color-primary`. Links inside `Markdown` and `MarkdownRenderer` get the same underline. `secondary` and `tertiary` are unchanged.
