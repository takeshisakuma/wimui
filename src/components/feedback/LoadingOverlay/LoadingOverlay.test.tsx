import { act, render, screen } from "@testing-library/react";
import { afterEach, beforeEach, describe, it, expect, vi } from "vitest";
import LoadingOverlay from "./LoadingOverlay";
import styles from "./loadingoverlay.module.scss";

describe("LoadingOverlay", () => {
  // T476: すぐ終わる読み込みで、一瞬だけ出て消えないように
  describe("delay", () => {
    beforeEach(() => {
      vi.useFakeTimers();
    });
    afterEach(() => {
      vi.useRealTimers();
    });
    const overlay = () => screen.queryByTestId("loading-overlay");

    it("never appears when loading ends before the delay", () => {
      const { rerender } = render(<LoadingOverlay visible delay={300} />);
      act(() => vi.advanceTimersByTime(299));
      expect(overlay()).not.toBeInTheDocument();
      rerender(<LoadingOverlay visible={false} delay={300} />);
      act(() => vi.advanceTimersByTime(1000));
      expect(overlay()).not.toBeInTheDocument();
    });

    it("appears after the delay, goes away at once, and waits again for the next load", () => {
      const { rerender } = render(<LoadingOverlay visible delay={300} />);
      act(() => vi.advanceTimersByTime(300));
      expect(overlay()).toBeInTheDocument();
      rerender(<LoadingOverlay visible={false} delay={300} />);
      expect(overlay()).not.toBeInTheDocument();
      rerender(<LoadingOverlay visible delay={300} />);
      act(() => vi.advanceTimersByTime(299));
      expect(overlay()).not.toBeInTheDocument();
      act(() => vi.advanceTimersByTime(1));
      expect(overlay()).toBeInTheDocument();
    });
  });

  it("renders nothing when visible is false", () => {
    const { container } = render(<LoadingOverlay visible={false} />);
    expect(container.firstChild).toBeNull();
  });

  it("renders overlay when visible is true", () => {
    render(<LoadingOverlay visible={true} />);
    const overlay = screen.getByTestId("loading-overlay");
    expect(overlay).toBeInTheDocument();
  });

  it("renders spinner by default", () => {
    const { container } = render(<LoadingOverlay visible={true} />);
    // Simply check if an svg exists inside the content area
    const content = container.querySelector(`.${styles.content}`);
    expect(content?.querySelector("svg")).toBeInTheDocument();
  });

  // T87: `loaderSize` は `xl` を受け付けるのに `lg` へ潰されていた（sizeMap の
  // `xl: "lg"`）。`Spinner` / `Loader` はどちらも `.xl` を実装しているので、
  // 「受け付けたサイズがそのまま描かれる」ことをサイズごとに固定する。
  it.each(["sm", "md", "lg", "xl"] as const)(
    "passes loaderSize=%s through to the spinner",
    (size) => {
      const { container } = render(<LoadingOverlay visible={true} loaderSize={size} />);
      const svg = container.querySelector("svg.wim-spinner");
      expect(svg?.getAttribute("class")).toContain(size);
    },
  );

  it("renders a different size for xl than for lg", () => {
    const classesFor = (size: "lg" | "xl") => {
      const { container } = render(<LoadingOverlay visible={true} loaderSize={size} />);
      return container.querySelector("svg.wim-spinner")?.getAttribute("class") ?? "";
    };
    expect(classesFor("xl")).not.toEqual(classesFor("lg"));
  });

  it("renders loader with specified type", () => {
    const { container } = render(
      <LoadingOverlay visible={true} loaderType="bars" />,
    );
    // Loader bars class is internal to Loader component, but we can check if content is rendered
    const content = container.querySelector(`.${styles.content}`);
    expect(content).toBeInTheDocument();
  });

  it("renders message when provided", () => {
    render(<LoadingOverlay visible={true} message="Loading..." />);
    expect(screen.getByText("Loading...")).toBeInTheDocument();
  });

  it("applies fixed class when fixed prop is true", () => {
    render(<LoadingOverlay visible={true} fixed={true} />);
    const overlay = screen.getByTestId("loading-overlay");
    expect(overlay).toHaveClass(styles.fixed);
  });

  it("applies custom zIndex when provided", () => {
    render(<LoadingOverlay visible={true} zIndex={9999} />);
    const overlay = screen.getByTestId("loading-overlay");
    expect(overlay.style.zIndex).toBe("9999");
  });

  it("renders custom children when provided", () => {
    render(
      <LoadingOverlay visible={true}>
        <div>Custom Loader</div>
      </LoadingOverlay>,
    );
    expect(screen.getByText("Custom Loader")).toBeInTheDocument();
  });

  it("applies backdrop variant class", () => {
    const { container } = render(
      <LoadingOverlay visible={true} backdropVariant="light" />,
    );
    const backdrop = container.querySelector(`.${styles.backdrop}`);
    expect(backdrop).toHaveClass(styles.light);
  });

  it("applies blur class", () => {
    const { container } = render(<LoadingOverlay visible={true} blur="lg" />);
    const backdrop = container.querySelector(`.${styles.backdrop}`);
    expect(backdrop).toHaveClass(styles["blur-lg"]);
  });

  it("has correct aria attributes", () => {
    render(<LoadingOverlay visible={true} />);
    const overlay = screen.getByTestId("loading-overlay");
    expect(overlay).toHaveAttribute("aria-live", "polite");
  });

  describe("aria-busy（T336）", () => {
    it("読み上げる領域そのものには、aria-busy を付けない", () => {
      render(<LoadingOverlay visible={true} />);
      // 対照: 以前は、ここに `aria-busy="true"` が固定で付いていた
      expect(screen.getByRole("status")).not.toHaveAttribute("aria-busy");
    });

    it("呼び出し元が渡した aria-busy は、そのまま出る", () => {
      render(<LoadingOverlay visible={true} aria-busy="true" />);
      expect(screen.getByRole("status")).toHaveAttribute("aria-busy", "true");
    });
  });

  describe("読み上げる中身（T332）", () => {
    it("文言を渡さなくても、status の中身が空にならない", () => {
      render(<LoadingOverlay visible={true} />);
      // 対照: 以前は、ここが空文字だった（Spinner は飾りで、文字を持たない）
      expect(screen.getByRole("status")).toHaveTextContent("Loading");
    });

    it("どの種類の飾りでも同じ", () => {
      render(<LoadingOverlay visible={true} loaderType="dots" />);
      expect(screen.getByRole("status")).toHaveTextContent("Loading");
    });

    it("文言を渡したときは、その文言だけを読ませる（内蔵の文言を重ねない）", () => {
      render(<LoadingOverlay visible={true} message="Saving your changes" />);
      expect(screen.getByRole("status")).toHaveTextContent(/^Saving your changes$/);
    });

    it("自前の中身を渡したときは、内蔵の文言を足さない（読ませる文言は、渡した側が持つ）", () => {
      render(
        <LoadingOverlay visible={true}>
          <span>Uploading 3 of 10</span>
        </LoadingOverlay>,
      );
      expect(screen.getByRole("status")).toHaveTextContent(/^Uploading 3 of 10$/);
    });
  });

  // T228: 自身が live region なので、中の `Spinner` / `Loader` が持っていた
  // role="status" と二重になっていた。読み上げる領域はここ 1 つに保つ。
  it("holds the only live region, whatever the indicator is", () => {
    const { rerender } = render(<LoadingOverlay visible={true} message="Loading" />);
    expect(screen.getAllByRole("status")).toHaveLength(1);

    rerender(<LoadingOverlay visible={true} loaderType="dots" message="Loading" />);
    expect(screen.getAllByRole("status")).toHaveLength(1);
  });
});
