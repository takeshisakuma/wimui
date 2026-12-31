import React, { useState, useId, useRef, forwardRef } from "react";
import classNames from "classnames";
import { Slot, Slottable } from "@radix-ui/react-slot";
import { Checkbox } from "../../form/Checkbox/Checkbox";
import styles from "./checkbox-group.module.scss";
import { FieldTemplate } from "../FieldTemplate";
import { useFormReset } from "../../_internal/HiddenFormValue";
import { useMergedRef } from "../../../hooks/useMergedRef";
import { ChoiceLabel, choiceLabelClasses } from "../../_internal/ChoiceLabel";
import { useRequiredHint } from "../../_internal/useRequiredHint";

type Option = {
  label: string;
  value: string;
  disabled?: boolean;
  /** A second line that explains the option (shown under the label, and linked with `aria-describedby`) */
  description?: string;
};

export interface CheckboxGroupProps extends Omit<React.ComponentPropsWithoutRef<"div">, "onChange" | "defaultValue"> {
  /** List of checkbox options */
  options: Option[];
  /** Selected values (controlled) */
  value?: string[];
  /** Initially selected values (uncontrolled) */
  defaultValue?: string[];
  /** Callback when the selected values change */
  onChange?: (value: string[]) => void;
  /** Layout direction of the checkboxes */
  direction?: "vertical" | "horizontal";
  /**
   * `card` draws each option as a bordered card that is selectable as a whole
   * (the card is the option's `<label>`). Keys and group semantics stay those
   * of a checkbox group. Use with `description` when the options need explaining.
   * @default "default"
   */
  variant?: "default" | "card";
  /** Name attribute shared by the checkbox inputs */
  name?: string;
  /** Whether to render as a child element. */
  asChild?: boolean;
  /** Group label */
  label?: string;
  /** Error message */
  error?: string;
  /** Whether to show the required indicator */
  required?: boolean;
  /** Whether the whole group is disabled */
  disabled?: boolean;
}

/**
 * CheckboxGroup component to manage multiple checkboxes.
 */
export const CheckboxGroup = forwardRef<HTMLDivElement, CheckboxGroupProps>(
  (
    {
      options,
      value,
      defaultValue = [],
      onChange,
      direction = "vertical",
      variant = "default",
      name,
      className,
      label,
      error,
      required,
      disabled,
      asChild = false,
      children,
      ...props
    },
    ref,
  ) => {
    const isControlled = value !== undefined;
    const [internalValue, setInternalValue] = useState<string[]>(defaultValue);
    const generatedId = useId();
    const id = `wim-checkbox-group-${generatedId}`;
    const labelId = `${id}-label`;
    const errorId = error ? `${id}-error` : undefined;
    const [requiredId, requiredHint] = useRequiredHint(required, id);

    const currentValue = isControlled ? value : internalValue;

    const handleChange = (optionValue: string, checked: boolean) => {
      let newValue: string[];
      if (checked) {
        newValue = [...currentValue, optionValue];
      } else {
        newValue = currentValue.filter((v) => v !== optionValue);
      }

      if (!isControlled) {
        setInternalValue(newValue);
      }

      if (onChange) {
        onChange(newValue);
      }
    };

    // reset で戻るのは DOM の checked だけ。持っている値も戻さないと、次の操作で前の選択が復活する
    const ownRef = useRef<HTMLDivElement>(null);
    const rootRef = useMergedRef(ownRef, ref);
    useFormReset(ownRef, () => {
      if (!isControlled) setInternalValue(defaultValue);
    });

    const Component = asChild ? Slot : "div";

    return (
      <FieldTemplate
        label={label}
        error={error}
        required={required}
        labelId={labelId}
        errorId={errorId}
        className={className}
      >
        {requiredHint}
        <Component
          {...props}
          ref={rootRef}
          className={classNames("wim-checkbox-group", 
            styles.root,
            direction === "horizontal" && styles.horizontal,
            variant === "card" && styles.cards,
          )}
          role="group"
          // 利用者が渡した参照を捨てない（T328）。以前はここで固定の値を書いていて、ラベルやエラーを
          // prop で渡さないとき、外の見出しや説明文への参照が `undefined` で上書きされていた。
          aria-labelledby={label ? labelId : props["aria-labelledby"]}
          aria-describedby={[props["aria-describedby"], errorId, requiredId].filter(Boolean).join(" ") || undefined}
        >
          {options.map((option, index) => {
            const descriptionId = option.description ? `${id}-${index}-description` : undefined;
            const labelTextId = option.description ? `${id}-${index}-label` : undefined;
            return (
              <Checkbox
                key={option.value}
                value={option.value}
                checked={currentValue.includes(option.value)}
                disabled={disabled || option.disabled}
                error={!!error}
                name={name}
                onChange={(e) => handleChange(option.value, e.target.checked)}
                aria-describedby={descriptionId}
                aria-labelledby={labelTextId}
                className={classNames(
                  variant === "card" && choiceLabelClasses.card,
                  option.description && choiceLabelClasses.top,
                )}
              >
                <ChoiceLabel
                  label={option.label}
                  description={option.description}
                  descriptionId={descriptionId}
                  labelId={labelTextId}
                />
              </Checkbox>
            );
          })}
          {/* 利用者の要素（asChild の子）を Slottable に入れる。Slot はこれを根にして、上の中身をその中に描く。
              以前は逆（中身を Slottable に入れていた）で、asChild を付けると描画で例外になるか、部品の
              クラスが利用者の要素に付かなかった（T337）。 */}
          <Slottable>{children}</Slottable>
        </Component>
      </FieldTemplate>
    );
  },
);

CheckboxGroup.displayName = "CheckboxGroup";

export default CheckboxGroup;
