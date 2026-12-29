---
"wimui": patch
---

`CounterTextarea` に `error` を渡しても、エラー文が出るだけで、欄そのものにエラーの状態が付かなかったのを直した。`Textarea` と同じく、枠がエラーの色になり、`aria-invalid` が `true` になる。
