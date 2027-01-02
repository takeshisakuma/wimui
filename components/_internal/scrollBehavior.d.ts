/**
 * JS から滑らかにスクロールするときの `behavior`。「視差効果を減らす」の設定では、すぐ移す。
 * CSS の `scroll-behavior` と違い、`scrollTo({ behavior: "smooth" })` は設定を見ずに動く。
 */
export declare const scrollBehavior: () => ScrollBehavior;
