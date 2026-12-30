const BUTTON_LIKE_INPUT = /^(button|checkbox|radio|submit|reset|image|file|color)$/;

/**
 * 矢印キーを自分で使う要素（文字の入力欄・select・スライダー）。外側の部品が矢印を取り上げると、
 * キャレットが動かせなくなる。
 */
export const ownsArrowKeys = (el: HTMLElement) =>
  el.tagName === "TEXTAREA" ||
  el.tagName === "SELECT" ||
  el.isContentEditable ||
  (el.tagName === "INPUT" && !BUTTON_LIKE_INPUT.test((el as HTMLInputElement).type));
