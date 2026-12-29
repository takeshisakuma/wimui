import React, { useCallback } from "react";
import classNames from "classnames";
import { useWimTranslation } from "@/i18n/useWimTranslation";
import { formNs } from "@/i18n/generated/form";
import { Icon } from "../../media/Icon/Icon";
import { SendIcon, PaperclipIcon } from "@/icon";
import { useAutoResize } from "../../../hooks/useAutoResize";
import { FieldCharacterCount } from "../../_internal/FieldCharacterCount/FieldCharacterCount";
import { isComposingKey } from "../../_internal/composingKey";
import { FieldTemplate } from "../../form/FieldTemplate";
import styles from "./prompt-input.module.scss";

export interface PromptInputProps extends Omit<React.ComponentPropsWithoutRef<"div">, "onChange" | "onSubmit"> {
  /** Current text value (controlled) */
  value?: string;
  /** Default value (uncontrolled) */
  defaultValue?: string;
  /** Callback when value changes */
  onChange?: (value: string) => void;
  /** Callback when user submits (Enter or button click) */
  onSubmit?: (value: string) => void;
  /** Placeholder text */
  placeholder?: string;
  /** Maximum number of characters */
  maxLength?: number;
  /** Whether the input is disabled */
  disabled?: boolean;
  /**
   * Whether a response is in progress. The text box becomes read-only and sending is blocked; focus stays
   * where it is (nothing is set to `disabled`).
   */
  loading?: boolean;
  /** Whether to show the attachment button */
  showAttach?: boolean;
  /** Callback when attachment button is clicked */
  onAttach?: () => void;
  /** Maximum number of rows to show before scrolling */
  maxRows?: number;
  /** Whether the input should take up the full width of its container */
  fullWidth?: boolean;
  /** Additional CSS class */
  className?: string;
  /** Label for the field */
  label?: React.ReactNode;
  /** Error message */
  error?: string;
  /** Whether the field is required */
  required?: boolean;
  /** Layout of the field */
  layout?: "vertical" | "horizontal";
}

/**
 * PromptInput is a specialized input for AI prompts, 
 * supporting auto-resizing, file attachments, and submission logic.
 */
export const PromptInput = React.forwardRef<HTMLTextAreaElement, PromptInputProps>(
  (
    {
      value: controlledValue,
      defaultValue = "",
      onChange,
      onSubmit,
      placeholder,
      maxLength,
      disabled = false,
      loading = false,
      showAttach = false,
      onAttach,
      maxRows = 8,
      fullWidth = false,
      className,
      style,
      label,
      error,
      required,
      layout,
      id: customId,
      // 名前と説明の参照は、包みではなく入力欄へ届ける（T340）。以前は、包みの div に付いて読まれなかった。
      "aria-label": ariaLabel,
      "aria-labelledby": ariaLabelledBy,
      "aria-describedby": ariaDescribedBy,
      ...props
    },
    ref
  ) => {
    const { t } = useWimTranslation(formNs);
    const isControlled = controlledValue !== undefined;
    const [internalValue, setInternalValue] = React.useState(defaultValue);
    const currentValue = isControlled ? controlledValue : internalValue;

    const textareaRef = useAutoResize(currentValue, maxRows);

    // Merge refs
    React.useImperativeHandle(ref, () => textareaRef.current as HTMLTextAreaElement);

    const placeholderText = placeholder;

    const generatedId = React.useId();
    const id = customId || `prompt-input-${generatedId}`;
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
      if (!currentValue.trim() || disabled || loading) return;
      onSubmit?.(currentValue.trim());
      if (!isControlled) setInternalValue("");
    }, [currentValue, disabled, loading, isControlled, onSubmit]);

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

    const canSubmit = currentValue.trim().length > 0 && !disabled && !loading;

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
        style={fullWidth ? { width: "100%", minWidth: 0, ...style } : style}
      >
        <div
          className={classNames("wim-prompt-input", 
            styles.root,
            {
              [styles.disabled]: disabled,
              [styles.loading]: loading,
              [styles.fullWidth]: fullWidth,
              [styles.danger]: !!error,
            },
          )}
          {...props}
        >
          <div className={classNames(styles.inputArea, { [styles.noAttach]: !showAttach })}>
            {showAttach && (
              <button
                type="button"
                className={styles.actionButton}
                onClick={loading ? undefined : onAttach}
                aria-label={t("prompt_input.attach_label")}
                disabled={disabled}
                aria-disabled={loading && !disabled ? true : undefined}
              >
                <Icon component={PaperclipIcon} size="md" />
              </button>
            )}

            <textarea
              id={id}
              ref={textareaRef}
              className={styles.textarea}
              value={currentValue}
              onChange={handleChange}
              onKeyDown={handleKeyDown}
              placeholder={placeholderText}
              rows={1}
              // 読み込み中は disabled ではなく readOnly にする（T452）。disabled にすると、Enter で送った直後に
              // 入力欄からフォーカスが body へ落ちる。送信は handleSubmit が止める
              disabled={disabled}
              readOnly={loading && !disabled ? true : undefined}
              maxLength={maxLength}
              aria-invalid={!!error}
              aria-describedby={[ariaDescribedBy, errorId].filter(Boolean).join(" ") || undefined}
              aria-labelledby={label ? labelId : ariaLabelledBy}
              // placeholder 未指定のストーリー/利用でも名無しにならないよう内蔵ラベル（axe: label）
              aria-label={label || ariaLabelledBy ? undefined : (ariaLabel ?? t("prompt_input.aria_label"))}
              aria-required={required}
            />

            <button
              type="button"
              className={classNames(styles.actionButton, styles.sendButton)}
              onClick={handleSubmit}
              // 押せないこと（空・読み込み中）は aria-disabled で伝える。disabled 属性にすると、押して送った
              // 直後（値が空に戻る・読み込み中になる）にフォーカスが落ちる（T452）。押下は handleSubmit が止める
              disabled={disabled}
              aria-disabled={!canSubmit && !disabled ? true : undefined}
              aria-label={t("prompt_input.send_label")}
            >
              <Icon component={SendIcon} size="md" />
            </button>
          </div>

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

PromptInput.displayName = "PromptInput";
