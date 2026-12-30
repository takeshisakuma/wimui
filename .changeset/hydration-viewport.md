---
"wimui": patch
---

サーバー描画をするアプリで、画面幅によって変わる部分が、サーバーで描いた幅のまま残ることがあったのを直した。`useMediaQuery`・`useBreakpoint`・`useBreakpointUp`・`useBreakpointDown` と、それを使う `Sidebar`、`slidesToShow` を画面幅で変えた `Carousel` が対象。サーバー描画をしないアプリでは、これまでどおり最初から実際の幅で描く。
