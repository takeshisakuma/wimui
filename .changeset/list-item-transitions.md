---
"wimui": patch
---

`SegmentedControl` / `ToggleGroup` / `TabNavigation`: the items no longer animate every property. Only the text color, background and focus ring animate, so switching the theme or the density no longer makes padding, size and font weight drift into place.
