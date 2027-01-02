import { default as React } from '../../../../node_modules/react';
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
export declare const ErrorSummary: React.ForwardRefExoticComponent<Omit<Omit<React.DetailedHTMLProps<React.HTMLAttributes<HTMLDivElement>, HTMLDivElement>, "ref">, "children" | "title"> & {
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
} & React.RefAttributes<HTMLDivElement>>;
