---
"wimui": patch
---

`ScheduleView` の `@fullcalendar/react` を `7.2.0` ちょうどに固定した。FullCalendar の CSS は `styles.css` に同梱しているが、そのクラス名は FullCalendar の版ごとに変わるため、以前の `^7.1.0` では、同梱の CSS と違う版（7.2.0 など）を入れるとレイアウトが崩れた。`ScheduleView` を使っている場合は、`npm install @fullcalendar/react@7.2.0` で版を揃える。
