---
"wimui": patch
---

`ContextMenu`, `HoverCard`, `ScrollArea` and the scrolling frames of `CodeDiffViewer`, `CodeBlock`, `ChatToolCall` and `Splitter` now work better with a keyboard and a screen reader.

- **`ContextMenu`**: opening the menu with Shift+F10 or the Menu key now moves focus to the first item. Before, the menu appeared but focus stayed on the region, so no item could be chosen. The region also describes how to open the menu.
- **`HoverCard`**: when keyboard focus opens the card, its content is announced. Before, a screen reader was told nothing.
- **`ScrollArea`**: the region is now a `role="group"` named "Scrollable area" (translated). Before, it had no role or name, so a screen reader read its whole content instead. Pass `aria-label` or `aria-labelledby` to name what it holds.
- **`CodeDiffViewer`**: when the code is wider than its frame and the frame becomes a tab stop, it is now a `role="group"` named "Code before", "Code after" or "Code changes" (translated).
- **`CodeBlock`, `ChatToolCall`, `Splitter.Panel`**: the same, for a frame that overflows. `CodeBlock` uses `filename` or "Code", `ChatToolCall` uses its "Input" and "Output" labels, and `Splitter.Panel` uses "Scrollable area" unless you pass `aria-label`.
