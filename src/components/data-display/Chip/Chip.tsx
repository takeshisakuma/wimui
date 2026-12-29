import React from "react";
import { useWimTranslation } from "@/i18n/useWimTranslation";
import { commonNs } from "@/i18n/generated/common";
import classNames from "classnames";
import { Slot, Slottable } from "@radix-ui/react-slot";
import { Icon } from "../../media/Icon/Icon";
import { mergeRefs } from "../../_internal/mergeRefs";
import { ComponentSizeBasic, IndicatorIntent, IndicatorVariant } from "../../../types/tokens";
import styles from "./chip.module.scss";
import { CloseIcon } from "@/icon";

// HTML の `content`（文字列）を外さないと、「文字列かつ ReactNode」になり、要素を渡せない（T474）
export type ChipProps = Omit<React.HTMLAttributes<HTMLElement>, "content"> & {
  /**
   * If true, the chip will be rendered as its child, merging its props onto that child.
   * Cannot be combined with `onDelete` (T99).
   */
  asChild?: boolean;
  /** Content to display */
  children?: React.ReactNode;
  /** Content to display (alternative to children) */
  content?: React.ReactNode;
  /** Click event. When provided, the chip behaves as a button. */
  onClick?: (e: React.MouseEvent<HTMLButtonElement | HTMLSpanElement>) => void;
  /** Delete event. When provided, a × button is shown. */
  onDelete?: (e: React.SyntheticEvent) => void;
  /** Avatar (e.g. an image or initials) */
  avatar?: React.ReactNode;
  /** Icon */
  icon?: React.ReactNode;
  /** Whether the chip is selected */
  selected?: boolean;
  /** Whether the chip is disabled */
  disabled?: boolean;
  /** Intent (semantic state) */
  intent?: IndicatorIntent;
  /** Visual style variant */
  variant?: IndicatorVariant;
  /** Size */
  size?: ComponentSizeBasic;
  /** Accessible label for the delete button. By default it names a text chip ("Delete {content}"). */
  deleteAriaLabel?: string;
  /** Additional class names */
  className?: string;
};

/**
 * Interactive token used for selection, filtering, or input.
 */
export const Chip = React.forwardRef<HTMLElement, ChipProps>(
  (
    {
      asChild = false,
      children,
      content,
      onClick,
      onDelete,
      avatar,
      icon,
      selected = false,
      disabled = false,
      // 既定は `neutral`（T250 ①）。Chip は IndicatorBase を通らず自前で
      // styles[intent] を引くので、既定値もここに独立して書かれている。
      // 理由を JSDoc ではなくここに置くのは、prop の説明が llms-full.txt へ
      // そのまま流れる＝外部 AI に届く英語の規範文だから（日本語の経緯が混ざる）。
      intent = "neutral",
      variant = "solid",
      size = "md",
      deleteAriaLabel,
      className,
      ...props
    },
    ref,
  ) => {
    const { t } = useWimTranslation(commonNs);
    if (asChild && onDelete) {
      throw new Error(
        "[wimui] Chip: `asChild` cannot be combined with `onDelete`. " +
          "Use a removable Chip without asChild, or put the delete control on the slotted child yourself.",
      );
    }

    // 押せて、削除もできるチップは、ボタンを 2 つ並べる。<button> の中に <button> は置けない（T462）
    const split = !!onClick && !!onDelete && !disabled;
    const Component = asChild ? Slot : (onClick && !split ? "button" : "span");
    const ariaDisabled = props["aria-disabled"] === true || props["aria-disabled"] === "true";
    const looksDisabled = disabled || ariaDisabled;
    // 並べるときは、aria-* と tabIndex は押すボタンの話なので、根（ただの span）ではなくそちらへ渡す
    const rootProps: Record<string, unknown> = {};
    const actionProps: Record<string, unknown> = {};
    for (const [key, value] of Object.entries(props)) {
      (split && (key.startsWith("aria-") || key === "tabIndex") ? actionProps : rootProps)[key] = value;
    }
    const finalContent = content ?? children;
    // 何を消すかを名前に入れる。以前はどの Chip でも「Delete」で、MultiSelect の選んだ値のように
    // 並べると読み上げでは区別できなかった（T453。Tag の T441 と同じ形）。文字でない中身は「Delete」だけ
    const resolvedDeleteAriaLabel =
      deleteAriaLabel ??
      (finalContent && typeof finalContent != "object"
        ? t("a11y.delete_named", { name: finalContent })
        : t("a11y.delete"));

    const leading = avatar ? (
      <span className={styles.avatar}>{avatar}</span>
    ) : icon ? (
      <span className={styles.icon}>{icon}</span>
    ) : null;

    return (
      <Component
        ref={mergeRefs(ref)}
        className={classNames("wim-chip", 
          styles.root,
          styles[intent],
          styles[variant],
          styles[size],
          selected && styles.selected,
          split && styles.split,
          onClick && !looksDisabled && styles.clickable,
          looksDisabled && styles.disabled,
          className,
        )}
        onClick={!disabled && !split ? onClick : undefined}
        {...((!asChild && onClick && !split) ? { disabled } : {})}
        type={asChild ? undefined : (onClick && !split ? "button" : undefined)}
        {...(rootProps as React.HTMLAttributes<HTMLElement>)}
      >
        {!split && leading}
        {/*
          Slottable は Slot の直下に置く（Button と同じ形。Fragment で包んでも見つけられない）。
          以前は `<span class=label>` で包んでいたため、asChild 時に Slot が
          Slottable を見つけられず必ず落ちていた（T99）。
        */}
        {asChild ? (
          <Slottable>{finalContent}</Slottable>
        ) : split ? (
          <button type="button" className={styles.action} onClick={onClick} {...actionProps}>
            {leading}
            <span className={styles.label}>{finalContent}</span>
          </button>
        ) : (
          <span className={styles.label}>{finalContent}</span>
        )}
        {onDelete && !disabled && (
          <button
            type="button"
            className={styles.delete}
            data-chip-delete
            onClick={(e) => {
              e.stopPropagation();
              onDelete(e);
            }}
            aria-label={resolvedDeleteAriaLabel}
          >
            <Icon component={CloseIcon} size="sm" />
          </button>
        )}
      </Component>
    );
  },
);

Chip.displayName = "Chip";
