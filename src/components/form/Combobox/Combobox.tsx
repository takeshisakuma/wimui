import React, { useState, useRef, useEffect, useId, useMemo } from "react";
import classNames from "classnames";
import { useWimTranslation } from "@/i18n/useWimTranslation";
import { formNs } from "@/i18n/generated/form";
import { BaseListItem } from "../../_internal/BaseListItem";
import { InputBase } from "../InputBase";
import { FieldTemplate } from "../FieldTemplate";
import { useWrappingLabel } from "../../_internal/wrappingLabel";
import { useInlineFloating } from "../../_internal/useInlineFloating";
import { observeMove } from "../../_internal/observeMove";
import { InlinePortal } from "../../_internal/InlinePortal";
import { useMergedRef } from "../../../hooks/useMergedRef";
import { useFormReset } from "../../_internal/HiddenFormValue";
import { isComposingKey } from "../../_internal/composingKey";
import { useAnnounceAppearance } from "../../_internal/useAnnounce";
import { joinIds } from "../../_internal/joinIds";
import styles from "./combobox.module.scss";

export type ComboboxOption = {
  label: string;
  value: string;
};

export type ComboboxLabels = {
  noResults?: React.ReactNode;
};

export type ComboboxProps = {
  /** List of suggestion options */
  options: ComboboxOption[];
  /** Callback when an option is selected */
  onChange?: (option: ComboboxOption) => void;
  /** Callback with the text in the input whenever it changes: typing, selecting an option, clearing, or a form reset. Use it to receive values that are not in the options */
  onInputChange?: (text: string) => void;
  /** Placeholder for the input */
  placeholder?: string;
  /** Field label */
  label?: React.ReactNode;
  /** Error message */
  error?: string;
  /** Whether to show the required indicator */
  required?: boolean;
  /** Layout direction of label and field */
  layout?: "vertical" | "horizontal";
  /** Whether to show the search icon */
  showSearchIcon?: boolean;
  /** Whether to show a clear button when value is present */
  allowClear?: boolean;
  /** Initial input value (uncontrolled) */
  defaultValue?: string;
  /** Field name used when a surrounding `<form>` is submitted. The text in the input is sent. */
  name?: string;
  /** Additional class names */
  className?: string;
  /** Whether the field is disabled */
  disabled?: boolean;
  /** Whether to take full width of parent */
  fullWidth?: boolean;
  /** Unique ID for the component */
  id?: string;
  /** ID of the element that describes the input. Announced together with the error message. */
  "aria-describedby"?: string;
  /** Labels for internationalization */
  labels?: ComboboxLabels;
};

/**
 * Combobox component combining an input with a suggestion list.
 */
