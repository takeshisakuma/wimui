import React, { useCallback, useEffect, useImperativeHandle, useMemo, useRef } from "react";
import classNames from "classnames";
import { diffLines, type Change } from "diff";
import { useWimTranslation } from "@/i18n/useWimTranslation";
import { formNs } from "@/i18n/generated/form";
import { aiNs } from "@/i18n/generated/ai";
import { Icon } from "../../media/Icon/Icon";
import { VisuallyHidden } from "../../layout/VisuallyHidden/VisuallyHidden";
import { BREAKPOINTS } from "@/hooks/useBreakpoint";
import { AlignJustifyIcon, CheckIcon, CloseIcon, ColumnsIcon, CopyIcon, SpinnerIcon } from "@/icon";
import { useCopyFeedback } from "../../_internal/useCopyFeedback";
import { useScrollTabStop } from "../../_internal/useScrollTabStop";
import styles from "./code-diff-viewer.module.scss";

export type DiffView = "split" | "unified";

export interface CodeDiffViewerProps extends React.ComponentPropsWithoutRef<"div"> {
  /** Code before the change */
  before: string;
  /** Code after the change */
  after: string;
  /** Language label shown in header */
  language?: string;
  /** Filename shown in header (takes precedence over language) */
  filename?: string;
  /** Display mode */
  view?: DiffView;
  /** Called when user clicks Apply */
  onApply?: () => void;
  /** Called when user clicks Reject. If you then remove the button, move focus to where the user goes next, such as the message field */
  onReject?: () => void;
  /** Additional CSS class */
  className?: string;
  /** Whether the change is currently being applied */
  isApplying?: boolean;
  /** Whether the change has been successfully applied */
  isApplied?: boolean;
}

type LineType = "added" | "removed" | "unchanged" | "empty";

interface UnifiedLine {
  type: LineType;
  content: string;
  oldNum?: number;
  newNum?: number;
}

interface SplitLine {
  type: LineType;
  content: string;
  num?: number;
}

function toLines(value: string): string[] {
  const s = value.endsWith("\n") ? value.slice(0, -1) : value;
  return s === "" ? [] : s.split("\n");
}

function buildUnified(changes: Change[]): UnifiedLine[] {
  const lines: UnifiedLine[] = [];
  let o = 1;
  let n = 1;
  for (const c of changes) {
    for (const content of toLines(c.value)) {
      if (c.removed) {
        lines.push({ type: "removed", content, oldNum: o++ });
      } else if (c.added) {
        lines.push({ type: "added", content, newNum: n++ });
      } else {
        lines.push({ type: "unchanged", content, oldNum: o++, newNum: n++ });
      }
    }
  }
  return lines;
}

function buildSplit(changes: Change[]): { left: SplitLine[]; right: SplitLine[] } {
  const left: SplitLine[] = [];
  const right: SplitLine[] = [];
  let ln = 1;
  let rn = 1;
  let i = 0;
  while (i < changes.length) {
    const c = changes[i];
    if (!c.added && !c.removed) {
      for (const content of toLines(c.value)) {
        left.push({ type: "unchanged", content, num: ln++ });
        right.push({ type: "unchanged", content, num: rn++ });
      }
      i++;
    } else if (c.removed) {
      const removed = toLines(c.value);
      const next = changes[i + 1];
      const added = next?.added ? toLines(next.value) : [];
      if (next?.added) i++;
      const max = Math.max(removed.length, added.length);
      for (let j = 0; j < max; j++) {
        left.push(j < removed.length ? { type: "removed", content: removed[j], num: ln++ } : { type: "empty", content: "" });
        right.push(j < added.length ? { type: "added", content: added[j], num: rn++ } : { type: "empty", content: "" });
      }
      i++;
    } else {
      for (const content of toLines(c.value)) {
        left.push({ type: "empty", content: "" });
        right.push({ type: "added", content, num: rn++ });
      }
      i++;
    }
  }
  return { left, right };
}

function LineNum({ num }: { num?: number }) {
  return (
    <span className={styles.lineNum} aria-hidden="true">
      {num ?? ""}
    </span>
  );
}

