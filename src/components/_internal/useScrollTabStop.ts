import { useLayoutEffect, useState, type RefObject } from "react";

/**
 * スクロールする器を、**はみ出しているときだけ** Tab の停止点にする（T461）。
 *
 * スクロールできる領域はキーボードでも辿れなければならない（WCAG 2.1.1・axe の
 * `scrollable-region-focusable`）。一方、収まっている器で止めると、押すものもスクロールする先も
 * 無い箱を Tab が通る。返り値を `tabIndex` に渡す（収まっているあいだは undefined）。
 *
 * 描画のたびに測る（中身の文字が変わっても器の寸法は変わらないので、ResizeObserver だけでは拾えない）。
 * 書体が届いたときも同じ理由で測り直す ── 文字の幅だけが変わり、器も行も寸法は変わらない。
 * `watchChildren` は、中身が利用者の部品で、器の再描画なしに大きさが変わりうるときに渡す。
 */
export function useScrollTabStop(
  ref: RefObject<HTMLElement | null>,
  { watchChildren = false }: { watchChildren?: boolean } = {},
): 0 | undefined {
  const [stop, setStop] = useState(false);

  useLayoutEffect(() => {
    const element = ref.current;
    if (!element) return;
    const measure = () => {
      const { overflowX, overflowY } = getComputedStyle(element);
      // 1px は丸めの差。hidden の向きは、利用者がスクロールできない（畳んだ CodeBlock の縦）
      const overflows =
        (overflowX !== "hidden" && element.scrollWidth > element.clientWidth + 1) ||
        (overflowY !== "hidden" && element.scrollHeight > element.clientHeight + 1);
      // フォーカスを持っているあいだは外さない（外すとフォーカスが body へ落ちる）
      setStop((previous) => overflows || (previous && element === document.activeElement));
    };
    measure();
    document.fonts?.addEventListener("loadingdone", measure);
    const stopFonts = () => document.fonts?.removeEventListener("loadingdone", measure);
    if (typeof ResizeObserver === "undefined") return stopFonts;
    const observer = new ResizeObserver(measure);
    observer.observe(element);
    if (watchChildren) for (const child of element.children) observer.observe(child);
    return () => {
      stopFonts();
      observer.disconnect();
    };
  });

  return stop ? 0 : undefined;
}
