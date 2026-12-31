import React, { useState, useRef, useEffect, forwardRef } from "react";
import classNames from "classnames";
import { Slot, Slottable } from "@radix-ui/react-slot";
import { Icon } from "../../media/Icon/Icon";
import { useIndicator } from "../../_internal/useIndicator";
import { useMergedRef } from "../../../hooks/useMergedRef";
import { FieldTemplate } from "../FieldTemplate/FieldTemplate";
import { ComponentSizeBasic } from "../../../types/tokens";
import { getRovingIndex, isRovingKey } from "../../_internal/rovingIndex";
import { HiddenFormValue } from "../../_internal/HiddenFormValue";
import styles from "./toggle-group.module.scss";
import { useRequiredHint } from "../../_internal/useRequiredHint";

export type Option = {
  label?: string;
  value: string;
  iconName?: React.ComponentProps<typeof Icon>["name"]; // Name from Icon component
  disabled?: boolean;
};

type ToggleGroupProps = {
  /** List of toggle options */
  options: Option[];
  /** Selected value(s) (controlled) */
  value?: string | string[];
  /** Initially selected value(s) (uncontrolled) */
  defaultValue?: string | string[];
  /** Callback when the selection changes */
  onChange?: (value: string | string[]) => void;
  /** Whether one or multiple options can be selected */
  selectionMode?: "single" | "multiple";
  /** Size of the toggle buttons */
  size?: ComponentSizeBasic;
  /** Whether to take full width of parent */
  fullWidth?: boolean;
  /** Additional class names */
  className?: string;
  /** Whether the group is disabled */
  disabled?: boolean;
  /** Group label */
  label?: string;
  /** Error message */
  error?: string;
  /** Whether to show the required indicator */
  required?: boolean;
  /** Layout direction of label and field */
  layout?: "vertical" | "horizontal";
  /** Unique ID for the component */
  id?: string;
  /**
   * Field name used when a surrounding `<form>` is submitted. The selected value is sent
   * (one entry per selected option when `selectionMode="multiple"`).
   */
  name?: string;
  /**
   * If true, merge group props onto the child element.
   */
  asChild?: boolean;
  /** Optional children used when asChild is true */
  children?: React.ReactNode;
  /** Accessible label when no visible label is provided */
  "aria-label"?: string;
  /** ID of the element that labels the group */
  "aria-labelledby"?: string;
  /** ID of the element that describes the group, such as help text */
  "aria-describedby"?: string;
};

/**
 * ToggleGroup component allows users to select one or multiple options from a set of buttons.
 */
