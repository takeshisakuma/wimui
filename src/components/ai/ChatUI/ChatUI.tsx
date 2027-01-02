import React, { forwardRef, useId } from "react";
import classNames from "classnames";
import { useWimTranslation } from "@/i18n/useWimTranslation";
import { commonNs } from "@/i18n/generated/common";
import { aiNs } from "@/i18n/generated/ai";
import { formNs } from "@/i18n/generated/form";
import { ComponentSizeBasic, FeedbackIntent } from "../../../types/tokens";
import { Icon } from "../../media/Icon/Icon";
import type { AgentStatusValue } from "../AgentStatus/AgentStatus";
import {
  SendIcon,
  PaperclipIcon,
  AlertCircleIcon,
  AlertTriangleIcon,
  CheckIcon,
  ChevronRightIcon,
  HourglassIcon,
  SquareIcon,
} from "@/icon";
import { useAutoResize } from "../../../hooks/useAutoResize";
import { useMergedRef } from "../../../hooks/useMergedRef";
import styles from "./chat-ui.module.scss";
import { composeEventHandlers } from "../../_internal/composeEventHandlers";
import { isComposingKey } from "../../_internal/composingKey";
import { useScrollTabStop } from "../../_internal/useScrollTabStop";

export interface ChatContainerProps extends React.ComponentPropsWithoutRef<"div"> {
  /** Chat content (message list, input, etc.) */
  children: React.ReactNode;
  /** Additional class names */
  className?: string;
}

export const ChatContainer = ({
  children,
  className,
  ...props
}: ChatContainerProps): React.ReactElement => {
  return (
    <div className={classNames("wim-chat-ui", styles.container, className)} {...props}>
      {children}
    </div>
  );
};

export interface ChatMessageListProps extends React.ComponentPropsWithoutRef<"div"> {
  /** Chat messages */
  children: React.ReactNode;
  /** Additional class names */
  className?: string;
}

/**
 * The scrolling transcript. It is a `role="log"`: a message added to it is read
 * out by screen readers, and the messages already there are not. Pass
 * `aria-label` when the page holds more than one conversation, and
 * `aria-live="off"` to keep it quiet.
 */
export const ChatMessageList = forwardRef<HTMLDivElement, ChatMessageListProps>(
  ({ children, className, ...props }, ref) => {
    const { t } = useWimTranslation(aiNs);
    const listRef = React.useRef<HTMLDivElement>(null);
    const mergedRef = useMergedRef(ref, listRef);
    const tabStop = useScrollTabStop(listRef, { watchChildren: true });
    return (
      <div
        ref={mergedRef}
        className={classNames(styles.messageList, className)}
        // 届いた返事を告げる。role が無いころは、何も読まれなかった（T501。ナレーター + Chrome）
        role="log"
        aria-label={props["aria-labelledby"] ? undefined : t("chat_message_list.label")}
        // はみ出しているときだけ Tab で止まる。中に押せるものが無い会話も、キーボードで読み返せる
        tabIndex={tabStop}
        {...props}
      >
        {children}
      </div>
    );
  },
);

ChatMessageList.displayName = "ChatMessageList";

export interface ChatMessageProps extends React.ComponentPropsWithoutRef<"div"> {
  /** Message content */
  children?: React.ReactNode;
  /** Side the message is aligned to (typically left for others, right for self) */
  position?: "left" | "right";
  /**
   * バブルの色。`position` が既に色を決める（`left` は受信色、`right` は送信色）ので、
   * これはその上書き ── 右寄せのまま受信色にする、といった例外用。
   *
   * 以前は `primary` / `secondary` という名前だったが、指しているトークンは
   * `--wim-comp-chat-bubble-sent` / `-received` で、intent ではなく送受信だった（T114）。
   */
  variant?: "default" | "sent" | "received";
  /** Whether to show the avatar */
  showAvatar?: boolean;
  /** Avatar element */
  avatar?: React.ReactNode;
  /** Timestamp text shown below the message */
  timestamp?: string;
  /**
   * Details about how the message was produced (model, token count, latency),
   * shown on the same line as `timestamp` in the same small, secondary text.
   */
  metadata?: React.ReactNode;
  /** Sender name shown above the message */
  senderName?: string;
  /**
   * Whether to show the typing indicator instead of content. The dots are
   * decorative; pair them with `AgentStatus`, which tells screen readers what
   * the assistant is doing.
   */
  isTyping?: boolean;
  /** Action elements shown below the message */
  actions?: React.ReactNode;
  /**
   * Whether `actions` are visible without hovering. Defaults to `true`.
   *
   * Hover-reveal hides the fact that the actions exist at all: a reader with a
   * mouse has no way to learn that a reply can be rated until they happen to
   * point at it, and a tooltip does not help because it also waits for the
   * hover. Set `false` for a long transcript where the repeated controls are
   * more noise than affordance.
   *
   * Touch devices ignore `false` and always show the actions: there is no hover
   * to reveal them with, and `opacity` does not disable a control, so a hidden
   * thumbs-down would still be tappable.
   */
  actionsVisible?: boolean;
  /** Additional class names */
  className?: string;
}

