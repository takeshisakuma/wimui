---
"wimui": patch
---

Fewer stops for the Tab key, and names for the stops that had none.

- `Tabs` and `TabNavigation`: Tab now goes straight to the selected tab. Before, it stopped first on the frame around the tabs, which had no name. When no tab is selected, Tab goes to the first tab that is not disabled.
- `Table` with `height` or `maxHeight`: the scrolling frame has the name of the table (`aria-label` or `aria-labelledby`), or "Scrollable table" if the table has none.
- `Carousel`: the carousel is named "Slides" by default. Pass `aria-label` to say what it shows.
