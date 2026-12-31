import React, { useState, useRef, useEffect, useCallback, useId, useMemo } from "react";
import { useFormReset } from "../../_internal/HiddenFormValue";
import { useWimTranslation } from "@/i18n/useWimTranslation";
import { commonNs } from "@/i18n/generated/common";
import classNames from "classnames";
import { Slot, Slottable } from "@radix-ui/react-slot";
import { largeStepOf, trimFloat, useSliderCommon } from "../../../utilities/slider-utils";
import { useKeyCommit } from "../../_internal/useKeyCommit";
import { FieldTemplate } from "../FieldTemplate";
import styles from "./range-slider.module.scss";
import { composeEventHandlers } from "../../_internal/composeEventHandlers";
import { useRequiredHint } from "../../_internal/useRequiredHint";

type RangeSliderProps = Omit<React.HTMLAttributes<HTMLDivElement>, "onChange" | "defaultValue"> & {
  /** Current value [min, max] (controlled) */
  value?: [number, number];
  /** Default value [min, max] (uncontrolled) */
  defaultValue?: [number, number];
  /** Minimum value */
  min?: number;
  /** Maximum value */
  max?: number;
  /** Step value */
  step?: number;
  /** Whether both handles may hold the same value (they never cross) */
  allowCross?: boolean;
  /** Whether the slider is disabled */
  disabled?: boolean;
  /** Callback when the value changes */
  onChange?: (value: [number, number]) => void;
  /** Called once when a change is finished: when dragging ends, or when the arrow key is released */
  onAfterChange?: (value: [number, number]) => void;
  /** Additional class names */
  className?: string;
  /** Name attribute */
  name?: string;
  /** Accessible label */
  label?: string;
  /** Error message */
  error?: string;
  /** Whether to show the required indicator */
  required?: boolean;
  /** Layout direction of label and field */
  layout?: "vertical" | "horizontal";
  /** ID of the element that wraps the two handles */
  id?: string;
  /** Accessible label when no visible label is provided */
  "aria-label"?: string;
  /** ID of the element that labels the slider */
  "aria-labelledby"?: string;
  /** Whether to render as a child element. */
  asChild?: boolean;
};

/**
 * Slider component for selecting a range (start and end).
 */
