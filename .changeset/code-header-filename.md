---
"wimui": patch
---

`CodeBlock` and `CodeDiffViewer` headers:

- A long `filename` wraps instead of pushing the buttons out of the frame, where they were cut off and could not be pressed.
- `CodeBlock` shows `filename` as written. It was lowercased, so `dueDate.ts` read as `duedate.ts`. A `language` label is still lowercase.
