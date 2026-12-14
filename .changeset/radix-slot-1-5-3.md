---
"wimui": patch
---

同梱している `@radix-ui/react-slot` を 1.5.3 に上げました。`asChild` の子が遅延要素（`$$typeof` が `react.lazy` の要素。サーバーコンポーネントから渡るものなど）のとき、React の `use` で中身を取り出してから重ねます。そのために `@radix-ui/utils`（MIT）も同梱します（NOTICE に記載）。gzip で約 0.1 kB 増えます。
