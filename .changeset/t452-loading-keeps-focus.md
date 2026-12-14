---
"wimui": patch
---

`Button` / `SplitButton` / `PromptInput`: 読み込み中（`loading`）や送った直後に、押した要素からフォーカスが落ちないようにした。`disabled` 属性を付けるのをやめ、押せないことは `aria-disabled` で伝え、押下は部品の中で止める（`type="submit"` の送信も止める）。`PromptInput` の入力欄は読み込み中に読み取り専用になる。見た目は変わらない。読み込み中の `Button` を `toBeDisabled()` で確かめているテストは、`aria-disabled="true"` を見る形に変える。
