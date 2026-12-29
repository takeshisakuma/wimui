import React, { useContext, useEffect } from "react";
import classNames from "classnames";
import { WimColor, ComponentSizeExtended } from "../../../types/tokens";
import { getColorValue } from "../../../utilities/style-utils";
import { AnnouncedByParent, useAnnounce } from "../../_internal/useAnnounce";
import { useDelayedShow } from "../../_internal/useDelayedShow";
import styles from "./spinner.module.scss";

// 現れてから告げるまでの待ち。領域が文と一緒に差し込まれると読まれない（T353）ので、
// 空の領域が支援技術に見えてから文を入れる
const ANNOUNCE_DELAY_MS = 500;

type SpinnerProps = React.ComponentPropsWithoutRef<"div"> & {
  /**
   * Size of the spinner.
   * @default "md"
   */
  size?: ComponentSizeExtended;
  /**
   * Color of the spinner. Accepts a design token color name or "currentColor".
   * @default "primary"
   */
  color?: "currentColor" | WimColor;
  /**
   * Text label displayed next to the spinner.
   */
  label?: string;
  /**
   * Position of the label relative to the spinner.
   * @default "right"
   */
  labelPosition?: "right" | "bottom";
  /**
   * How long to wait, in milliseconds, before the spinner appears. If it is removed sooner, nothing
   * is shown, so a quick load does not flash. Until then it renders nothing and takes no space.
   * 300 is a good starting point.
   * @default 0
   */
  delay?: number;
};

/**
 * Rotating indicator that shows something is loading.
 */
export const Spinner = ({
  size = "md",
  color = "primary",
  label,
  labelPosition = "right",
  delay = 0,
  className,
  style,
  ...props
}: SpinnerProps) => {
  const mappedColors = ["primary", "secondary", "success", "warning", "danger", "neutral"];
  const useClassNameForColor = typeof color === "string" && mappedColors.includes(color);

  // Spinner は「何かを始めたあとに差し込まれる」部品なので、親の中に先に在る領域を持てない。
  // 自分の領域を空で置き、少し待ってから文を入れる。ほかの部品と違い、現れたこと自体が告げる
  // 出来事なので、最初の描画でも告げる。中身ごと告げる親（InfiniteScroll）の中では黙る
  const announcedByParent = useContext(AnnouncedByParent);
  const shown = useDelayedShow(true, delay);
  const selfAnnounce = shown && Boolean(label) && !announcedByParent;
  const { announce, clear, region } = useAnnounce();
  useEffect(() => {
    if (selfAnnounce && label) announce(label, { delay: ANNOUNCE_DELAY_MS });
    else clear();
  }, [selfAnnounce, label, announce, clear]);

  if (!shown) return null;

  return (
    <div
      className={classNames(
        styles.container,
        label && styles[`label-${labelPosition}`],
        className,
      )}
      // T228: `label` を描画するときだけ live region にする。ラベルが無い場合
      // の中身は回る図形だけで、読み上げる内容の変化が起きない ──「ARIA は
      // 付いているのに機能していない」状態になり、`LoadingOverlay` のように
      // 自前の live region を持つ親の中では領域が二重になっていた。
      style={{
        color: !useClassNameForColor ? getColorValue(color) : undefined,
        ...(style as React.CSSProperties),
      }}
      {...props}
    >
      <svg
        className={classNames("wim-spinner", 
          styles.root,
          styles[size],
          useClassNameForColor && styles[color as string],
        )}
        viewBox="0 0 50 50"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        // 回る図形は飾り。告げる文は `label`（role="status"）が持つ。付けないと、名前の無い
        // 「画像」として読み上げの木に残る（T351。axe は role="img" を書いた svg しか見ない）
        aria-hidden="true"
      >
        <circle
          className={styles.track}
          cx="25"
          cy="25"
          r="20"
          stroke="currentColor"
          strokeWidth="4"
        />
        <circle
          className={styles.head}
          cx="25"
          cy="25"
          r="20"
          stroke="currentColor"
          strokeWidth="4"
          strokeLinecap="round"
          strokeDasharray="126"
          strokeDashoffset="100"
        />
      </svg>
      {label && <span className={styles.label}>{label}</span>}
      {selfAnnounce && region}
    </div>
  );
};
