import React, { useState, useRef, useEffect, useCallback, useId, forwardRef } from "react";
import { useFormReset } from "../../_internal/HiddenFormValue";
import classNames from "classnames";
import { Slot, Slottable } from "@radix-ui/react-slot";
import { largeStepOf, trimFloat, useSliderCommon } from "../../../utilities/slider-utils";
import { useKeyCommit } from "../../_internal/useKeyCommit";
import { FieldTemplate } from "../FieldTemplate";
import { useWrappingLabel } from "../../_internal/wrappingLabel";
import styles from "./slider.module.scss";
import { composeEventHandlers } from "../../_internal/composeEventHandlers";
import { useRequiredHint } from "../../_internal/useRequiredHint";

export interface SliderProps extends Omit<React.ComponentPropsWithoutRef<"div">, "onChange" | "defaultValue"> {
  /** Current value (controlled) */
  value?: number;
  /** Default value (uncontrolled) */
  defaultValue?: number;
  /** Minimum value */
  min?: number;
  /** Maximum value */
  max?: number;
  /** Step value */
  step?: number;
  /** Whether the slider is disabled */
  disabled?: boolean;
  /** Callback when the value changes */
  onChange?: (value: number) => void;
  /** Called once when a change is finished: when dragging ends, or when the arrow key is released */
  onAfterChange?: (value: number) => void;
  /** Name attribute */
  name?: string;
  /** Accessible label */
  label?: React.ReactNode;
  /** Error message */
  error?: string;
  /** Whether to show the required indicator */
  required?: boolean;
  /** Layout direction of label and field */
  layout?: "vertical" | "horizontal";
  /** ID of the slider handle, the element that takes focus */
  id?: string;
  /** Whether to render as a child element. */
  asChild?: boolean;
  /** Custom styles for internal parts */
  styles?: React.ComponentPropsWithoutRef<typeof FieldTemplate>["styles"];
}

/**
 * Slider component for selecting a single value from a range.
 */
