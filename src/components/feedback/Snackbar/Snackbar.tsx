import React, {
  useState,
  useEffect,
  useCallback,
  useRef,
  createContext,
  useContext,
} from "react";
import { Button } from "../../form/Button/Button";
import { useAnnounceValue } from "../../_internal/useAnnounce";
import classNames from "classnames";
import { FeedbackIcon } from "../../_internal/FeedbackIcon";
import { FeedbackCloseButton } from "../../_internal/FeedbackCloseButton";
import { FeedbackIntent } from "../../../types/tokens";
import styles from "./snackbar.module.scss";

export type SnackbarPosition =
  | "top-left"
  | "top-center"
  | "top-right"
  | "bottom-left"
  | "bottom-center"
  | "bottom-right";

export interface SnackbarProps {
  /** Message displayed in the snackbar */
  message: string;
  /**
   * Whether the snackbar is shown
   * @default false
   */
  open?: boolean;
  /**
   * Intent (semantic state)
   * @default "default"
   */
  intent?: FeedbackIntent;
  /**
   * Position on the screen
   * @default "bottom-center"
   */
  position?: SnackbarPosition;
  /**
   * Time in milliseconds before the snackbar closes automatically. Set 0 to disable auto-close.
   * @default 5000
   */
  autoHideDuration?: number;
  /**
   * Whether to show a close button
   * @default false
   */
  showCloseButton?: boolean;
  /** Label of the action button */
  actionLabel?: string;
  /** Called when the action button is clicked */
  onAction?: () => void;
  /** Called when the snackbar is closed */
  onClose?: () => void;
  /** Additional CSS class name */
  className?: string;
}

/**
 * Snackbar for notifying the user with a short message.
 */
export const Snackbar = ({
  message,
  open = false,
  intent = "default",
  position = "bottom-center",
  autoHideDuration = 5000,
  showCloseButton = false,
  actionLabel,
  onAction,
  onClose,
  className,
}: SnackbarProps) => {
  const [isVisible, setIsVisible] = useState(false);
  const [isRendered, setIsRendered] = useState(false);
  const [prevOpen, setPrevOpen] = useState(open);
  const [paused, setPaused] = useState(false);

  if (open !== prevOpen) {
    setPrevOpen(open);
    if (open) {
      setIsRendered(true);
      // 閉じるボタンで消えると mouseleave も blur も来ず、止めた状態が次のメッセージまで残る
      setPaused(false);
    } else {
      setIsVisible(false);
    }
  }

  useEffect(() => {
    if (open) {
      const timer = setTimeout(() => setIsVisible(true), 10);
      return () => clearTimeout(timer);
    } else {
      const timer = setTimeout(() => setIsRendered(false), 300);
      return () => clearTimeout(timer);
    }
  }, [open]);

  // 残り時間・一時停止の理由・閉じ始めたか。`SnackbarProvider` は 1 つの Snackbar を使い回すので、
  // 開き直すたびに最初へ戻す。戻さないと、前のメッセージの残り時間が次へ引き継がれる
  const remaining = useRef(autoHideDuration);
  const hovered = useRef(false);
  const focusWithin = useRef(false);
  const closing = useRef(false);
  useEffect(() => {
    if (!open) return;
    hovered.current = false;
    focusWithin.current = false;
    closing.current = false;
  }, [open]);
  useEffect(() => {
    if (open) remaining.current = autoHideDuration;
  }, [open, autoHideDuration]);

  const handleClose = useCallback(() => {
    // 閉じる動きのあいだに親が描き直しても、`onClose` は 1 回だけ呼ぶ
    if (closing.current) return;
    closing.current = true;
    setIsVisible(false);
    setTimeout(() => {
      if (onClose) onClose();
    }, 300);
  }, [onClose]);

  useEffect(() => {
    if (open && autoHideDuration > 0 && !paused) {
      const startedAt = Date.now();
      const timer = setTimeout(handleClose, remaining.current);
      return () => {
        clearTimeout(timer);
        // 一時停止でも、`onClose` の作り直しでも、経った分だけを引く（`Toast` と同じ）。最初から
        // 数え直すと、親が描き直すたびに寿命が延びて消えない
        remaining.current = Math.max(0, remaining.current - (Date.now() - startedAt));
      };
    }
  }, [open, autoHideDuration, handleClose, paused]);

  // ポインターが載っている間と、フォーカスが中にある間は消さない。片方が外れても、もう片方が残れば止めておく
  const syncPaused = () => setPaused(hovered.current || focusWithin.current);

    const handleAction = () => {
      if (onAction) onAction();
    };

    const role = intent === "danger" || intent === "warning" ? "alert" : "status";
    // 開いたら読み、閉じたら空に戻す（最初の描画から開いているときは、前と同じく文を入れておく）
    const announcementRegion = useAnnounceValue(open ? message : "", { role, initial: true });

    return (
      // 包みは、閉じているあいだも置いておく（透明で、クリックも通す）。中に、画面に見えない
      // 読み上げの領域を持つ。見えているスナックバーを読み上げの領域にして中身ごと差し込むと、
      // スクリーンリーダーは「領域が現れた」としか見ず、文を読まない（ナレーター + Chrome の実機で、
      // 2 通りの置き方を試して、どちらも無音だった）。先に在る領域の文字を書き換える形だけが読まれる。
      <div
        className={classNames(
          styles.wrapper,
          styles[position],
        )}
      >
        {announcementRegion}
        {(isRendered || open) && (
        <div
          className={classNames("wim-snackbar", 
            styles.root,
            intent && styles[intent],
            isVisible && styles.visible,
            showCloseButton && styles.hasCloseButton,
            className,
          )}
          onMouseEnter={() => {
            hovered.current = true;
            syncPaused();
          }}
          onMouseLeave={() => {
            hovered.current = false;
            syncPaused();
          }}
          onFocus={() => {
            focusWithin.current = true;
            syncPaused();
          }}
          onBlur={(e) => {
            // 中の要素どうしで移っただけなら、まだ中にある
            if (e.currentTarget.contains(e.relatedTarget)) return;
            focusWithin.current = false;
            syncPaused();
          }}
        >
          <div className={styles.content}>
            {(intent === "success" ||
              intent === "warning" ||
              intent === "danger") && (
              <div className={styles.icon}>
                <FeedbackIcon intent={intent} size="sm" />
              </div>
            )}
            <span className={styles.message}>{message}</span>
          </div>

          <div className={styles.actions}>
            {actionLabel && (
              <Button
                variant="ghost"
                size="sm"
                onClick={handleAction}
                className={styles.actionButton}
              >{actionLabel}</Button>
            )}
            <FeedbackCloseButton
              onClose={showCloseButton ? handleClose : undefined}
              className={styles.closeButton}
              size="sm"
            />
          </div>
        </div>
        )}
      </div>
    );
  };

