import type React from "react";

type AnyRef<T> = React.Ref<T> | React.MutableRefObject<T> | undefined | null;
type Cleanup = (() => void) | undefined;

/**
 * 1 つの ref へ要素を渡し、ref の関数が後始末を返したらそれを返す（React 19）。
 * 後始末を返した ref には、外れるときに null を渡さず、後始末を呼ぶ（React と同じ）。
 */
export function assignRef<T>(ref: AnyRef<T>, value: T | null, cleanup?: Cleanup): Cleanup {
  if (value === null && cleanup) {
    cleanup();
  } else if (typeof ref === "function") {
    const returned: unknown = ref(value);
    if (typeof returned === "function") return returned as () => void;
  } else if (ref != null) {
    (ref as React.MutableRefObject<T | null>).current = value;
  }
}

/**
 * 複数のrefを1つに統合します。
 * 内部でrefを使用しつつ、外部からのrefも受け入れる必要がある場合に便利です。
 */
// eslint-disable-next-line @typescript-eslint/no-explicit-any
export function mergeRefs<T = any>(...refs: AnyRef<T>[]): React.RefCallback<T> {
  const cleanups: Cleanup[] = [];
  return (value) => {
    refs.forEach((ref, i) => {
      cleanups[i] = assignRef(ref, value, cleanups[i]);
    });
  };
}
