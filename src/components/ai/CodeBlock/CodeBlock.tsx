import React, { useCallback, useId } from "react";
import classNames from "classnames";
import { useWimTranslation } from "@/i18n/useWimTranslation";
import { formNs } from "@/i18n/generated/form";
import { aiNs } from "@/i18n/generated/ai";
import { Icon } from "../../media/Icon/Icon";
import { CopyIcon, CheckIcon, ChevronDownIcon } from "@/icon";
import { useCopyFeedback } from "../../_internal/useCopyFeedback";
import { useScrollTabStop } from "../../_internal/useScrollTabStop";
import styles from "./code-block.module.scss";

export interface CodeBlockProps extends React.ComponentPropsWithoutRef<"div"> {
  /** The code string to display */
  code: string;
  /** Programming language label shown in the header (e.g. "tsx", "bash") */
  language?: string;
  /** Optional filename shown in the header instead of the language label */
  filename?: string;
  /** Whether to show the copy-to-clipboard button (default: true) */
  showCopy?: boolean;
  /** Whether to show line numbers (default: false) */
  showLineNumbers?: boolean;
  /**
   * Maximum visible height before the block becomes scrollable.
   * Pass a CSS value (e.g. "300px") or a number of lines (e.g. 20).
   * When set, an expand/collapse toggle is shown.
   */
  maxLines?: number;
  /** Additional CSS class */
  className?: string;
}

/**
 * CodeBlock renders a styled code snippet with a language/filename header,
 * optional copy button, line numbers, and overflow collapse.
 *
 * Composition Contract:
 * - Managed by: App consumption
 * - Scroll lock: No
 */
export const CodeBlock = React.forwardRef<HTMLDivElement, CodeBlockProps>(
  (
    {
      code,
      language,
      filename,
      showCopy = true,
      showLineNumbers = false,
      maxLines,
      className,
      ...props
    },
    ref
  ) => {
    const { t } = useWimTranslation([formNs, aiNs]);
    const { copied, copy, region } = useCopyFeedback(t("code_block.copied_label"));
    const [expanded, setExpanded] = React.useState(false);
    const bodyId = useId();
    const bodyRef = React.useRef<HTMLDivElement>(null);
    const bodyTabStop = useScrollTabStop(bodyRef);

    const lineCount = code.split("\n").length;
    const isCollapsible = maxLines != null && lineCount > maxLines;

    const handleCopy = useCallback(() => {
      void copy(code);
    }, [code, copy]);

    const headerLabel = filename ?? language;

    return (
      <div
        ref={ref}
        className={classNames("wim-code-block", styles.root, className)}
        {...props}
      >
        {(headerLabel || showCopy || isCollapsible) && (
          <div className={styles.header}>
            {headerLabel && (
              // 小文字にするのは言語名のときだけ。ファイル名は大文字と小文字を区別する（T504。CodeDiffViewer の T360 と同じ）
              <span className={classNames(styles.lang, !filename && styles.language)}>{headerLabel}</span>
            )}
            <div className={styles.headerActions}>
              {showCopy && region}
              {isCollapsible && (
                <button
                  type="button"
                  className={styles.iconButton}
                  onClick={() => setExpanded((v) => !v)}
                  aria-expanded={expanded}
                  aria-controls={bodyId}
                  aria-label={expanded ? t("code_block.collapse_label") : t("code_block.expand_label")}
                >
                  <Icon
                    component={ChevronDownIcon}
                    size="sm"
                    className={classNames(styles.chevron, expanded && styles.chevronUp)}
                  />
                </button>
              )}
              {showCopy && (
                <button
                  type="button"
                  className={classNames(styles.iconButton, copied && styles.copied)}
                  onClick={handleCopy}
                  aria-label={t("code_block.copy_label")}
                >
                  <Icon component={copied ? CheckIcon : CopyIcon} size="sm" />
                </button>
              )}
            </div>
          </div>
        )}
        <div
          ref={bodyRef}
          id={bodyId}
          className={classNames(
            styles.body,
            isCollapsible && !expanded && styles.collapsed
          )}
          // 横スクロール領域はキーボードで到達可能にする（axe: scrollable-region-focusable）
          tabIndex={bodyTabStop}
          // 止まるときは名前も付ける。無いと、コードがまるごと名前の代わりに読まれる（T499）
          role={bodyTabStop === 0 ? "group" : undefined}
          aria-label={bodyTabStop === 0 ? (filename ?? t("code_block.label")) : undefined}
          style={
            isCollapsible && !expanded
              ? ({ "--_max-lines": maxLines } as React.CSSProperties)
              : undefined
          }
        >
          <pre className={styles.pre}>
            {showLineNumbers ? (
              <code className={styles.code}>
                {code.split("\n").map((line, i) => (
                  <span key={i} className={styles.line}>
                    <span className={styles.lineNumber} aria-hidden="true">
                      {i + 1}
                    </span>
                    <span className={styles.lineContent}>{line}</span>
                  </span>
                ))}
              </code>
            ) : (
              <code className={styles.code}>{code}</code>
            )}
          </pre>
        </div>
      </div>
    );
  }
);

CodeBlock.displayName = "CodeBlock";
