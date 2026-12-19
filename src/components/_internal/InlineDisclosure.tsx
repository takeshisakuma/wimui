import React, { useEffect, useId, useRef, useState } from "react";
import classNames from "classnames";
import { useEscapeLayer } from "./escapeStack";
import { useInlineFloating } from "./useInlineFloating";
import styles from "./inline-disclosure.module.scss";

export type InlineDisclosureProps = {
  /** ボタンの中身（「…」のアイコン・「+3」の文字など） */
  trigger: React.ReactNode;
  /** ボタンの読み上げの名前。中身の文字で名前が足りるなら渡さない */
  label?: string;
  /** ボタンに足すクラス（見た目は部品ごとに決める。押せる大きさの下限はこちらで持つ） */
  triggerClassName?: string;
  /** 名前の後ろに続ける文字を持つ要素の id（同じボタンが並ぶとき、どれのボタンかを足す。`label` と一緒に渡す） */
  labelSuffixId?: string;
  /** 一覧を、ボタンのどちらの端に揃えるか（既定は start） */
  align?: "start" | "end";
  /** 一覧の中のボタンを押したら閉じて、フォーカスを元のボタンへ戻す */
  closeOnSelect?: boolean;
  /** 一覧の中身。`<li>` を並べる */
  children: React.ReactNode;
};

/**
 * 隠れた項目を開くボタンと、その隣に描く一覧（disclosure: `aria-expanded` / `aria-controls`）。
 * OverflowList の「+N」から、畳んだ項目へ届く道に使う（Breadcrumb・AvatarGroup）。
 *
 * Composition Contract:
 * - Managed by: 部品の内側（OverflowList の renderOverflow の中）
 * - Scroll lock: No
 * - 一覧はポータルへ出さず、引き金の隣に描く（位置は useInlineFloating。floating-ui を読まない）。
 *   外側に中身を切る箱があるときは、その箱の余白で開く向きを決める（clipAware。T432）
 * - Escape・外側の押下・フォーカスが外へ出たときに閉じる。Escape ではボタンへフォーカスを戻す
 */
export const InlineDisclosure = ({
  trigger,
  label,
  labelSuffixId,
  triggerClassName,
  align = "start",
  closeOnSelect = false,
  children,
}: InlineDisclosureProps) => {
  const [open, setOpen] = useState(false);
  const panelId = useId();
  const buttonId = useId();
  const wrapperRef = useRef<HTMLSpanElement | null>(null);
  const buttonRef = useRef<HTMLButtonElement | null>(null);
  // 一覧は body へ出さない（ボタンのすぐ後ろに続く中身で、Tab の順・閉じる判定・読み上げの順を DOM の順が
  // 支えている。T432 の B 案）。代わりに、外側の切る箱の余白で向きを決め、余白のある側へ開く
  const { setReference, setFloating, floatingProps } = useInlineFloating({ open, clipAware: true });

  const close = () => {
    setOpen(false);
    buttonRef.current?.focus();
  };

  // Dialog や Drawer の中で開いたとき、1 回の Escape で外側まで閉じないように、重なりに積む（T408）
  useEscapeLayer(open, close);

  useEffect(() => {
    if (!open) return;
    const handlePointerDown = (event: PointerEvent) => {
      if (!wrapperRef.current?.contains(event.target as Node)) setOpen(false);
    };
    document.addEventListener("pointerdown", handlePointerDown);
    return () => document.removeEventListener("pointerdown", handlePointerDown);
  }, [open]);

  return (
    <span
      ref={(node) => {
        wrapperRef.current = node;
        setReference(node);
      }}
      className={styles.root}
      onBlur={(event) => {
        if (open && !event.currentTarget.contains(event.relatedTarget as Node | null)) setOpen(false);
      }}
    >
      <button
        ref={buttonRef}
        type="button"
        className={classNames(styles.trigger, triggerClassName)}
        id={labelSuffixId && buttonId}
        aria-label={label}
        aria-labelledby={labelSuffixId && `${buttonId} ${labelSuffixId}`}
        aria-expanded={open}
        aria-controls={open ? panelId : undefined}
        onClick={() => setOpen((current) => !current)}
      >
        {trigger}
      </button>
      {open && (
        // 受けるのは、中のボタンから上がってくる click だけ（Enter と Space でもボタンが click を出す）
        // eslint-disable-next-line jsx-a11y/click-events-have-key-events, jsx-a11y/no-noninteractive-element-interactions
        <ul
          id={panelId}
          ref={setFloating}
          className={classNames(styles.panel, align === "end" && styles.end)}
          onClick={(event) => {
            if (closeOnSelect && (event.target as Element).closest("button")) close();
          }}
          {...floatingProps}
        >
          {children}
        </ul>
      )}
    </span>
  );
};
