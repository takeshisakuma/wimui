import React, {
  useState,
  useCallback,
  useRef,
  useEffect,
  createContext,
  useContext,
  useMemo,
} from "react";
import { useWimTranslation } from "@/i18n/useWimTranslation";
import { commonNs } from "@/i18n/generated/common";
import { layoutNs } from "@/i18n/generated/layout";
import classNames from "classnames";
import styles from "./splitter.module.scss";
import { composeEventHandlers } from "../../_internal/composeEventHandlers";
import { useScrollTabStop } from "../../_internal/useScrollTabStop";
import { useMergedRef } from "../../../hooks/useMergedRef";

type SplitterContextType = {
  orientation: "horizontal" | "vertical";
  onResizeStart: (
    index: number,
    e: React.MouseEvent | React.TouchEvent,
  ) => void;
  /** 取っ手 index の前の面を、合計の割合（%）で delta だけ広げる。端まで寄せるときは edge */
  onResizeBy: (index: number, delta: number | "min" | "max") => void;
};

/** キー 1 回で動かす量（%）。APG の Window Splitter に合わせ、矢印で少しずつ・Home / End で端まで */
const KEYBOARD_STEP = 5;

const SplitterContext = createContext<SplitterContextType | null>(null);

const useSplitter = () => {
  const context = useContext(SplitterContext);
  if (!context)
    throw new Error("Splitter components must be used within Splitter");
  return context;
};

export interface SplitterProps extends React.ComponentPropsWithoutRef<"div"> {
  /** The orientation of the splitter. */
  orientation?: "horizontal" | "vertical";
  /** The components to render within the splitter. Usually a combination of `Splitter.Panel` and `Splitter.Handle`. */
  children: React.ReactNode;
}

/**
 * Splitter component that allows resizing of multiple panels.
 * Supports both mouse and touch events.
 */
