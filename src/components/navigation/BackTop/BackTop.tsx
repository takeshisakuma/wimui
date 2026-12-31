import React, { useState, useEffect, useCallback } from "react";
import classNames from "classnames";
import { Slot, Slottable } from "@radix-ui/react-slot";
import { Icon } from "../../media/Icon/Icon";
import { useWimTranslation } from "@/i18n/useWimTranslation";
import { commonNs } from "@/i18n/generated/common";
import { scrollBehavior } from "../../_internal/scrollBehavior";
import styles from "./backtop.module.scss";
import { ChevronUpIcon } from "@/icon";

export interface BackTopProps {
  /** Target container that will be scrolled */
  target?: () => HTMLElement | Window | Document | null;
  /** Scroll height after which the button becomes visible */
  visibilityHeight?: number;
  /** Callback when clicked */
  onClick?: (e: React.MouseEvent<HTMLDivElement>) => void;
  /** Children to be rendered inside the button */
  children?: React.ReactNode;
  /** Additional class names */
  className?: string;
  /** Style attribute */
  style?: React.CSSProperties;
  /** Accessible label for the button */
  "aria-label"?: string;
  /** ID of the element that labels the button. Takes precedence over `aria-label`. */
  "aria-labelledby"?: string;
  /** ID of the element that describes the button. */
  "aria-describedby"?: string;
  /** Whether to render as a child element. */
  asChild?: boolean;
}

export const BackTop = React.forwardRef<HTMLDivElement, BackTopProps>(
  (
    {
      target = () => window,
      visibilityHeight = 400,
      onClick,
      children,
      className,
      style,
      "aria-label": ariaLabel,
      // 参照で付ける名前と説明も、ボタンへ届ける（T340）。以前は受ける口が無く、渡しても捨てられていた。
      "aria-labelledby": ariaLabelledBy,
      "aria-describedby": ariaDescribedBy,
      asChild = false,
    },
    ref,
  ) => {
    const { t } = useWimTranslation(commonNs);
    const [visible, setVisible] = useState(false);

    const getScrollTop = useCallback(
      (targetElement: HTMLElement | Window | Document) => {
        if (targetElement === window || targetElement instanceof Window) {
          return window.pageYOffset || document.documentElement.scrollTop;
        }
        if (targetElement instanceof Document) {
          return document.documentElement.scrollTop;
        }
        return (targetElement as HTMLElement).scrollTop;
      },
      [],
    );

    const handleScroll = useCallback(() => {
      const targetElement = target();
      if (!targetElement) return;

      const scrollTop = getScrollTop(targetElement);
      setVisible(scrollTop > visibilityHeight);
    }, [target, visibilityHeight, getScrollTop]);

    useEffect(() => {
      const targetElement = target();
      if (!targetElement) return;

       
      requestAnimationFrame(handleScroll); // Initial check

      targetElement.addEventListener("scroll", handleScroll);
      return () => {
        targetElement.removeEventListener("scroll", handleScroll);
      };
    }, [target, handleScroll]);

    const scrollToTop = (e: React.MouseEvent<HTMLDivElement>) => {
      const targetElement = target();
      if (!targetElement) return;

      if (targetElement === window || targetElement instanceof Window) {
        window.scrollTo({
          top: 0,
          behavior: scrollBehavior(),
        });
      } else if (targetElement instanceof Document) {
        document.documentElement.scrollTo({
          top: 0,
          behavior: scrollBehavior(),
        });
      } else {
        (targetElement as HTMLElement).scrollTo({
          top: 0,
          behavior: scrollBehavior(),
        });
      }

      onClick?.(e);
    };

    const defaultElement = (
      <div className={styles.content}>
        <Icon component={ChevronUpIcon} className={styles.icon} />
      </div>
    );

    const Component = asChild ? Slot : "div";

    return (
      <Component
        ref={ref}
        className={classNames(
          "wim-back-top",
          styles.root,
          !visible && styles.hidden,
          className,
        )}
        style={style}
        onClick={scrollToTop}
        role="button"
        tabIndex={0}
        aria-label={ariaLabelledBy ? undefined : (ariaLabel ?? t("a11y.back_to_top"))}
        aria-labelledby={ariaLabelledBy}
        aria-describedby={ariaDescribedBy}
        onKeyDown={(e) => {
          if (e.key === "Enter" || e.key === " ") {
            // 止めないと、空白でページが下へ送られ、asChild の button ではクリックが 2 回起きる
            e.preventDefault();
            e.currentTarget.click();
          }
        }}
      >
        <Slottable>{children || defaultElement}</Slottable>
      </Component>
    );
  },
);

BackTop.displayName = "BackTop";

export default BackTop;
