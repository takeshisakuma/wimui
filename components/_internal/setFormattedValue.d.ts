/**
 * 整えた値を欄に入れ、カーソルを「前にある英数字の数」が同じ所へ戻す。値を書き換えただけだと、ブラウザは
 * カーソルを末尾へ送るので、途中を直すたびに飛ぶ（T485）。末尾で打っているときは、そのまま末尾に置く。
 */
export declare const setFormattedValue: (input: HTMLInputElement, formatted: string) => void;
