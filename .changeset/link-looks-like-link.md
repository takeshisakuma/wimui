---
"wimui": patch
---

`Link`: the default `primary` priority now uses the accent text color and always shows a thin underline. It was close to black with an underline on hover only, so on touch screens nothing marked it as a link. Links inside `Markdown` and `MarkdownRenderer` get the same underline. `secondary` and `tertiary` are unchanged.