export const Slider = forwardRef<HTMLDivElement, SliderProps>(
  (
    {
      value,
      defaultValue = 0,
      min = 0,
      max = 100,
      step = 1,
      disabled = false,
      onChange,
      onAfterChange,
      className,
      name,
      label,
      error,
      required,
      layout = "vertical",
      id: customId,
      "aria-label": ariaLabel,
      "aria-labelledby": givenLabelledBy,
      // 説明の参照は、包みではなくつまみへ届ける（T329）。包みは `role="presentation"` で、
      // フォーカスが当たらないので、そこに付いても読まれない。
      "aria-describedby": ariaDescribedBy,
      asChild = false,
      styles: stylesProp,
      children,
      ...props
    },
    ref,
  ) => {
    const isControlled = value !== undefined;
    const [internalValue, setInternalValue] = useState(defaultValue);
    const trackContainerRef = useRef<HTMLDivElement>(null);
    const thumbRef = useRef<HTMLDivElement>(null);
    const trackFillRef = useRef<HTMLDivElement>(null);
    const hiddenInputRef = useRef<HTMLInputElement>(null);
    // 囲んでいるフォームの reset で既定の値へ戻す（T427）。以前は値も位置も動かしたままだった
    useFormReset(hiddenInputRef, () => {
      if (!isControlled) setInternalValue(defaultValue);
    });
    const isDragging = useRef(false);
    const generatedId = useId();
    const ariaLabelledBy = useWrappingLabel(givenLabelledBy, label || ariaLabel);
    const id = customId || generatedId;
    const labelId = `wim-slider-label-${id}`;
    const errorId = `wim-slider-error-${id}`;
    const [requiredId, requiredHint] = useRequiredHint(required, id);

    const { clamp, calculateValue } = useSliderCommon(min, max, step);
    // 範囲の外の既定値や、あとから狭まった範囲でも、値はその中に収める（標準の `<input type="range">` と同じ）
    const currentValue = isControlled ? value! : clamp(internalValue, min, max);
    const dragValueRef = useRef(currentValue);
    const { noteKeyChange, commitProps } = useKeyCommit(onAfterChange);

    const toPct = useCallback(
      // 渡された値が範囲の外でも、つまみは線の上に置く
      (val: number) => ((clamp(val, min, max) - min) / (max - min)) * 100,
      [clamp, min, max],
    );

    const applyDomPosition = useCallback(
      (val: number) => {
        const pct = toPct(val);
        if (trackFillRef.current) trackFillRef.current.style.width = `${pct}%`;
        if (thumbRef.current) {
          thumbRef.current.style.left = `${pct}%`;
          thumbRef.current.setAttribute("aria-valuenow", String(val));
        }
        if (hiddenInputRef.current) hiddenInputRef.current.value = String(val);
      },
      [toPct],
    );

    useEffect(() => {
      if (!isDragging.current) {
        applyDomPosition(currentValue);
      }
    }, [currentValue, applyDomPosition]);

    const handleMouseDown = (e: React.MouseEvent | React.TouchEvent) => {
      // 主ボタンだけ。右クリックでは動かさない（標準の range と同じ）
      if (disabled || ("button" in e && e.button !== 0)) return;
      isDragging.current = true;

      const clientX = "touches" in e ? e.touches[0].clientX : (e as React.MouseEvent).clientX;
      const newValue = calculateValue(clientX, trackContainerRef.current);
      dragValueRef.current = newValue;
      applyDomPosition(newValue);
      onChange?.(newValue);

      e.preventDefault();
    };

    const handleGlobalMouseMove = useCallback(
      (e: MouseEvent | TouchEvent) => {
        if (!isDragging.current || disabled) return;

        const clientX =
          "touches" in e ? e.touches[0].clientX : (e as MouseEvent).clientX;
        const newValue = calculateValue(clientX, trackContainerRef.current);
        dragValueRef.current = newValue;
        applyDomPosition(newValue);
        onChange?.(newValue);
      },
      [disabled, calculateValue, onChange, applyDomPosition],
    );

    const handleGlobalMouseUp = useCallback(() => {
      if (isDragging.current) {
        isDragging.current = false;
        const finalValue = dragValueRef.current;
        if (!isControlled) {
          setInternalValue(finalValue);
        }
        onAfterChange?.(finalValue);
      }
    }, [isControlled, onAfterChange]);

    useEffect(() => {
      document.addEventListener("mousemove", handleGlobalMouseMove);
      document.addEventListener("mouseup", handleGlobalMouseUp);
      document.addEventListener("touchmove", handleGlobalMouseMove, {
        passive: false,
      });
      document.addEventListener("touchend", handleGlobalMouseUp);
      // 押したまま割り込まれたとき（着信・システムのジェスチャー）は touchend が来ない
      document.addEventListener("touchcancel", handleGlobalMouseUp);

      return () => {
        document.removeEventListener("mousemove", handleGlobalMouseMove);
        document.removeEventListener("mouseup", handleGlobalMouseUp);
        document.removeEventListener("touchmove", handleGlobalMouseMove);
        document.removeEventListener("touchend", handleGlobalMouseUp);
        document.removeEventListener("touchcancel", handleGlobalMouseUp);
      };
    }, [handleGlobalMouseMove, handleGlobalMouseUp]);

    const handleKeyDown = (e: React.KeyboardEvent) => {
      if (disabled) return;

      let newValue: number;
      if (e.key === "ArrowLeft" || e.key === "ArrowDown") {
        newValue = Math.max(min, currentValue - step);
      } else if (e.key === "ArrowRight" || e.key === "ArrowUp") {
        newValue = Math.min(max, currentValue + step);
      } else if (e.key === "PageDown") {
        newValue = Math.max(min, currentValue - largeStepOf(min, max, step));
      } else if (e.key === "PageUp") {
        newValue = Math.min(max, currentValue + largeStepOf(min, max, step));
      } else if (e.key === "Home") {
        newValue = min;
      } else if (e.key === "End") {
        newValue = max;
      } else {
        return;
      }

      newValue = trimFloat(newValue);
      if (newValue !== currentValue) noteKeyChange(newValue);
      if (!isControlled) {
        setInternalValue(newValue);
      }
      onChange?.(newValue);
      e.preventDefault();
    };

    const percentage = toPct(currentValue);
    const Component = asChild ? Slot : "div";

    return (
      <FieldTemplate
        label={label}
        error={error}
        required={required}
        layout={layout}
        labelId={labelId}
        errorId={errorId}
        className={className}
        styles={stylesProp}
      >
        {requiredHint}
        <Component
          role="presentation"
          className={classNames("wim-slider", styles.root, disabled && styles.disabled, error && styles.danger)}
          ref={ref}
          {...props}
          onMouseDown={composeEventHandlers(props.onMouseDown, handleMouseDown)}
          onTouchStart={composeEventHandlers(props.onTouchStart, handleMouseDown)}
        >
          <div className={styles.trackContainer} ref={trackContainerRef}>
            <div
              ref={trackFillRef}
              className={styles.track}
              style={{ width: `${percentage}%` }}
            />
            <div
              ref={thumbRef}
              className={styles.thumb}
              style={{ left: `${percentage}%` }}
              id={customId}
              role="slider"
              aria-valuemin={min}
              aria-valuemax={max}
              aria-valuenow={currentValue}
              aria-disabled={disabled}
              aria-labelledby={label ? labelId : ariaLabelledBy}
              aria-label={label ? undefined : ariaLabel}
              aria-describedby={[ariaDescribedBy, error ? errorId : undefined, requiredId].filter(Boolean).join(" ") || undefined}
              aria-invalid={error ? true : undefined}
              tabIndex={disabled ? -1 : 0}
              onKeyDown={handleKeyDown}
              {...commitProps}
            />
          </div>
          <input
            ref={hiddenInputRef}
            type="hidden"
            name={name}
            value={currentValue}
            disabled={disabled}
          />
          {/* 利用者の要素（asChild の子）を Slottable に入れる。Slot はこれを根にして、上の中身をその中に描く。
              以前は逆（中身を Slottable に入れていた）で、asChild を付けると描画で例外になるか、部品の
              クラスが利用者の要素に付かなかった（T337）。 */}
          {asChild ? <Slottable>{children}</Slottable> : null}
        </Component>
      </FieldTemplate>
    );
  },
);

Slider.displayName = "Slider";

export default Slider;
