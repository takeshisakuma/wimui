---
"wimui": minor
---

- `Tabs`: new `containerClassName`, a class for the outer container. Use it to give the tabs a height: the tabs fill the container and the open panel scrolls. Before, neither `className` nor `style` reached the outer container, so the tabs could not fill the rest of a column. Nothing changes when it is not passed.
- `Splitter.Panel`: a panel given `aria-label` or `aria-labelledby` always has `role="group"`. Before, the name had no effect unless the panel scrolled.