export const ChatMessage = ({
  children,
  position = "left",
  variant = "default",
  showAvatar = true,
  avatar,
  timestamp,
  metadata,
  senderName,
  isTyping = false,
  actions,
  actionsVisible = true,
  className,
  ...props
}: ChatMessageProps): React.ReactElement => {
  return (
    <div
      className={classNames(
        styles.message,
        styles[position],
        styles[variant],
        { [styles.hasAvatar]: showAvatar },
        className,
      )}
      {...props}
    >
      {showAvatar && position === "left" && (
        <div className={styles.messageAvatar}>{avatar}</div>
      )}
      <div className={styles.contentWrapper}>
        {senderName && (
          <div className={styles.sender}>{senderName}</div>
        )}
        <div className={classNames(styles.bubble, { [styles.typing]: isTyping })}>
          {isTyping ? (
            <>
              <span className={styles.typingDot} aria-hidden="true" />
              <span className={styles.typingDot} aria-hidden="true" />
              <span className={styles.typingDot} aria-hidden="true" />
              {/* 見えない文字（「入力中…」）を足さない。この吹き出しの前に返事が差し込まれると、後ろに文字が
                  在るだけで、ナレーターがその返事を読まなかった（T501。aria-live="off" でも同じ）。
                  考え中であることは AgentStatus が告げる */}
            </>
          ) : (
            children
          )}
        </div>
        {actions && (
          <div className={classNames(styles.actions, { [styles.hoverOnly]: !actionsVisible })}>
            {actions}
          </div>
        )}
        {(timestamp || metadata) && (
          <div className={styles.timestamp}>
            {timestamp}
            {timestamp && metadata && " · "}
            {metadata}
          </div>
        )}
      </div>
      {showAvatar && position === "right" && (
        <div className={styles.messageAvatar}>{avatar}</div>
      )}
    </div>
  );
};

/**
 * 状態の語は `AgentStatus` と同じ（T363）。ツールの呼び出しに「考え中」「待機」は無いので外す。
 * `Extract<AgentStatusValue, …>` と書くと、docgen と prop の API スナップショットが型の式を
 * そのまま記録して、値の一覧が出ない。同じファイルに値を書き、部分集合であることは下の型で保つ。
 */
export type ChatToolCallStatus = "waiting" | "running" | "done" | "error" | "cancelled";
// "cancelled" は 1 回の呼び出しだけの状態。止めたあとのエージェントは、次の依頼を待つ idle に戻る
type ToolStatusIsAgentStatus = Exclude<ChatToolCallStatus, "cancelled"> extends AgentStatusValue ? true : never;
const toolStatusIsAgentStatus: ToolStatusIsAgentStatus = true;
void toolStatusIsAgentStatus;

const TOOL_STATUS_ICONS: Record<
  Exclude<ChatToolCallStatus, "running">,
  React.ComponentType<React.SVGProps<SVGSVGElement>>
> = {
  waiting: HourglassIcon,
  done: CheckIcon,
  error: AlertCircleIcon,
  cancelled: SquareIcon,
};

