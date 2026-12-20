---
"wimui": patch
---

押すものもスクロールする先も無いのに、Tab で止まっていた箇所を外しました。

- `CodeBlock`・`CodeDiffViewer`・`JsonDiffViewer`・`ChatToolCall`・`Terminal`・`Splitter.Panel`・`AppShell` の本文・`Kanban`: 中身がはみ出しているあいだだけ、Tab で止まります。はみ出していれば、これまでどおりキーボードでスクロールできます
- `Breadcrumb`: 現在のページは押せないので、`role="link"` と Tab の停止点を外しました。左右の矢印キーでも飛ばします。`aria-current="page"` は残ります。テストで現在のページをリンクとして探しているときは、書き換えが要ります
- `GaugeChart`: 弧と図の 2 か所で止まらなくなりました
