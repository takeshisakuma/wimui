---
"wimui": minor
---

`reset.css` を読まなくても、部品が正しく表示されるようにした。

- `styles.css` に、部品の中だけに効く初期化を入れた。これまでは `reset.css` を読まないと、部品の 4 割以上で寸法が変わっていた。
- `styles.css` に、ページ全体へ効く規則（`body`・見出し・スクロールバーなど）が混じっていたのを外した。**`reset.css` を読んでいないアプリでは、部品の外の見た目が変わる。** `body` の文字色と背景色は、アプリで決める（例: `body { color: var(--wim-color-text-primary); background: var(--wim-color-surface-app); }`）か、`reset.css` を読む。
- `styles.css` のあとに `reset.css` を読むと、`reset.css` の規則が部品の見た目に勝っていたのを直した。
- ほかの reset を使うときは、`@import "..." layer(reset);` のように `reset` 層に入れて読む。
