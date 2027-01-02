---
"wimui": patch
---

- `NodeGraph` and `InteractiveGraph` no longer tell screen reader users about keys that do nothing. A read-only `NodeGraph` used to say that the arrow keys move a node and that Delete removes it. The description now follows `nodesDraggable` and `deleteKeyCode`. `InteractiveGraph`, which only displays a graph, has no key description.
- In `NodeGraph` and `InteractiveGraph`, the background behind a connection's label fits the text when a web font arrives late.
- `Label` follows a `text-align` that you pass in `style` or `className`.
