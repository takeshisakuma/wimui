import React from "react";
import classNames from "classnames";
import { Alert } from "../../feedback/Alert/Alert";
import { mergeRefs } from "../../_internal/mergeRefs";
import { useWimTranslation } from "@/i18n/useWimTranslation";
import { formNs } from "@/i18n/generated/form";
import localStyles from "./error-summary.module.scss";

export type ErrorSummaryItem = {
  /** `id` of the field to fix. Pressing the message moves keyboard focus to that field */
  targetId: string;
  /** What to fix. Use the same text as the error shown under the field */
  message: string;
};

export type ErrorSummaryProps = Omit<React.ComponentPropsWithoutRef<"div">, "title" | "children"> & {
  /**
   * Problems to list, in the order the fields appear on the page. Nothing is rendered while it is empty.
   */
  errors: ErrorSummaryItem[];
  /**
   * How many times the form has been submitted. Each time it increases while there are errors, keyboard focus moves to the summary. Increase it in the same update that sets `errors`. With `0` or no value, focus never moves.
   */
  attempt?: number;
  /**
   * Title of the summary. Defaults to a built-in text in the current language.
   */
  title?: React.ReactNode;
  /**
   * HTML tag used for the title. Pass a heading only when the summary should appear in the heading outline of the page.
   * @default "div"
   */
  titleTag?: "h1" | "h2" | "h3" | "h4" | "h5" | "h6" | "div" | "p";
};

/** 画面の中央に見せる。画面より背が高いものは、中央に寄せると上（ラベルや見出し）が切れるので上端から */
const reveal = (el: Element) =>
  el.scrollIntoView?.({ block: el.getBoundingClientRect().height > window.innerHeight ? "start" : "center" });

const isStop = (el: HTMLElement) => el.tabIndex >= 0 && !(el as HTMLButtonElement).disabled;

/**
 * 欄へフォーカスを移す。`id` がまとまりの枠（RadioGroup・DateRangePicker など）に付いている部品では、
 * 中のエラーの欄、無ければ最初に操作できる要素へ移す。どちらも無ければ、その要素自身へ。
 */
const focusField = (target: HTMLElement) => {
  let stop: HTMLElement | undefined = target;
  if (!isStop(target)) {
    const stops = Array.from(
      target.querySelectorAll<HTMLElement>("a[href], button, input, select, textarea, [tabindex]"),
    ).filter(isStop);
    stop = stops.find((el) => el.getAttribute("aria-invalid") === "true") ?? stops[0];
    if (!stop) {
      stop = target;
      if (!target.hasAttribute("tabindex")) target.tabIndex = -1;
    }
  }
  stop.focus({ preventScroll: true });
  // 欄だけを見せると、ラベルやエラー文が固定のヘッダーに隠れることがある。欄のまとまりごと画面の中央へ
  reveal(stop.closest(".wim-field-template") ?? stop);
};

/**
 * 送信に失敗したとき、直すところをフォームの先頭に一覧で出す。
 *
 * 読み上げは、`role="alert"` ではなくフォーカスの移動で伝える。欄ごとの `FieldError` がすでに
 * `role="alert"` なので、ここにも付けると同じ文を二重に告げる。
 *
 * Composition Contract:
 * - Managed by: App consumption（検証と `errors` の並び順は使う側が持つ。フォームの DOM は調べない）
 * - Scroll lock: No
 */
export const ErrorSummary = React.forwardRef<HTMLDivElement, ErrorSummaryProps>(
  ({ errors, attempt = 0, title, titleTag, className, ...props }, ref) => {
    const { t } = useWimTranslation(formNs);
    const rootRef = React.useRef<HTMLDivElement>(null);
    const mergedRef = React.useMemo(() => mergeRefs(rootRef, ref), [ref]);
    const titleId = React.useId();
    const hasErrors = errors.length > 0;

    // 件数ではなく送信の回数を見る。同じ件数のまま送り直しても、一覧へ戻すため。
    // エラーの無い送信も「済んだ回」に数える。数えないと、あとで入力中に出たエラーでフォーカスを奪う
    const handledAttempt = React.useRef(0);
    React.useEffect(() => {
      const root = rootRef.current;
      if (attempt > handledAttempt.current && root) {
        root.focus({ preventScroll: true });
        reveal(root);
      }
      handledAttempt.current = attempt;
    }, [attempt, hasErrors]);

    if (!hasErrors) return null;

    return (
      <div
        role="group"
        aria-labelledby={props["aria-label"] ? undefined : titleId}
        {...props}
        ref={mergedRef}
        tabIndex={-1}
        className={classNames("wim-error-summary", localStyles.root, className)}
      >
        <Alert
          intent="danger"
          role={undefined}
          titleTag={titleTag}
          title={<span id={titleId}>{title ?? t("form.error_summary_title")}</span>}
        >
          <ul className={localStyles.list}>
            {errors.map(({ targetId, message }, index) => (
              <li key={`${targetId}-${index}`}>
                {/* Link は inline-flex で、折り返す長い文に向かない */}
                <a
                  href={`#${targetId}`}
                  className={localStyles.link}
                  onClick={(event) => {
                    const target = document.getElementById(targetId);
                    if (!target) return;
                    // URL の # は書き換えない（ルーターの持つ URL を壊さない）
                    event.preventDefault();
                    focusField(target);
                  }}
                >
                  {message}
                </a>
              </li>
            ))}
          </ul>
        </Alert>
      </div>
    );
  },
);

ErrorSummary.displayName = "ErrorSummary";