export const RangeSlider = ({
  value,
  defaultValue = [20, 80],
  min = 0,
  max = 100,
  step = 1,
  allowCross = false,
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
  "aria-labelledby": ariaLabelledBy,
  // 説明の参照は、包みではなく 2 つのつまみへ届ける（T329）。エラーの参照と同じ行き先。
  "aria-describedby": ariaDescribedBy,
  asChild = false,
  children,
  ...props
}: RangeSliderProps) => {
  const { t } = useWimTranslation(commonNs);
  const isControlled = value !== undefined;
  const generatedId = useId();
  const id = customId || generatedId;
  const labelId = `wim-range-slider-label-${id}`;
  const errorId = `wim-range-slider-error-${id}`;
  const [requiredId, requiredHint] = useRequiredHint(required, id);
  const describedBy = [ariaDescribedBy, error ? errorId : undefined, requiredId].filter(Boolean).join(" ") || undefined;

  // 2 つのつまみに、区別できる名前を付ける（T329 の実装で測った）。以前は、`label` があると両方に
  // 同じ `aria-labelledby` が付き、「開始」「終了」を区別する `aria-label` より優先されて、どちらも
  // 同じ名前（例: "Price"）で読まれていた。`aria-label` だけを渡したときも、両方がその名前になっていた。
  // - 文字の名前（`label` / `aria-label`）があるとき: 参照は付けず、「開始 + 名前」を `aria-label` にする
  // - 外の要素への参照だけがあるとき: 参照のあとに自分自身を並べ、「外の名前 + 開始」にする
  const baseName = label || ariaLabel;
  const startId = `wim-range-slider-start-${id}`;
  const endId = `wim-range-slider-end-${id}`;
  const thumbNameRef = (thumbId: string) =>
    !baseName && ariaLabelledBy ? `${ariaLabelledBy} ${thumbId}` : undefined;

  const { clamp, calculateValue } = useSliderCommon(min, max, step);

  const safeDefaultValue: [number, number] = [
    clamp(defaultValue[0], min, max),
    clamp(defaultValue[1], min, max),
  ];
  if (safeDefaultValue[0] > safeDefaultValue[1]) {
    safeDefaultValue.sort((a, b) => a - b);
  }

  const [internalValue, setInternalValue] =
    useState<[number, number]>(safeDefaultValue);
  // 範囲があとから狭まっても、値はその中に収める（標準の `<input type="range">` と同じ）
  const rangedValue = useMemo<[number, number]>(
    () => [clamp(internalValue[0], min, max), clamp(internalValue[1], min, max)],
    [clamp, internalValue, min, max],
  );
  const currentValue = isControlled ? value! : rangedValue;
  const trackRef = useRef<HTMLDivElement>(null);
  const thumbMinRef = useRef<HTMLDivElement>(null);
  const thumbMaxRef = useRef<HTMLDivElement>(null);
  const trackFillRef = useRef<HTMLDivElement>(null);
  const hiddenMinRef = useRef<HTMLInputElement>(null);
  const hiddenMaxRef = useRef<HTMLInputElement>(null);
  // 囲んでいるフォームの reset で既定の値へ戻す（T427）。以前は値も位置も動かしたままだった
  useFormReset(hiddenMinRef, () => {
    if (!isControlled) setInternalValue(safeDefaultValue);
  });
  const [draggingHandle, setDraggingHandle] = useState<"min" | "max" | null>(null);
  const draggingHandleRef = useRef<"min" | "max" | null>(null);
  const dragValueRef = useRef<[number, number]>([...currentValue]);

  const getPercentage = useCallback(
    // 渡された値が範囲の外でも、つまみは線の上に置く
    (val: number) => ((clamp(val, min, max) - min) / (max - min)) * 100,
    [clamp, min, max],
  );

  const applyDomPosition = useCallback(
    (vals: [number, number]) => {
      const leftPct = getPercentage(vals[0]);
      const rightPct = getPercentage(vals[1]);
      if (thumbMinRef.current) {
        thumbMinRef.current.style.left = `${leftPct}%`;
        thumbMinRef.current.setAttribute("aria-valuenow", String(vals[0]));
        thumbMinRef.current.setAttribute("aria-valuemax", String(vals[1]));
      }
      if (thumbMaxRef.current) {
        thumbMaxRef.current.style.left = `${rightPct}%`;
        thumbMaxRef.current.setAttribute("aria-valuenow", String(vals[1]));
        thumbMaxRef.current.setAttribute("aria-valuemin", String(vals[0]));
      }
      if (trackFillRef.current) {
        trackFillRef.current.style.left = `${leftPct}%`;
        trackFillRef.current.style.width = `${rightPct - leftPct}%`;
      }
      if (hiddenMinRef.current) hiddenMinRef.current.value = String(vals[0]);
      if (hiddenMaxRef.current) hiddenMaxRef.current.value = String(vals[1]);
    },
    [getPercentage],
  );

  useEffect(() => {
    if (!draggingHandle) {
      applyDomPosition(currentValue);
    }
  }, [currentValue, draggingHandle, applyDomPosition]);

  const handleMouseDown = (
    e: React.MouseEvent | React.TouchEvent,
    handle: "min" | "max",
  ) => {
    // 主ボタンだけ。右クリックでは動かさない（標準の range と同じ）
    if (disabled || ("button" in e && e.button !== 0)) return;
    dragValueRef.current = [...currentValue];
    draggingHandleRef.current = handle;
    setDraggingHandle(handle);
    e.stopPropagation();
    e.preventDefault();
  };

  const handleTrackMouseDown = (e: React.MouseEvent | React.TouchEvent) => {
    if (disabled || ("button" in e && e.button !== 0)) return;
    const clientX =
      "touches" in e ? e.touches[0].clientX : (e as React.MouseEvent).clientX;
    const clickValue = calculateValue(clientX, trackRef.current);

    const distMin = Math.abs(currentValue[0] - clickValue);
    const distMax = Math.abs(currentValue[1] - clickValue);

    let targetHandle: "min" | "max";
    if (distMin < distMax) targetHandle = "min";
    else if (distMax < distMin) targetHandle = "max";
    else {
      targetHandle = clickValue < currentValue[0] ? "min" : "max";
    }

    draggingHandleRef.current = targetHandle;
    setDraggingHandle(targetHandle);

    // いまの値から始める。dragValueRef は前回のドラッグの値で、キー操作や value の変更で古くなる
    const nextValues: [number, number] = [...currentValue];
    if (targetHandle === "min") {
      nextValues[0] = Math.min(clickValue, allowCross ? max : nextValues[1]);
    } else {
      nextValues[1] = Math.max(clickValue, allowCross ? min : nextValues[0]);
    }
    dragValueRef.current = nextValues;
    applyDomPosition(nextValues);
    onChange?.(nextValues);
  };

  const handleGlobalMouseMoveRef = useCallback(
    (e: MouseEvent | TouchEvent) => {
      if (!draggingHandleRef.current || disabled) return;
      const clientX =
        "touches" in e ? e.touches[0].clientX : (e as MouseEvent).clientX;
      const newValue = calculateValue(clientX, trackRef.current);

      const nextValues: [number, number] = [...dragValueRef.current];
      if (draggingHandleRef.current === "min") {
        nextValues[0] = Math.min(newValue, allowCross ? max : nextValues[1]);
      } else {
        nextValues[1] = Math.max(newValue, allowCross ? min : nextValues[0]);
      }
      dragValueRef.current = nextValues;
      applyDomPosition(nextValues);
      onChange?.(nextValues);
    },
    [disabled, onChange, allowCross, calculateValue, min, max, applyDomPosition],
  );

  const handleGlobalMouseUp = useCallback(() => {
    if (draggingHandleRef.current) {
      draggingHandleRef.current = null;
      setDraggingHandle(null);
      const finalValue = dragValueRef.current;
      if (!isControlled) {
        setInternalValue([...finalValue]);
      }
      onAfterChange?.(finalValue);
    }
  }, [isControlled, onAfterChange]);

  useEffect(() => {
    document.addEventListener("mousemove", handleGlobalMouseMoveRef);
    document.addEventListener("mouseup", handleGlobalMouseUp);
    document.addEventListener("touchmove", handleGlobalMouseMoveRef, {
      passive: false,
    });
    document.addEventListener("touchend", handleGlobalMouseUp);
    // 押したまま割り込まれたとき（着信・システムのジェスチャー）は touchend が来ない
    document.addEventListener("touchcancel", handleGlobalMouseUp);

    return () => {
      document.removeEventListener("mousemove", handleGlobalMouseMoveRef);
      document.removeEventListener("mouseup", handleGlobalMouseUp);
      document.removeEventListener("touchmove", handleGlobalMouseMoveRef);
      document.removeEventListener("touchend", handleGlobalMouseUp);
      document.removeEventListener("touchcancel", handleGlobalMouseUp);
    };
  }, [handleGlobalMouseMoveRef, handleGlobalMouseUp]);

  const { noteKeyChange, commitProps } = useKeyCommit(onAfterChange);

  const handleKeyDown = (e: React.KeyboardEvent, handle: "min" | "max") => {
    if (disabled) return;

    let nextValues: [number, number] = [...currentValue];
    const targetValue = handle === "min" ? nextValues[0] : nextValues[1];
    let newValue: number;

    if (e.key === "ArrowLeft" || e.key === "ArrowDown") {
      newValue = Math.max(min, targetValue - step);
    } else if (e.key === "ArrowRight" || e.key === "ArrowUp") {
      newValue = Math.min(max, targetValue + step);
    } else if (e.key === "PageDown") {
      newValue = Math.max(min, targetValue - largeStepOf(min, max, step));
    } else if (e.key === "PageUp") {
      newValue = Math.min(max, targetValue + largeStepOf(min, max, step));
    } else if (e.key === "Home") {
      newValue = min;
    } else if (e.key === "End") {
      newValue = max;
    } else {
      return;
    }

    newValue = trimFloat(newValue);
    if (handle === "min") {
      const limit = allowCross ? max : nextValues[1];
      nextValues[0] = Math.min(newValue, limit);
    } else {
      const limit = allowCross ? min : nextValues[0];
      nextValues[1] = Math.max(newValue, limit);
    }

    if (nextValues[0] !== currentValue[0] || nextValues[1] !== currentValue[1]) noteKeyChange(nextValues);
    if (!isControlled) {
      setInternalValue(nextValues);
    }
    onChange?.(nextValues);
    e.preventDefault();
  };

  const leftPerc = getPercentage(currentValue[0]);
  const rightPerc = getPercentage(currentValue[1]);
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
    >
      {requiredHint}
      <Component
        id={customId}
        role="presentation"
        data-testid="range-slider-root"
        className={classNames(
          "wim-range-slider",
          styles.root,
          disabled && styles.disabled,
          error && styles.danger,
        )}
        {...props}
        onMouseDown={(event) => composeEventHandlers(props.onMouseDown, handleTrackMouseDown)(event)}
        onTouchStart={(event) => composeEventHandlers(props.onTouchStart, handleTrackMouseDown)(event)}
      >
        <div className={styles.trackContainer} ref={trackRef}>
          <div
            ref={trackFillRef}
            className={styles.track}
            style={{
              left: `${leftPerc}%`,
              width: `${rightPerc - leftPerc}%`,
            }}
          />
          <div
            ref={thumbMinRef}
            className={classNames(styles.thumb, draggingHandle === "min" && styles.active)}
            style={{ left: `${leftPerc}%` }}
            role="slider"
            aria-valuemin={min}
            aria-valuemax={currentValue[1]}
            aria-valuenow={currentValue[0]}
            aria-disabled={disabled}
            id={startId}
            aria-labelledby={thumbNameRef(startId)}
            aria-label={baseName ? t("rangeSlider.start_of", { label: baseName }) : t("rangeSlider.start")}
            aria-describedby={describedBy}
            aria-invalid={error ? true : undefined}
            tabIndex={disabled ? -1 : 0}
            onMouseDown={(e) => handleMouseDown(e, "min")}
            onTouchStart={(e) => handleMouseDown(e, "min")}
            onKeyDown={(e) => handleKeyDown(e, "min")}
            {...commitProps}
          />
          <div
            ref={thumbMaxRef}
            className={classNames(styles.thumb, draggingHandle === "max" && styles.active)}
            style={{ left: `${rightPerc}%` }}
            role="slider"
            aria-valuemin={currentValue[0]}
            aria-valuemax={max}
            aria-valuenow={currentValue[1]}
            aria-disabled={disabled}
            id={endId}
            aria-labelledby={thumbNameRef(endId)}
            aria-label={baseName ? t("rangeSlider.end_of", { label: baseName }) : t("rangeSlider.end")}
            aria-describedby={describedBy}
            aria-invalid={error ? true : undefined}
            tabIndex={disabled ? -1 : 0}
            onMouseDown={(e) => handleMouseDown(e, "max")}
            onTouchStart={(e) => handleMouseDown(e, "max")}
            onKeyDown={(e) => handleKeyDown(e, "max")}
            {...commitProps}
          />
        </div>
        <input
          ref={hiddenMinRef}
          type="hidden"
          name={name ? `${name}-min` : ""}
          value={currentValue[0]}
          disabled={disabled}
        />
        <input
          ref={hiddenMaxRef}
          type="hidden"
          name={name ? `${name}-max` : ""}
          value={currentValue[1]}
          disabled={disabled}
        />
        <Slottable>{children}</Slottable>
      </Component>
    </FieldTemplate>
  );
};

RangeSlider.displayName = "RangeSlider";
