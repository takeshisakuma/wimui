import { describe, it, expect, vi } from "vitest";
import type React from "react";
import { render, screen, fireEvent, waitFor } from "@testing-library/react";
import { PullToRefresh } from "./PullToRefresh";

vi.mock("react-i18next", async () => ({
  // useWimTranslation（内蔵 i18next フォールバック）が参照する API
  I18nContext: (await import("react")).createContext(null),
  getI18n: () => undefined,
  useTranslation: () => ({ t: (key: string) => key }),
}));

const renderPtr = (props: Partial<React.ComponentProps<typeof PullToRefresh>> = {}) => {
  const onRefresh = vi.fn(() => Promise.resolve());
  const utils = render(
    <PullToRefresh onRefresh={onRefresh} {...props}>
      Test content
    </PullToRefresh>,
  );
  const container = utils.container.firstChild as HTMLElement;
  return { ...utils, onRefresh, container };
};

const touchStart = (el: HTMLElement, y: number) =>
  fireEvent.touchStart(el, { touches: [{ clientY: y }] });
const touchMove = (y: number) =>
  fireEvent.touchMove(window, { touches: [{ clientY: y }] });
const touchEnd = () => fireEvent.touchEnd(window);

describe("PullToRefresh", () => {
  it("renders correctly", () => {
    renderPtr();
    expect(screen.getByText("Test content")).toBeInTheDocument();
  });

  it("supports asChild", () => {
    render(
      <PullToRefresh asChild onRefresh={() => Promise.resolve()}>
        <span data-testid="child">Child</span>
      </PullToRefresh>,
    );
    expect(screen.getByTestId("child")).toBeInTheDocument();
  });

  it("triggers onRefresh when pulled beyond the threshold", async () => {
    const { onRefresh, container } = renderPtr({ threshold: 60 });
    touchStart(container, 0);
    touchMove(200); // 200 * 0.4 = 80 > 60
    expect(screen.getByText("Release to refresh")).toBeInTheDocument();
    touchEnd();
    expect(screen.getByText("Refreshing...")).toBeInTheDocument();
    expect(onRefresh).toHaveBeenCalledTimes(1);
    // onRefresh 解決 + 50ms 後に idle へ戻る
    await waitFor(() => {
      expect(screen.getByText("Pull to refresh")).toBeInTheDocument();
    });
  });

  it("does not trigger onRefresh below the threshold", () => {
    const { onRefresh, container } = renderPtr({ threshold: 60 });
    touchStart(container, 0);
    touchMove(100); // 100 * 0.4 = 40 < 60
    expect(screen.getByText("Pull to refresh")).toBeInTheDocument();
    touchEnd();
    expect(onRefresh).not.toHaveBeenCalled();
  });

  it("cancels the pull when moving upward", () => {
    const { onRefresh, container } = renderPtr();
    touchStart(container, 100);
    touchMove(80); // diff -20 → キャンセル
    touchEnd();
    expect(onRefresh).not.toHaveBeenCalled();
  });

  it("caps the pull distance at maxDistance", () => {
    const { container } = renderPtr({ maxDistance: 120 });
    touchStart(container, 0);
    touchMove(1000); // 1000 * 0.4 = 400 → 120 でキャップ
    const indicator = container.firstChild as HTMLElement;
    expect(indicator.style.height).toBe("120px");
  });

  it("ignores pulls when the container is scrolled", () => {
    const { onRefresh, container } = renderPtr();
    Object.defineProperty(container, "scrollTop", { value: 50, configurable: true });
    touchStart(container, 0);
    touchMove(300);
    touchEnd();
    expect(onRefresh).not.toHaveBeenCalled();
  });

  it("shows the loading state when controlled refreshing is true", () => {
    const { onRefresh, container } = renderPtr({ refreshing: true, threshold: 60 });
    expect(screen.getByText("Refreshing...")).toBeInTheDocument();
    const indicator = container.firstChild as HTMLElement;
    expect(indicator.style.height).toBe("60px");
    // refreshing 中はプル開始しない
    touchStart(container, 0);
    touchMove(300);
    touchEnd();
    expect(onRefresh).not.toHaveBeenCalled();
  });

  it("supports mouse events for pulling", async () => {
    const { onRefresh, container } = renderPtr({ threshold: 60 });
    fireEvent.mouseDown(container, { clientY: 0 });
    fireEvent.mouseMove(window, { clientY: 200 });
    expect(screen.getByText("Release to refresh")).toBeInTheDocument();
    fireEvent.mouseUp(window);
    await waitFor(() => {
      expect(onRefresh).toHaveBeenCalledTimes(1);
    });
  });

  // `onRefresh` が解決したあと、50ms の整定タイマーが state を idle へ戻す。
  // このタイマーを片付けていなかったため、アンマウント済みのコンポーネントに
  // setState が着地していた。テストランナーではさらに悪く、jsdom が畳まれた
  // あとに発火して `ReferenceError: window is not defined` を投げ、全テストが
  // 通っているのに実行そのものが 1 件の unhandled error で失敗していた。
  it("leaves no timer behind when unmounted mid-refresh", async () => {
    vi.useFakeTimers();
    try {
      let resolveRefresh: () => void = () => {};
      const onRefresh = vi.fn(() => new Promise<void>((r) => (resolveRefresh = r)));
      const { container, unmount } = render(
        <PullToRefresh onRefresh={onRefresh} threshold={60}>
          Test content
        </PullToRefresh>,
      );
      const root = container.firstChild as HTMLElement;

      touchStart(root, 0);
      touchMove(200);
      touchEnd();
      expect(onRefresh).toHaveBeenCalledTimes(1);

      // ここで整定タイマーが仕掛けられる。
      await vi.waitFor(() => expect(resolveRefresh).toBeTruthy());
      resolveRefresh();
      await Promise.resolve();
      await Promise.resolve();

      unmount();
      // アンマウント後に残っている待機タイマーがあってはならない。これが 1 以上だと、
      // あとで発火して消えたコンポーネントを触りにいく。
      expect(vi.getTimerCount()).toBe(0);
    } finally {
      vi.useRealTimers();
    }
  });

  describe("keyboard path (T441)", () => {
    it("offers a Refresh button reachable by Tab that runs onRefresh", async () => {
      const { onRefresh } = renderPtr();
      const button = screen.getByRole("button", { name: "Refresh" });
      // 引っ張れない人の入口。中身より前で Tab が止まる
      expect(button).not.toHaveAttribute("tabindex", "-1");
      button.focus();
      fireEvent.click(button);
      expect(onRefresh).toHaveBeenCalledTimes(1);
      expect(screen.getByText("Refreshing...")).toBeInTheDocument();
      await waitFor(() => expect(screen.getByText("Pull to refresh")).toBeInTheDocument());
    });

    it("keeps focus on the button while refreshing and ignores a second press", async () => {
      let resolve: () => void = () => {};
      const onRefresh = vi.fn(() => new Promise<void>((r) => (resolve = r)));
      renderPtr({ onRefresh });
      const button = screen.getByRole("button", { name: "Refresh" });
      button.focus();
      fireEvent.click(button);
      expect(button).toHaveAttribute("aria-disabled", "true");
      // disabled にしないので、押した直後もフォーカスはボタンに残る
      expect(button).toHaveFocus();
      fireEvent.click(button);
      expect(onRefresh).toHaveBeenCalledTimes(1);
      resolve();
      await waitFor(() => expect(button).not.toHaveAttribute("aria-disabled"));
    });
  });

  it("does not take over the gesture while an ancestor is scrolled down", () => {
    render(
      <div data-testid="scroller">
        <PullToRefresh onRefresh={vi.fn()}>
          <p>Row</p>
        </PullToRefresh>
      </div>,
    );
    screen.getByTestId("scroller").scrollTop = 200;
    fireEvent.touchStart(screen.getByText("Row"), { touches: [{ clientY: 0 }] });
    // preventDefault されていなければ true（ふつうのスクロールのまま）
    expect(fireEvent.touchMove(window, { touches: [{ clientY: 100 }] })).toBe(true);
  });

  it("does not refresh when the touch is cancelled", () => {
    const onRefresh = vi.fn();
    render(
      <PullToRefresh onRefresh={onRefresh}>
        <p>Row</p>
      </PullToRefresh>,
    );
    fireEvent.touchStart(screen.getByText("Row"), { touches: [{ clientY: 0 }] });
    expect(fireEvent.touchMove(window, { touches: [{ clientY: 250 }] })).toBe(false);
    fireEvent.touchCancel(window);
    fireEvent.touchEnd(window);
    expect(onRefresh).not.toHaveBeenCalled();
    expect(fireEvent.touchMove(window, { touches: [{ clientY: 260 }] })).toBe(true);
  });
});
