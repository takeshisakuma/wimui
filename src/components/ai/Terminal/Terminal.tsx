import React, { useCallback, useLayoutEffect, useRef } from "react";
import classNames from "classnames";
import { useWimTranslation } from "@/i18n/useWimTranslation";
import { formNs } from "@/i18n/generated/form";
import { aiNs } from "@/i18n/generated/ai";
import { Icon } from "../../media/Icon/Icon";
import { CheckIcon, CopyIcon, CloseIcon } from "@/icon";
import { useCopyFeedback } from "../../_internal/useCopyFeedback";
import { useScrollTabStop } from "../../_internal/useScrollTabStop";
import styles from "./terminal.module.scss";

export interface TerminalLine {
  /** Unique key for React rendering */
  id?: string;
  /** Controls prefix and color treatment */
  type?: "input" | "output" | "error" | "info";
  /** Raw text content; may contain ANSI SGR escape codes */
  content: string;
}

export interface TerminalProps extends React.ComponentPropsWithoutRef<"div"> {
  /** Lines to display */
  lines?: TerminalLine[];
  /** Window title shown in header bar */
  title?: string;
  /** Explicit height; omit to let the terminal grow with content */
  height?: string | number;
  /**
   * Scroll to the bottom when lines change. Pauses while the reader has scrolled up, and resumes when they
   * return to the bottom
   */
  autoScroll?: boolean;
  /** Prompt prefix for input lines */
  prompt?: string;
  /** Whether to show the copy button */
  showCopy?: boolean;
  /** Whether to show the three decorative window-control dots in the title bar (off by default: they do nothing and imitate one operating system) */
  showWindowControls?: boolean;
  /** Whether to show the clear button; fires onClear when clicked */
  onClear?: () => void;
  /** Additional CSS class */
  className?: string;
}

/* ── ANSI SGR parser ── */

// SGR 30-37 / 90-97 は ANSI が番号で定める前景色で、デザイン上の選択ではなく
// プロトコルの対応表。値は one-dark パレット。`DESIGN.md` は terminal を
// 「コンポーネント固有色・公開契約外（`--wim-comp-*`、テーマ上書き対象外）」と
// 定めており、role トークンへは寄せられない。
const ANSI_FG: Record<number, string> = {
  30: "#2d2d2d", 31: "#e06c75", 32: "#98c379", 33: "#e5c07b", /* Exception: ANSI SGR palette */
  34: "#61afef", 35: "#c678dd", 36: "#56b6c2", 37: "#abb2bf", /* Exception: ANSI SGR palette */
  // 90 (bright black): one-dark 由来の #5c6370 は端末背景 #262626 上 2.5:1 のため明度を上げる
  90: "#9aa1ab", 91: "#e06c75", 92: "#98c379", 93: "#e5c07b", /* Exception: ANSI SGR palette — 90 はコントラスト確保で明度を上げている */
  94: "#61afef", 95: "#c678dd", 96: "#56b6c2", 97: "#ffffff", /* Exception: ANSI SGR palette */
};

interface AnsiState {
  color?: string;
  bold?: boolean;
}

const SGR = new RegExp(`${String.fromCharCode(27)}\\[([0-9;]*)m`, "g");

function parseAnsi(text: string): React.ReactNode {
  const parts: React.ReactNode[] = [];
  let cursor = 0;
  let state: AnsiState = {};
  let key = 0;

  for (const match of text.matchAll(SGR)) {
    if (match.index! > cursor) {
      parts.push(
        <span key={key++} style={{ color: state.color, fontWeight: state.bold ? "bold" : undefined }}>
          {text.slice(cursor, match.index)}
        </span>
      );
    }
    const codes = match[1] ? match[1].split(";").map(Number) : [0];
    const next: AnsiState = { ...state };
    for (const code of codes) {
      if (code === 0) {
        Object.assign(next, { color: undefined, bold: undefined });
      } else if (code === 1) {
        next.bold = true;
      } else if (code === 22) {
        // 22 は太字の終わり、39 は前景色を既定へ戻す。chalk などは 0 ではなくこちらで閉じるので、
        // 知らないと、色と太字が行の終わりまで続く
        next.bold = undefined;
      } else if (code === 39) {
        next.color = undefined;
      } else if (ANSI_FG[code]) {
        next.color = ANSI_FG[code];
      }
    }
    state = next;
    cursor = match.index! + match[0].length;
  }

  if (cursor < text.length) {
    parts.push(
      <span key={key++} style={{ color: state.color, fontWeight: state.bold ? "bold" : undefined }}>
        {text.slice(cursor)}
      </span>
    );
  }

  return parts.length === 1 ? parts[0] : <>{parts}</>;
}

/** 末尾からこの距離（1 行ほど）までは、末尾を見ているとみなす */
const BOTTOM_TOLERANCE = 24;

/* ── Component ── */

/**
 * Terminal renders command output in a dark monospace window, with optional
 * ANSI color support, auto-scroll, copy, and clear actions.
 *
 * Composition Contract:
 * - Managed by: App consumption
 * - Scroll lock: No
 */
