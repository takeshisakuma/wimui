const countSignificant = (text: string) => text.replace(/[^a-zA-Z0-9]/g, "").length;

/**
 * 整えた値を欄に入れ、カーソルを「前にある英数字の数」が同じ所へ戻す。値を書き換えただけだと、ブラウザは
 * カーソルを末尾へ送るので、途中を直すたびに飛ぶ（T485）。末尾で打っているときは、そのまま末尾に置く。
 */
export const setFormattedValue = (input: HTMLInputElement, formatted: string) => {
  const raw = input.value;
  if (raw === formatted) return;
  const caret = input.selectionStart;
  input.value = formatted;
  if (caret === null || caret >= raw.length) return;

  let left = countSignificant(raw.slice(0, caret));
  let next = 0;
  while (left > 0 && next < formatted.length) {
    if (/[a-zA-Z0-9]/.test(formatted[next])) left--;
    next++;
  }
  input.setSelectionRange(next, next);
};