export const ToggleGroup = forwardRef<HTMLDivElement, ToggleGroupProps>(({
  options,
  value,
  defaultValue,
  onChange,
  selectionMode = "single",
  size = "md",
  fullWidth = false,
  className,
  "aria-label": ariaLabel,
  "aria-labelledby": ariaLabelledBy,
  "aria-describedby": ariaDescribedBy,
  disabled = false,
  label,
  error,
  required,
  layout = "vertical",
  id: customId,
  name,
  asChild = false,
  children,
}, ref) => {
  const generatedId = React.useId();
  const id = customId || `wim-toggle-group-${generatedId}`;
  const labelId = `${id}-label`;
  const errorId = `${id}-error`;
  // 1 つだけ選ぶときは `radiogroup` で、属性で渡せる。複数選ぶときの `toolbar` は持てない
  const isSingle = selectionMode === "single";
  const [requiredId, requiredHint] = useRequiredHint(required && !isSingle, id);
  const isControlled = value !== undefined;
  const [internalValue, setInternalValue] = useState<string | string[]>(
    defaultValue ?? (selectionMode === "multiple" ? [] : ""),
  );

  const currentValue = isControlled ? value : internalValue;

  const { containerRef, sliderStyle, isReady } = useIndicator({
    activeSelector: `.${styles.active}`,
    dependence: options.length,
  });

  const buttonRefs = useRef<(HTMLButtonElement | null)[]>([]);

  const firstNonDisabledIndex = options.findIndex((o) => !o.disabled);

  const getInitialFocusIndex = () => {
    if (selectionMode === "single") {
      const initVal = isControlled ? value : defaultValue;
      if (typeof initVal === "string") {
        const idx = options.findIndex((o) => !o.disabled && o.value === initVal);
        if (idx >= 0) return idx;
      }
    }
    return firstNonDisabledIndex >= 0 ? firstNonDisabledIndex : 0;
  };

  const [focusedIndex, setFocusedIndex] = useState(getInitialFocusIndex);

  // single モードで controlled value が変わったときに focusedIndex を同期する
  useEffect(() => {
    if (selectionMode === "single" && isControlled && typeof value === "string") {
      const idx = options.findIndex((o) => !o.disabled && o.value === value);
      if (idx >= 0) setFocusedIndex(idx);
    }
  }, [value, selectionMode, isControlled, options]);

  const handleToggle = (optionValue: string) => {
    let newValue: string | string[];

    if (selectionMode === "multiple") {
      const currentArray = Array.isArray(currentValue) ? currentValue : [];
      if (currentArray.includes(optionValue)) {
        newValue = currentArray.filter((v) => v !== optionValue);
      } else {
        newValue = [...currentArray, optionValue];
      }
    } else {
      newValue = currentValue === optionValue ? "" : optionValue;
    }

    if (!isControlled) {
      setInternalValue(newValue);
    }

    onChange?.(newValue);
  };

  const isSelected = (optionValue: string) => {
    if (selectionMode === "multiple") {
      return (Array.isArray(currentValue) ? currentValue : []).includes(
        optionValue,
      );
    }
    return currentValue === optionValue;
  };

  // 覚えている位置の項目が、減ったり無効になったりすると、Tab で止まる項目が無くなる。選択中（無ければ先頭）へ戻す
  const selectedIndex = options.findIndex((o) => !o.disabled && isSelected(o.value));
  const tabStopIndex =
    options[focusedIndex] && !options[focusedIndex].disabled
      ? focusedIndex
      : selectedIndex >= 0
        ? selectedIndex
        : firstNonDisabledIndex;

  const handleKeyDown = (currentIndex: number, e: React.KeyboardEvent) => {
    if (!isRovingKey(e.key)) return;
    e.preventDefault();
    // 無効の項目は飛ばす（T366。計算は rovingIndex）
    const newIndex = getRovingIndex({
      key: e.key,
      current: currentIndex,
      count: options.length,
      isDisabled: (i) => !!options[i].disabled,
    });

    if (newIndex !== null && newIndex !== currentIndex) {
      setFocusedIndex(newIndex);
      buttonRefs.current[newIndex]?.focus();
      // 移った先がもう選ばれていれば、切り替え（＝解除）しない
      if (selectionMode === "single" && !isSelected(options[newIndex].value)) {
        handleToggle(options[newIndex].value);
      }
    }
  };

  // single: radiogroup / multiple: toolbar
  const containerRole = isSingle ? "radiogroup" : "toolbar";
  const firstItemId = `${id}-item-0`;
  const Component = asChild ? Slot : "div";

  return (
    <FieldTemplate
      label={label}
      error={error}
      required={required}
      layout={layout}
      labelId={labelId}
      htmlFor={firstItemId}
      errorId={errorId}
      className={className}
    >
      {requiredHint}
      <Component
        ref={useMergedRef(containerRef, ref)}
        id={id}
        className={classNames("wim-toggle-group", 
          styles.root,
          styles[size],
          styles[selectionMode],
          fullWidth && styles.fullWidth,
          isReady && styles.ready,
          error && styles.danger,
        )}
        role={containerRole}
        aria-label={ariaLabel}
        aria-labelledby={label ? labelId : ariaLabelledBy}
        aria-orientation="horizontal"
        aria-required={(isSingle && required) || undefined}
        aria-invalid={error ? true : undefined}
        aria-describedby={[ariaDescribedBy, error ? errorId : undefined, requiredId].filter(Boolean).join(" ") || undefined}
      >
      <div
        className={classNames(
          styles.slider,
          styles[selectionMode],
          isReady && styles.ready,
        )}
        style={sliderStyle}
        aria-hidden="true"
      />
      {options.map((option, index) => {
        const itemId = `${id}-item-${index}`;
        return (
          <button
            key={option.value}
            id={itemId}
            ref={(el) => {
              buttonRefs.current[index] = el;
            }}
          type="button"
          className={classNames(
            styles.item,
            styles[selectionMode],
            isSelected(option.value) && styles.active,
            !option.label &&
              option.iconName &&
              styles.iconOnly,
          )}
          onClick={() => {
            setFocusedIndex(index);
            handleToggle(option.value);
          }}
          onKeyDown={(e) => handleKeyDown(index, e)}
          disabled={disabled || option.disabled}
          // single: role="radio" + aria-checked / multiple: role="button" + aria-pressed
          role={selectionMode === "single" ? "radio" : "button"}
          aria-checked={selectionMode === "single" ? isSelected(option.value) : undefined}
          aria-pressed={selectionMode === "multiple" ? isSelected(option.value) : undefined}
          // 見えている文字があるときは付けない（名前は中身から付く）。同じ文字を重ねると、1 文字の選択肢（「A」）で
          // axe が見えている文字と名前を突き合わせられず、incomplete になる（axe 4.14: label-content-name-mismatch）
          aria-label={option.label ? undefined : option.value}
          tabIndex={index === tabStopIndex ? 0 : -1}
        >
          {option.iconName && <Icon name={option.iconName} size={size} className={styles.icon} />}
          {option.label && (
            // アイコンとの間隔はボタンの gap が作る（T58）。
            <span>{option.label}</span>
          )}
        </button>
      )})}
      <Slottable>{children}</Slottable>
      </Component>
      {/* SegmentedControl と同じく、素の <form> の送信に値を渡す。以前は name を受けず、フォームへ値を送らなかった（2026-11-25 ユーザー判断） */}
      <HiddenFormValue
        name={name}
        value={currentValue}
        disabled={disabled}
        onReset={() => {
          if (!isControlled) setInternalValue(defaultValue ?? (selectionMode === "multiple" ? [] : ""));
        }}
      />
    </FieldTemplate>
  );
});

ToggleGroup.displayName = "ToggleGroup";
