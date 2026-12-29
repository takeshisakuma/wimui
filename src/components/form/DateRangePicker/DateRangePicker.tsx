import React from "react";
import classNames from "classnames";
import { useId } from "react";
import { useWimTranslation } from "@/i18n/useWimTranslation";
import { componentsNs } from "@/i18n/generated/components";
import { DatePicker } from "../../form/DatePicker/DatePicker";
import { FieldTemplate } from "../FieldTemplate";
import styles from "./date-range-picker.module.scss";

type DateRangePickerProps = {
  /** Props passed to the start-date DatePicker */
  startProps?: React.ComponentProps<typeof DatePicker>;
  /** Props passed to the end-date DatePicker */
  endProps?: React.ComponentProps<typeof DatePicker>;
  /** Additional class names */
  className?: string;
  /** Field label */
  label?: string;
  /** Error message */
  error?: string;
  /** Whether to show the required indicator */
  required?: boolean;
  /** Whether both date fields are disabled. To disable only one, use `startProps` or `endProps`. */
  disabled?: boolean;
  /** Layout direction of label and field */
  layout?: "vertical" | "horizontal";
  /** ID of the group of the two date fields. To give an ID to one field, use `startProps` or `endProps`. */
  id?: string;
  /** Accessible name for the group of the two date fields when no visible `label` is provided. */
  "aria-label"?: string;
  /** ID of the element that labels the group of the two date fields when no visible `label` is provided. */
  "aria-labelledby"?: string;
  /** ID of the element that describes the group. Announced together with the error message. */
  "aria-describedby"?: string;
};

/**
 * Component for selecting a date range (start and end dates).
 */
export const DateRangePicker = ({
  startProps,
  endProps,
  className,
  label,
  error,
  required,
  disabled,
  layout = "vertical",
  id: customId,
  // 見えるラベルを置かないときに、まとまり（`role="group"`）へ名前と説明を付ける口（T329）。
  // 以前は受ける口が無く、渡しても黙って捨てられていた。
  "aria-label": ariaLabel,
  "aria-labelledby": ariaLabelledBy,
  "aria-describedby": ariaDescribedBy,
}: DateRangePickerProps) => {
  const { t } = useWimTranslation(componentsNs);
  const generatedId = useId();
  const id = `wim-daterangepicker-${generatedId}`;
  const labelId = label ? `${id}-label` : undefined;
  const errorId = error ? `${id}-error` : undefined;

  /**
   * 内側の 2 つの入力に**必ず名前を与える**。
   *
   * 以前はここで `label={undefined}` と上書きしていたため、`startProps.label` を
   * 渡しても捨てられ、外側の `label` は `role="group"` にしか効かず、**入力 2 つが
   * 無名のまま出荷されていた**（axe `label` critical・T130）。
   *
   * 何も渡さないときの既定名を内蔵の翻訳から与え、`startProps` を後から広げる
   * ことで、利用者の `aria-label` が既定に勝つようにしている。
   *
   * **見えるラベルがあるときは既定名を出さない。** 両方付けると DOM に
   * `aria-label` と `aria-labelledby` が並び、accname では後者が勝つのに
   * 前者が残る（テストで気付いた）。
   */
  // まとまり（`role="group"`）は必須を持てないので、2 つの欄に付ける。`required` で渡すと、それぞれの
  // ラベルにも印が出る。必須でないときは、`startProps.required` を打ち消さないよう何も渡さない
  const requiredProps = required ? { "aria-required": true } : undefined;
  const startName = startProps?.label ? undefined : t("daterangepicker.start");
  const endName = endProps?.label ? undefined : t("daterangepicker.end");

  return (
    <FieldTemplate
      label={label}
      error={error}
      required={required}
      layout={layout}
      labelId={labelId}
      errorId={errorId}
      className={classNames("wim-date-range-picker", styles.container, className)}
    >
      <div
        id={customId}
        className={styles.root}
        role="group"
        aria-disabled={disabled || undefined}
        aria-labelledby={labelId ?? ariaLabelledBy}
        aria-label={label || ariaLabelledBy ? undefined : ariaLabel}
        aria-describedby={[ariaDescribedBy, errorId].filter(Boolean).join(" ") || undefined}
      >
        <div className={styles.pickerWrapper}>
          <DatePicker
            aria-label={startName}
            {...requiredProps}
            {...startProps}
            disabled={disabled || startProps?.disabled}
            intent={error ? "danger" : startProps?.intent}
            fullWidth
          />
        </div>
        <span className={styles.separator}>~</span>
        <div className={styles.pickerWrapper}>
          <DatePicker
            aria-label={endName}
            {...requiredProps}
            {...endProps}
            disabled={disabled || endProps?.disabled}
            intent={error ? "danger" : endProps?.intent}
            fullWidth
          />
        </div>
      </div>
    </FieldTemplate>
  );
};
