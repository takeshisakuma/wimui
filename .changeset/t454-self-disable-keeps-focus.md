---
"wimui": patch
---

押した結果、押した要素自身が押せなくなるボタンで、フォーカスが落ちないようにした。`Pagination` の前へ・次へ（端のページで）とジャンプの「Go」（`DataGrid` のページ送りも同じ）・`Video` のプレイリストの「Next track」（最後の曲で）・`NodeGraph` の「Delete」（選択が無くなる）・`ChatUI` の送信（入力欄が空に戻る）・`Transfer` の移すボタン（選んだ項目が無くなる）・`CodeDiffViewer` の Apply（`isApplying` / `isApplied` のあいだ）。以前は `disabled` 属性を付けていたため、キーボードで押した直後にフォーカスが body へ落ち、次の Tab がページの先頭から始まっていた。押せないことは `aria-disabled` で伝え、押下は部品の中で止める。見た目は変わらない。`ChatInput` は空のとき Enter でも送らない（以前は空の文字列で `onSend` を呼んでいた）。`Button` は `aria-disabled="true"` を渡すと、`disabled` と同じ見た目になり、ポインターでは押せなくなる（キーボードの押下は使う側のハンドラで止める）。これらのボタンを `toBeDisabled()` で確かめているテストは、`aria-disabled="true"` を見る形に変える。
