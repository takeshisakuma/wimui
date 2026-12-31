import React, { useState, useRef, useEffect, useId } from "react";
import classNames from "classnames";
import { Icon } from "../../media/Icon/Icon";
import { BaseListItem } from "../../_internal/BaseListItem";
import { InputBase } from "../InputBase";
import { useInlineFloating } from "../../_internal/useInlineFloating";
import { observeMove } from "../../_internal/observeMove";
import { InlinePortal } from "../../_internal/InlinePortal";
import { useMergedRef } from "../../../hooks/useMergedRef";
import { scrollBehavior } from "../../_internal/scrollBehavior";
import styles from "./cascader.module.scss";
import { FieldTemplate } from "../FieldTemplate";
import { useWrappingLabel } from "../../_internal/wrappingLabel";
import { HiddenFormValue } from "../../_internal/HiddenFormValue";
import { FieldWidth } from "../../../types/tokens";
import { ChevronRightIcon } from "@/icon";
import { composeEventHandlers } from "../../_internal/composeEventHandlers";
import { getRovingIndex, isRovingKey } from "../../_internal/rovingIndex";
import { findTypeaheadIndex, isTypeaheadKey, useTypeahead } from "../../_internal/typeahead";

function getLabelText(label: React.ReactNode): string {
  if (typeof label === "string") return label;
  if (typeof label === "number") return String(label);
  return "";
}

export type CascaderOption = {
  label: React.ReactNode;
  value: string;
  children?: CascaderOption[];
  disabled?: boolean;
};

export type CascaderProps = Omit<React.HTMLAttributes<HTMLDivElement>, "onChange"> & {
  /** Hierarchical options to select from */
  options: CascaderOption[];
  /** Selected value path (controlled) */
  value?: string[];
  /** Callback when the selection changes */
  onChange?: (value: string[], selectedOptions: CascaderOption[]) => void;
  /** Placeholder shown when nothing is selected */
  placeholder?: React.ReactNode;
  /** Field label */
  label?: React.ReactNode;
  /** Error message */
  error?: string;
  /** Whether to show the required indicator */
  required?: boolean;
  /**
   * Name submitted with a native `<form>`. Each value on the selected path is sent as its own hidden input, in order from the top level (read them with `FormData.getAll`), and a form reset restores `defaultValue` when uncontrolled.
   */
  name?: string;
  /** Layout direction of label and field */
  layout?: "vertical" | "horizontal";
  /** Additional class names */
  className?: string;
  /** Whether the field is disabled */
  disabled?: boolean;
  /** Initially selected value path (uncontrolled) */
  defaultValue?: string[];
  /** ID of the trigger, the element that takes focus */
  id?: string;
  /** Expand trigger mode */
  expandTrigger?: "click" | "hover";
  /** Custom separator for the display value */
  separator?: string;
  /** Whether to show a clear button when a value is selected */
  allowClear?: boolean;
  /** Accessible label for the trigger when no visible label is provided */
  "aria-label"?: string;
  /** Fixed width of the field (width token, CSS value, or number in px) */
  width?: FieldWidth | string | number;
  /** Whether to take full width of parent */
  fullWidth?: boolean;
};

/**
 * Component for selecting a single option by walking through hierarchical data.
 */
