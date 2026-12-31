import { useRef } from "react";

/**
 * キーで値を変えたとき、変え終わりを 1 回だけ知らせる（スライダーの `onAfterChange`）。押しっぱなしの
 * あいだは黙っていて、キーを離したとき、または離す前にフォーカスが外れたときに送る。
 */
export const useKeyCommit = <T>(onCommit: ((value: T) => void) | undefined) => {
  const pending = useRef<{ value: T } | null>(null);
  const flush = () => {
    if (!pending.current) return;
    const { value } = pending.current;
    pending.current = null;
    onCommit?.(value);
  };
  return {
    noteKeyChange: (value: T) => {
      pending.current = { value };
    },
    commitProps: { onKeyUp: flush, onBlur: flush },
  };
};
