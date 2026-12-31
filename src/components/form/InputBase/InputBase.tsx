import React from "react";
import { useWimTranslation } from "@/i18n/useWimTranslation";
import { commonNs } from "@/i18n/generated/common";
import classNames from "classnames";
import { Icon } from "../../media/Icon/Icon";
import { WimIntent, FieldIntent, FieldWidth, FieldVariant } from "../../../types/tokens";
import localStyles from "./input-base.module.scss";

export type InputBaseIcon = {
  name: React.ComponentProps<typeof Icon>["name"];
  onClick?: (e: React.MouseEvent<HTMLButtonElement>) => void;
  color?: React.ComponentProps<typeof Icon>["color"];
  ariaLabel?: string;
  className?: string;
  /** Whether the icon should be rotated 180deg */
  rotated?: boolean;
  /**
   * Marks a clickable icon as a pointer-only affordance that repeats what the
   * control already does from the keyboard (the chevron of a combobox, the
   * clock of a time field). It stays clickable but is taken out of the tab
   * order and hidden from assistive technology, so it needs no name.
   */
  decorative?: boolean;
};

export type InputBaseProps = {
  /** Inner form control element(s) wrapped by the shell */
  children: React.ReactNode;
  /** Semantic intent of the field (e.g. error state) */
  intent?: FieldIntent | WimIntent;
  /** Visual style variant of the field */
  variant?: FieldVariant;
  /** Whether to take full width of parent */
  fullWidth?: boolean;
  /** Fixed width of the field (width token, CSS value, or number in px) */
  width?: FieldWidth | string | number;
  /** Additional class names */
  className?: string;
  /** Whether the field is disabled */
  disabled?: boolean;
  /** Icon name to display on the left side */
  leftIcon?: React.ComponentProps<typeof Icon>["name"];
  /** Color of the left icon */
  leftIconColor?: React.ComponentProps<typeof Icon>["color"];
  /** Callback when the left icon is clicked (renders the icon as a button) */
  onLeftIconClick?: (e: React.MouseEvent<HTMLButtonElement>) => void;
  /** Aria label for the left icon button */
  leftIconAriaLabel?: string;
  /** Icons to display on the right side */
  rightIcons?: InputBaseIcon[];
  /**
   * Static text shown after the control, inside the same shell — a unit such
   * as `kg`, `%` or `円`. It sits in the flex flow, so the control shrinks to
   * make room rather than running underneath it.
   */
  suffix?: React.ReactNode;
  /** `id` for the suffix, so the control can point `aria-describedby` at it */
  suffixId?: string;
  /** Whether to show a clear button when value is present */
  allowClear?: boolean;
  /** Whether the field currently has a value (controls clear button visibility) */
  hasValue?: boolean;
  /** Callback when the clear button is clicked */
  onClear?: () => void;
  /** Aria label for the clear button */
  clearAriaLabel?: string;
  /** Custom styles for internal parts */
  styles?: {
    root?: string;
    inner?: string;
    icon?: string;
    icons?: string;
    iconItem?: string;
    iconButton?: string;
  };
};

/**
 * フォーム入力コンポーネント（Input, SearchInput, Select等）の外殻となる共用語コンポーネント。
 * prefix/suffix（アイコン）や clearable（クリアボタン）の配置とレイアウトを統一します。
 */
