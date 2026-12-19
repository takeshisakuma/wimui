import React, { useEffect, useRef } from "react";
import classNames from "classnames";
import { useWimTranslation } from "@/i18n/useWimTranslation";
import { passwordNs } from "@/i18n/generated/password";
import { useAnnounce } from "../../_internal/useAnnounce";
import styles from "./password-strength.module.scss";

// 打っているあいだは、文字の読み上げとぶつかるので告げない。入力が止まったとみなすまでの時間
const TYPING_PAUSE_MS = 1000;

export type PasswordStrengthLevel = 0 | 1 | 2 | 3 | 4;

export interface PasswordStrengthProps extends React.ComponentPropsWithoutRef<"div"> {
  /** Password string to evaluate */
  password?: string;
  /**
   * Strength score (the default calculation is used when omitted)
   * 0: very weak, 1: weak, 2: fair, 3: strong, 4: very strong
   */
  score?: PasswordStrengthLevel;
  /** Whether to show the strength label */
  showLabel?: boolean;
  /** Custom strength calculation function */
  calculateLevel?: (password: string) => PasswordStrengthLevel;
}

const defaultCalculateLevel = (password: string): PasswordStrengthLevel => {
  if (!password) return 0;
  let score = 0;
  if (password.length >= 8) score++;
  if (/[A-Z]/.test(password)) score++;
  if (/[0-9]/.test(password)) score++;
  if (/[^A-Za-z0-9]/.test(password)) score++;
  return score as PasswordStrengthLevel;
};

/**
 * Component that visually indicates password strength.
 */
export const PasswordStrength = React.forwardRef<HTMLDivElement, PasswordStrengthProps>(
  ({ password = "", score, showLabel = true, calculateLevel = defaultCalculateLevel, className, ...props }, ref) => {
    const { t } = useWimTranslation(passwordNs);
    const currentScore = score !== undefined ? score : calculateLevel(password);

    const getLevelConfig = (lvl: number) => {
      switch (lvl) {
        case 0:
          return { intent: "danger", label: t("password_strength.very_weak") };
        case 1:
          return { intent: "danger", label: t("password_strength.weak") };
        case 2:
          return { intent: "warning", label: t("password_strength.fair") };
        case 3:
        case 4:
          return {
            intent: "success",
            label:
              lvl === 4
                ? t("password_strength.very_strong")
                : t("password_strength.strong"),
          };
        default:
          return { intent: "danger", label: "" };
      }
    };

    const config = getLevelConfig(currentScore);
    const name = t("password_strength.name");
    const level = password || score !== undefined ? config.label : "";

    // 強さが変わったときだけ告げる。最初の描画では告げない
    const { announce, clear, region } = useAnnounce();
    const announced = useRef(level);
    useEffect(() => {
      if (level === announced.current) return;
      const timer = setTimeout(() => {
        announced.current = level;
        if (level) announce(`${name}: ${level}`);
        else clear();
      }, TYPING_PAUSE_MS);
      return () => clearTimeout(timer);
    }, [password, level, name, announce, clear]);

    return (
      <div ref={ref} className={classNames("wim-password-strength", styles.root, className)} {...props}>
        <div
          className={styles.meter}
          role="meter"
          aria-label={name}
          aria-valuemin={0}
          aria-valuemax={4}
          aria-valuenow={currentScore}
          aria-valuetext={level || undefined}
        >
          {[1, 2, 3, 4].map((step) => (
            <div
              key={step}
              className={classNames(styles.segment, {
                [styles.active]: step <= currentScore,
                [styles[config.intent]]: step <= currentScore,
              })}
            />
          ))}
        </div>
        {region}
        {showLabel && (password || score !== undefined) && (
          <div className={classNames(styles.label, styles[config.intent])}>
            {config.label}
          </div>
        )}
      </div>
    );
  }
);

PasswordStrength.displayName = "PasswordStrength";
