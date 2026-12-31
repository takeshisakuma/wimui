---
"wimui": patch
---

ダークとプリセットの色・角丸・影が、付け方によって違っていたのを揃えた。

- OS の設定に従うダークで、`data-wim-preset` の角丸と primary が効かず、既定の値のままだった。影も、`data-theme="dark"` を明示したときより薄かった。
- ページの一部だけに `data-theme="dark"` を付けたとき、影・`CalendarHeatmap` の濃淡・タイムラインの線がライトの色のままだった。その中で、プリセットや、自分で上書きしたテーマに関係のないトークン（角丸など）が既定に戻ることもなくなった。
- ページの一部だけに `data-wim-preset` を付けたとき、ボタンのホバーやフォーカスの輪など、primary から作る色が既定の青のままだった。
- ダークの `--wim-color-primary-soft` が、決め打ちの青ではなく primary に追従する。

OS に従うダークのセレクタは `:root:where(:not([data-theme="light"]))` になり、`:root` や `[data-theme="dark"]` と同じ詳細度になった。`:root` で上書きしたトークンは、`styles.css` より後ろに書いてあれば、OS に従うダークでも効く。