export const Terminal = React.forwardRef<HTMLDivElement, TerminalProps>(
  (
    {
      lines = [],
      title,
      height,
      autoScroll = true,
      prompt = "$",
      showCopy = true,
      // 既定は出さない（T271）。押しても何も起きない macOS の信号ボタンの模倣で、
      // コードブロックを偽の Mac のウィンドウに見せる生成 UI の定番の飾り。
      showWindowControls = false,
      onClear,
      className,
      style,
      // 名前と説明の参照は、包みではなくログ（role="log"）へ届ける（T340）。名前は、渡したものが
      // あればそれ、無ければこれまでどおり title。どちらも無ければ既定の名前（T500）。
      "aria-label": ariaLabel,
      "aria-labelledby": ariaLabelledBy,
      "aria-describedby": ariaDescribedBy,
      ...props
    },
    ref
  ) => {
    const { t } = useWimTranslation([formNs, aiNs]);
    const { copied, copy, region } = useCopyFeedback(t("terminal.copied_label"));
    const bodyRef = useRef<HTMLDivElement>(null);
    const bodyTabStop = useScrollTabStop(bodyRef);

    // 利用者が上へ戻って読んでいるあいだは送らない（T503）。以前は、次の行が届くたびに末尾へ引き戻していた
    const followingRef = useRef(true);
    const prevAutoScrollRef = useRef(autoScroll);
    const handleScroll = useCallback((e: React.UIEvent<HTMLDivElement>) => {
      const { scrollHeight, scrollTop, clientHeight } = e.currentTarget;
      followingRef.current = scrollHeight - scrollTop - clientHeight <= BOTTOM_TOLERANCE;
    }, []);

    // 描画と同じ回に送る。useEffect だと、行が増えてから送るまでの間に前の scroll が届き、上へ戻ったと読み違える
    useLayoutEffect(() => {
      const body = bodyRef.current;
      if (!body) return;
      // autoScroll を入れ直したときと、消して溢れなくなったときは、末尾を追うところから始める
      const resumed = autoScroll && !prevAutoScrollRef.current;
      prevAutoScrollRef.current = autoScroll;
      if (resumed || body.scrollHeight <= body.clientHeight) followingRef.current = true;
      if (autoScroll && followingRef.current) body.scrollTop = body.scrollHeight;
    }, [lines, autoScroll]);

    const handleCopy = useCallback(() => {
      const text = lines
        .map((l) => (l.type === "input" ? `${prompt} ${l.content}` : l.content))
        .join("\n")
        // 色の制御コードは画面に出ない文字なので、貼り付けた先にも出さない（T503）
        .replace(SGR, "");
      void copy(text);
    }, [lines, prompt, copy]);

    return (
      <div
        ref={ref}
        data-theme="dark"
        className={classNames("wim-terminal", styles.root, className)}
        style={{ ...(height != null ? { height } : {}), ...style }}
        {...props}
      >
        {/* aria-hidden はバー全体ではなく装飾ドットのみ（バーには CopyButton などフォーカス可能要素が入る） */}
        <div className={styles.titleBar}>
          {showWindowControls && (
            <>
              <span className={styles.dot} data-color="red" aria-hidden="true" />
              <span className={styles.dot} data-color="yellow" aria-hidden="true" />
              <span className={styles.dot} data-color="green" aria-hidden="true" />
            </>
          )}
          {title && <span className={styles.titleText}>{title}</span>}
          <div className={styles.titleActions}>
            {showCopy && region}
            {showCopy && (
              <button
                type="button"
                className={classNames(styles.titleBtn, copied && styles.copied)}
                onClick={handleCopy}
                aria-label={t("terminal.copy_label")}
              >
                <Icon component={copied ? CheckIcon : CopyIcon} size="sm" />
              </button>
            )}
            {onClear && (
              <button
                type="button"
                className={styles.titleBtn}
                onClick={onClear}
                aria-label={t("terminal.clear_label")}
              >
                <Icon component={CloseIcon} size="sm" />
              </button>
            )}
          </div>
        </div>

        {/* スクロールするログは、はみ出しているときだけ Tab で止まる（T461・axe: scrollable-region-focusable。
            オーバーフローの有無はフォントメトリクス依存で CI Linux のみ発生し得る） */}
        <div ref={bodyRef} onScroll={handleScroll} className={styles.body} role="log" aria-live="polite" aria-label={ariaLabelledBy ? undefined : (ariaLabel ?? title ?? t("terminal.label"))} aria-labelledby={ariaLabelledBy} aria-describedby={ariaDescribedBy} tabIndex={bodyTabStop}>
          {lines.map((line, i) => (
            <div
              key={line.id ?? i}
              className={classNames(styles.line, line.type && styles[line.type])}
            >
              {line.type === "input" && (
                <span className={styles.prompt} aria-hidden="true">{prompt}</span>
              )}
              <span className={styles.content}>{parseAnsi(line.content)}</span>
            </div>
          ))}
        </div>
      </div>
    );
  }
);

Terminal.displayName = "Terminal";
