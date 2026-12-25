import { useRef, useCallback, useEffect } from "react";

/**
 * Grow a `<textarea>` with its content, up to `maxRows` rows; past that it scrolls.
 * `Textarea` and `PromptInput` already do this — use the hook only for a textarea you render yourself.
 *
 * @param value The current value of the textarea (the height is recomputed when it changes, when the textarea's width changes, and when a web font arrives).
 * @param maxRows The maximum number of rows before scrolling begins.
 * @returns A ref to be attached to the textarea element.
 *
 * @example
 * const [value, setValue] = useState("");
 * const ref = useAutoResize(value, 6);
 * return <textarea ref={ref} value={value} onChange={(e) => setValue(e.target.value)} />;
 */
export const useAutoResize = (value: string | undefined, maxRows: number = 8) => {
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  const resize = useCallback(() => {
    const el = textareaRef.current;
    if (!el) return;

    el.style.height = "auto";
    const { lineHeight, paddingTop, paddingBottom } = getComputedStyle(el);
    // We need to account for padding to get accurate height calculation
    const maxHeight =
      (parseFloat(lineHeight) || 24) * maxRows + (parseFloat(paddingTop) + parseFloat(paddingBottom) || 0);
    const { scrollHeight } = el;

    el.style.height = `${Math.min(scrollHeight, maxHeight)}px`;
    el.style.overflowY = scrollHeight > maxHeight ? "auto" : "hidden";
  }, [maxRows]);

  useEffect(resize, [value, resize]);

  // 値が同じでも、折り返しは変わる ── 窓・入れ物の幅（サイドバーの開閉など）・あとから届く書体。
  // 測り直さないと、増えた行が `overflow-y: hidden` の下に隠れて、スクロールでも読めない（T466）
  useEffect(() => {
    const el = textareaRef.current;
    const fonts = document.fonts;
    window.addEventListener("resize", resize);
    fonts?.addEventListener("loadingdone", resize);

    let width = el?.offsetWidth;
    const observer =
      el && typeof ResizeObserver !== "undefined"
        ? new ResizeObserver(() => {
            // 高さは自分が書くので、幅が変わったときだけ測る（スクロールバーの出入りで動かない外側の幅で比べる）
            if (el.offsetWidth === width) return;
            width = el.offsetWidth;
            // その場で高さを書くと「ResizeObserver loop …」が window の error に出るので、次の描画で書く
            requestAnimationFrame(resize);
          })
        : null;
    if (el) observer?.observe(el);

    return () => {
      window.removeEventListener("resize", resize);
      fonts?.removeEventListener("loadingdone", resize);
      observer?.disconnect();
    };
  }, [resize]);

  return textareaRef;
};
