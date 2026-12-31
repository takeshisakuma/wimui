---
"wimui": minor
---

**画面や器の幅がちょうど境界（480・576・768・992・1200px）のとき、「狭い側」に入らなくなった。** `useBreakpointDown("md")` は 768px ちょうどで false になり、`useBreakpointUp("md")` と同時に true になることはない。以前は両方が true で、狭い画面用と広い画面用のメニューが同時に出た。

部品の CSS も同じ境界にそろえた。**縦向きの iPad（768px）では、`Sidebar`・`AppShell`・`Navbar`・`HamburgerMenu`（`visibleBelow="md"`）が、狭い画面用から広い画面用の表示に変わる。** 境界より 1px でも狭い幅の表示は変わらない。

自分の CSS で `@media (max-width: 768px)` と書いて部品に合わせている場合は、`@media (max-width: 767.98px)` に直す。
