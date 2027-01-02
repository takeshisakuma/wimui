---
"wimui": minor
---

`ChatToolCall`: new `status="cancelled"`, for a call the user stopped before it finished. It is shown as "Cancelled" (translated) in the quiet secondary color. Before, a stopped call had to be shown as running, done, or failed, and none of them was true.

The `ChatUI` and `CodeDiffViewer` docs now say where to move focus when a pressed button, such as Stop or Reject, is removed.

`ChatToolCallStatus` has one more value. If you map it with a `Record` or an exhaustive `switch`, add `cancelled`.
