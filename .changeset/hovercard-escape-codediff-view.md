---
"wimui": patch
---

`HoverCard` を Escape キーで閉じられるようにしました。Dialog の中で開いているときは、最初の Escape でカードだけが閉じます。`CodeDiffViewer` と `JsonDiffViewer` は、`view="unified"` を渡しても幅が 768px 以上だと左右に並ぶ表示になっていました。渡した値のとおりに表示します（768px 未満では、これまでどおり 1 列です）。