const Splitter = ({
  orientation = "horizontal",
  className,
  children,
  ...props
}: SplitterProps) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const childrenArray = useMemo(() => React.Children.toArray(children), [children]);
  const panels = useMemo(() => {
    return childrenArray.filter(
      (child) =>
        (child as React.ReactElement).type === SplitterPanel,
    );
  }, [childrenArray]);

  const [panelSizes, setPanelSizes] = useState<number[]>([]);
  const [prevPanelsCount, setPrevPanelsCount] = useState(0);

  if (panels.length !== prevPanelsCount) {
    setPrevPanelsCount(panels.length);
    const initialSizes = panels.map(
      (p) =>
        (p as React.ReactElement<SplitterPanelProps>).props.defaultSize ??
        100 / (panels.length || 1),
    );
    const sum = initialSizes.reduce((a, b) => a + b, 0) || 1;
    setPanelSizes(initialSizes.map((s) => (s / sum) * 100));
  }

  const [resizingIndex, setResizingIndex] = useState<number | null>(null);

  // 取っ手 index の両側の面を、前の面が newSizeI（%）になるよう分け直す。両側の minSize / maxSize を守る。
  // ドラッグとキー操作の両方がここを通る（キー操作は 2026-11-24 の 7-4 で、矢印を止めるだけで幅が
  // 変わらないと分かって足した）
  const resizePair = useCallback(
    (prev: number[], index: number, requested: number) => {
      const next = [...prev];
      const combinedSize = prev[index] + prev[index + 1];
      const panelI = panels[index] as React.ReactElement<SplitterPanelProps>;
      const panelIPlus1 = panels[index + 1] as React.ReactElement<SplitterPanelProps>;

      const minI = panelI.props.minSize ?? 0;
      const maxI = panelI.props.maxSize ?? 100;
      const minIPlus1 = panelIPlus1.props.minSize ?? 0;
      const maxIPlus1 = panelIPlus1.props.maxSize ?? 100;

      let newSizeI = Math.max(minI, Math.min(requested, maxI, combinedSize));

      let newSizeIPlus1 = combinedSize - newSizeI;
      if (newSizeIPlus1 < minIPlus1) {
        newSizeIPlus1 = minIPlus1;
        newSizeI = combinedSize - newSizeIPlus1;
      } else if (newSizeIPlus1 > maxIPlus1) {
        newSizeIPlus1 = maxIPlus1;
        newSizeI = combinedSize - newSizeIPlus1;
      }

      next[index] = newSizeI;
      next[index + 1] = newSizeIPlus1;
      return next;
    },
    [panels],
  );


  const handleResizeStart = useCallback(
    (index: number, e: React.MouseEvent | React.TouchEvent) => {
      setResizingIndex(index);
      e.preventDefault();
    },
    [],
  );

  const handleMove = useCallback(
    (e: MouseEvent | TouchEvent) => {
      if (resizingIndex === null || !containerRef.current) return;

      const rect = containerRef.current.getBoundingClientRect();
      const totalSize = orientation === "horizontal" ? rect.width : rect.height;
      const origin = orientation === "horizontal" ? rect.left : rect.top;
      const clientPos =
        "touches" in e
          ? orientation === "horizontal"
            ? e.touches[0].clientX
            : e.touches[0].clientY
          : orientation === "horizontal"
            ? e.clientX
            : e.clientY;
      const currentPos = clientPos - origin;
      const currentPercentage = (currentPos / totalSize) * 100;

      setPanelSizes((prev) => {
        let startOfI = 0;
        for (let j = 0; j < resizingIndex; j++) {
          startOfI += prev[j];
        }
        return resizePair(prev, resizingIndex, currentPercentage - startOfI);
      });
    },
    [resizingIndex, orientation, resizePair],
  );

  const handleResizeBy = useCallback(
    (index: number, delta: number | "min" | "max") => {
      setPanelSizes((prev) => {
        if (prev[index] === undefined || prev[index + 1] === undefined) return prev;
        const target =
          delta === "min" ? 0 : delta === "max" ? 100 : prev[index] + delta;
        return resizePair(prev, index, target);
      });
    },
    [resizePair],
  );

  const handleEnd = useCallback(() => {
    setResizingIndex(null);
  }, []);

  useEffect(() => {
    if (resizingIndex !== null) {
      // マウスイベント
      window.addEventListener("mousemove", handleMove);
      window.addEventListener("mouseup", handleEnd);
      // タッチイベント（passive: false で preventDefault を有効化）
      window.addEventListener("touchmove", handleMove, { passive: false });
      window.addEventListener("touchend", handleEnd);
      window.addEventListener("touchcancel", handleEnd);
      return () => {
        window.removeEventListener("mousemove", handleMove);
        window.removeEventListener("mouseup", handleEnd);
        window.removeEventListener("touchmove", handleMove);
        window.removeEventListener("touchend", handleEnd);
        window.removeEventListener("touchcancel", handleEnd);
      };
    }
  }, [resizingIndex, handleMove, handleEnd]);

  let panelIdx = 0;
  let handleIdx = 0;
  const items = childrenArray.map((child) => {
    if ((child as React.ReactElement).type === SplitterPanel) {
      const index = panelIdx++;
      return React.cloneElement(
        child as React.ReactElement<SplitterPanelProps>,
        {
          size: panelSizes[index],
        },
      );
    }
    if ((child as React.ReactElement).type === SplitterHandle) {
      const index = handleIdx++;
      // 値は取っ手の位置（左端・上端からの %）。動ける端は、両側の面の minSize / maxSize で決まる
      const start = panelSizes.slice(0, index).reduce((a, b) => a + b, 0);
      const movable = panelSizes[index + 1] !== undefined;
      const position = (size: number) => Math.round(start + size);
      const valueNow = position(panelSizes[index] ?? 0);
      return React.cloneElement(
        child as React.ReactElement<SplitterHandleProps>,
        {
          index,
          active: resizingIndex === index,
          "aria-valuenow": valueNow,
          "aria-valuemin": movable ? position(resizePair(panelSizes, index, 0)[index]) : 0,
          "aria-valuemax": movable ? position(resizePair(panelSizes, index, 100)[index]) : 100,
        },
      );
    }
    return child;
  });

  return (
    <SplitterContext.Provider
      value={{ orientation, onResizeStart: handleResizeStart, onResizeBy: handleResizeBy }}
    >
      <div
        ref={containerRef}
        className={classNames("wim-splitter", 
          styles.root,
          styles[orientation],
          resizingIndex !== null && styles.resizing,
          className,
        )}
        data-testid="splitter-root"
        {...props}
      >
        {items}
      </div>

    </SplitterContext.Provider>
  );
};

export interface SplitterPanelProps extends React.ComponentPropsWithoutRef<"div"> {
  /** The default size of the panel in percentage. */
  defaultSize?: number;
  /** The minimum size of the panel in percentage. */
  minSize?: number;
  /** The maximum size of the panel in percentage. */
  maxSize?: number;
  /** @internal Injected size from parent Splitter. */
  size?: number;
}