export interface ChatToolCallProps extends Omit<React.ComponentPropsWithoutRef<"div">, "children"> {
  /** Name of the tool that was called, shown in a monospace face (e.g. `search_incidents`) */
  name: string;
  /**
   * State of the call. Uses the same words as `AgentStatus`; `waiting` is a call
   * that is waiting on something before it runs, such as the user's approval.
   * `cancelled` is a call the user stopped before it finished: it did not fail,
   * and it did not complete.
   * @default "done"
   */
  status?: ChatToolCallStatus;
  /** One-line summary shown next to the name (e.g. "6 incidents found") */
  summary?: React.ReactNode;
  /**
   * Arguments the tool was called with. Shown when expanded. A string is shown
   * as preformatted monospace text; pass a `CodeBlock` for highlighting or a copy
   * button (it brings its own frame inside this one).
   */
  input?: React.ReactNode;
  /** What the tool returned, or the error it failed with. Shown when expanded. Strings are shown as for `input`. */
  output?: React.ReactNode;
  /** Whether `input` and `output` are shown on first render. */
  defaultExpanded?: boolean;
  /** Additional class names */
  className?: string;
}

/** 文字列の引数と結果。長いと内側でスクロールするので、そのときだけ Tab で止まる（T461。CodeBlock と同じ） */
const ToolCode = ({ label, children }: { label: string; children: string }) => {
  const ref = React.useRef<HTMLPreElement>(null);
  const tabStop = useScrollTabStop(ref);
  return (
    <pre
      ref={ref}
      className={styles.toolCode}
      tabIndex={tabStop}
      // 止まるときは名前も付ける。無いと、中身がまるごと名前の代わりに読まれる（T499）
      role={tabStop === 0 ? "group" : undefined}
      aria-label={tabStop === 0 ? label : undefined}
    >
      {children}
    </pre>
  );
};

/**
 * One call the assistant made to a tool, with its arguments and result.
 *
 * Where it sits next to its neighbours: `ThoughtProcess` is the model's own
 * reasoning written as steps, `AgentStatus` is the whole agent's state on one
 * line, and `ChatToolCall` is one action against the outside world and what
 * came back. Place it inside a `ChatMessage` or directly in `ChatMessageList`.
 *
 * The status is part of the toggle's name ("search_incidents … Done"). A change
 * of status is not announced on its own: it is not something the user did, and a
 * run of tool calls would keep talking over the conversation. A screen reader may
 * read the calls together with the next message.
 *
 * Composition Contract:
 * - Managed by: App consumption
 * - Scroll lock: No
 */
export const ChatToolCall = ({
  name,
  status = "done",
  summary,
  input,
  output,
  defaultExpanded = false,
  className,
  ...props
}: ChatToolCallProps): React.ReactElement => {
  const { t } = useWimTranslation([commonNs, formNs, aiNs]);
  const [expanded, setExpanded] = React.useState(defaultExpanded);
  const bodyId = useId();
  const hasBody = input != null || output != null;
  const StatusIcon = status === "running" ? null : TOOL_STATUS_ICONS[status];

  const head = (
    <>
      {hasBody && (
        <Icon
          component={ChevronRightIcon}
          size="sm"
          className={classNames(styles.toolChevron, expanded && styles.expanded)}
          aria-hidden="true"
        />
      )}
      <code className={styles.toolName}>{name}</code>
      {summary && <span className={styles.toolSummary}>{summary}</span>}
      <span className={classNames(styles.toolStatus, styles[status])}>
        {StatusIcon ? (
          <Icon component={StatusIcon} size="xs" aria-hidden="true" />
        ) : (
          <span className={styles.toolSpinner} aria-hidden="true" />
        )}
        {status === "cancelled" ? t("chat_tool_call.cancelled") : t(`agent_status.${status}`)}
      </span>
    </>
  );

  return (
    <div
      className={classNames(styles.toolCall, className)}
      aria-busy={status === "running" || undefined}
      // 会話の一覧（role="log"）の中でも告げない（上の説明のとおり）
      aria-live="off"
      {...props}
    >
      {hasBody ? (
        <button
          type="button"
          className={styles.toolHeader}
          aria-expanded={expanded}
          aria-controls={bodyId}
          onClick={() => setExpanded((v) => !v)}
        >
          {head}
        </button>
      ) : (
        <div className={styles.toolHeader}>{head}</div>
      )}
      {hasBody && (
        <div id={bodyId} className={styles.toolBody} hidden={!expanded}>
          {input != null && (
            <div className={styles.toolSection}>
              <div className={styles.toolLabel}>{t("chat.tool_input")}</div>
              {typeof input === "string" ? <ToolCode label={t("chat.tool_input")}>{input}</ToolCode> : input}
            </div>
          )}
          {output != null && (
            <div className={styles.toolSection}>
              <div className={styles.toolLabel}>{t("chat.tool_output")}</div>
              {typeof output === "string" ? <ToolCode label={t("chat.tool_output")}>{output}</ToolCode> : output}
            </div>
          )}
        </div>
      )}
    </div>
  );
};

