import React from "react";
import classNames from "classnames";
import { useWimTranslation } from "@/i18n/useWimTranslation";
import { formNs } from "@/i18n/generated/form";
import { Icon } from "../../media/Icon/Icon";
import { VisuallyHidden } from "../../layout/VisuallyHidden/VisuallyHidden";
import { CheckCircleIcon, AlertCircleIcon, HourglassIcon } from "@/icon";
import { ComponentSizeBasic } from "../../../types/tokens";
import styles from "./agent-status.module.scss";

export type AgentStatusValue = "idle" | "thinking" | "running" | "waiting" | "done" | "error";

export interface AgentStatusProps extends React.ComponentPropsWithoutRef<"div"> {
  /** Current state of the agent */
  status: AgentStatusValue;
  /** Optional description of what the agent is doing; falls back to the localized status label */
  message?: string;
  /** Size variant */
  size?: ComponentSizeBasic;
  /** Whether to show the text label next to the indicator. When `false`, the label is still there for screen readers */
  showLabel?: boolean;
  /** Additional CSS class */
  className?: string;
}

const ICONS: Partial<Record<AgentStatusValue, React.ComponentType<React.SVGProps<SVGSVGElement>>>> = {
  waiting: HourglassIcon,
  done: CheckCircleIcon,
  error: AlertCircleIcon,
};

/**
 * AgentStatus displays the real-time state of an AI agent as a compact
 * animated indicator — idle, thinking, running, waiting, done, or error.
 *
 * Composition Contract:
 * - Managed by: App consumption
 * - Scroll lock: No
 */
export const AgentStatus = React.forwardRef<HTMLDivElement, AgentStatusProps>(
  ({ status, message, size = "md", showLabel = true, className, ...props }, ref) => {
    const { t } = useWimTranslation(formNs);
    const label = message ?? t(`agent_status.${status}`);
    const IconComponent = ICONS[status];
    const iconSize = size === "lg" ? "sm" : "xs";

    return (
      <div
        ref={ref}
        role="status"
        aria-live="polite"
        aria-atomic="true"
        className={classNames("wim-agent-status", styles.root, styles[status], styles[size], className)}
        {...props}
      >
        <span className={styles.indicator} aria-hidden="true">
          {IconComponent ? (
            <Icon component={IconComponent} size={iconSize} />
          ) : (
            <span className={styles.dot} />
          )}
        </span>
        {/* 告げられるのは、領域の中の文字が変わったとき。文字を aria-hidden にして根の aria-label だけを
            替えていたころは、状態が変わっても読まれなかった（T501。ナレーター + Chrome） */}
        {showLabel ? <span className={styles.label}>{label}</span> : <VisuallyHidden>{label}</VisuallyHidden>}
      </div>
    );
  }
);

AgentStatus.displayName = "AgentStatus";
