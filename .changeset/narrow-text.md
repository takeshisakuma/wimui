---
"wimui": patch
---

Text no longer spills out of a component, or collapses to one letter per line, in narrow places.

- `Badge`, `Checkbox`, `Radio` and the `CommandPalette` trigger no longer shrink below their text when they sit in a row with other content.
- `ToggleGroup` options keep their full text. When they do not fit, the group scrolls sideways, as `SegmentedControl` does.
- In `Gallery`, the action buttons move to the next row when they do not fit beside the number of selected items.
- In a `Table` with `mobileCard`, a `<caption>` uses the full width.
- In a `Banner` narrower than 640px, the title and the description are on separate lines. They used to run together.
