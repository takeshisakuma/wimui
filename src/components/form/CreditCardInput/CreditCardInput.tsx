import React, { useState, useCallback, useMemo, useEffect, useRef } from "react";
import classNames from "classnames";
import { Slot } from "@radix-ui/react-slot";
import { useAnnounce } from "../../_internal/useAnnounce";
import { setFormattedValue } from "../../_internal/setFormattedValue";
import { useFormReset } from "../../_internal/HiddenFormValue";
import { useMergedRef } from "../../../hooks/useMergedRef";
import { Input, InputProps } from "../Input/Input";

export type CreditCardBrand = "visa" | "mastercard" | "amex" | "discover" | "jcb" | "diners" | "generic";

export type CreditCardInputProps = Omit<InputProps, "type" | "rightIcon"> & {
  /**
   * Callback when the card brand is detected.
   */
  onBrandChange?: (brand: CreditCardBrand) => void;
  /**
   * Whether to render as a child component.
   */
  asChild?: boolean;
};


const getCardBrand = (number: string): CreditCardBrand => {
  const n = number.replace(/\D/g, "");
  if (n.startsWith("4")) return "visa";
  // 51〜55 と、2017 年に加わった 2221〜2720
  if (/^(?:5[1-5]|222[1-9]|22[3-9]|2[3-6]|27[01]|2720)/.test(n)) return "mastercard";
  if (/^3[47]/.test(n)) return "amex";
  if (/^6(?:011|5)/.test(n)) return "discover";
  if (/^(?:2131|1800|35)/.test(n)) return "jcb";
  if (/^3(?:0[0-5]|[68])/.test(n)) return "diners";
  return "generic";
};

// 告げた名前を領域に残しておく時間。Label で包むと領域の文字も欄の名前に数えられ、末尾の文字と合わせて
// 「Visa Visa」になるので、読まれたあとに空へ戻す
const ANNOUNCED_MS = 5000;

// 画面と読み上げに出す名前。商標のロゴは使わず、文字で示す。固有名詞なので訳さない
const BRAND_NAMES: Record<CreditCardBrand, string> = {
  visa: "Visa",
  mastercard: "Mastercard",
  amex: "Amex",
  discover: "Discover",
  jcb: "JCB",
  // i18n-ignore-next-line ブランドの固有名詞
  diners: "Diners Club",
  generic: "",
};

const formatCardNumber = (number: string, brand: CreditCardBrand): string => {
  const n = number.replace(/\D/g, "");
  if (brand === "amex") {
    // 4-6-5 format
    const parts = [
      n.slice(0, 4),
      n.slice(4, 10),
      n.slice(10, 15)
    ].filter(Boolean);
    return parts.join(" ");
  }
  if (brand === "diners") {
    // 4-6-4 format
    const parts = [
      n.slice(0, 4),
      n.slice(4, 10),
      n.slice(10, 14)
    ].filter(Boolean);
    return parts.join(" ");
  }
  // Default 4-4-4-4 format
  const parts = n.match(/.{1,4}/g);
  return parts ? parts.join(" ") : n;
};

const getMaxLength = (brand: CreditCardBrand): number => {
  if (brand === "amex") return 15 + 2; // 15 digits + 2 spaces
  if (brand === "diners") return 14 + 2; // 14 digits + 2 spaces
  return 16 + 3; // 16 digits + 3 spaces
};


/**
 * Input component specialized for credit card numbers.
 * Automatically detects card brand and formats input.
 */
export const CreditCardInput = React.forwardRef<HTMLInputElement, CreditCardInputProps>(
  ({ onChange, onBrandChange, value, defaultValue, asChild = false, className, suffix, children, ...props }, ref) => {
    const Component = asChild ? Slot : Input;
    const initial = String(defaultValue || "");
    const formattedDefault = formatCardNumber(initial, getCardBrand(initial));
    const [internalValue, setInternalValue] = useState(formattedDefault);
    const isControlled = value !== undefined;
    const currentValue = isControlled ? formatCardNumber(String(value), getCardBrand(String(value))) : internalValue;

    // 値を `value` で渡しているので、フォームの reset だけでは入力した値が残る（InputMask と同じ）
    const fieldRef = useRef<HTMLInputElement>(null);
    const mergedRef = useMergedRef(fieldRef, ref);
    useFormReset(fieldRef, () => setInternalValue(formattedDefault));

    const brand = useMemo(() => getCardBrand(currentValue), [currentValue]);

    const brandName = BRAND_NAMES[brand];
    // 判別が変わったときだけ告げる。欄に戻ったときは、末尾の文字が説明として読まれる（Input の suffix）
    const { announce, clear, region } = useAnnounce();
    const announcedName = useRef(brandName);
    useEffect(() => {
      if (announcedName.current === brandName) return;
      announcedName.current = brandName;
      if (!brandName) {
        clear();
        return;
      }
      announce(brandName);
      const timer = setTimeout(clear, ANNOUNCED_MS);
      return () => clearTimeout(timer);
    }, [brandName, announce, clear]);

    useEffect(() => {
      onBrandChange?.(brand);
    }, [brand, onBrandChange]);

    const handleInputChange = useCallback(
      (e: React.ChangeEvent<HTMLInputElement>) => {
        const rawValue = e.target.value.replace(/\D/g, "");
        const detectedBrand = getCardBrand(rawValue);
        const formattedValue = formatCardNumber(rawValue, detectedBrand);

        if (!isControlled) {
          setInternalValue(formattedValue);
        }

        // イベントを写して作り直すと name / id / preventDefault が落ちる。要素の値を整えて、元のイベントを渡す
        setFormattedValue(e.target, formattedValue);
        onChange?.(e);
      },
      [isControlled, onChange],
    );

    return (
      <>
        {region}
        <Component
          {...props}
          ref={mergedRef}
          type="text"
          inputMode="numeric"
          autoComplete="cc-number"
          value={currentValue}
          onChange={handleInputChange}
          maxLength={getMaxLength(brand)}
          className={classNames("wim-credit-card-input", className)}
          // 素の要素（asChild）には、Input だけが知っている prop を渡さない。
          // ブランド名を出すあいだは絵を出さない。両方並べると、狭い欄で番号の端が隠れる
          {...(asChild
            ? undefined
            : {
                rightIcon: brandName && suffix === undefined ? undefined : ("CreditCardIcon" as const),
                suffix: suffix ?? brandName,
              })}
        >
          {children}
        </Component>
      </>
    );
  },
);

CreditCardInput.displayName = "CreditCardInput";

