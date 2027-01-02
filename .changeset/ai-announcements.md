---
"wimui": patch
---

Screen readers now hear what an AI chat is doing.

- **`AgentStatus`**: a change of `status` or `message` is read out. Before, nothing was, because the visible label was hidden from screen readers and only the region's name changed. With `showLabel={false}` the label stays in the region for screen readers.
- **`ChatMessageList`**: it is now a `role="log"` named "Conversation" (translated), so a message added to it is read out. Pass `aria-label` to rename it, or `aria-live="off"` to keep it quiet, for example if your app already announces new messages. When it scrolls it is a tab stop, so a conversation with nothing to press in it can be scrolled from the keyboard.
- **`ChatMessage`**: the `isTyping` dots have a text equivalent, "Typing…" (translated).
- **`ChatToolCall`**, **`StreamingText`**: inside the list, a tool call's status is still not read out, and a streamed answer is read once, when it is complete.
