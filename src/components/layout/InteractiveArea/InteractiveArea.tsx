import React, { ReactNode } from "react";
import classNames from "classnames";
import { ComponentSizeBasic } from "../../../types/tokens";
import localStyles from "./interactive-area.module.scss";

export type InteractiveAreaProps = Omit<
  React.ComponentPropsWithoutRef<"div">,
  "title" | "description"
> & {
  /**
   * Area title
   */
  title?: ReactNode;
  /**
   * Area description
   */
  description?: ReactNode;
  /**
   * Icon to display
   */
  icon?: ReactNode;
  /**
   * Action elements (buttons, etc.)
   */
  actions?: ReactNode;
  /**
   * Border variant
   */
  variant?: "dashed" | "solid" | "none";
  /**
   * Background variant
   */
  bgVariant?: "default" | "transparent" | "muted";
  /**
   * Size variation
   */
  size?: ComponentSizeBasic;
  /**
   * Horizontal alignment of the icon, text and actions. Centred content only reads
   * as deliberate when the area is the one thing in its region — a drop target or a
   * whole result page. Inside a card, a table or a column of prose, use `"start"`
   * so the block lines up with the text around it.
   * @default "center"
   */
  align?: "start" | "center";
  /**
   * Whether the area is currently in a dragging state (for dropzone)
   */
  isDragging?: boolean;
  /**
   * Whether the area is clickable
   */
  isClickable?: boolean;
  /**
   * Whether the area is disabled
   */
  disabled?: boolean;
  /**
   * Custom styles for internal parts
   */
  styles?: {
    inner?: string;
    icon?: string;
    title?: string;
    description?: string;
    content?: string;
    actions?: string;
  };
};

/**
 * A base component for creating interactive surfaces like Dropzones, EmptyStates, etc.
 */
export const InteractiveArea = React.forwardRef<HTMLDivElement, InteractiveAreaProps>(
  (
    {
      title,
      description,
      icon,
      actions,
      variant = "dashed",
      bgVariant = "default",
      size = "md",
      // 既定は中央のまま（この部品の本来の用途はドロップ領域と結果ページで、
      // どちらもその領域を丸ごと占める）。`start` は、カードや表の中に置くとき。
      align = "center",
      isDragging = false,
      isClickable = false,
      disabled = false,
      className,
      children,
      styles: stylesProp,
      ...props
    },
    ref,
  ) => {
    // aria-disabled を渡したときも無効の見た目にする（T462）。フォーカスは残し、押下は使う側が止める
    const looksDisabled =
      disabled || props["aria-disabled"] === true || props["aria-disabled"] === "true";
    return (
      <div
        ref={ref}
        className={classNames("wim-interactive-area", 
          localStyles.root,
          localStyles[variant],
          localStyles[bgVariant],
          localStyles[size],
          align === "center" ? localStyles.alignCenter : localStyles.alignStart,
          isDragging && localStyles.dragging,
          isClickable && !looksDisabled && localStyles.clickable,
          looksDisabled && localStyles.disabled,
          className,
        )}
        data-variant={variant}
        data-bg-variant={bgVariant}
        data-size={size}
        data-align={align}
        data-disabled={disabled}
        data-dragging={isDragging}
        /* 無効時に `role="button"` を出さないのは意図（押せないものを押せる
           ように読ませない）。ただし**呼び出し側の `aria-label` はそのまま残る**
           ので、generic に名前が付いた状態になる ── axe の `aria-prohibited-attr`
           （T205。`Dropzone/Disabled` で実測）。名前があるときだけ `group` に
           落として、名前を読める形にする。 */
        role={
          isClickable && !disabled
            ? "button"
            : props["aria-label"] || props["aria-labelledby"]
              ? "group"
              : undefined
        }
        tabIndex={isClickable && !disabled ? 0 : undefined}
        aria-disabled={disabled || undefined}
        {...props}
        // スプレッドのあとに置く。この処理は、中で props.onKeyDown を呼ぶ（T347）。
        onKeyDown={(e) => {
          // 中のボタンや入力欄で押したキーは、その要素のもの。面にフォーカスがあるときだけ押す
          if (isClickable && !disabled && e.target === e.currentTarget && (e.key === "Enter" || e.key === " ")) {
            e.preventDefault();
            e.currentTarget.click();
          }
          props.onKeyDown?.(e);
        }}
        onClick={(e) => {
          if (disabled) {
            e.preventDefault();
            return;
          }
          props.onClick?.(e);
        }}
      >
        <div className={classNames(localStyles.inner, stylesProp?.inner)}>
          {icon && (
            <div className={classNames(localStyles.icon, stylesProp?.icon)}>
              {icon}
            </div>
          )}
          {(title || description) && (
            <div className={localStyles.text}>
              {title && (
                <div className={classNames(localStyles.title, stylesProp?.title)}>
                  {title}
                </div>
              )}
              {description && (
                <div
                  className={classNames(
                    localStyles.description,
                    stylesProp?.description,
                  )}
                >
                  {description}
                </div>
              )}
            </div>
          )}
          {children && (
            <div className={classNames(localStyles.content, stylesProp?.content)}>
              {children}
            </div>
          )}
          {actions && (
            <div className={classNames(localStyles.actions, stylesProp?.actions)}>
              {actions}
            </div>
          )}
        </div>
      </div>
    );
  },
);

InteractiveArea.displayName = "InteractiveArea";
