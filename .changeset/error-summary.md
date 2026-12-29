---
"wimui": minor
---

`ErrorSummary` を足した。送信に失敗したとき、直すところをフォームの先頭に一覧で出す。項目を押すと、その欄へフォーカスが移る。

`errors`（欄の `id` と文の配列）と `attempt`（送信した回数）を渡す。回数が増えるたびに一覧へフォーカスが移るので、同じ件数のまま送り直しても気づける。入力中にフォーカスを奪うことはない。`react-hook-form` では、`shouldFocusError: false` にして `formState.submitCount` を渡す。

`Alert` の `title` は、型が文字列しか受けていなかったので、説明どおり要素も渡せるようにした。
