import React from "react";
import classNames from "classnames";
import { useWimTranslation } from "@/i18n/useWimTranslation";
import { commonNs } from "@/i18n/generated/common";
import { CheckCircleIcon, AlertCircleIcon, SpinnerIcon } from "../../../icon";
import { useFormatLocale } from "../../_internal/useFormatLocale";
import styles from "./autosave.module.scss";

export type AutosaveStatus = "idle" | "saving" | "saved" | "error";

export type AutosaveProps = React.ComponentPropsWithoutRef<"div"> & {
  /** Save status */
  status: AutosaveStatus;
  /** Time of the last save */
  savedAt?: Date;
  /** Error message (a default message is used when omitted) */
  errorMessage?: string;
};

// `styles[status]` と書くと、CSS に無いクラスでも黙って落ちる（失敗が赤くならなかった・T470）。
// 1 つずつ書けば、`check:class-references` が見つける。
const STATUS_CLASS: Record<Exclude<AutosaveStatus, "idle">, string> = {
  saving: styles.saving,
  saved: styles.saved,
  error: styles.error,
};

/**
 * Indicator that shows the autosave status.
 */
export const Autosave = React.forwardRef<HTMLDivElement, AutosaveProps>(
  ({ status, savedAt, errorMessage, className, ...props }, ref) => {
    const { t } = useWimTranslation(commonNs);
    const locale = useFormatLocale();

    if (status === "idle") return null;

    const label = (() => {
      switch (status) {
        case "saving":
          return t("autosave.saving");
        case "saved":
          return savedAt
            ? t("autosave.saved_at", {
                time: savedAt.toLocaleTimeString(locale, {
                  hour: "2-digit",
                  minute: "2-digit",
                }),
              })
            : t("autosave.saved");
        case "error":
          return errorMessage ?? t("autosave.error");
      }
    })();

    return (
      <div
        ref={ref}
        role="status"
        aria-live="polite"
        aria-label={t("autosave.aria_label")}
        className={classNames("wim-autosave", styles.root, STATUS_CLASS[status], className)}
        {...props}
      >
        <span className={styles.icon} aria-hidden="true">
          {status === "saving" && <SpinnerIcon className={styles.spinner} />}
          {status === "saved" && <CheckCircleIcon />}
          {status === "error" && <AlertCircleIcon />}
        </span>
        <span className={styles.label}>{label}</span>
      </div>
    );
  },
);

Autosave.displayName = "Autosave";
