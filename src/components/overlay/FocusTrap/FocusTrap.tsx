import React, { useEffect, useRef } from "react";
import classNames from "classnames";
import styles from "./focus-trap.module.scss";

export type FocusTrapProps = {
  /**
   * Content to trap focus within.
   */
  children: React.ReactNode;
  /**
   * Whether the trap is active.
   * @default true
   */
  active?: boolean;
  /**
   * Whether to move focus into the trap when it becomes active. Focus goes to
   * the element marked with `data-autofocus` (e.g. the cancel button of a
   * destructive confirmation), or to the first focusable element when nothing
   * is marked.
   * @default true
   */
  initialFocus?: boolean;
  /**
   * Additional CSS class name.
   */
  className?: string;
};

/** 名前でつながったラジオの組。ブラウザは組を 1 つの停止点として扱う */
const isSameRadioGroup = (a: Element, b: Element) =>
  a instanceof HTMLInputElement && b instanceof HTMLInputElement &&
  a.type === "radio" && b.type === "radio" && a.name !== "" && a.name === b.name && a.form === b.form;

/**
 * Utility component that keeps focus inside a region.
 * Used by dialogs, modals, and similar overlays.
 */
export const FocusTrap = ({
  children,
  active = true,
  initialFocus = true,
  className,
}: FocusTrapProps) => {
  const rootRef = useRef<HTMLDivElement>(null);
  const previouslyFocusedElement = useRef<HTMLElement | null>(null);
  const capturedForActive = useRef(false);

  // 「開く前のフォーカス」は、**描画の時点で**覚える。effect の中で読むと遅い ── 子の effect は親の
  // effect より先に走るので、中身が自分でフォーカスを取る部品（CommandPalette の検索欄）では、
  // ここに来た時点の activeElement が既に罠の中の要素になっている。それを「前のフォーカス」として
  // 覚えると、閉じたときに消えた要素へ戻そうとして、フォーカスが body へ落ちる（T308）。
  // 描画は子の effect より前なので、開いたボタンがまだ activeElement にいる。
  /* eslint-disable react-hooks/refs -- 読むだけで、描画の結果には使わない（閉じたときの戻り先を覚える） */
  if (active && !capturedForActive.current && typeof document !== "undefined") {
    previouslyFocusedElement.current = document.activeElement as HTMLElement | null;
    capturedForActive.current = true;
  } else if (!active && capturedForActive.current) {
    capturedForActive.current = false;
  }
  /* eslint-enable react-hooks/refs */

  useEffect(() => {
    if (!active) return;

    const root = rootRef.current;
    if (!root) return;

    const getFocusableElements = () => {
      return Array.from(
        root.querySelectorAll<HTMLElement>(
          'button, [href], input, select, textarea, summary, audio[controls], video[controls], [contenteditable]:not([contenteditable="false"]), [tabindex]:not([tabindex="-1"])',
        ),
      ).filter((el, _, all) => {
        // 選ばれたラジオがある組は、そこにしか止まらない
        if (all.some((other) => other !== el && isSameRadioGroup(other, el) && (other as HTMLInputElement).checked)) return false;
        // 祖先ごと隠れている要素（畳んだ中身など）には止まらない
        if (el.checkVisibility && !el.checkVisibility()) return false;
        const style = window.getComputedStyle(el);
        return (
          // Tab で届かない要素は端として数えない。セレクタの `button` / `input` などは tabindex="-1" でも
          // 当たるので、ここで落とす。落とさないと、末尾が tabindex="-1" のボタンのとき「最後の要素」が
          // Tab で届かない要素になり、折り返しの条件に一度も当たらずフォーカスが外へ出る
          // （TreeSelect の開いたパネルで実測。roving tabindex を中に持つものが当たる）。
          el.tabIndex >= 0 &&
          style.display !== "none" &&
          style.visibility !== "hidden" &&
          !(el as HTMLElement & { disabled?: boolean }).disabled
        );
      });
    };

    if (initialFocus) {
      // 印（data-autofocus）を付けた要素を先に試す（T399）。props を増やさずに、破壊的な操作の確認で
      // 取り消しへ置くなど、DOM の順と違う先を選べる。フォーカスできない要素に付いていたら、
      // 印が無いのと同じに扱い、DOM の最初の要素へ置く。
      const marked = root.querySelector<HTMLElement>("[data-autofocus]");
      marked?.focus();
      if (!marked || document.activeElement !== marked) {
        const focusableElements = getFocusableElements();
        if (focusableElements.length > 0) {
          focusableElements[0].focus();
        }
      }
    }

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key !== "Tab") return;

      const focusableElements = getFocusableElements();
      if (focusableElements.length === 0) {
        e.preventDefault();
        return;
      }

      const firstElement = focusableElements[0];
      const lastElement = focusableElements[focusableElements.length - 1];
      const active = document.activeElement;
      // 根の外にフォーカスがあるときは触らない（入れ子の面は自分の FocusTrap が見る）。
      if (!active || !root.contains(active)) return;

      // 「一覧の端と同じか」ではなく、「進む方向に停止点が残っているか」で折り返す。いまの要素が一覧に
      // 無いこと（スクリプトでフォーカスした tabindex="-1" の入れ物）も、ラジオの組の途中のこともある。
      const direction = e.shiftKey ? Node.DOCUMENT_POSITION_PRECEDING : Node.DOCUMENT_POSITION_FOLLOWING;
      const hasMore = focusableElements.some(
        (el) => active.compareDocumentPosition(el) & direction && !isSameRadioGroup(active, el),
      );
      if (!hasMore) {
        e.preventDefault();
        (e.shiftKey ? lastElement : firstElement).focus();
      }
    };

    document.addEventListener("keydown", handleKeyDown);

    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      // 戻り先が文書から消えていたら何もしない（消えた要素への focus() は効かず、フォーカスは動かない）。
      const previous = previouslyFocusedElement.current;
      if (previous && previous.isConnected) {
        previous.focus();
      }
    };
  }, [active, initialFocus]);

  return (
    <div ref={rootRef} className={classNames("wim-focus-trap", styles.root, className)}>
      {children}
    </div>
  );
};

