import React from "react";
import classNames from "classnames";
import { FeedbackIcon } from "../../_internal/FeedbackIcon";
import { FeedbackCloseButton } from "../../_internal/FeedbackCloseButton";
import { FeedbackIntent } from "../../../types/tokens";
import styles from "./alert.module.scss";

// HTML の `title`（文字列）を外さないと、`title` の型が「文字列かつ ReactNode」になり、要素を渡せない
type AlertProps = Omit<React.ComponentPropsWithoutRef<"div">, "title"> & {
  /**
   * Title of the alert
   */
  title?: React.ReactNode;
  /**
   * HTML tag used for the alert title.
   *
   * The default is a `div`: an alert is a notice, not a section of the
   * document, so its title does not belong in the heading outline. Making it
   * one also breaks `heading-order` as soon as the alert sits under anything
   * other than an `h3`. Pass a heading only when the alert really does head a
   * section of the page.
   *
   * @default "div"
   */
  titleTag?:
    | "h1"
    | "h2"
    | "h3"
    | "h4"
    | "h5"
    | "h6"
    | "div"
    | "p"
    | "strong"
    | "span";
  /**
   * Description text of the alert
   */
  description?: React.ReactNode;
  /**
   * Intent (semantic state) of the alert
   * @default "default"
   */
  intent?: FeedbackIntent;
  /**
   * Custom icon. When omitted, a default icon matching the intent is displayed.
   */
  icon?: React.ReactNode;
  /**
   * Called when the close button is clicked. Providing it shows the close button. When the close button disappears while it has focus, focus moves to the focusable element just before the component. To send it somewhere else, move focus inside this callback.
   */
  onClose?: () => void;
  /**
   * Additional CSS class name
   */
  className?: string;
  /**
   * Content of the alert (treated as the description)
   */
  children?: React.ReactNode;
};

/**
 * Alert for communicating important information to the user.
 */
export const Alert = ({
  title,
  titleTag: TitleTag = "div",
  description,
  intent = "default",
  icon,
  onClose,
  className,
  children,
  ...props
}: AlertProps) => {
  const [isVisible, setIsVisible] = React.useState(true);

  if (!isVisible) return null;

  const handleClose = () => {
    setIsVisible(false);
    if (onClose) onClose();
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
      className={classNames("wim-alert", styles.root, styles[intent], className)}
      role="alert"
      {...props}
    >
      {showIcon && (
        <div className={styles.icon}>
          <FeedbackIcon intent={intent} icon={icon} size="sm" />
        </div>
      )}
      <div className={styles.content}>
        {title && <TitleTag className={styles.title}>{title}</TitleTag>}
        {(description || children) && (
          <div className={styles.description}>
            {description ? description : children}
          </div>
        )}
      </div>
      <FeedbackCloseButton
        onClose={onClose ? handleClose : undefined}
        className={styles.close}
        size="sm"
      />
    </div>
  );
};
