---
"wimui": patch
---

The check mark next to the selected model in `ModelSelector` is visible again in the dark theme. It used the primary fill color, which had a contrast of only 1.14:1 against the selected row. It now uses the accent text color, so it also follows presets and a custom primary color.