export const InputBase = ({
  children,
  intent = "default",
  variant = "outline",
  fullWidth = false,
  width,
  className,
  disabled: isDisabled,
  leftIcon,
  leftIconColor,
  onLeftIconClick,
  leftIconAriaLabel,
  rightIcons = [],
  suffix,
  suffixId,
  allowClear,
  hasValue,
  onClear,
  clearAriaLabel,
  styles: stylesProp,
}: InputBaseProps) => {
  const { t } = useWimTranslation(commonNs);
  const resolvedLeftIconAriaLabel = leftIconAriaLabel ?? t("a11y.left_icon_action");
  const resolvedClearAriaLabel = clearAriaLabel ?? t("a11y.clear_input");
  const isSemanticWidth =
    typeof width === "string" && ["xs", "sm", "md", "lg", "xl"].includes(width);

  const childrenWithClasses = React.Children.map(children, (child) => {
    if (!React.isValidElement(child)) return child;
    
    return React.cloneElement(child as React.ReactElement<Record<string, unknown>>, {
      disabled: isDisabled ? true : (child.props as Record<string, unknown>).disabled,
      className: classNames((child.props as Record<string, unknown>).className as string, localStyles.inner, stylesProp?.inner),
    });
  });
  const effectiveHasCustomWidth = width !== undefined && !isSemanticWidth && !fullWidth;
  const effectiveSemanticWidth = isSemanticWidth && !fullWidth ? width : undefined;

  const getIconColor = (
    customColor?: React.ComponentProps<typeof Icon>["color"],
  ) => {
    if (isDisabled) return "disabled";
    if (customColor) return customColor;
    if (intent === "danger") return "danger";
    if (intent === "warning") return "warning";
    if (intent === "success") return "success";
    return "secondary";
  };

  const finalRightIcons = [...rightIcons];
  if (allowClear && hasValue && !isDisabled) {
    finalRightIcons.push({
      name: "CloseIcon",
      onClick: (e) => {
        e.stopPropagation();
        // 消去ボタンは、値が空になると描かれなくなる。フォーカスを置いたまま消えると、フォーカスは
        // 文書（body）へ落ち、キーボードの利用者は Tab で入力欄を探し直すことになる（T392）。
        // 消える前に、この欄の操作要素（入力欄か、選択系の引き金）へ移しておく。
        const control = e.currentTarget.closest(".wim-input-base")?.querySelector<HTMLElement>(`.${localStyles.inner}`);
        onClear?.();
        control?.focus();
      },
      ariaLabel: resolvedClearAriaLabel,
    });
  }

  const widthClassName = effectiveSemanticWidth 
    ? localStyles[`width${effectiveSemanticWidth.charAt(0).toUpperCase()}${effectiveSemanticWidth.slice(1)}`]
    : undefined;

  return (
    <div
      className={classNames("wim-input-base", 
        localStyles.root,
        intent && localStyles[intent],
        isDisabled && localStyles.disabled,
        localStyles[variant],
        fullWidth && localStyles.fullWidth,
        effectiveHasCustomWidth && localStyles.hasCustomWidth,
        widthClassName,
        leftIcon && localStyles.hasLeftIcon,
        (finalRightIcons.length > 0 || allowClear) && localStyles.hasRightIcon,
        (finalRightIcons.length >= 2 || (rightIcons.length >= 1 && allowClear)) && localStyles.hasMultipleRightIcons,
        className,
        stylesProp?.root,
      )}

      style={
        effectiveHasCustomWidth
          ? ({
              "--wim-input-width":
                typeof width === "number" ? `${width}px` : width,
            } as React.CSSProperties)
          : undefined
      }
    >
      {leftIcon && (
        <div
          className={classNames(
            localStyles.icon,
            localStyles.left,
            onLeftIconClick && localStyles.clickable,
            stylesProp?.icon,
          )}
        >
          {onLeftIconClick ? (
            <button
              type="button"
              onClick={onLeftIconClick}
              className={classNames(localStyles.iconButton, stylesProp?.iconButton)}
              aria-label={resolvedLeftIconAriaLabel}
              disabled={isDisabled}
            >
              <Icon
                name={leftIcon}
                size="md"
                color={getIconColor(leftIconColor)}
              />
            </button>
          ) : (
            <Icon
              name={leftIcon}
              size="md"
              color={getIconColor(leftIconColor)}
            />
          )}
        </div>
      )}
      {childrenWithClasses}
      {suffix !== undefined && suffix !== null && suffix !== "" && (
        <span
          id={suffixId}
          className={classNames(
            localStyles.suffix,
            finalRightIcons.length > 0 && localStyles.suffixClearsIcons,
          )}
          data-testid="input-suffix"
        >
          {suffix}
        </span>
      )}
      {finalRightIcons.length > 0 && (
        <div
          className={classNames(
            localStyles.icons,
            localStyles.right,
            stylesProp?.icons,
          )}
        >
          {finalRightIcons.map((icon, index) => (
            <div
              // アイコンの名前を入れない。押すと絵が替わるボタン（パスワードの表示切り替え）が作り直され、
              // フォーカスが body へ落ちる。消去ボタンは末尾に足すので、番号はずれない
              key={index}
              className={classNames(
                localStyles.iconItem,
                icon.onClick && localStyles.clickable,
                icon.rotated && localStyles.rotated,
                icon.className,
                stylesProp?.iconItem,
              )}
            >
              {icon.onClick ? (
                <button
                  type="button"
                  onClick={icon.onClick}
                  className={classNames(localStyles.iconButton, stylesProp?.iconButton)}
                  // 無効の入力欄の中に、押せて Tab で届くボタンが残っていた（T311）。入力欄と一緒に無効にする。
                  disabled={isDisabled}
                  // 飾りの扱いのアイコン（コンボボックスの山形など）は、キーボードの操作を入力欄そのものが
                  // 持っている。押せるままにして、Tab の停止点と読み上げからは外す。
                  tabIndex={icon.decorative ? -1 : undefined}
                  aria-hidden={icon.decorative || undefined}
                  aria-label={icon.decorative ? undefined : (icon.ariaLabel ?? t("a11y.right_icon_action"))}
                >
                  <Icon
                    name={icon.name}
                    size="md"
                    color={getIconColor(icon.color)}
                  />
                </button>
              ) : (
                <Icon
                  name={icon.name}
                  size="md"
                  color={getIconColor(icon.color)}
                />
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
};
