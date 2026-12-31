import React from "react";
import { render, screen, fireEvent, act } from "@testing-library/react";
import { describe, it, expect, vi, beforeEach, afterEach } from "vitest";
import { readFileSync } from "node:fs";
import { Tour } from "./Tour";
import styles from "./tour.module.scss";

describe("Tour", () => {
  const steps = [
    { target: "#step1", title: "Step 1", description: "First step" },
    { target: "#step2", title: "Step 2", description: "Second step" },
  ];

  beforeEach(() => {
    // Set up DOM elements for tour targets
    document.body.innerHTML = `
            <div id="step1" style="width: 100px; height: 50px; position: absolute; top: 100px; left: 100px;">Step 1 Target</div>
            <div id="step2" style="width: 100px; height: 50px; position: absolute; top: 500px; left: 100px;">Step 2 Target</div>
            <div id="step-off" style="width: 100px; height: 50px; position: absolute; top: 4000px; left: 100px;">Offscreen Target</div>
        `;

    // Mock getBoundingClientRect
    Element.prototype.getBoundingClientRect = vi
      .fn()
      .mockImplementation(function (this: HTMLElement) {
        if (this.id === "step1") {
          return {
            top: 100,
            left: 100,
            width: 100,
            height: 50,
            bottom: 150,
            right: 200,
          } as DOMRect;
        }
        if (this.id === "step2") {
          return {
            top: 500,
            left: 100,
            width: 100,
            height: 50,
            bottom: 550,
            right: 200,
          } as DOMRect;
        }
        if (this.id === "step-off") {
          return {
            top: 4000,
            left: 100,
            width: 100,
            height: 50,
            bottom: 4050,
            right: 200,
          } as DOMRect;
        }
        return {
          top: 0,
          left: 0,
          width: 0,
          height: 0,
          bottom: 0,
          right: 0,
        } as DOMRect;
      });

    // Mock scrollIntoView (jsdom は HTMLElement 側。Element.prototype を差しても届かない)
    window.HTMLElement.prototype.scrollIntoView = vi.fn();

    vi.useFakeTimers();
  });

  afterEach(() => {
    vi.useRealTimers();
  });

  it("renders nothing when open is false", () => {
    render(<Tour steps={steps} open={false} onClose={() => {}} />);
    expect(screen.queryByText("Step 1")).not.toBeInTheDocument();
  });

  it("renders first step when open is true", () => {
    render(<Tour steps={steps} open={true} onClose={() => {}} />);

    act(() => {
      vi.advanceTimersByTime(100);
    });

    expect(screen.getByText("Step 1")).toBeInTheDocument();
    expect(screen.getByText("First step")).toBeInTheDocument();
    expect(screen.getByText("1 / 2")).toBeInTheDocument();
  });

  it("moves to next step when Next is clicked", () => {
    render(<Tour steps={steps} open={true} onClose={() => {}} />);

    act(() => {
      vi.advanceTimersByTime(100);
    });

    fireEvent.click(screen.getByText("Next"));

    act(() => {
      vi.advanceTimersByTime(100);
    });

    expect(screen.getByText("Step 2")).toBeInTheDocument();
    expect(screen.getByText("2 / 2")).toBeInTheDocument();
  });

  it("calls onFinish when Finish is clicked", () => {
    const handleFinish = vi.fn();
    render(
      <Tour
        steps={steps}
        open={true}
        onClose={() => {}}
        onFinish={handleFinish}
      />,
    );

    act(() => {
      vi.advanceTimersByTime(100);
    });

    fireEvent.click(screen.getByText("Next"));

    act(() => {
      vi.advanceTimersByTime(100);
    });

    fireEvent.click(screen.getByText("Finish"));
    expect(handleFinish).toHaveBeenCalled();
  });

  // T310: 吹き出しはダイアログとして扱う
  describe("as a dialog", () => {
    function Harness({ onClose }: { onClose?: () => void }) {
      const [open, setOpen] = React.useState(false);
      return (
        <>
          <button onClick={() => setOpen(true)}>Start</button>
          <Tour
            steps={steps}
            open={open}
            onClose={() => {
              onClose?.();
              setOpen(false);
            }}
          />
        </>
      );
    }

    const start = () => {
      const button = screen.getByRole("button", { name: "Start" });
      act(() => button.focus());
      fireEvent.click(button);
      return button;
    };

    it("is a named modal dialog described by the step copy", () => {
      render(<Tour steps={steps} open={true} onClose={() => {}} />);
      const dialog = screen.getByRole("dialog", { name: steps[0].title });
      expect(dialog).toHaveAttribute("aria-modal", "true");
      const describedBy = dialog.getAttribute("aria-describedby");
      expect(describedBy).toBeTruthy();
      expect(document.getElementById(describedBy!)).toHaveTextContent(steps[0].description);
    });

    it("moves focus to the Next button when it opens", () => {
      render(<Harness />);
      start();
      expect(screen.getByRole("button", { name: "Next" })).toHaveFocus();
    });

    it("closes on Escape and returns focus to the opener", () => {
      const onClose = vi.fn();
      render(<Harness onClose={onClose} />);
      const opener = start();
      fireEvent.keyDown(document.activeElement as HTMLElement, { key: "Escape" });
      expect(onClose).toHaveBeenCalledTimes(1);
      expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
      expect(opener).toHaveFocus();
    });

    it("does not listen for Escape while closed", () => {
      const onClose = vi.fn();
      render(<Harness onClose={onClose} />);
      fireEvent.keyDown(document.body, { key: "Escape" });
      expect(onClose).not.toHaveBeenCalled();
    });

    it("builds a new dialog for each step and moves focus into it", () => {
      render(<Harness />);
      start();
      const first = screen.getByRole("dialog", { name: steps[0].title });
      fireEvent.click(screen.getByRole("button", { name: "Next" }));
      // 同じ要素のまま名前だけ変わると、フォーカスが動かず、スクリーンリーダーは次のステップを読まない
      const second = screen.getByRole("dialog", { name: steps[1].title });
      expect(second).not.toBe(first);
      expect(first).not.toBeInTheDocument();
      expect(second).toContainElement(document.activeElement as HTMLElement);
      expect(screen.getByRole("button", { name: "Finish" })).toHaveFocus();
    });

    it("keeps focus inside when Back disappears on the first step", () => {
      render(<Harness />);
      start();
      fireEvent.click(screen.getByRole("button", { name: "Next" }));
      const back = screen.getByRole("button", { name: "Back" });
      act(() => back.focus());
      fireEvent.click(back);
      expect(screen.queryByRole("button", { name: "Back" })).not.toBeInTheDocument();
      expect(screen.getByRole("button", { name: "Next" })).toHaveFocus();
    });
  });

  it("calls onClose when mask is clicked", () => {
    const handleClose = vi.fn();
    render(<Tour steps={steps} open={true} onClose={handleClose} />);

    const mask = screen.getByRole("button", { name: "Dismiss tour" });
    fireEvent.click(mask);

    expect(handleClose).toHaveBeenCalled();
  });

  it("calls onClose when Enter key pressed on mask", () => {
    const handleClose = vi.fn();
    render(<Tour steps={steps} open={true} onClose={handleClose} />);

    fireEvent.keyDown(screen.getByRole("button", { name: "Dismiss tour" }), {
      key: "Enter",
    });

    expect(handleClose).toHaveBeenCalled();
  });

  it("calls onClose when Space key pressed on mask", () => {
    const handleClose = vi.fn();
    render(<Tour steps={steps} open={true} onClose={handleClose} />);

    fireEvent.keyDown(screen.getByRole("button", { name: "Dismiss tour" }), {
      key: " ",
    });

    expect(handleClose).toHaveBeenCalled();
  });

  it("calls onClose when last step is finished and no onFinish is provided", () => {
    const handleClose = vi.fn();
    render(<Tour steps={steps} open={true} onClose={handleClose} />);

    act(() => {
      vi.advanceTimersByTime(100);
    });

    // Go to last step
    fireEvent.click(screen.getByText("Next"));

    act(() => {
      vi.advanceTimersByTime(100);
    });

    fireEvent.click(screen.getByText("Finish"));
    expect(handleClose).toHaveBeenCalled();
  });

  it("shows Back button on non-first step and navigates back", () => {
    render(<Tour steps={steps} open={true} onClose={() => {}} />);

    act(() => {
      vi.advanceTimersByTime(100);
    });

    expect(screen.queryByText("Back")).not.toBeInTheDocument();
    fireEvent.click(screen.getByText("Next"));

    act(() => {
      vi.advanceTimersByTime(100);
    });

    expect(screen.getByText("Back")).toBeInTheDocument();
    fireEvent.click(screen.getByText("Back"));

    act(() => {
      vi.advanceTimersByTime(100);
    });

    expect(screen.getByText("Step 1")).toBeInTheDocument();
  });

  it("renders with top placement", () => {
    const stepsWithPlacement = [
      { target: "#step1", title: "Top Step", description: "Top placement", placement: "top" as const },
    ];
    render(<Tour steps={stepsWithPlacement} open={true} onClose={() => {}} />);

    act(() => {
      vi.advanceTimersByTime(100);
    });

    expect(screen.getByText("Top Step")).toBeInTheDocument();
    const bubble = document.querySelector(`.${styles.bubble}[data-placement="top"]`);
    expect(bubble).toBeInTheDocument();
  });

  it("renders with left placement", () => {
    const stepsWithPlacement = [
      { target: "#step1", title: "Left Step", description: "Left placement", placement: "left" as const },
    ];
    render(<Tour steps={stepsWithPlacement} open={true} onClose={() => {}} />);

    act(() => {
      vi.advanceTimersByTime(100);
    });

    expect(screen.getByText("Left Step")).toBeInTheDocument();
    const bubble = document.querySelector(`.${styles.bubble}[data-placement="left"]`);
    expect(bubble).toBeInTheDocument();
  });

  it("renders with right placement", () => {
    const stepsWithPlacement = [
      { target: "#step1", title: "Right Step", description: "Right placement", placement: "right" as const },
    ];
    render(<Tour steps={stepsWithPlacement} open={true} onClose={() => {}} />);

    act(() => {
      vi.advanceTimersByTime(100);
    });

    expect(screen.getByText("Right Step")).toBeInTheDocument();
    const bubble = document.querySelector(`.${styles.bubble}[data-placement="right"]`);
    expect(bubble).toBeInTheDocument();
  });

  it("renders nothing when steps array is empty", () => {
    render(<Tour steps={[]} open={true} onClose={() => {}} />);
    expect(screen.queryByRole("button")).not.toBeInTheDocument();
  });

  it("handles resize event to update position", () => {
    render(<Tour steps={steps} open={true} onClose={() => {}} />);

    act(() => {
      vi.advanceTimersByTime(100);
    });

    // Firing resize should not crash
    fireEvent(window, new Event("resize"));
    expect(screen.getByText("Step 1")).toBeInTheDocument();
  });

  it("names the dismiss mask and localizes chrome (T192)", () => {
    const src = readFileSync("src/components/feedback/Tour/Tour.tsx", "utf8");
    expect(src).toContain("a11y.close_tour");
    expect(src).toContain("action.back");
    expect(src).toContain("action.next");
    expect(src).toContain("action.finish");
    expect(src).not.toMatch(/>Back</);
    expect(src).not.toMatch(/"Finish"|"Next"/);
  });

  it("does not scroll again when only step copy changes (T193)", () => {
    const { rerender } = render(
      <Tour
        steps={[{ target: "#step1", title: "A", description: "a" }]}
        open
        onClose={() => {}}
      />,
    );
    const scrollIntoView = window.HTMLElement.prototype
      .scrollIntoView as ReturnType<typeof vi.fn>;
    const calls = scrollIntoView.mock.calls.length;
    expect(
      scrollIntoView.mock.calls.some((c) => c[0]?.behavior === "smooth"),
    ).toBe(false);

    rerender(
      <Tour
        steps={[{ target: "#step1", title: "B", description: "b" }]}
        open
        onClose={() => {}}
      />,
    );
    expect(scrollIntoView.mock.calls.length).toBe(calls);
  });

  it("does not scroll when the target is already on screen (T194)", () => {
    render(
      <Tour
        steps={[{ target: "#step1", title: "A", description: "a" }]}
        open
        onClose={() => {}}
      />,
    );
    expect(window.HTMLElement.prototype.scrollIntoView).not.toHaveBeenCalled();
    expect(screen.getByText("A")).toBeInTheDocument();
  });

  it("scrolls when moving to an off-screen step (T194)", () => {
    render(
      <Tour
        steps={[
          { target: "#step1", title: "Step 1", description: "First step" },
          { target: "#step-off", title: "Off", description: "below" },
        ]}
        open
        onClose={() => {}}
      />,
    );
    const scrollIntoView = window.HTMLElement.prototype
      .scrollIntoView as ReturnType<typeof vi.fn>;
    expect(scrollIntoView).not.toHaveBeenCalled();

    fireEvent.click(screen.getByText("Next"));
    expect(scrollIntoView).toHaveBeenCalled();
  });

  it("scrolls when the target is off screen (T194)", () => {
    render(
      <Tour
        steps={[{ target: "#step-off", title: "Off", description: "below" }]}
        open
        onClose={() => {}}
      />,
    );
    expect(window.HTMLElement.prototype.scrollIntoView).toHaveBeenCalled();
    expect(
      (window.HTMLElement.prototype.scrollIntoView as ReturnType<typeof vi.fn>).mock.calls.some(
        (c) => c[0]?.behavior === "smooth",
      ),
    ).toBe(false);
  });

  it("does not paint the bubble before the target is measured (T194)", () => {
    const tsx = readFileSync("src/components/feedback/Tour/Tour.tsx", "utf8");
    expect(tsx).not.toMatch(/if \(!targetRect\) return null/);
    expect(tsx).toContain("{hasBubble && (");
    expect(tsx).not.toMatch(/setTimeout\(\s*measure\s*,\s*100\s*\)/);
    expect(tsx).toContain("waitForTargetFonts");
    expect(tsx).toContain("fonts.load");
    expect(tsx).toContain("fonts.check");
    expect(tsx).toContain("isFullyVisible");
  });

  it("does not size the mask with 100vw or observe documentElement (T195)", () => {
    const tsx = readFileSync("src/components/feedback/Tour/Tour.tsx", "utf8");
    const scss = readFileSync(
      "src/components/feedback/Tour/tour.module.scss",
      "utf8",
    );
    expect(scss).toMatch(/\.mask\s*\{[^}]*inset:\s*0/s);
    expect(scss).not.toMatch(/\.mask\s*\{[^}]*width:\s*100vw/s);
    expect(tsx).not.toContain("document.documentElement");
    expect(tsx).not.toMatch(/addEventListener\(\s*["']loadingdone["']\s*,\s*measure/);
  });

  it("shows the step in the middle, without a spotlight, when the target is missing", () => {
    render(
      <Tour
        steps={[{ target: "#missing", title: "Gone", description: "x" }]}
        open
        onClose={() => {}}
      />,
    );
    // マスクだけを残すと、画面が暗いまま、説明も進むボタンも出ない
    expect(screen.getByRole("button", { name: "Dismiss tour" })).toBeInTheDocument();
    expect(document.querySelector(`.${styles.highlight}`)).not.toBeInTheDocument();
    expect(screen.getByRole("dialog", { name: "Gone" })).toHaveAccessibleDescription("x");
    expect(document.querySelector(`.${styles.bubble}`)).toHaveAttribute("data-placement", "center");
    expect(screen.getByRole("button", { name: "Finish" })).toHaveFocus();
  });

  it("can move past a step whose target is missing", () => {
    render(
      <Tour
        steps={[steps[0], { target: "#missing", title: "Gone", description: "x" }, steps[1]]}
        open
        onClose={() => {}}
      />,
    );
    fireEvent.click(screen.getByRole("button", { name: "Next" }));
    expect(screen.getByText("Gone")).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: "Next" }));
    expect(screen.getByText("Step 2")).toBeInTheDocument();
    expect(document.querySelector(`.${styles.highlight}`)).toBeInTheDocument();
  });

  it("does not paint the spotlight until the target font has loaded (T197)", async () => {
    const originalFonts = document.fonts;
    let left = 100;
    Element.prototype.getBoundingClientRect = vi.fn(function (this: HTMLElement) {
      if (this.id === "step1") {
        return {
          top: 100,
          left,
          width: 100,
          height: 50,
          bottom: 150,
          right: left + 100,
        } as DOMRect;
      }
      return {
        top: 0,
        left: 0,
        width: 0,
        height: 0,
        bottom: 0,
        right: 0,
      } as DOMRect;
    });

    let resolveLoad!: (value: FontFace[]) => void;
    let status: FontFaceSet["status"] = "loaded";
    const fonts = {
      get status() {
        return status;
      },
      check: () => false,
      load: () => {
        status = "loading";
        return new Promise<FontFace[]>((resolve) => {
          resolveLoad = resolve;
        });
      },
      addEventListener: vi.fn(),
      removeEventListener: vi.fn(),
    };
    Object.defineProperty(document, "fonts", {
      configurable: true,
      value: fonts,
    });

    try {
      render(
        <Tour
          steps={[{ target: "#step1", title: "Step 1", description: "First step" }]}
          open
          onClose={() => {}}
        />,
      );

      expect(screen.getByRole("button", { name: "Dismiss tour" })).toBeInTheDocument();
      expect(document.querySelector(`.${styles.highlight}`)).not.toBeInTheDocument();

      left = 150;
      status = "loaded";
      await act(async () => {
        resolveLoad([]);
      });

      const highlight = document.querySelector(`.${styles.highlight}`) as HTMLElement;
      expect(highlight).toBeInTheDocument();
      expect(highlight.style.left).toBe("146px");
      expect(screen.getByText("Step 1")).toBeInTheDocument();
    } finally {
      Object.defineProperty(document, "fonts", {
        configurable: true,
        value: originalFonts,
      });
    }
  });

  it("does not animate the spotlight hole (T193)", () => {
    const tsx = readFileSync("src/components/feedback/Tour/Tour.tsx", "utf8");
    const scss = readFileSync(
      "src/components/feedback/Tour/tour.module.scss",
      "utf8",
    );
    expect(tsx).not.toMatch(/behavior:\s*["']smooth["']/);
    expect(scss).not.toMatch(/\.highlight\s*\{[^}]*transition:/s);
    expect(scss).not.toMatch(/\.bubble\s*\{[^}]*transition:/s);
  });

  it("starts from the first step when it is opened again after being dismissed", () => {
    const steps = [
      { target: "body", title: "First", description: "1" },
      { target: "body", title: "Second", description: "2" },
    ];
    const { rerender } = render(<Tour steps={steps} open onClose={() => {}} />);
    fireEvent.click(screen.getByText("Next"));
    expect(screen.getByRole("dialog", { name: "Second" })).toBeInTheDocument();
    rerender(<Tour steps={steps} open={false} onClose={() => {}} />);
    rerender(<Tour steps={steps} open onClose={() => {}} />);
    expect(screen.getByRole("dialog", { name: "First" })).toBeInTheDocument();
  });
});
