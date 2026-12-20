import React from "react";
import classNames from "classnames";
import { Slot, Slottable } from "@radix-ui/react-slot";
import { FieldLabelContent, FieldLabelContentProps } from "../../_internal/FieldLabelContent";
import { WrappingLabelContext } from "../../_internal/wrappingLabel";
import styles from "./label.module.scss";

export interface LabelProps extends React.LabelHTMLAttributes<HTMLLabelElement>, FieldLabelContentProps {
  /**
   * If true, the Label will be rendered as its child, merging its props onto that child.
   */
  asChild?: boolean;
}

/**
 * `<label>` の対象は、中の最初のボタンか入力欄。消去や項目の削除のボタンを持つ欄（Select・MultiSelect・
 * TagInput）では、そのボタンが選ばれ、ラベルの文字を押すだけで値が消えていた（T459）。
 * 対象がボタンで、ほかに欄があるときだけ、ボタンを押させずに欄へフォーカスを移す。
 */
const focusFieldInsteadOfButton = (e: React.MouseEvent<HTMLLabelElement>) => {
  const root = e.currentTarget;
  const target = e.target as Element;
  // いちばん近いのがこの label でないとき（中のボタンや入力欄を押した・ポータルの中を押した）は、その動作に任せる
  if (e.defaultPrevented || root.control?.tagName !== "BUTTON" || target.closest("label,button,a,input,select,textarea") !== root) return;
  const field = root.querySelector<HTMLElement>("input:not([type=hidden]),select,textarea,[role=combobox]:not(button),[contenteditable=true]");
  if (field) {
    e.preventDefault();
    if (!field.contains(target)) field.focus();
  }
};

export const Label = React.forwardRef<HTMLLabelElement, LabelProps>(
  ({ asChild = false, label, required = false, requiredLabel, showOptional = false, optionalLabel, className, children, htmlFor, onClick, ...props }, ref) => {
    const Component = asChild ? Slot : "label";
    const generatedId = React.useId();
    // 囲んだ欄は、この見出しの文字だけを名前にする（T463）。`htmlFor` で別の欄を指すときは渡さない
    const textId = label && children && !htmlFor ? generatedId : undefined;

    return (
      <Component
        className={classNames("wim-label", styles.root, className)}
        htmlFor={htmlFor}
        ref={ref}
        onClick={(e: React.MouseEvent<HTMLLabelElement>) => {
          onClick?.(e);
          if (!htmlFor) focusFieldInsteadOfButton(e);
        }}
        {...props}
      >
        <span className={styles.headerWrapper}>
          <FieldLabelContent
            label={label}
            required={required}
            requiredLabel={requiredLabel}
            showOptional={showOptional}
            optionalLabel={optionalLabel}
            className={styles.header}
            textId={textId}
          />
        </span>
        <Slottable child={children}>
          {(field) => <WrappingLabelContext.Provider value={textId}>{field}</WrappingLabelContext.Provider>}
        </Slottable>
      </Component>
    );
  },
);

Label.displayName = "Label";