export const Cascader = ({
  options = [],
  value,
  onChange,
  placeholder,
  label,
  error,
  required,
  name,
  layout,
  className,
  disabled = false,
  defaultValue,
  id: customId,
  expandTrigger = "click",
  separator = " / ",
  allowClear = false,
  "aria-label": ariaLabel,
  // 名前と説明の参照は、包みではなく引き金（combobox）へ届ける（T329）。
  "aria-labelledby": givenLabelledBy,
  "aria-describedby": ariaDescribedBy,
  width,
  fullWidth = false,
  ...props
}: CascaderProps) => {
  const generatedId = useId();
  const ariaLabelledBy = useWrappingLabel(givenLabelledBy, label || ariaLabel);
  const id = customId || `wim-cascader-${generatedId}`;
  const labelId = label ? `${id}-label` : undefined;
  const errorId = error ? `${id}-error` : undefined;
  // 名前の参照。部品のラベルがあればそれ、無ければ利用者が渡した参照（T328 と同じ決め方）。
  const nameRef = labelId ?? ariaLabelledBy;
  const triggerId = customId || `${id}-trigger`;
  const popupId = `${id}-popup`;

  const [isOpen, setIsOpen] = useState(false);
  const [internalValue, setInternalValue] = useState<string[]>(
    defaultValue || [],
  );
  const [activePath, setActivePath] = useState<string[]>([]);
  const [focusedLevel, setFocusedLevel] = useState<number>(-1); // -1 means trigger is focused
  const [focusedIndexes, setFocusedIndexes] = useState<number[]>([]);
  const [isKeyboardNavigating, setIsKeyboardNavigating] = useState(false);

  const containerRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLDivElement>(null);
  const portalRef = useRef<HTMLDivElement>(null);
  const isControlled = value !== undefined;
  const currentValue = isControlled ? value : internalValue;

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      const target = event.target as Node;
      if (
        containerRef.current &&
        !containerRef.current.contains(target) &&
        // 一覧は body の影の箱にある（T432）。ここも内側に数える
        !portalRef.current?.contains(target)
      ) {
        setIsOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  // Ensure keyboard-focused item is scrolled into view
  useEffect(() => {
    if (isOpen && focusedLevel >= 0) {
      const activeIdx = focusedIndexes[focusedLevel];
      const itemId = `${id}-menu-${focusedLevel}-option-${activeIdx}`;
      // 一覧は body の影の箱にある（T432）。部品の箱の中を探すと見つからず、スクロールしなかった
      const el = portalRef.current?.querySelector(`[id="${itemId}"]`);
      if (el) {
        el.scrollIntoView({ block: "nearest", behavior: scrollBehavior() });
      }
    }
  }, [focusedLevel, focusedIndexes, isOpen, id]);

  const handleToggle = () => {
    if (!disabled) {
      const nextOpen = !isOpen;
      setIsOpen(nextOpen);
      if (nextOpen) {
        // Initialize active path with current value if exists
        setActivePath(currentValue || []);
        setFocusedLevel(0);
        // 最初の有効な選択肢に置く（先頭が無効でも、そこには止まらない。T370）
        setFocusedIndexes([
          getRovingIndex({ key: "Home", current: -1, count: options.length, isDisabled: (i) => !!options[i]?.disabled }) ?? 0,
        ]);
      } else {
        setFocusedLevel(-1);
      }
    }
  };

  const getSelectedLabel = () => {
    if (!currentValue || currentValue.length === 0) return null;

    const labels: React.ReactNode[] = [];
    let currentOptions = options;

    for (const val of currentValue) {
      const opt = currentOptions.find((o) => o.value === val);
      if (opt) {
        labels.push(opt.label);
        currentOptions = opt.children || [];
      } else {
        break;
      }
    }

    if (labels.length === 0) return null;

    return labels.map((l, i) => (
      <React.Fragment key={i}>
        {l}
        {i < labels.length - 1 && <span>{separator}</span>}
      </React.Fragment>
    ));
  };

  const handleOptionSelect = (option: CascaderOption, level: number) => {
    if (option.disabled) return;

    const newPath = [...activePath.slice(0, level), option.value];
    setActivePath(newPath);

    if (!option.children || option.children.length === 0) {
      // Leaf node selected
      if (!isControlled) {
        setInternalValue(newPath);
      }
      if (onChange) {
        const selectedOptions: CascaderOption[] = [];
        let opts = options;
        for (const val of newPath) {
          const opt = opts.find((o) => o.value === val);
          if (opt) {
            selectedOptions.push(opt);
            opts = opt.children || [];
          }
        }
        onChange(newPath, selectedOptions);
      }
      setIsOpen(false);
      triggerRef.current?.focus();
    }
  };

  const handleClear = (e?: React.MouseEvent) => {
    e?.stopPropagation();
    if (disabled) return;

    if (!isControlled) {
      setInternalValue([]);
    }
    if (onChange) {
      onChange([], []);
    }
  };

  const handleOptionHover = (option: CascaderOption, level: number) => {
    if (expandTrigger === "hover" && !option.disabled) {
      setActivePath([...activePath.slice(0, level), option.value]);
    }
  };

  const typeahead = useTypeahead();

  const handleKeyDown = (e: React.KeyboardEvent) => {
    setIsKeyboardNavigating(true);
    if (disabled) return;

    if (!isOpen) {
      if (e.key === "Enter" || e.key === " " || e.key === "ArrowDown" || (e.key === "ArrowDown" && e.altKey)) {
        e.preventDefault();
        handleToggle();
      }
      return;
    }

    const menus = [options];
    let currentOptions = options;
    for (let i = 0; i < activePath.length; i++) {
      const activeVal = activePath[i];
      const activeOpt = currentOptions.find((o) => o.value === activeVal);
      if (activeOpt && activeOpt.children && activeOpt.children.length > 0) {
        menus.push(activeOpt.children);
        currentOptions = activeOpt.children;
      } else {
        break;
      }
    }

    const currentMenuOptions = menus[focusedLevel] || [];
    const currentIndex = focusedIndexes[focusedLevel] || 0;

    // 列の中の上下・Home / End は共通の計算で決める（T370）。端で折り返し、無効の選択肢には
    // 止まらない（以前は端で止まり、無効の選択肢にも止まっていた）
    const isOptionDisabled = (options: CascaderOption[]) => (index: number) => !!options[index]?.disabled;
    const focusAt = (index: number) =>
      setFocusedIndexes((prev) => {
        const next = [...prev];
        next[focusedLevel] = index;
        return next;
      });

    // 文字を打つと、いまの列の中で、名前の先頭が一致する選択肢へ移る
    if (isTypeaheadKey(e, typeahead.typing())) {
      e.preventDefault();
      const index = findTypeaheadIndex({
        query: typeahead.push(e.key),
        current: currentIndex,
        count: currentMenuOptions.length,
        // ラベルが文字でない（要素を渡された）ときは、値で照合する
        getText: (i) => {
          const label = currentMenuOptions[i]?.label;
          return typeof label === "string" ? label : String(currentMenuOptions[i]?.value ?? "");
        },
        isDisabled: isOptionDisabled(currentMenuOptions),
      });
      if (index >= 0) focusAt(index);
      return;
    }

    if (isRovingKey(e.key, "vertical")) {
      e.preventDefault();
      const next = getRovingIndex({
        key: e.key,
        current: currentIndex,
        count: currentMenuOptions.length,
        orientation: "vertical",
        isDisabled: isOptionDisabled(currentMenuOptions),
      });
      if (next !== null) focusAt(next);
      return;
    }

    switch (e.key) {
      case "ArrowRight": {
        e.preventDefault();
        const currentOpt = currentMenuOptions[currentIndex];
        if (currentOpt && !currentOpt.disabled && currentOpt.children && currentOpt.children.length > 0) {
          const children = currentOpt.children;
          // 子の列へ入ったら、最初の有効な選択肢に置く
          const first =
            getRovingIndex({ key: "Home", current: -1, count: children.length, isDisabled: isOptionDisabled(children) }) ?? 0;
          setActivePath([...activePath.slice(0, focusedLevel), currentOpt.value]);
          setFocusedLevel(focusedLevel + 1);
          setFocusedIndexes((prev) => [...prev.slice(0, focusedLevel + 1), first]);
        }
        break;
      }
      case "ArrowLeft":
        e.preventDefault();
        if (focusedLevel > 0) {
          setFocusedLevel(focusedLevel - 1);
          setFocusedIndexes((prev) => prev.slice(0, focusedLevel));
        }
        break;
      case "Enter":
      case " ": {
        e.preventDefault();
        const optToSelect = currentMenuOptions[currentIndex];
        if (optToSelect && !optToSelect.disabled) {
          handleOptionSelect(optToSelect, focusedLevel);
        }
        break;
      }
      case "Escape":
        e.preventDefault();
        setIsOpen(false);
        setFocusedLevel(-1);
        triggerRef.current?.focus();
        break;
      case "Tab":
        if (isOpen) {
          setIsOpen(false);
          setFocusedLevel(-1);
        }
        break;
    }
  };

  const menus = [options];
  let currentOptions = options;
  for (let i = 0; i < activePath.length; i++) {
    const activeVal = activePath[i];
    const activeOpt = currentOptions.find((o) => o.value === activeVal);
    if (activeOpt && activeOpt.children && activeOpt.children.length > 0) {
      menus.push(activeOpt.children);
      currentOptions = activeOpt.children;
    } else {
      break;
    }
  }

  const displayValue = getSelectedLabel();

  // For aria-label calculation
  const getSelectedLabelStr = () => {
    if (!currentValue || currentValue.length === 0) return "";
    const labelTexts: string[] = [];
    let currentOptions = options;
    for (const val of currentValue) {
      const opt = currentOptions.find((o) => o.value === val);
      if (opt) {
        labelTexts.push(getLabelText(opt.label));
        currentOptions = opt.children || [];
      } else break;
    }
    return labelTexts.join(separator);
  };

  // 下に余地が無ければ上へ開き、画面の端からはみ出す分は内側へ寄せる（T342）。面は引き金の隣に
  // 描いたままで、向きと横のずれだけを受け取る。
  const { setReference: setFloatingReference, setFloating, setAnchor, floatingProps } = useInlineFloating({ open: isOpen && !disabled, watchMove: observeMove });
  const setAnchorRef = useMergedRef(portalRef, setAnchor);
  const setRootRef = useMergedRef(containerRef, setFloatingReference);

  return (
    <FieldTemplate
      label={label}
      error={error}
      required={required}
      layout={layout}
      labelId={labelId}
      errorId={errorId}
      className={classNames("wim-cascader", className)}
    >
      <div
        className={styles.root}
        ref={setRootRef}
        data-keyboard-nav={isKeyboardNavigating}
        {...props}
        onMouseMove={composeEventHandlers(props.onMouseMove, () => setIsKeyboardNavigating(false))}
      >
        <InputBase
          disabled={disabled}
          allowClear={allowClear}
          hasValue={!!displayValue}
          onClear={handleClear}
          intent={error ? "danger" : "default"}
          width={width}
          fullWidth={fullWidth}
          rightIcons={[{ name: "ChevronDownIcon", rotated: isOpen }]}
          className={classNames(
            isOpen && styles.open,
          )}
        >
          <div
            id={triggerId}
            ref={triggerRef}
            className={classNames(
              styles.trigger,
              disabled && styles.disabled,
            )}
            onClick={handleToggle}
            onKeyDown={handleKeyDown}
            tabIndex={disabled ? -1 : 0}
            role="combobox"
            aria-expanded={isOpen}
            /* T205: ポップアップは開くまで DOM に無い。閉じた状態で存在しない
               ID を指すと壊れた参照になる（axe `aria-valid-attr-value`・critical）。 */
            aria-controls={isOpen ? popupId : undefined}
            aria-haspopup="listbox"
            aria-disabled={disabled}
            aria-labelledby={nameRef}
            aria-label={!nameRef ? (ariaLabel || getSelectedLabelStr() || getLabelText(placeholder)) : undefined}
            aria-describedby={[ariaDescribedBy, errorId].filter(Boolean).join(" ") || undefined}
            aria-required={required}
            aria-invalid={!!error}
            aria-activedescendant={
              isOpen && focusedLevel >= 0 ? `${id}-menu-${focusedLevel}-option-${focusedIndexes[focusedLevel]}` : undefined
            }
          >
            <div
              className={classNames(
                styles.value,
                !displayValue && styles.placeholder,
              )}
            >
              {displayValue || placeholder}
            </div>
          </div>
        </InputBase>

        {/* 一覧は body へ出す（T432）。外側の overflow の箱（スクロールする Dialog の本文など）で切れないように */}
        <InlinePortal open={isOpen && !disabled} transition="fade" anchorRef={setAnchorRef}>
        <div
          id={popupId}
          className={styles.dropdown}
          data-keyboard-nav={isKeyboardNavigating}
          ref={setFloating}
          {...floatingProps}
        >
          {menus.map((menuOptions, level) => (
            <div
              key={level}
              className={styles.menu}
              role="listbox"
              /* 各段のリストにも名前を付ける（引き金と同じ）。名前の無い listbox は axe の
                 aria-input-field-name（serious）。開いた姿のストーリーが無く、CI に写っていなかった。 */
              aria-labelledby={nameRef}
              aria-label={!nameRef ? (ariaLabel || getSelectedLabelStr() || getLabelText(placeholder)) : undefined}
            >
              {menuOptions.map((option, index) => {
                const isActive = activePath[level] === option.value;
                const isFocused =
                  focusedLevel === level && focusedIndexes[level] === index;
                const isSelected = currentValue[level] === option.value;
                const hasChildren = option.children && option.children.length > 0;

                return (
                  <BaseListItem
                    key={option.value}
                    className={classNames(
                      styles.menuItem,
                      isSelected && styles.selected,
                    )}
                    active={isFocused || isActive}
                    // 開いた道すじの項目も `active` なので、輪はいまの 1 項目だけに付ける
                    data-current={isFocused || undefined}
                    disabled={option.disabled}
                    onClick={(e: React.MouseEvent) => {
                      e.stopPropagation();
                      handleOptionSelect(option, level);
                    }}
                    onMouseEnter={() => {
                      handleOptionHover(option, level);
                      setFocusedLevel(level);
                      setFocusedIndexes((prev) => {
                        const next = [...prev.slice(0, level), index];
                        return next;
                      });
                    }}
                    rightSection={
                      hasChildren ? (
                        <Icon component={ChevronRightIcon} size="sm" />
                      ) : undefined
                    }
                    role="option"
                    id={`${id}-menu-${level}-option-${index}`}
                    aria-selected={isSelected}
                    tabIndex={-1}
                  >
                    {option.label}
                  </BaseListItem>
                );
              })}
            </div>
          ))}
        </div>
        </InlinePortal>
      </div>
      <HiddenFormValue name={name} value={currentValue} disabled={disabled} onReset={() => { if (!isControlled) setInternalValue(defaultValue || []); }} />
    </FieldTemplate>
  );
};

Cascader.displayName = "Cascader";
