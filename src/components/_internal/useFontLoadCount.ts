import { useEffect, useState } from "react";

/**
 * 書体が届いた回数。Recharts の `<YAxis width="auto">` の `key` に渡して、幅を測り直させる。
 *
 * Recharts は目盛りの文字の幅を 1 度だけ測り、データか図の大きさが変わるまで測り直さない。Web フォントは
 * たいてい最初の描画のあとに届くので、代わりの書体で測った幅のまま残り、目盛りと図がずれる（実測: 文字は
 * 29.0px → 30.8px に広がったのに、軸は 42px のまま）。
 *
 * `document.fonts.ready` は、まだ要求されていない書体を待たずに解決するので使わない（Treemap と同じ）。
 */
export function useFontLoadCount(): number {
  const [count, setCount] = useState(0);
  useEffect(() => {
    // jsdom と古い環境には `document.fonts` が無い
    const fonts = document.fonts;
    if (!fonts?.addEventListener) return;
    const bump = () => setCount((previous) => previous + 1);
    fonts.addEventListener("loadingdone", bump);
    return () => fonts.removeEventListener("loadingdone", bump);
  }, []);
  return count;
}
