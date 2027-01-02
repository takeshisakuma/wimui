import React from "react";
import classNames from "classnames";
import { useWimTranslation } from "@/i18n/useWimTranslation";
import { layoutNs } from "@/i18n/generated/layout";
import styles from "./scroll-area.module.scss";

type ScrollAreaProps = React.ComponentPropsWithoutRef<"div"> & {
  /** Content to display (alternative to children) */
  text?: React.ReactNode;
  /** Content to display */
  children?: React.ReactNode;
  /** Axis along which scrolling is allowed */
  scrollAxis?: "x" | "y" | "both";
  /** Maximum height before scrolling (a CSS value, so units other than px are supported) */
  maxHeight?: string;
};

export const ScrollArea = ({
  text,
  children,
  scrollAxis = "y",
  maxHeight = `10rem`,
  style,
  className,
  ...props
}: ScrollAreaProps) => {
  const { t } = useWimTranslation(layoutNs);
  const combinedStyle: React.CSSProperties = {
    maxHeight,
    overflowX: scrollAxis === "x" || scrollAxis === "both" ? "auto" : "hidden",
    overflowY: scrollAxis === "y" || scrollAxis === "both" ? "auto" : "hidden",
    ...style,
  };

  return (
    <div
      className={classNames("wim-scroll-area", styles.root, className)}
      style={combinedStyle}
      tabIndex={0}
      // Tab で止まるのに役割も名前も無いと、中身の文がまるごと名前の代わりに読まれる（T499）。
      // ランドマーク（region）にはしない ── 1 ページに何個も置かれる
      role="group"
      aria-label={props["aria-labelledby"] ? undefined : t("scroll_area.label")}
      {...props}
    >
      {children || text}
    </div>
  );
};
