---
"wimui": patch
---

単体で使う `Toast` が、一度閉じると、`open` をもう一度 `true` にしても出てこなかったのを直した。`ToastProvider` と `useToast` で出すトーストには、もともと起きない。
