---
"wimui": patch
---

`Dialog` や `Drawer` の中で開いた面を Escape で閉じると、外側の `Dialog` や `Drawer` まで一緒に閉じてしまう不具合を、次の 9 部品で直しました。1 回目の Escape は中の面だけを閉じ、次の Escape で外側が閉じます。

- `CommandPalette` / `ContextMenu` / `Menubar` / `Tour` / `Kanban`（カードの移動の一覧）/ `Mentions`（候補の一覧）/ `JsonViewer`（値の編集）/ `ScheduleView`（「+N more」の一覧）
- `HamburgerMenu` は、外側だけが閉じてメニューが開いたまま残っていました
