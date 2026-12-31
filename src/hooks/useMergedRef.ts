import React from "react";
import { assignRef } from "../components/_internal/mergeRefs";

type PossibleRef<T> = React.Ref<T> | undefined;

/**
 * Multiple refs can be assigned to a single element.
 * Useful when you need to use a ref internally but also support a forwarded ref.
 */
export function useMergedRef<T>(...refs: PossibleRef<T>[]): React.RefCallback<T> {
  const refsRef = React.useRef(refs);
  const cleanups = React.useRef<ReturnType<typeof assignRef>[]>([]);
  React.useLayoutEffect(() => {
    refsRef.current = refs;
  });

  return React.useCallback((node: T | null) => {
    refsRef.current.forEach((ref, i) => {
      cleanups.current[i] = assignRef(ref, node, cleanups.current[i]);
    });
  }, []);
}
