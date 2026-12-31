import React, { useState, useEffect, useRef, useCallback } from "react";
import classNames from "classnames";
import { mergeRefs } from "../../_internal/mergeRefs";
import styles from "./affix.module.scss";
import { observeMove } from "../../_internal/observeMove";

export interface AffixProps {
  /** Offset distance from the top of the window (in pixels) */
  offsetTop?: number;
  /** Offset distance from the bottom of the window (in pixels) */
  offsetBottom?: number;
  /** Callback when the affix state changes */
  onChange?: (lastAffixed: boolean) => void;
  /** Target container that will be scrolled */
  target?: () => HTMLElement | Window | null;
  /** Children to be rendered inside the affix */
  children: React.ReactNode;
  /** Additional class names */
  className?: string;
  /** Style attribute */
  style?: React.CSSProperties;
}

interface AffixState {
  affixStyle?: React.CSSProperties;
  placeholderStyle?: React.CSSProperties;
  isAffixed: boolean;
}

/**
 * Pins children while scrolling.
 *
 * `ref` points at the in-flow placeholder (the outer element), not the
 * `position: fixed` inner wrapper. After the inner content sticks, measure
 * this node for document position — the children's rect is the viewport edge.
 */
export const Affix = React.forwardRef<HTMLDivElement, AffixProps>(function Affix(
  {
    offsetTop,
    offsetBottom,
    onChange,
    target = () => window,
    children,
    className,
    style,
  },
  ref,
) {
  const [state, setState] = useState<AffixState>({
    isAffixed: false,
  });
  const placeholderRef = useRef<HTMLDivElement>(null);
  const fixedRef = useRef<HTMLDivElement>(null);
  const timeoutRef = useRef<number | null>(null);
  const affixedRef = useRef<boolean>(false);

  const updatePosition = useCallback((remeasure = false) => {
    if (!placeholderRef.current) return;

    const targetElement = target();
    if (!targetElement) return;

    // 固定中の置き場は、固定した時点の幅と高さを px で持つ。窓の大きさが変わったら、いったん外して測り直す
    const placeholder = placeholderRef.current;
    const fixed = fixedRef.current;
    const saved = remeasure && affixedRef.current && fixed ? [placeholder.style.cssText, fixed.style.cssText] : null;
    if (saved && fixed) {
      placeholder.style.width = placeholder.style.height = "";
      fixed.style.cssText = "";
    }
    const placeholderRect = placeholder.getBoundingClientRect();
    if (saved && fixed) [placeholder.style.cssText, fixed.style.cssText] = saved;
    const targetRect =
      targetElement === window || targetElement instanceof Window
        ? { top: 0, bottom: window.innerHeight }
        : (targetElement as HTMLElement).getBoundingClientRect();

    let newIsAffixed = false;
    let newAffixStyle: React.CSSProperties | undefined;
    let newPlaceholderStyle: React.CSSProperties | undefined;

    if (offsetTop !== undefined && placeholderRect.top < targetRect.top + offsetTop) {
      newIsAffixed = true;
      newAffixStyle = {
        position: "fixed",
        top: targetRect.top + offsetTop,
        width: placeholderRect.width,
        height: placeholderRect.height,
        zIndex: 1000,
      };
      newPlaceholderStyle = {
        width: placeholderRect.width,
        height: placeholderRect.height,
      };
    } else if (offsetBottom !== undefined && placeholderRect.bottom > targetRect.bottom - offsetBottom) {
        newIsAffixed = true;
        newAffixStyle = {
          position: "fixed",
          bottom: window.innerHeight - targetRect.bottom + offsetBottom,
          width: placeholderRect.width,
          height: placeholderRect.height,
          zIndex: 1000,
        };
        newPlaceholderStyle = {
          width: placeholderRect.width,
          height: placeholderRect.height,
        };
    }

    if (newIsAffixed !== affixedRef.current) {
      affixedRef.current = newIsAffixed;
      onChange?.(newIsAffixed);
    }

    setState((prevState) => {
      // Only update state if values actually changed to prevent unnecessary re-renders
      if (
        prevState.isAffixed === newIsAffixed &&
        JSON.stringify(prevState.affixStyle) ===
          JSON.stringify(newAffixStyle) &&
        JSON.stringify(prevState.placeholderStyle) ===
          JSON.stringify(newPlaceholderStyle)
      ) {
        return prevState;
      }
      return {
        isAffixed: newIsAffixed,
        affixStyle: newAffixStyle,
        placeholderStyle: newPlaceholderStyle,
      };
    });
  }, [offsetTop, offsetBottom, target, onChange]);

  useEffect(() => {
    const targetElement = target();
    if (!targetElement) return;

    const handleScroll = () => {
      if (timeoutRef.current) {
        window.cancelAnimationFrame(timeoutRef.current);
      }
      timeoutRef.current = window.requestAnimationFrame(() => updatePosition());
    };
    const handleResize = () => {
      if (timeoutRef.current) {
        window.cancelAnimationFrame(timeoutRef.current);
      }
      timeoutRef.current = window.requestAnimationFrame(() => updatePosition(true));
    };

    targetElement.addEventListener("scroll", handleScroll);
    window.addEventListener("resize", handleResize);

    // スクロールしなくても、置き場の位置は変わる（上にある中身の高さが変わったとき）。以前は scroll と
    // resize しか聞いておらず、置き場が画面の中へ戻っても、固定が解けなかった（T344）。
    const stopObservingMove = placeholderRef.current ? observeMove(placeholderRef.current, handleScroll) : undefined;

    // Initial check
    updatePosition();

    return () => {
      targetElement.removeEventListener("scroll", handleScroll);
      window.removeEventListener("resize", handleResize);
      stopObservingMove?.();
      if (timeoutRef.current) {
        window.cancelAnimationFrame(timeoutRef.current);
      }
    };
  }, [target, updatePosition]);

  return (
    <div
      ref={mergeRefs(placeholderRef, ref)}
      style={{ ...state.placeholderStyle, ...style }}
      className={classNames(className)}
    >
      <div
        ref={fixedRef}
        className={classNames("wim-affix", styles.root, state.isAffixed && styles.affixed)}
        style={state.affixStyle}
      >
        {children}
      </div>
    </div>
  );
});

Affix.displayName = "Affix";

export default Affix;
