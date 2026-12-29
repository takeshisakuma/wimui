import React, { forwardRef, useCallback, useId } from "react";
import classNames from "classnames";
import { useWimTranslation } from "@/i18n/useWimTranslation";
import { formNs } from "@/i18n/generated/form";
import { InputBase } from "../InputBase";
import { FieldTemplate } from "../FieldTemplate";
import { useAutoResize } from "../../../hooks/useAutoResize";
import { FieldIntent, FieldVariant, FieldWidth } from "../../../types/tokens";
import { FieldCharacterCount } from "../../_internal/FieldCharacterCount/FieldCharacterCount";
import styles from "./smart-search-input.module.scss";
import { composeEventHandlers } from "../../_internal/composeEventHandlers";
import { isComposingKey } from "../../_internal/composingKey";
import { useFormReset } from "../../_internal/HiddenFormValue";
import { joinIds } from "../../_internal/joinIds";

export interface SmartSearchInputProps extends Omit<React.ComponentPropsWithoutRef<"textarea">, "onChange" | "onSubmit"> {
  /** Semantic intent of the field (e.g. error state) */
  intent?: FieldIntent;
  /** Visual style variant of the field */
  variant?: FieldVariant;
  /** Whether to take full width of parent */
  fullWidth?: boolean;
  /** Fixed width of the field (width token, CSS value, or number in px) */
  width?: FieldWidth | string | number;
  /** Field label */
  label?: React.ReactNode;
  /** Error message */
  error?: string;
  /** Whether to show the required indicator */
  required?: boolean;
  /** Layout direction of label and field */
  layout?: "vertical" | "horizontal";
  /** Maximum number of rows the input grows to before scrolling */
  maxRows?: number;
  /** Whether to show a clear button when value is present */
  allowClear?: boolean;
  /** Callback when the clear button is clicked */
  onClear?: () => void;
  /** Callback when the value is submitted with the Enter key */
  onSubmit?: (value: string) => void;
  /** Callback when the value changes */
  onChange?: (value: string) => void;
  /** Initial value (uncontrolled) */
  defaultValue?: string;
  /** Maximum number of characters */
  maxLength?: number;
}

/**
 * A search input that automatically expands into a multiline prompt area
 * when content grows, bridging the gap between standard search and AI prompts.
 */
export const SmartSearchInput = forwardRef<HTMLTextAreaElement, SmartSearchInputProps>(
  (
    {
      intent = "default",
      variant = "outline",
      fullWidth = false,
      width,
      label,
      error,
      required,
      layout,
      maxRows = 8,
      allowClear = true,
      onClear,
      onSubmit,
      onChange,
      value: controlledValue,
      defaultValue = "",
      placeholder,
      disabled,
      className,
      id: customId,
      maxLength,
      "aria-label": ariaLabel,
      ...props
    },
    ref
  ) => {
    const { t } = useWimTranslation(formNs);
    const isControlled = controlledValue !== undefined;
    const [internalValue, setInternalValue] = React.useState(defaultValue as string);
    const currentValue = isControlled ? (controlledValue as string) : internalValue;

    const textareaRef = useAutoResize(currentValue, maxRows);
    React.useImperativeHandle(ref, () => textareaRef.current as HTMLTextAreaElement);

    // 値を `value` で渡しているので、フォームの reset だけでは入力した値が残る（Input の #1318 と同じ。T443 の検査で見つけた）
    useFormReset(textareaRef, () => {
      if (!isControlled) setInternalValue(defaultValue as string);
    });

    const generatedId = useId();
    const id = customId || `smart-search-${generatedId}`;
    const errorId = error ? `${id}-error` : undefined;
    const labelId = label ? `${id}-label` : undefined;

    const handleChange = useCallback(
      (e: React.ChangeEvent<HTMLTextAreaElement>) => {
        const next = e.target.value;
        if (!isControlled) setInternalValue(next);
        onChange?.(next);
      },
      [isControlled, onChange]
    );

    const handleSubmit = useCallback(() => {
      if (!currentValue.trim() || disabled) return;
      onSubmit?.(currentValue.trim());
    }, [currentValue, disabled, onSubmit]);

    const handleKeyDown = useCallback(
      (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
        if (isComposingKey(e)) return;
        if (e.key === "Enter" && !e.shiftKey) {
          e.preventDefault();
          handleSubmit();
        }
      },
      [handleSubmit]
    );

    const handleClear = () => {
      if (!isControlled) setInternalValue("");
      onChange?.("");
      onClear?.();
      textareaRef.current?.focus();
    };

    const currentIntent = error ? "danger" : intent;

    return (
      <FieldTemplate
        label={label}
        error={error}
        required={required}
        layout={layout}
        htmlFor={id}
        labelId={labelId}
        errorId={errorId}
        className={classNames("wim-smart-search-input", className, fullWidth && styles.fullWidth)}
      >
        <div className={styles.container}>
          <InputBase
            intent={currentIntent}
            variant={variant}
            fullWidth={fullWidth}
            width={width}
            disabled={disabled}
            leftIcon="SearchIcon"
            /* T126: アイコンは箱の中央基準なので、複数行に伸びると 2 行目の
               高さに来る。1 行目に合わせる（T90 と同じ手当ての入力側）。 */
            styles={{ icon: styles.icon, icons: styles.icons }}
            allowClear={allowClear && !props.readOnly}
            hasValue={!!currentValue}
            onClear={handleClear}
          >
            <textarea
              id={id}
              ref={textareaRef}
              // 無効時は `.textarea:disabled` が持つ（T58）。
              className={classNames(styles.textarea, styles[variant])}
              value={currentValue}
              onChange={handleChange}
              placeholder={placeholder}
              rows={1}
              disabled={disabled}
              maxLength={maxLength}
              // label も placeholder も無い利用で名無しにならないよう内蔵ラベル（axe: label）
              aria-label={ariaLabel ?? (label ? undefined : t("smart_search.input_label"))}
              aria-invalid={currentIntent === "danger"}
              aria-required={required}
              {...props}
              aria-describedby={joinIds(props["aria-describedby"], errorId)}
              onKeyDown={composeEventHandlers(props.onKeyDown, handleKeyDown)}
            />
          </InputBase>
          <FieldCharacterCount
            count={currentValue.length}
            maxLength={maxLength}
            className={styles.charCount}
          />
        </div>
      </FieldTemplate>
    );
  }
);

SmartSearchInput.displayName = "SmartSearchInput";
