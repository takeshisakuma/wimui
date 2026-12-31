import { useLayoutEffect, useState } from "react";
import type { RefObject } from "react";

/** CSS の色（`var()` や色名）を、`root` の位置で計算した実際の色にする。 */
const resolveColor = (root: HTMLElement, color: string): string => {
  const probe = document.createElement("span");
  probe.style.color = color;
  root.appendChild(probe);
  const resolved = getComputedStyle(probe).color;
  probe.remove();
  return resolved || color;
};

/** canvas は CSS 変数を読めず、渡すと黒で塗る。描く前に実際の色へ直し、テーマが替わったら直し直す。決まるまでは null。 */
export const useResolvedColor = (rootRef: RefObject<HTMLElement | null>, color: string, enabled = true): string | null => {
  const [resolved, setResolved] = useState<string | null>(null);

  useLayoutEffect(() => {
    const root = rootRef.current;
    if (!enabled || !root) return;
    const update = () => setResolved(resolveColor(root, color));
    update();
    // テーマは `html` 以外の要素にも付けられる（WimProvider の root）
    const observer = new MutationObserver(update);
    observer.observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"], subtree: true });
    const media = window.matchMedia?.("(prefers-color-scheme: dark)");
    media?.addEventListener?.("change", update);
    return () => {
      observer.disconnect();
      media?.removeEventListener?.("change", update);
    };
  }, [rootRef, color, enabled]);

  return resolved;
};
