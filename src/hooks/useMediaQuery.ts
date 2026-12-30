import { useCallback, useSyncExternalStore } from "react";

const canMatch = (): boolean => typeof window !== "undefined" && typeof window.matchMedia === "function";

/**
 * Subscribe to a CSS media query and track whether it currently matches.
 *
 * SSR-safe: returns `false` (or the provided `defaultState`) on the server and
 * while hydrating, then the real value. Without server HTML, the first render
 * already has the real value.
 *
 * @param query A media query string, e.g. "(min-width: 768px)" or "(prefers-color-scheme: dark)".
 * @param defaultState The value to return before the client has evaluated the query (default: false).
 * @returns Whether the query currently matches.
 *
 * @example
 * const isWide = useMediaQuery("(min-width: 768px)");
 */
export const useMediaQuery = (query: string, defaultState = false): boolean => {
  const subscribe = useCallback(
    (onChange: () => void) => {
      if (!canMatch()) return () => {};
      const mql = window.matchMedia(query);
      // addEventListener is the modern API; addListener is the deprecated fallback.
      if (typeof mql.addEventListener === "function") {
        mql.addEventListener("change", onChange);
        return () => mql.removeEventListener("change", onChange);
      }
      mql.addListener(onChange);
      return () => mql.removeListener(onChange);
    },
    [query],
  );

  // T478: ハイドレーションの間は第 3 引数（サーバーと同じ値）で描き、直後に実際の値へ直す。最初から実際の値で
  // 描くと、React は属性の違いを直さないので、サーバーの className が残る
  return useSyncExternalStore(
    subscribe,
    () => (canMatch() ? window.matchMedia(query).matches : defaultState),
    () => defaultState,
  );
};
