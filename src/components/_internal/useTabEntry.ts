import { useLayoutEffect, useRef, type RefObject } from "react";

const isEnabled = (tab: HTMLElement) => !tab.hasAttribute("disabled") && tab.getAttribute("aria-disabled") !== "true";

/**
 * 選択中のタブが無い（または無効の）ときに、最初の有効なタブへ Tab で届くようにする（T498）。
 * 項目は選択中のものだけが `tabIndex={0}` なので、選択が無いと Tab で入る所が無くなる。
 * 以前は枠（tablist）にもフォーカスが当たっていて、選択があるときも名前の無い停止点が 1 つ余計にあった。
 */
export function useTabEntry(listRef: RefObject<HTMLElement | null>) {
  /** この部品が tabindex を足したタブ。React は知らないので、要らなくなったら自分で戻す */
  const added = useRef<HTMLElement | null>(null);
  // 選択・無効・並びのどれが変わっても見直すので、描くたびに見る
  useLayoutEffect(() => {
    const list = listRef.current;
    if (!list) return;
    const tabs = Array.from(list.querySelectorAll<HTMLElement>('[role="tab"]')).filter(
      (tab) => tab.closest('[role="tablist"]') === list && isEnabled(tab),
    );
    const reachable = tabs.some(
      (tab) => (tab !== added.current || tab.getAttribute("aria-selected") === "true") && tab.tabIndex >= 0,
    );
    const entry = reachable ? null : (tabs[0] ?? null);
    if (added.current && added.current !== entry && added.current.getAttribute("aria-selected") !== "true")
      added.current.tabIndex = -1;
    if (entry) entry.tabIndex = 0;
    added.current = entry;
  });
}
