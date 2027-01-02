---
"wimui": patch
---

Screen readers now hear what an AI chat is doing.

- **`AgentStatus`**: a change of `status` or `message` is read out, a moment after it appears, so that a message added at the same time does not drown it out. Before, nothing was, because the visible label was hidden from screen readers and only the region's name changed. `role="status"` is now on a visually hidden element inside the root. With `showLabel={false}` the label stays in the region for screen readers.
- **`ChatMessageList`**: it is now a `role="log"` named "Conversation" (translated), so a message added to it is read out. Pass `aria-label` to rename it, or `aria-live="off"` to keep it quiet. When it scrolls it is a tab stop, so a conversation with nothing to press in it can be scrolled from the keyboard.
- **`ChatToolCall`**, **`StreamingText`**: inside the list, a tool call is not announced on its own, and a streamed answer is read once, when it is complete.

If your app already announces new messages through its own live region, remove that or pass `aria-live="off"` to `ChatMessageList`, or they are read twice.
