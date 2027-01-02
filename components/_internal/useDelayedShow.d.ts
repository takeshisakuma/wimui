/**
 * `active` が続けて `delay` ミリ秒のあいだ true だったときに、はじめて true を返す（T476）。
 * すぐ終わる読み込みで、表示が一瞬だけ出て消えるのを防ぐ。`active` が false になれば、すぐ false に戻る。
 * `delay` が 0 以下なら待たない（最初の描画から `active` をそのまま返す）。
 */
export declare const useDelayedShow: (active: boolean, delay: number) => boolean;