/** 変わった行の印と、その読み上げ用の文字 */
interface ChangeLabels {
  added: string;
  removed: string;
}

/**
 * 行の頭の印。＋ と − は読み上げから隠し、代わりに「追加」「削除」を読ませる。印を隠すだけだったころは、
 * どの行が足されて、どの行が消えたのかが伝わらなかった（T502）。文字を印と同じ升に置くのは、升が選択できない
 * （user-select: none）ので、コードを選んでコピーしても混ざらないため。
 */
function ChangeMark({ type, labels }: { type: LineType; labels: ChangeLabels }) {
  const changed = type === "added" || type === "removed";
  return (
    <span className={styles.prefix}>
      <span aria-hidden="true">{type === "added" ? "+" : type === "removed" ? "−" : " "}</span>
      {changed && <VisuallyHidden>{labels[type]}</VisuallyHidden>}
    </span>
  );
}

function UnifiedRow({ line, labels }: { line: UnifiedLine; labels: ChangeLabels }) {
  return (
    <div className={classNames(styles.row, styles[line.type])}>
      <LineNum num={line.oldNum} />
      <LineNum num={line.newNum} />
      <ChangeMark type={line.type} labels={labels} />
      <span className={styles.lineContent}>{line.content}</span>
    </div>
  );
}

function SplitRow({ line, labels }: { line: SplitLine; labels: ChangeLabels }) {
  return (
    <div className={classNames(styles.splitCell, styles[line.type])}>
      <LineNum num={line.num} />
      {line.type !== "empty" && <ChangeMark type={line.type} labels={labels} />}
      <span className={styles.lineContent}>{line.content}</span>
    </div>
  );
}

/**
 * CodeDiffViewer displays before/after code changes in git-diff style,
 * with optional Apply/Reject actions.
 *
 * Composition Contract:
 * - Managed by: App consumption
 * - Scroll lock: No
 */
/** 横にスクロールする器。はみ出しているときだけ Tab で止まる（T461。axe: scrollable-region-focusable）。
 * 止まるときは名前も付ける。無いと、コードがまるごと名前の代わりに読まれる（T499） */
const ScrollPane = ({ className, label, children }: { className?: string; label: string; children: React.ReactNode }) => {
  const ref = useRef<HTMLDivElement>(null);
  const tabStop = useScrollTabStop(ref);
  return (
    <div
      ref={ref}
      className={className}
      tabIndex={tabStop}
      role={tabStop === 0 ? "group" : undefined}
      aria-label={tabStop === 0 ? label : undefined}
    >
      {children}
    </div>
  );
};