const SplitterPanel = ({
  defaultSize: _defaultSize,
  minSize: _minSize,
  maxSize: _maxSize,
  size,
  style,
  className,
  children,
  ...props
}: SplitterPanelProps) => {
  // React 19 では、利用者の ref は props に入って届く
  const { ref } = props as { ref?: React.Ref<HTMLDivElement> };
  const panelRef = useRef<HTMLDivElement>(null);
  const mergedRef = useMergedRef(ref, panelRef);
  const tabStop = useScrollTabStop(panelRef, { watchChildren: true });
  const { t } = useWimTranslation(layoutNs);
  const named = Boolean(props["aria-label"] || props["aria-labelledby"]);
  return (
    <div
      className={classNames(styles.panel, className)}
      data-testid="splitter-panel"
      style={{
        ...style,
        flex: size !== undefined ? `0 0 ${size}%` : "1 1 0%",
      }}
      tabIndex={tabStop}
      // 止まるときは名前も付ける。無いと、中身がまるごと名前の代わりに読まれる（T499）。
      // 中身は利用者の画面なので、何の枠かは aria-label で渡してもらう
      // 名前を渡されたときは、止まらないあいだも group にする。役割の無い div に付けた名前は無効になる（T505）
      role={tabStop === 0 || named ? "group" : undefined}
      aria-label={tabStop === 0 && !props["aria-labelledby"] ? t("scroll_area.label") : undefined}
      {...props}
      ref={mergedRef}
    >
      {children}
    </div>
  );
};
SplitterPanel.displayName = "Splitter.Panel";

export interface SplitterHandleProps extends React.ComponentPropsWithoutRef<"div"> {
  /** @internal Injected index from parent Splitter. */
  index?: number;
  /** @internal Injected active state from parent Splitter. */
  active?: boolean;
  /** Accessible label for the resize handle */
  ariaLabel?: string;
}

const SplitterHandle = ({
  index,
  active,
  className,
  ariaLabel,
  ...props
}: SplitterHandleProps) => {
  const { t } = useWimTranslation(commonNs);
  const resolvedAriaLabel = ariaLabel ?? t("a11y.resize_panel");
  const { onResizeStart, onResizeBy, orientation } = useSplitter();

  // role="separator" with tabIndex + aria-value* is a focusable widget per ARIA 1.2,
  // but jsx-a11y does not recognise this pattern and incorrectly flags it.
  /* eslint-disable jsx-a11y/no-noninteractive-element-interactions */
  return (
    <div
      role="separator"
      aria-orientation={orientation}
      aria-label={resolvedAriaLabel}
      tabIndex={0}
      className={classNames(
        styles.handle,
        active && styles.active,
        className,
      )}
      data-testid="splitter-handle"
      {...props}
      onMouseDown={composeEventHandlers(props.onMouseDown, (e) => index !== undefined && onResizeStart(index, e))}
      onTouchStart={composeEventHandlers(props.onTouchStart, (e) => index !== undefined && onResizeStart(index, e))}
      onKeyDown={composeEventHandlers(props.onKeyDown, (e) => {
        if (index === undefined) return;
        // 横並びは ← →、縦並びは ↑ ↓ で前の面を狭める・広げる。Home / End で端まで寄せる
        const [decrease, increase] =
          orientation === "horizontal" ? ["ArrowLeft", "ArrowRight"] : ["ArrowUp", "ArrowDown"];
        const delta =
          e.key === decrease ? -KEYBOARD_STEP
          : e.key === increase ? KEYBOARD_STEP
          : e.key === "Home" ? "min"
          : e.key === "End" ? "max"
          : null;
        if (delta === null) return;
        e.preventDefault();
        onResizeBy(index, delta);
      })}
    />
  );
  /* eslint-enable jsx-a11y/no-noninteractive-element-interactions */
};
SplitterHandle.displayName = "Splitter.Handle";
Splitter.displayName = "Splitter";

const SplitterRoot = Splitter as typeof Splitter & {
  Panel: typeof SplitterPanel;
  Handle: typeof SplitterHandle;
};

SplitterRoot.Panel = SplitterPanel;
SplitterRoot.Handle = SplitterHandle;

export { SplitterRoot as Splitter };
export default SplitterRoot;