/** `FeedbackIntent` の部分集合（上の `ChatToolCallStatus` と同じ理由で、値を書いて型で保つ）。 */
export type ChatSystemMessageIntent = "default" | "warning" | "danger";
type SystemIntentIsFeedbackIntent = ChatSystemMessageIntent extends FeedbackIntent ? true : never;
const systemIntentIsFeedbackIntent: SystemIntentIsFeedbackIntent = true;
void systemIntentIsFeedbackIntent;

const SYSTEM_ICONS: Partial<Record<ChatSystemMessageIntent, React.ComponentType<React.SVGProps<SVGSVGElement>>>> = {
  warning: AlertTriangleIcon,
  danger: AlertCircleIcon,
};

export interface ChatSystemMessageProps extends React.ComponentPropsWithoutRef<"div"> {
  /** The notice (e.g. "Switched to a faster model", "No answer arrived") */
  children: React.ReactNode;
  /**
   * `warning` and `danger` add an icon as well as colour, so the difference does
   * not rest on colour alone.
   * @default "default"
   */
  intent?: ChatSystemMessageIntent;
  /** An action that belongs next to the notice, such as a retry button */
  action?: React.ReactNode;
  /** Additional class names */
  className?: string;
}

/**
 * A notice in the transcript that nobody said: the conversation started, the
 * model changed, an answer never arrived. A `ChatMessage` would put it in a
 * speech bubble with a sender, which is wrong for something nobody said.
 *
 * Place it in `ChatMessageList` between messages so it shares the list's
 * spacing. Added to the list, it is read out like a message; outside the list it
 * does not announce itself.
 *
 * Composition Contract:
 * - Managed by: App consumption
 * - Scroll lock: No
 */
export const ChatSystemMessage = ({
  children,
  intent = "default",
  action,
  className,
  ...props
}: ChatSystemMessageProps): React.ReactElement => {
  const IntentIcon = SYSTEM_ICONS[intent];
  return (
    <div className={classNames(styles.system, styles[intent], className)} {...props}>
      <span className={styles.systemText}>
        {IntentIcon && <Icon component={IntentIcon} size="xs" aria-hidden="true" />}
        <span>{children}</span>
      </span>
      {action && <span className={styles.systemAction}>{action}</span>}
    </div>
  );
};

export interface ChatInputAreaProps extends React.ComponentPropsWithoutRef<"div"> {
  children: React.ReactNode;
  className?: string;
}

/**
 * ChatInputArea provides a consistent footer container for chat inputs,
 * including a top border and background color.
 */
export const ChatInputArea = ({
  children,
  className,
  ...props
}: ChatInputAreaProps): React.ReactElement => {
  return (
    <div className={classNames(styles.inputArea, className)} {...props}>
      {children}
    </div>
  );
};

export interface ChatInputProps extends Omit<React.TextareaHTMLAttributes<HTMLTextAreaElement>, "onSend"> {
  /** Callback when a message is sent */
  onSend?: (message: string) => void;
  /** Callback when the attach button is clicked */
  onAttach?: () => void;
  /** Label of the send button (shown instead of the icon when provided) */
  sendButtonLabel?: string;
  /** Icon component for the send button */
  sendButtonIcon?: React.FC<React.SVGProps<SVGSVGElement>>;
  /** Whether to show the send button */
  showSendButton?: boolean;
  /** Whether to show the attach button */
  showAttach?: boolean;
  /** Maximum number of rows the input grows to before scrolling */
  maxRows?: number;
  /** Additional class names */
  className?: string;
}

