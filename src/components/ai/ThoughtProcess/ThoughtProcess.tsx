import React, { useId } from "react";
import classNames from "classnames";
import {
  Timeline,
  TimelineItem,
  TimelineSeparator,
  TimelineConnector,
  TimelinePoint,
  TimelineContent,
} from "../../data-display/Timeline/Timeline";
import { Icon } from "../../media/Icon/Icon";
import { CheckIcon, AlertCircleIcon, ChevronRightIcon } from "@/icon";
import { useWimTranslation } from "@/i18n/useWimTranslation";
import { aiNs } from "@/i18n/generated/ai";
import styles from "./thought-process.module.scss";

export interface ThoughtStepProps {
  /** Content of this reasoning step */
  children: React.ReactNode;
  /** Current state of the step */
  status?: "pending" | "completed" | "error";
  /** Optional label shown above the content */
  label?: string;
  /** Hides the connector line below this step — use on the last step */
  isLast?: boolean;
  /** Whether the text is currently streaming (shows a typing cursor) */
  isStreaming?: boolean;
}

export const ThoughtStep = ({
  children,
  status = "completed",
  label,
  isLast = false,
  isStreaming = false,
}: ThoughtStepProps) => {
  const pointContent =
    status === "pending" ? (
      <div className={styles.spinner} aria-hidden="true" />
    ) : status === "completed" ? (
      <Icon component={CheckIcon} size="xs" />
    ) : status === "error" ? (
      <Icon component={AlertCircleIcon} size="xs" />
    ) : null;

  /* T114: 以前は `secondary` を渡していた。#309 で intent から廃止した語が、
     `variant` という別名の prop 経由で生き残っていた（型に載っていなかったので
     当時の検出網に掛からなかった）。灰色のマークは `neutral` が担う。 */
  const pointIntent =
    status === "completed" ? "success" : status === "error" ? "danger" : "neutral";

  return (
    <TimelineItem
      className={classNames(styles.item, styles[status])}
      aria-busy={status === "pending" || undefined}
    >
      <TimelineSeparator>
        <TimelinePoint intent={pointIntent}>{pointContent}</TimelinePoint>
        {!isLast && <TimelineConnector className={styles.connector} />}
      </TimelineSeparator>
      <TimelineContent className={styles.content}>
        {label && <div className={styles.label}>{label}</div>}
        <div className={classNames(styles.text, isStreaming && styles.streaming)}>
          {children}
        </div>
      </TimelineContent>
    </TimelineItem>
  );
};

/** 見出しの段。`Dashboard` の `titleLevel` と同じ語彙に揃えてある（T333）。 */
export type ThoughtProcessTitleLevel = 2 | 3 | 4 | 5 | 6;

export interface ThoughtProcessProps {
  /** Reasoning steps to display (typically ThoughtStep elements) */
  children: React.ReactNode;
  /** Header title. Defaults to a translated "Thinking Process" */
  title?: string;
  /**
   * Heading level of the title when `isCollapsible` is false. Match it to the
   * page: under an `h1` use `2`, under an `h3` use `4`. Has no effect when
   * `isCollapsible` is true, where the title is a toggle button, not a heading.
   * @default 3
   */
  titleLevel?: ThoughtProcessTitleLevel;
  /** Additional CSS class */
  className?: string;
  /** Whether the body can be collapsed */
  isCollapsible?: boolean;
  /** Initial expanded state (only relevant when isCollapsible is true) */
  defaultExpanded?: boolean;
  /** Whether the AI is currently thinking (shows a pulsating background) */
  isThinking?: boolean;
}

/**
 * ThoughtProcess visualizes AI reasoning steps using the Timeline design language.
 * Supports collapsible panels with accessible aria-expanded/aria-controls.
 *
 * Composition Contract:
 * - Managed by: App consumption
 * - Scroll lock: No
 */
export const ThoughtProcess = ({
  children,
  title: titleProp,
  // 段を決め打つと、置いたページの見出しの順と合わないときに段が飛ぶ（T333）。
  titleLevel = 3,
  className,
  isCollapsible = true,
  defaultExpanded = true,
  isThinking = false,
}: ThoughtProcessProps) => {
  const { t } = useWimTranslation(aiNs);
  const title = titleProp ?? t("thought_process.title");
  const [isExpanded, setIsExpanded] = React.useState(defaultExpanded);
  // 畳めないときは、常に開いている（defaultExpanded は、畳めるときだけの指定）
  const isOpen = !isCollapsible || isExpanded;
  const bodyId = useId();

  return (
    <div className={classNames("wim-thought-process", styles.root, isThinking && styles.thinking, className)}>
      {isCollapsible ? (
        <button
          type="button"
          className={styles.header}
          onClick={() => setIsExpanded((v) => !v)}
          aria-expanded={isExpanded}
          aria-controls={bodyId}
        >
          <Icon
            component={ChevronRightIcon}
            size="sm"
            className={classNames(styles.chevron, isExpanded && styles.expanded)}
            aria-hidden="true"
          />
          <span className={styles.title}>{title}</span>
        </button>
      ) : (
        <div className={styles.header} role="heading" aria-level={titleLevel}>
          <span className={styles.title}>{title}</span>
        </div>
      )}

      <div
        id={bodyId}
        className={classNames(styles.bodyWrapper, isOpen && styles.open)}
        // 高さを 0 にして隠すだけなので、inert が無いと、閉じた中のリンクへ Tab で入ってしまう
        inert={!isOpen}
      >
        <div className={styles.body}>
          <Timeline align="left">{children}</Timeline>
        </div>
      </div>
    </div>
  );
};