export const Combobox = ({
  options = [],
  onChange,
  onInputChange,
  placeholder,
  showSearchIcon = true,
  allowClear = true,
  defaultValue = "",
  className,
  disabled = false,
  label,
  error,
  required,
  layout,
  fullWidth = false,
  id: customId,
  labels = {},
  ...props
}: ComboboxProps) => {
  const { t } = useWimTranslation(formNs);
  const { noResults = t("combobox.no_results") } = labels;
  const [isOpen, setIsOpen] = useState(false);
  const [inputValue, setInputValue] = useState(defaultValue);
  const [activeIndex, setActiveIndex] = useState(-1);
  const [isKeyboardNavigating, setIsKeyboardNavigating] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);
  const portalRef = useRef<HTMLDivElement>(null);
  const generatedId = useId();
  const id = customId || `wim-combobox-${generatedId}`;
  const listboxId = `${id}-list`;
  const labelId = label ? `${id}-label` : undefined;
  // 型には無いが、残りの props は入力欄へ広がるので、利用者の aria-* も届く
  const given = props as React.AriaAttributes;
  const nameRef = useWrappingLabel(given["aria-labelledby"], label || given["aria-label"]) ?? labelId;
  const errorId = error ? `${id}-error` : undefined;

  const changeText = (text: string) => {
    if (text === inputValue) return;
    setInputValue(text);
    onInputChange?.(text);
  };

  // 値を `value` で渡しているので、フォームの reset だけでは入力した値が残る
  useFormReset(containerRef, () => changeText(defaultValue));

  const filteredOptions = useMemo(() => {
    const searchStr = (inputValue || "").toLowerCase();
    return options.filter((option) =>
      option.label.toLowerCase().includes(searchStr),
    );
  }, [options, inputValue]);

  // 外部クリックで閉じる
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

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    changeText(e.target.value);
    setIsOpen(true);
    setActiveIndex(-1);
  };

  const handleOptionClick = (option: ComboboxOption) => {
    changeText(option.label);
    setIsOpen(false);
    if (onChange) {
      onChange(option);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (isComposingKey(e)) return;
    setIsKeyboardNavigating(true);
    // 上下は一覧の移動に使う。止めないと、入力欄のカーソルも行の頭や末尾へ動く
    if (e.key === "ArrowDown" || e.key === "ArrowUp") e.preventDefault();
    if (!isOpen && e.key === "ArrowDown") {
      setIsOpen(true);
      return;
    }

    switch (e.key) {
      case "ArrowDown":
        setActiveIndex((prev) =>
          prev < filteredOptions.length - 1 ? prev + 1 : 0
        );
        break;
      case "ArrowUp":
        if (!isOpen) break;
        setActiveIndex((prev) =>
          prev <= 0 ? filteredOptions.length - 1 : prev - 1
        );
        break;
      case "Enter":
        if (isOpen && activeIndex >= 0 && activeIndex < filteredOptions.length) {
          // 候補を選ぶ Enter で、囲んでいるフォームまで送信しない
          e.preventDefault();
          handleOptionClick(filteredOptions[activeIndex]);
        }
        break;
      case "Escape":
        // 閉じたことを外側の面（Dialog など）へ知らせる。知らせないと、同じ Escape で外側も閉じる（T408）
        if (isOpen) e.preventDefault();
        setIsOpen(false);
        break;
      case "Tab":
        setIsOpen(false);
        break;
    }
  };

    // 下に余地が無ければ上へ開き、画面の端からはみ出す分は内側へ寄せる（T342）。面は引き金の隣に
    // 描いたままで、向きと横のずれだけを受け取る。
    const { setReference: setFloatingReference, setFloating, setAnchor, floatingProps } = useInlineFloating({ open: isOpen, watchMove: observeMove });
    const setAnchorRef = useMergedRef(portalRef, setAnchor);
    const setRootRef = useMergedRef(containerRef, setFloatingReference);
    // 該当なしは、ポップオーバーごと差し込む表示。文字は根に先に置いた領域で告げる（T353）
    const showNoResults = isOpen && filteredOptions.length === 0;
    const { ref: noResultsRef, region: noResultsRegion } = useAnnounceAppearance(showNoResults);

    return (
      <FieldTemplate
        label={label}
        error={error}
        required={required}
        layout={layout}
        labelId={labelId}
        htmlFor={id}
        errorId={errorId}
        className={className}
      >
        <div
          className={classNames("wim-combobox", styles.root, fullWidth && styles.fullWidth)}
          ref={setRootRef}
          onMouseMove={() => setIsKeyboardNavigating(false)}
          data-keyboard-nav={isKeyboardNavigating}
        >
          {noResultsRegion}
          <InputBase
            disabled={disabled}
            allowClear={allowClear}
            hasValue={!!inputValue}
            onClear={() => changeText("")}
            intent={error ? "danger" : "default"}
            leftIcon={showSearchIcon ? "SearchIcon" : undefined}
            fullWidth={fullWidth}
            rightIcons={[
              {
                name: "ChevronDownIcon",
                rotated: isOpen,
                onClick: () => setIsOpen(!isOpen),
                // 開閉は入力欄の ↓ / Esc が持つ。山形はポインタ用
                decorative: true,
              },
            ]}
          >
            <input
              id={id}
              // 無効時の見た目は `.input:disabled` が持つ（下で disabled 属性を渡している）。
              // 別クラスは実体が無く、付けても何も起きなかった（T58）。
              className={styles.input}
              placeholder={placeholder}
              value={inputValue}
              onChange={handleInputChange}
              onKeyDown={handleKeyDown}
              onFocus={() => setIsOpen(true)}
              disabled={disabled}
              autoComplete="off"
              role="combobox"
              aria-autocomplete="list"
              aria-expanded={isOpen}
              aria-controls={isOpen ? listboxId : undefined}
              required={required}
              aria-invalid={!!error}
              aria-activedescendant={
                isOpen && activeIndex >= 0
                  ? `${listboxId}-option-${activeIndex}`
                  : undefined
              }
              {...props}
              aria-describedby={joinIds(props["aria-describedby"], errorId)}
              aria-labelledby={nameRef}
            />
          </InputBase>
        {/* 一覧と「見つからない」は body へ出す（T432）。外側の overflow の箱で切れないように */}
        <InlinePortal open={isOpen} anchorRef={setAnchorRef}>
        {isOpen && filteredOptions.length > 0 && (
          <div className={styles.dropdown} data-keyboard-nav={isKeyboardNavigating} ref={setFloating} {...floatingProps}>
            <ul
              id={listboxId}
              className={styles.list}
              role="listbox"
              aria-labelledby={nameRef}
              // 項目はフォーカスを受けない。押した瞬間に入力欄からフォーカスが外れると、選んで一覧が閉じたあと
              // フォーカスが文書（body）へ落ちる（T411）。押してもフォーカスを入力欄に残す
              onMouseDown={(e) => e.preventDefault()}
            >
              {filteredOptions.map((option, index) => (
                <BaseListItem
                  asChild
                  key={option.value}
                  id={`${listboxId}-option-${index}`}
                  className={classNames(
                    styles.option,
                    index === activeIndex && styles.selected,
                  )}
                  active={index === activeIndex}
                  onClick={() => handleOptionClick(option)}
                  onMouseEnter={() => setActiveIndex(index)}
                  role="option"
                  aria-selected={index === activeIndex}
                >
                  <li>{option.label}</li>
                </BaseListItem>
              ))}
            </ul>
          </div>
        )}
        {showNoResults && (
          <div className={styles.dropdown} ref={setFloating} {...floatingProps}>
            <div className={styles.empty} ref={noResultsRef}>
              {noResults}
            </div>
          </div>
        )}
        </InlinePortal>
      </div>
    </FieldTemplate>
  );
};

Combobox.displayName = "Combobox";
