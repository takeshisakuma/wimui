---
"wimui": minor
---

`ScheduleView` を FullCalendar 7 で作り直しました（T451）。

- **破壊的変更: `ScheduleView` の peer が変わりました。** `@fullcalendar/core` / `@fullcalendar/daygrid` / `@fullcalendar/timegrid` / `@fullcalendar/interaction` は要らなくなり、`@fullcalendar/react`（`^7.1.0`）と `temporal-polyfill`（`^1.0.7`）を入れます。`npm uninstall @fullcalendar/core @fullcalendar/daygrid @fullcalendar/timegrid @fullcalendar/interaction` のあと、`npm install @fullcalendar/react@7 temporal-polyfill` を流してください。FullCalendar が要る CSS は `wimui/styles.css` に入っているので、CSS を足す必要はありません。
- **破壊的変更: `engines.node` を `>=22.12.0` にしました。** FullCalendar 7 は ES モジュールだけで配られていて、`wimui/data-display/schedule-view` を CommonJS（`require`）で読むと、Node.js 22.0〜22.11 では読み込めません（`ERR_REQUIRE_ESM`）。bundler を通して使う場合は影響しません。
- `ScheduleView` から再公開している型（`EventClickArg` / `EventDropArg` / `DateSelectArg` / `EventChangeArg` / `EventInput` / `EventApi`）は、同じ名前のまま使えます。FullCalendar 7 では `EventClickInfo` などに改名されましたが、古い名前を別名として残しました。
- 見た目は FullCalendar 7 の classic テーマを土台に、色をすべて `--wim-*` のトークンに繋いでいます。罫線や余白の細部が v6 と少し変わります。
- 読み上げ: 「Today」ボタンの名前が、見えている文字と揃うようになりました（FullCalendar 7 の既定では、今の期間を表示中に「This Week」と読まれていました）。ビューの切り替えは、FullCalendar 7 がタブ（`tablist`）として出します。
- `styles.css` は約 3.4 kB（gzip）大きくなります（FullCalendar の骨組みとテーマの CSS）。
