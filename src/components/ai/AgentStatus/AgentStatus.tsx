import React, { useEffect, useRef } from "react";
import classNames from "classnames";
import { useWimTranslation } from "@/i18n/useWimTranslation";
import { formNs } from "@/i18n/generated/form";
import { Icon } from "../../media/Icon/Icon";
import { useAnnounce } from "../../_internal/useAnnounce";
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

// 状態は、会話に発言が足されるのと同じ瞬間に変わることが多い。同時に告げると、会話の読み上げに消されて
// 読まれなかった（T501。ナレーター + Chrome。状態だけが変わる画面では読まれた）。見える文字はすぐに替える
const ANNOUNCE_DELAY_MS = 700;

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

    // 領域には最初から今の状態を入れておく（読み進めて来た人に伝わる）。告げるのは、変わったときだけ
    const { announce, region } = useAnnounce({ initialMessage: label });
    const previousLabel = useRef(label);
    useEffect(() => {
      if (previousLabel.current === label) return;
      previousLabel.current = label;
      announce(label, { delay: ANNOUNCE_DELAY_MS });
    }, [label, announce]);

    return (
      <div
        ref={ref}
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
        {/* 読み上げには下の領域の文字が届くので、見える文字は隠す（2 度読まれないように） */}
        {showLabel && <span className={styles.label} aria-hidden="true">{label}</span>}
        {region}
      </div>
    );
  }
);

AgentStatus.displayName = "AgentStatus";
