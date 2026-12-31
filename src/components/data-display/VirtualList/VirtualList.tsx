import React, { useState, useEffect, useRef, useMemo } from "react";
import classNames from "classnames";
import { useMergedRef } from "../../../hooks/useMergedRef";
import styles from "./virtual-list.module.scss";

export interface VirtualListProps<T> {
  /** Array of items to display */
  items: T[];
  /** Height of each row (px) */
  itemHeight: number;
  /** Total height of the list (px) */
  height: number | string;
  /** Render function for each item */
  renderItem: (item: T, index: number) => React.ReactNode;
  /** Number of extra items to render outside the visible range */
  overscan?: number;
  /** Additional class names */
  className?: string;
  /** Role of the element wrapping each item (for accessibility) */
  itemRole?: string;
  /** Role of the whole list (for accessibility) */
  role?: string;
  /** Accessible label */
  "aria-label"?: string;
  /** ID of the element that labels the list */
  "aria-labelledby"?: string;
  /** ID of the element that describes the list */
  "aria-describedby"?: string;
}

const VirtualListInner = <T,>(
  {
    items,
    itemHeight,
    height,
    renderItem,
    overscan = 3,
    className,
    itemRole = "listitem",
    role = "list",
    "aria-label": ariaLabel,
    "aria-labelledby": ariaLabelledby,
    // 説明の参照も、リストへ届ける（T340）。以前は受ける口が無く、渡しても捨てられていた。
    "aria-describedby": ariaDescribedby,
  }: VirtualListProps<T>,
  ref: React.ForwardedRef<HTMLDivElement>
) => {
  const containerRef = useRef<HTMLDivElement>(null);
  // 関数の ref も受ける。以前は object の ref しか想定せず、関数を渡すとスクロールしても中身が替わらなかった
  const mergedRef = useMergedRef(ref, containerRef);
  const [scrollTop, setScrollTop] = useState(0);

  // コンテナの高さをピクセル値として取得（文字列の場合は 0 になることがあるが、通常は数値が渡される想定）
  const containerHeight = typeof height === "number" ? height : 0;

  useEffect(() => {
    const handleScroll = (e: Event) => {
      setScrollTop((e.target as HTMLDivElement).scrollTop);
    };

    const container = containerRef.current;
    if (container) {
      container.addEventListener("scroll", handleScroll);
    }
    return () => {
      if (container) {
        container.removeEventListener("scroll", handleScroll);
      }
    };
  }, []);

  // 現在のスクロール位置から表示すべきアイテムのインデックスを計算
  const visibleInfo = useMemo(() => {
    const startNode = Math.max(0, Math.floor(scrollTop / itemHeight) - overscan);
    const visibleNodeCount =
      containerHeight > 0 ? Math.ceil(containerHeight / itemHeight) + overscan * 2 : 20; // fallback count
    const endNode = Math.min(items.length, startNode + visibleNodeCount);

    return { startNode, endNode };
  }, [scrollTop, itemHeight, containerHeight, items.length, overscan]);

  const visibleItems = items.slice(visibleInfo.startNode, visibleInfo.endNode);
  const totalHeight = items.length * itemHeight;

  return (
    <div
      ref={mergedRef}
      className={classNames("wim-virtual-list", styles.root, className)}
      style={{ height }}
      role={role}
      tabIndex={0}
      aria-label={ariaLabel}
      aria-labelledby={ariaLabelledby}
      aria-describedby={ariaDescribedby}
    >
      <div
        className={styles.viewport}
        style={{ height: totalHeight }}
      >
        {visibleItems.map((item, index) => {
          const actualIndex = visibleInfo.startNode + index;
          return (
            <div
              key={actualIndex}
              className={styles.item}
              style={{
                height: itemHeight,
                transform: `translateY(${actualIndex * itemHeight}px)`,
              }}
              role={itemRole}
              aria-setsize={items.length}
              aria-posinset={actualIndex + 1}
            >
              {renderItem(item, actualIndex)}
            </div>
          );
        })}
      </div>
    </div>
  );
};

export const VirtualList = React.forwardRef(VirtualListInner) as <T>(
  props: VirtualListProps<T> & { ref?: React.ForwardedRef<HTMLDivElement> }
) => React.ReactElement;


