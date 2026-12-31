import React, { useState, useCallback, useRef } from "react";

import { Input } from "../../form/Input/Input";
import { useFormReset } from "../../_internal/HiddenFormValue";
import { mergeRefs } from "../../_internal/mergeRefs";
import { setFormattedValue } from "../../_internal/setFormattedValue";
import classNames from "classnames";
import styles from "./input-mask.module.scss";

type InputMaskProps = React.ComponentProps<typeof Input> & {
  /** Mask pattern ('9': digit, 'a': letter, '*': alphanumeric; other characters are shown as-is) */
  mask: string;
  /** Placeholder character for unfilled mask positions */
  maskChar?: string;
};

/**
 * Masked input component that enforces a specific input format.
 * '9': digit (0-9)
 * 'a': letter (a-z, A-Z)
 * '*': alphanumeric
 * Other characters are shown as-is.
 */
export const InputMask = ({
  mask,
  maskChar = "_",
  value,
  defaultValue,
  onChange,
  ref,
  ...props
}: InputMaskProps) => {
  const [internalValue, setInternalValue] = useState(defaultValue || "");
  const isControlled = value !== undefined;
  const currentValue = isControlled ? (value as string) : internalValue;
  const fieldRef = useRef<HTMLInputElement>(null);

  // 値を `value` で渡しているので、フォームの reset だけでは入力した値が残る（Input の #1318 と同じ。T443 の検査で見つけた）
  useFormReset(fieldRef, () => {
    if (!isControlled) setInternalValue(defaultValue || "");
  });

  const applyMask = useCallback(
    (val: string, deleting: boolean) => {
      let result = "";
      let maskIndex = 0;
      // 入力された文字が最後に入った位置
      let filled = 0;

      // 実際には入力された文字だけを取り出してマスクに当てはめる
      const rawChars = val.replace(/[^a-zA-Z0-9]/g, "");
      let rawIndex = 0;

      while (maskIndex < mask.length) {
        const m = mask[maskIndex];
        if (m === "9" || m === "a" || m === "*") {
          if (rawIndex < rawChars.length) {
            const char = rawChars[rawIndex];
            if (
              (m === "9" && /[0-9]/.test(char)) ||
              (m === "a" && /[a-zA-Z]/.test(char)) ||
              m === "*"
            ) {
              result += char;
              rawIndex++;
              filled = result.length;
            } else {
              // マッチしない場合はそこで止めるか、スキップするか
              // ここでは止める
              break;
            }
          } else {
            break;
          }
        } else {
          // 固定の文字の並び。英数字を含むとき（"+81 "）は、もう入っている分を入力として数えない
          const literal = /^[^9a*]+/.exec(mask.slice(maskIndex))![0];
          const fixed = literal.replace(/[^a-zA-Z0-9]/g, "");
          if (rawChars.startsWith(fixed, rawIndex)) rawIndex += fixed.length;
          result += literal;
          maskIndex += literal.length - 1;
        }
        maskIndex++;
      }

      // 消しているときは、末尾の区切りを足し直さない（足すと Backspace で先へ進めない）
      return deleting ? result.slice(0, filled) : result;
    },
    [mask],
  );

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const maskedValue = applyMask(e.target.value, e.target.value.length < String(currentValue).length);
    if (!isControlled) {
      setInternalValue(maskedValue);
    }
    // イベントを写して作り直すと name / id / preventDefault が落ちる。要素の値を整えて、元のイベントを渡す
    setFormattedValue(e.target, maskedValue);
    onChange?.(e);
  };

  return (
    <Input
      {...props}
      ref={mergeRefs(fieldRef, ref)}
      className={classNames("wim-input-mask", styles.root, props.className)}
      value={currentValue}
      onChange={handleInputChange}
      placeholder={props.placeholder || mask.replace(/[9a*]/g, maskChar)}
    />
  );
};
