---
"wimui": patch
---

`Audio` のタグ読み取りに使う optional の peer `music-metadata` で、13 を受け付けるようにしました（範囲は `^11.0.0 || ^12.0.0 || ^13.0.0`）。13 で、題名・アーティスト・表のジャケットが読めることを Node と Chromium で確かめています。
