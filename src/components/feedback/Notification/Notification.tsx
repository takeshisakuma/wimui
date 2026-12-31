import React, {
  ReactNode,
  useState,
  useCallback,
  createContext,
  useContext,
} from "react";
import classNames from "classnames";
import { FeedbackIcon } from "../../_internal/FeedbackIcon";
import { FeedbackCloseButton } from "../../_internal/FeedbackCloseButton";
import { FeedbackIntent } from "../../../types/tokens";
import styles from "./notification.module.scss";

export type NotificationPlacement =
  | "topRight"
  | "topLeft"
  | "bottomRight"
  | "bottomLeft";

export type NotificationProps = {
  /**
   * The unique identifier of notification
   */
  id?: string;
  /**
   * The title of notification
   */
  title: ReactNode;
  /**
   * The description of notification
   */
  description?: ReactNode;
  /**
   * The icon of notification
   */
  icon?: ReactNode;
  /**
   * The intent of notification
   * @default "default"
   */
  intent?: FeedbackIntent;
  /**
   * Callback when notification is closed. When the close button disappears while it has focus, focus moves to the focusable element just before the component. To send it somewhere else, move focus inside this callback.
   */
  onClose?: (id?: string) => void;
  /**
   * Whether to show close button
   */
  closable?: boolean;
  /**
   * Additional class name
   */
  className?: string;
  /** Accessible name for the notification. */
  "aria-label"?: string;
  /** ID of the element that labels the notification. Takes precedence over `aria-label`. */
  "aria-labelledby"?: string;
};

export const Notification = ({
  id,
  title,
  description,
  icon,
  intent = "default",
  onClose,
  closable = true,
  className,
  // 標準の属性でも名前を付けられる（T341）。以前は受ける口が無く、渡しても黙って捨てられていた。
  "aria-label": ariaLabelAttr,
  "aria-labelledby": ariaLabelledBy,
}: NotificationProps) => {
  const [isVisible, setIsVisible] = React.useState(true);

  if (!isVisible) return null;

  const handleClose = () => {
    setIsVisible(false);
    if (onClose) onClose(id);
  };

  const showIcon =
    icon !== false &&
    (icon !== undefined ||
      intent === "success" ||
      intent === "warning" ||
      intent === "danger" ||
      intent === "info");

  return (
    <div
      className={classNames(
        "wim-notification",
        styles.root,
        styles[intent],
        className,
      )}
      role="alert"
      aria-label={ariaLabelledBy ? undefined : ariaLabelAttr}
      aria-labelledby={ariaLabelledBy}
    >
      <div className={styles.content}>
        {showIcon && (
          <div className={styles.icon}>
            <FeedbackIcon
              intent={intent}
              icon={icon}
              size="md"
              tinted
            />
          </div>
        )}
        <div className={styles.messageContainer}>
          <div className={styles.title}>
            {title}
          </div>
          {description && (
            <div className={styles.description}>
              {description}
            </div>
          )}
        </div>
        <FeedbackCloseButton
          onClose={closable ? handleClose : undefined}
          className={styles.close}
          size="sm"
        />
      </div>
    </div>
  );
};

// --- Notification System (Provider & Hook) ---

type NotificationItem = Omit<NotificationProps, "onClose"> & {
  id: string;
};

type NotificationContextType = {
  /** Shows a notification and returns its id, which `remove(id)` takes to close it. */
  show: (notification: Omit<NotificationItem, "id">) => string;
  remove: (id: string) => void;
};

const NotificationContext = createContext<NotificationContextType | undefined>(
  undefined,
);

export const NotificationProvider = ({
  children,
  placement = "topRight",
}: {
  children: React.ReactNode;
  placement?: NotificationPlacement;
}) => {
  const [notifications, setNotifications] = useState<NotificationItem[]>([]);

  const show = useCallback((notification: Omit<NotificationItem, "id">) => {
    const id = Math.random().toString(36).substr(2, 9);
    setNotifications((prev) => [...prev, { ...notification, id }]);
    return id;
  }, []);

  const remove = useCallback((id: string) => {
    setNotifications((prev) => prev.filter((n) => n.id !== id));
  }, []);

  return (
    <NotificationContext.Provider value={{ show, remove }}>
      {children}
      <div
        className={classNames(
          styles.container,
          styles[placement],
        )}
      >
        {notifications.map((notification) => (
          <Notification
            key={notification.id}
            {...notification}
            onClose={() => remove(notification.id)}
          />
        ))}
      </div>
    </NotificationContext.Provider>
  );
};

/**
 * Show a notification card in a corner of the screen from anywhere under `NotificationProvider`.
 * Notifications stack, carry a title and a body, and suit events that happened elsewhere
 * (a finished export, a new comment) rather than the result of the user's last action.
 *
 * Throws when called outside `NotificationProvider`.
 *
 * @returns `show(notification)` — the `Notification` props without `onClose`, returning the notification id — and `remove(id)`.
 *
 * @example
 * const { show } = useNotification();
 * show({ title: "Export finished", description: "report.csv is ready." });
 */
export const useNotification = () => {
  const context = useContext(NotificationContext);
  if (!context) {
    throw new Error(
      "useNotification must be used within a NotificationProvider",
    );
  }
  return context;
};
