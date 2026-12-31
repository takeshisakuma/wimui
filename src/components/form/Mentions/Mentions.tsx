import React, { useState, useRef, forwardRef, useId } from "react";
import { Slot, Slottable } from "@radix-ui/react-slot";
import { Textarea } from "../../form/Textarea/Textarea";
import { BaseListItem } from "../../_internal/BaseListItem";
import { mergeRefs } from "../../_internal/mergeRefs";
import { isComposingKey } from "../../_internal/composingKey";
import { useFormReset } from "../../_internal/HiddenFormValue";
import styles from "./mentions.module.scss";

type MentionOption = {
  id: string | number;
  display: string;
};

export interface MentionsProps extends Omit<React.ComponentPropsWithoutRef<typeof Textarea>, "onSelect"> {
  /** Mention candidates to suggest */
  options: MentionOption[];
  /** Character that triggers the suggestion list */
  trigger?: string;
  /** Callback when a suggestion is selected */
  onSelect?: (option: MentionOption) => void;
  /** Whether to render as a child element. */
  asChild?: boolean;
}

/**
 * Component that shows selectable suggestions while typing, triggered by a specific character (e.g. @).
 */
export const Mentions = forwardRef<HTMLDivElement, MentionsProps>(
  (
    {
      options,
      trigger = "@",
      value,
      defaultValue,
      onChange,
      onSelect,
      asChild = false,
      children,
      // TextareaProps custom fields — not valid on a wrapper div
      intent,
      variant,
      fullWidth,
      fieldSizing,
      label,
      error,
      required,
      layout,
      width,
      // Textarea HTML attributes — not valid on a wrapper div
      placeholder,
      rows,
      cols,
      // Clipboard handlers — extracted to avoid double-firing from wrapper and inner textarea
      onCopy,
      onCut,
      onPaste,
      // divProps: only div-compatible attributes remain
      ...divProps
    },
    ref,
  ) => {
    const generatedId = useId();
    const id = divProps.id || `wim-mentions-${generatedId}`;

    const [internalValue, setInternalValue] = useState(defaultValue || "");
    const isControlled = value !== undefined;
    const currentValue = (isControlled ? value : internalValue) as string;

    const [isOpen, setIsOpen] = useState(false);
    const [query, setQuery] = useState("");
    const [cursorPos, setCursorPos] = useState(0);
    const [mentionStart, setMentionStart] = useState(-1);
    const [selectedIndex, setSelectedIndex] = useState(0);

    const textareaRef = useRef<HTMLTextAreaElement>(null);
    const containerRef = useRef<HTMLDivElement>(null);

    // Combine refs
    const combinedRef = mergeRefs(containerRef, ref);

    // 値を `value` で渡しているので、フォームの reset だけでは入力した値が残る
    useFormReset(containerRef, () => {
      if (!isControlled) setInternalValue(defaultValue || "");
    });

    const filteredOptions = options.filter((opt) =>
      opt.display.toLowerCase().includes(query.toLowerCase()),
    );

    const handleInputChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
      const newValue = e.target.value;
      const selectionStart = e.target.selectionStart;
      setCursorPos(selectionStart);

      if (!isControlled) {
        setInternalValue(newValue);
      }

      if (onChange) {
        onChange(e);
      }

      // メンション検知
      const textBeforeCursor = newValue.slice(0, selectionStart);
      const lastTriggerIndex = textBeforeCursor.lastIndexOf(trigger);

      if (lastTriggerIndex !== -1) {
        const textAfterTrigger = textBeforeCursor.slice(
          lastTriggerIndex + trigger.length,
        );
        // 空白（改行も）が含まれる場合はメンション終了とみなす（一般的な挙動）
        if (!/\s/.test(textAfterTrigger)) {
          setMentionStart(lastTriggerIndex);
          setQuery(textAfterTrigger);
          setIsOpen(true);
          setSelectedIndex(0);
          return;
        }
      }

      setIsOpen(false);
      setMentionStart(-1);
    };

    const insertMention = (option: MentionOption) => {
      const beforeMention = currentValue.slice(0, mentionStart);
      const afterMention = currentValue.slice(cursorPos);
      const insertedValue = `${beforeMention}${trigger}${option.display} ${afterMention}`;

      if (!isControlled) {
        setInternalValue(insertedValue);
      }

      if (onChange) {
        onChange({
          target: { value: insertedValue },
        } as React.ChangeEvent<HTMLTextAreaElement>);
      }

      if (onSelect) {
        onSelect(option);
      }

      setIsOpen(false);
      setMentionStart(-1);

      // フォーカスを戻し、カーソル位置を調整
      setTimeout(() => {
        if (textareaRef.current) {
          textareaRef.current.focus();
          const newPos =
            beforeMention.length + trigger.length + option.display.length + 1;
          textareaRef.current.setSelectionRange(newPos, newPos);
        }
      }, 0);
    };

    const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
      if (isComposingKey(e)) return;
      if (isOpen && filteredOptions.length > 0) {
        if (e.key === "ArrowDown") {
          e.preventDefault();
          setSelectedIndex((prev) =>
            prev >= filteredOptions.length - 1 ? 0 : prev + 1,
          );
        } else if (e.key === "ArrowUp") {
          e.preventDefault();
          setSelectedIndex((prev) =>
            prev <= 0 ? filteredOptions.length - 1 : prev - 1,
          );
        } else if (e.key === "Enter" || e.key === "Tab") {
          if (selectedIndex >= 0 && filteredOptions[selectedIndex]) {
            e.preventDefault();
            insertMention(filteredOptions[selectedIndex]);
          }
        } else if (e.key === "Escape") {
          // 止めないと、外側の Dialog まで同じ Escape で閉じる
          e.preventDefault();
          setIsOpen(false);
        }
      }
    };

    const Component = asChild ? Slot : "div";

    // Textarea receives all its own props; wrapper div receives only divProps
    const textareaOnlyProps = {
      intent, variant, fullWidth, fieldSizing, label, error, required, layout, width,
      placeholder, rows, cols, onCopy, onCut, onPaste,
    };

    // MentionsProps event handlers are typed for HTMLTextAreaElement (via extending TextareaProps).
    // Asserting to HTMLElement (common base for div and Slot) satisfies both union members;
    // bivariance makes ClipboardEventHandler<HTMLTextAreaElement> compatible at runtime.
    // 名前と説明の属性は、入力欄（textarea）にだけ付ける（T329）。以前は包みの `div` にも同じ値が
    // 付いていた。包みはロールを持たず、フォーカスも当たらないので、そこに付いても読まれない。
    const wrapperOnlyProps: Record<string, unknown> = { ...divProps };
    delete wrapperOnlyProps["aria-label"];
    delete wrapperOnlyProps["aria-labelledby"];
    delete wrapperOnlyProps["aria-describedby"];
    // `id` も入力欄にだけ付ける。以前は包みにも同じ値が出て、同じ `id` の要素が 2 つあった
    // （HTML として不正で、`htmlFor` や `aria-labelledby` の参照先がブラウザ任せになる）。
    // Textarea / Input と同じく、外のラベルが `htmlFor` で結べる側に寄せる。
    delete wrapperOnlyProps.id;
    // イベントは入力欄から包みへ上がってくるので、両方に付けると 2 回呼ばれる。入力欄で部品が使う
    // onKeyDown / onBlur だけは、包みの側で受ける。tabIndex と name も、付けるのは入力欄だけ
    for (const key of Object.keys(wrapperOnlyProps)) {
      if (/^on[A-Z]/.test(key) ? key !== "onKeyDown" && key !== "onBlur" : key === "tabIndex" || key === "name") {
        delete wrapperOnlyProps[key];
      }
    }

    // asChild のときも、根（利用者の要素）に広げるのは包み用の props だけ（T337）。以前は、入力欄用の
    // props（`label` / `placeholder` / `rows` など）と `id` まで根に広げていた ── asChild の根が入力欄だった
    // 頃の名残で、根が利用者の要素になった今は、入力欄と根の両方に同じ値が出てしまう。
    const wrapperSpread = wrapperOnlyProps as unknown as React.HTMLAttributes<HTMLElement>;

    return (
      <Component
        className={`wim-mentions ${styles.container}`}
        ref={combinedRef}
        {...wrapperSpread}
      >
        <Textarea
          {...divProps}
          {...textareaOnlyProps}
          ref={textareaRef}
          value={currentValue}
          onChange={handleInputChange}
          onKeyDown={handleKeyDown}
          // aria-expanded / aria-haspopup は textbox ロールでは不許可属性
          // （axe: aria-allowed-attr）。textarea ベースの補完は
          // aria-autocomplete + aria-controls で表現する
          aria-autocomplete="list"
          aria-controls={isOpen ? `${id}-list` : undefined}
          onBlur={(e) => {
            // フォーカスがコンテナ外へ移ったときのみ閉じる。
            // リスト項目クリック時は項目側 onMouseDown の preventDefault で
            // フォーカスが textarea から移らないため、この blur 自体が発火しない。
            // （旧実装は setTimeout(200ms) でクリックイベントを待つハックだった）
            if (
              !containerRef.current?.contains(e.relatedTarget as Node | null)
            ) {
              setIsOpen(false);
            }
          }}
        />
        {isOpen && filteredOptions.length > 0 && (
          <div id={`${id}-list`} className={styles.list} role="listbox">
            {filteredOptions.map((opt, index) => (
              <BaseListItem
                key={opt.id}
                active={index === selectedIndex}
                // クリックでの選択時に textarea のフォーカス（と blur）を発生させない。
                // これにより onClick が確実に発火する（旧 setTimeout ハック不要）。
                onMouseDown={(e) => e.preventDefault()}
                onClick={() => insertMention(opt)}
                onMouseEnter={() => setSelectedIndex(index)}
                role="option"
                aria-selected={index === selectedIndex}
                tabIndex={-1}
              >
                {opt.display}
              </BaseListItem>
            ))}
          </div>
        )}
        {/* 利用者の要素（asChild の子）を Slottable に入れる。Slot はこれを根にして、上の中身をその中に描く。
            以前は逆（中身を Slottable に入れていた）で、asChild を付けると描画で例外になるか、部品の
            クラスが利用者の要素に付かなかった（T337）。 */}
        {asChild ? <Slottable>{children}</Slottable> : null}
      </Component>
    );
  },
);

Mentions.displayName = "Mentions";

export default Mentions;
