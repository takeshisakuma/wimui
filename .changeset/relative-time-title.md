---
"wimui": patch
---

- `RelativeTime`: サーバー描画をするアプリで、ツールチップの時刻がサーバーのタイムゾーンのまま残っていたのを直した。ツールチップはブラウザで付ける。`title` を渡したときは、これまでどおりサーバーの HTML にも入る。
- `RelativeTime` と `Countdown`: `baseDate` に日付として読めない値を渡すと、`fallback` を出す。これまでは、`RelativeTime` は例外で落ち、`Countdown` は `NaN:NaN` と表示していた。