export const CodeDiffViewer = React.forwardRef<HTMLDivElement, CodeDiffViewerProps>(
  (
    {
      before,
      after,
      language,
      filename,
      view = "split",
      onApply,
      onReject,
      className,
      isApplying = false,
      isApplied = false,
      ...props
    },
    ref
  ) => {
    const { t } = useWimTranslation([formNs, aiNs]);
    const { copied, copy, region } = useCopyFeedback(t("code_diff_viewer.copied_label"));

    // 器が狭い間は unified、広ければ `view` の値。manualView は利用者がボタンで選んだ値で、境目をまたいだら捨てる。
    const [isNarrow, setIsNarrow] = React.useState(false);
    const [manualView, setManualView] = React.useState<DiffView | null>(null);
    const currentView = manualView ?? (isNarrow ? "unified" : view);

    const rootRef = useRef<HTMLDivElement>(null);
    useImperativeHandle(ref, () => rootRef.current!, []);

    useEffect(() => {
      const el = rootRef.current;
      if (!el) return;
      const observer = new ResizeObserver(([entry]) => {
        const narrow = entry.contentRect.width < BREAKPOINTS.md;
        setIsNarrow((prev) => {
          if (prev !== narrow) setManualView(null);
          return narrow;
        });
      });
      observer.observe(el);
      return () => observer.disconnect();
    }, []);

    const changes = useMemo(() => diffLines(before ?? "", after ?? ""), [before, after]);
    const unifiedLines = useMemo(() => buildUnified(changes), [changes]);
    const splitLines = useMemo(() => buildSplit(changes), [changes]);

    const headerLabel = filename ?? language;
    const changeLabels = { added: t("code_diff_viewer.added"), removed: t("code_diff_viewer.removed") };

    const handleCopy = useCallback(() => {
      void copy(after);
    }, [after, copy]);

    return (
      <div
        ref={rootRef}
        className={classNames("wim-code-diff-viewer", styles.root, className)}
        {...props}
      >
        <div className={styles.header}>
          <div className={styles.headerLeft}>
            {/* 小文字にするのは言語名のときだけ。ファイル名は大文字と小文字を区別するので、
                小文字にすると別のファイルを指して見える（T360。`Button.tsx` が `button.tsx`） */}
            {headerLabel && (
              <span className={classNames(styles.filename, !filename && styles.language)}>{headerLabel}</span>
            )}
            <div className={styles.viewToggle}>
              <button
                type="button"
                className={classNames(styles.viewBtn, currentView === "split" && styles.active)}
                onClick={() => setManualView("split")}
                aria-label={t("code_diff_viewer.split_view")}
                aria-pressed={currentView === "split"}
              >
                <Icon component={ColumnsIcon} size="sm" aria-hidden="true" />
              </button>
              <button
                type="button"
                className={classNames(styles.viewBtn, currentView === "unified" && styles.active)}
                onClick={() => setManualView("unified")}
                aria-label={t("code_diff_viewer.unified_view")}
                aria-pressed={currentView === "unified"}
              >
                <Icon component={AlignJustifyIcon} size="sm" aria-hidden="true" />
              </button>
            </div>
          </div>
          <div className={styles.headerActions}>
            {region}
            <button
              type="button"
              className={classNames(styles.iconButton, copied && styles.copied)}
              onClick={handleCopy}
              aria-label={t("code_diff_viewer.copy_label")}
            >
              <Icon component={copied ? CheckIcon : CopyIcon} size="sm" />
            </button>
            {onReject && (
              <button
                type="button"
                className={classNames(styles.actionButton, styles.rejectButton)}
                onClick={onReject}
              >
                <Icon component={CloseIcon} size="sm" aria-hidden="true" />
                {t("code_diff_viewer.reject")}
              </button>
            )}
            {(onApply || isApplied) && (
              <button
                type="button"
                className={classNames(
                  styles.actionButton, 
                  styles.applyButton,
                  isApplying && styles.applying,
                  isApplied && styles.applied
                )}
                // 適用中・適用済みは disabled 属性ではなく aria-disabled にする。disabled にすると、押して使う側が
                // isApplying を立てた直後にフォーカスが body へ落ちる（T454。Button の loading の T452 と同じ形）
                onClick={isApplying || isApplied ? undefined : onApply}
                aria-disabled={isApplying || isApplied || undefined}
              >
                <Icon 
                  component={isApplying ? SpinnerIcon : CheckIcon} 
                  size="sm" 
                  className={classNames(isApplying && styles.spin)}
                  aria-hidden="true" 
                />
                {isApplied ? t("code_diff_viewer.applied") : t("code_diff_viewer.apply")}
              </button>
            )}
          </div>
        </div>

        <ScrollPane className={styles.body} label={t("code_diff_viewer.unified")}>
          {currentView === "unified" ? (
            <div className={styles.unified}>
              {unifiedLines.map((line, i) => (
                <UnifiedRow key={i} line={line} labels={changeLabels} />
              ))}
            </div>
          ) : (
            <div className={styles.split}>
              <ScrollPane className={styles.splitPane} label={t("code_diff_viewer.before")}>
                {splitLines.left.map((line, i) => (
                  <SplitRow key={i} line={line} labels={changeLabels} />
                ))}
              </ScrollPane>
              <div className={styles.splitDivider} aria-hidden="true" />
              <ScrollPane className={styles.splitPane} label={t("code_diff_viewer.after")}>
                {splitLines.right.map((line, i) => (
                  <SplitRow key={i} line={line} labels={changeLabels} />
                ))}
              </ScrollPane>
            </div>
          )}
        </ScrollPane>
      </div>
    );
  }
);

CodeDiffViewer.displayName = "CodeDiffViewer";