// --- Snackbar System (Provider & Hook) ---

type SnackbarState = Omit<SnackbarProps, "open" | "onClose"> & {
  id: string;
  onClose?: () => void;
};

type SnackbarContextType = {
  showMessage: (
    props: string | Omit<SnackbarProps, "open" | "onClose">,
  ) => void;
  hideMessage: () => void;
};

const SnackbarContext = createContext<SnackbarContextType | undefined>(
  undefined,
);

export const SnackbarProvider = ({
  children,
}: {
  children: React.ReactNode;
}) => {
  const [snackbar, setSnackbar] = useState<SnackbarState | null>(null);
  const [open, setOpen] = useState(false);
  // これから出す分の待ち。続けて呼ばれたら最後の 1 件だけを出し、出る前に hideMessage されたら出さない
  const pending = useRef<ReturnType<typeof setTimeout>>(undefined);
  useEffect(() => () => clearTimeout(pending.current), []);

  const showMessage = useCallback(
    (props: string | Omit<SnackbarProps, "open" | "onClose">) => {
      const id = Math.random().toString(36).substr(2, 9);
      const snackbarProps =
        typeof props === "string" ? { message: props } : props;

      // If one is already open, close it first
      setOpen(false);
      clearTimeout(pending.current);
      pending.current = setTimeout(
        () => {
          setSnackbar({ ...snackbarProps, id });
          setOpen(true);
        },
        snackbar ? 300 : 0,
      );
    },
    [snackbar],
  );

  const hideMessage = useCallback(() => {
    clearTimeout(pending.current);
    setOpen(false);
  }, []);

  return (
    <SnackbarContext.Provider value={{ showMessage, hideMessage }}>
      {children}
      {/* 最初のメッセージの前から置いておく。メッセージが来てから置くと、読み上げの領域が中身ごと
          差し込まれて、最初の 1 件が読まれない（Snackbar の包みのコメント）。 */}
      <Snackbar
        message=""
        {...snackbar}
        open={open && snackbar !== null}
        onClose={() => {
          setOpen(false);
          if (snackbar?.onClose) snackbar.onClose();
        }}
      />
    </SnackbarContext.Provider>
  );
};

/**
 * Show a single message bar at the edge of the screen from anywhere under `SnackbarProvider`.
 * One message at a time: showing a new one replaces the current one. Use it when the message
 * may carry one action (for example "Undo").
 *
 * Throws when called outside `SnackbarProvider`.
 *
 * @returns `showMessage(message)` — a string, or the `Snackbar` props without `open` / `onClose` —
 * and `hideMessage()`.
 *
 * @example
 * const { showMessage } = useSnackbar();
 * showMessage("Message archived");
 */
export const useSnackbar = () => {
  const context = useContext(SnackbarContext);
  if (!context) {
    throw new Error("useSnackbar must be used within a SnackbarProvider");
  }
  return context;
};
