---
"wimui": patch
---

`Terminal`:

- The copy button no longer includes ANSI color codes in the copied text.
- `autoScroll` pauses while the reader has scrolled up, and resumes when they return to the bottom. Before, every new line pulled them back down. Turning `autoScroll` back on, or clearing the output, starts following again.