export const ChatInput = forwardRef<HTMLTextAreaElement, ChatInputProps>(
  (
    {
      onSend,
      onAttach,
      sendButtonLabel,
      sendButtonIcon = SendIcon,
      showSendButton = true,
      showAttach = false,
      maxRows = 8,
      className,
      defaultValue,
      placeholder,
      ...props
    },
    ref,
  ) => {
    const { t } = useWimTranslation([commonNs, aiNs]);
    const [internalValue, setInternalValue] = React.useState(() => String(defaultValue ?? ""));
    const isControlled = props.value !== undefined;
    const value = isControlled ? (props.value as string) : internalValue;

    const textareaRef = useAutoResize(value, maxRows);

    // Merge refs
    React.useImperativeHandle(ref, () => textareaRef.current as HTMLTextAreaElement);

    const hasLabel = !!sendButtonLabel;

    const canSend = !!value.trim();
    const handleSend = () => {
      // 空のときは送らない。以前は送信ボタンの disabled が止めていた（T454）
      if (!canSend) return;
      if (onSend) {
        onSend(value);
        if (!isControlled) {
          setInternalValue("");
        }
      }
    };

    const handleInputChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
      if (!isControlled) {
        setInternalValue(e.target.value);
      }
      props.onChange?.(e);
    };

    const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
      if (isComposingKey(e)) return;
      if (e.key === "Enter" && !e.shiftKey) {
        e.preventDefault();
        handleSend();
      }
    };

    return (
      <ChatInputArea className={className}>
        <div className={styles.fieldContainer}>
          {showAttach && (
            <button
              type="button"
              className={styles.attachButton}
              onClick={onAttach}
              aria-label={t("a11y.attach_file")}
            >
              <Icon component={PaperclipIcon} size="sm" />
            </button>
          )}
          <textarea
            ref={textareaRef}
            className={styles.field}
            value={value}
            placeholder={placeholder || t("chat_input.placeholder")}
            rows={1}
            {...props}
            // スプレッドのあとに置く。handleInputChange は、中で props.onChange を呼ぶ（T347）。
            onChange={handleInputChange}
            onKeyDown={composeEventHandlers(props.onKeyDown, handleKeyDown)}
          />
          {showSendButton && (
            <button
              className={styles.sendButton}
              onClick={handleSend}
              // 押せないこと（空）は aria-disabled で伝える。disabled 属性にすると、押して送った直後
              // （値が空に戻る）にフォーカスが body へ落ちる（T454。PromptInput の T452 と同じ形）。押下は handleSend が止める
              disabled={props.disabled}
              aria-disabled={!canSend && !props.disabled ? true : undefined}
              type="button"
              aria-label={sendButtonLabel || t("chat.send")}
            >
              {hasLabel ? sendButtonLabel : <Icon component={sendButtonIcon} size="sm" />}
            </button>
          )}
        </div>
      </ChatInputArea>
    );
  },
);

ChatInput.displayName = "ChatInput";

export interface ChatAvatarProps extends React.ComponentPropsWithoutRef<"div"> {
  /** Image source URL */
  src?: string;
  /** Alternative text for the image */
  alt?: string;
  /** Fallback text (e.g. initials) shown when no image is available */
  fallback?: string;
  /** Size of the avatar */
  size?: ComponentSizeBasic;
  /** Background color token used for the fallback */
  /**
   * PCCS の色調スケール。色そのものではなく明度・彩度の段なので、
   * 他のコンポーネントの `color`（トークン色や任意の CSS 色）とは軸が違う。
   * 以前は `color` という名前で、同じ prop 名が 3 つの語彙を運ぶ状態の一角だった（T118）。
   */
  tone?: "s1" | "s3" | "s5" | "s7" | "s10" | "s12" | "s14" | "s16" | "s18" | "s20" | "s22" | "s24";
  /** Additional class names */
  className?: string;
}

export const ChatAvatar = ({
  src,
  alt: altProp,
  fallback,
  size = "md",
  tone = "s18",
  className,
  ...props
}: ChatAvatarProps): React.ReactElement => {
  // 失敗は src ごとに覚える。真偽値で持つと、src を替えても頭文字のまま戻らない
  const [failedSrc, setFailedSrc] = React.useState<string>();
  const { t } = useWimTranslation(commonNs);

  const alt = altProp || t("chat.user_avatar");

  return (
    <div
      className={classNames(
        styles.avatar,
        styles[size],
        styles[tone],
        className,
      )}
      {...props}
    >
      {src && failedSrc !== src ? (
        <img
          src={src}
          alt={alt}
          className={styles.image}
          onError={() => setFailedSrc(src)}
        />
      ) : (
        <div className={styles.fallback}>
          {fallback || alt.charAt(0).toUpperCase()}
        </div>
      )}
    </div>
  );
};
