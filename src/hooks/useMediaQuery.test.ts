import { renderHook, act } from "@testing-library/react";
import { describe, it, expect, beforeEach, afterEach, vi } from "vitest";
import { createElement } from "react";
import { hydrateRoot } from "react-dom/client";
import { renderToString } from "react-dom/server";
import { useMediaQuery } from "./useMediaQuery";

type Listener = () => void;

/**
 * A controllable window.matchMedia mock. `set(query, matches)` flips the result
 * for a query and notifies its listeners, emulating a viewport change.
 */
const createMatchMediaMock = () => {
  const state = new Map<string, boolean>();
  const listeners = new Map<string, Set<Listener>>();

  const set = (query: string, matches: boolean) => {
    state.set(query, matches);
    listeners.get(query)?.forEach((l) => l());
  };

  const matchMedia = vi.fn((query: string) => {
    const mql = {
      get matches() {
        return state.get(query) ?? false;
      },
      media: query,
      addEventListener: (_: string, l: Listener) => {
        if (!listeners.has(query)) listeners.set(query, new Set());
        listeners.get(query)!.add(l);
      },
      removeEventListener: (_: string, l: Listener) => {
        listeners.get(query)?.delete(l);
      },
      addListener: (l: Listener) => {
        if (!listeners.has(query)) listeners.set(query, new Set());
        listeners.get(query)!.add(l);
      },
      removeListener: (l: Listener) => {
        listeners.get(query)?.delete(l);
      },
    };
    return mql as unknown as MediaQueryList;
  });

  return { matchMedia, set };
};

describe("useMediaQuery", () => {
  let mock: ReturnType<typeof createMatchMediaMock>;

  beforeEach(() => {
    mock = createMatchMediaMock();
    vi.stubGlobal("matchMedia", mock.matchMedia);
    window.matchMedia = mock.matchMedia as unknown as typeof window.matchMedia;
  });

  afterEach(() => {
    vi.unstubAllGlobals();
  });

  it("returns the initial match state", () => {
    mock.set("(min-width: 768px)", true);
    const { result } = renderHook(() => useMediaQuery("(min-width: 768px)"));
    expect(result.current).toBe(true);
  });

  it("returns false when the query does not match", () => {
    const { result } = renderHook(() => useMediaQuery("(min-width: 768px)"));
    expect(result.current).toBe(false);
  });

  it("updates when the query result changes", () => {
    const { result } = renderHook(() => useMediaQuery("(min-width: 768px)"));
    expect(result.current).toBe(false);
    act(() => mock.set("(min-width: 768px)", true));
    expect(result.current).toBe(true);
  });

  it("falls back to defaultState when matchMedia is unavailable", () => {
    vi.stubGlobal("matchMedia", undefined);
    // @ts-expect-error simulate an environment without matchMedia
    window.matchMedia = undefined;
    const { result } = renderHook(() => useMediaQuery("(min-width: 768px)", true));
    expect(result.current).toBe(true);
  });

  // T478: サーバーと違う値で描き始めると、React は属性の違いを直さず、サーバーの className が残る
  it("replaces the server's attributes with the real value after hydration", async () => {
    const query = "(min-width: 768px)";
    const View = () => createElement("div", { className: useMediaQuery(query) ? "wide" : "narrow" });
    const host = document.createElement("div");
    host.innerHTML = renderToString(createElement(View));
    expect(host.firstElementChild).toHaveClass("narrow");

    mock.set(query, true);
    const error = vi.spyOn(console, "error").mockImplementation(() => {});
    const root = await act(async () => hydrateRoot(host, createElement(View)));
    expect(host.firstElementChild).toHaveClass("wide");
    expect(error).not.toHaveBeenCalled();
    error.mockRestore();
    act(() => root.unmount());
  });

  it("starts from the real value when there is no server HTML, with no extra first frame", () => {
    mock.set("(min-width: 768px)", true);
    const seen: boolean[] = [];
    renderHook(() => seen.push(useMediaQuery("(min-width: 768px)")));
    expect(new Set(seen)).toEqual(new Set([true]));
  });

  it("follows the query when it changes", () => {
    mock.set("(min-width: 992px)", true);
    const { result, rerender } = renderHook(({ query }) => useMediaQuery(query), {
      initialProps: { query: "(min-width: 768px)" },
    });
    expect(result.current).toBe(false);
    rerender({ query: "(min-width: 992px)" });
    expect(result.current).toBe(true);
    act(() => mock.set("(min-width: 992px)", false));
    expect(result.current).toBe(false);
  });
});
