---
"wimui": patch
---

`llms.txt`, `llms-full.txt` and `dist/llms/<Component>.md`: import paths are now taken from the real public entry points. Components that need an optional peer (`NodeGraph`, `Markdown`, `RichTextEditor`, …) pointed at a subpath that does not export them, `Confirm` and `ChatUI` named exports that do not exist, and ten docs-only names were listed as components. The guide also lists the peers to install, and no longer lists tokens that a stylesheet only mentions in a comment.
