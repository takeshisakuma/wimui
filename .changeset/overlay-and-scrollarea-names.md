---
"wimui": patch
---

`ContextMenu`, `HoverCard`, `ScrollArea` and `CodeDiffViewer` now work better with a keyboard and a screen reader.

- **`ContextMenu`**: opening the menu with Shift+F10 or the Menu key now moves focus to the first item. Before, the menu appeared but focus stayed on the region, so no item could be chosen. The region also describes how to open the menu.
- **`HoverCard`**: while the card is open, its content is the trigger's description (`aria-describedby`). Before, a screen reader was told nothing when the card opened.
- **`ScrollArea`**: the region is now a `role="group"` named "Scrollable area" (translated). Before, it had no role or name, so a screen reader read its whole content instead. Pass `aria-label` or `aria-labelledby` to name what it holds.
- **`CodeDiffViewer`**: when the code is wider than its frame and the frame becomes a tab stop, it is now a `role="group"` named "Code before", "Code after" or "Code changes" (translated).
