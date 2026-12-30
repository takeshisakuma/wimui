import React from "react";
import { render, screen, fireEvent, act } from "@testing-library/react";
import { describe, it, expect, vi, beforeEach } from "vitest";
import { Toast, ToastProvider, useToast } from "./Toast";

describe("Toast", () => {
  beforeEach(() => {
    vi.useFakeTimers();
  });

  it("renders title and description", () => {
    render(<Toast title="Message" description="Toast description" />);
    expect(screen.getByText("Message")).toBeInTheDocument();
    expect(screen.getByText("Toast description")).toBeInTheDocument();
  });

  // T333: 題は見出しにしない（以前は h5 で、置いたページの見出しの順と合わなかった）。
  it("題を見出しとして出さない。読み上げの領域の中身としては残る", () => {
    render(<Toast title="Message" description="Toast description" />);
    expect(screen.queryByRole("heading")).not.toBeInTheDocument();
    expect(screen.getByRole("status")).toHaveTextContent("Message");
  });

  it("calls onClose after duration", () => {
    const handleClose = vi.fn();
    render(<Toast title="Message" duration={1000} onClose={handleClose} />);

    act(() => {
      vi.advanceTimersByTime(1000 + 300 + 10);
    });

    expect(handleClose).toHaveBeenCalled();
  });

  it("calls onClose when close button is clicked", () => {
    const handleClose = vi.fn();
    render(<Toast title="Message" onClose={handleClose} />);

    const closeButton = screen.getByLabelText("Close");
    fireEvent.click(closeButton);

    act(() => {
      vi.advanceTimersByTime(300);
    });

    expect(handleClose).toHaveBeenCalled();
  });

  it("applies status class", () => {
    const { container } = render(<Toast title="Message" intent="success" />);
    expect(container.querySelector(".wim-toast")).toHaveClass(/success/);
  });

  it("announces through a status region that is there before the toast opens", () => {
    const { rerender } = render(<Toast title="Saved" description="Your changes are in." open={false} />);
    // 読み上げの領域は、閉じているあいだも在る（空）。見えているトーストごと差し込むと、読まれない
    const region = screen.getByRole("status");
    expect(region).toBeEmptyDOMElement();

    rerender(<Toast title="Saved" description="Your changes are in." open={true} />);
    expect(screen.getByRole("status")).toBe(region);
    expect(region).toHaveTextContent("Saved: Your changes are in.");
  });

  it("names the toast as a group only when a name is given", () => {
    const { container, rerender } = render(<Toast title="Saved" />);
    expect(container.querySelector(".wim-toast")).not.toHaveAttribute("role");
    rerender(<Toast title="Saved" aria-label="Save result" />);
    expect(screen.getByRole("group", { name: "Save result" })).toBe(container.querySelector(".wim-toast"));
  });
});

const ToastConsumer = () => {
  const { show } = useToast();
  return (
    <button onClick={() => show({ title: "Live Message" })}>Show Toast</button>
  );
};

// T477: 一度閉じると、`open` をもう一度 true にしても出てこなかった
describe("Toast: opening again after it closed", () => {
  beforeEach(() => {
    vi.useFakeTimers();
  });

  const tick = (ms: number) => act(() => void vi.advanceTimersByTime(ms));
  const setup = () => {
    const onClose = vi.fn();
    const Host = ({ open }: { open: boolean }) => (
      <Toast title="Message" duration={1000} open={open} onClose={onClose} />
    );
    const { rerender } = render(<Host open />);
    return { onClose, setOpen: (open: boolean) => rerender(<Host open={open} />) };
  };
  const close = () => screen.queryByRole("button");

  it("shows again after closing on time, and closes on time again", () => {
    const { onClose, setOpen } = setup();
    tick(1310);
    expect(onClose).toHaveBeenCalledTimes(1);
    setOpen(false);
    tick(1000);
    expect(close()).not.toBeInTheDocument();

    setOpen(true);
    tick(100);
    expect(close()).toBeInTheDocument();
    tick(1000);
    expect(onClose).toHaveBeenCalledTimes(1);
    tick(300);
    expect(onClose).toHaveBeenCalledTimes(2);
  });

  it("does not stay paused when it was closed by its button, under the pointer and with focus", () => {
    const { onClose, setOpen } = setup();
    fireEvent.mouseEnter(close()!.closest(".wim-toast")!);
    act(() => close()!.focus());
    fireEvent.click(close()!);
    expect(onClose).toHaveBeenCalledTimes(1);
    setOpen(false);
    tick(1000);

    setOpen(true);
    tick(1310);
    expect(onClose).toHaveBeenCalledTimes(2);
  });

  it("stays closed while open is left true", () => {
    const { setOpen } = setup();
    tick(1310);
    setOpen(true);
    tick(1000);
    expect(close()).not.toBeInTheDocument();
  });
});

describe("ToastProvider", () => {
  beforeEach(() => {
    vi.useFakeTimers();
  });

  it("shows toast when show is called", () => {
    render(
      <ToastProvider>
        <ToastConsumer />
      </ToastProvider>,
    );

    fireEvent.click(screen.getByText("Show Toast"));

    act(() => {
      vi.advanceTimersByTime(10);
    });

    expect(document.querySelector(".wim-toast")).toHaveTextContent("Live Message");
  });

  it("adds the toast to a live region that was there before the toast", () => {
    const { container } = render(
      <ToastProvider>
        <ToastConsumer />
      </ToastProvider>,
    );
    // 対照: トーストを出す前から、領域は在る（空）
    const region = screen.getByRole("status");
    expect(region).toBeEmptyDOMElement();

    fireEvent.click(screen.getByText("Show Toast"));
    act(() => {
      vi.advanceTimersByTime(10);
    });
    expect(screen.getByRole("status")).toBe(region);
    expect(region).toHaveTextContent("Live Message");
    // 領域はプロバイダーの 1 つだけ。トーストごとには持たない（二重に読まれる）
    expect(container.ownerDocument.querySelectorAll('[role="status"]')).toHaveLength(1);
  });
});

// T393: 読んでいる間は消さない。以前は止める口が無く、閉じるボタンにフォーカスを置いたままでも消えた。
describe("Toast: the auto-close timer pauses while the toast is in use", () => {
  beforeEach(() => {
    vi.useFakeTimers();
  });

  const toastOf = (container: HTMLElement) => container.querySelector(".wim-toast") as HTMLElement;

  it("does not close while the pointer is over it, and resumes from the remaining time", () => {
    const handleClose = vi.fn();
    const { container } = render(<Toast title="Message" duration={1000} onClose={handleClose} />);

    act(() => {
      vi.advanceTimersByTime(800);
    });
    fireEvent.mouseEnter(toastOf(container));
    act(() => {
      vi.advanceTimersByTime(5000);
    });
    expect(handleClose).not.toHaveBeenCalled();

    // 残りは 1000 + 300 - 800 = 500ms。最初から数え直さない
    fireEvent.mouseLeave(toastOf(container));
    act(() => {
      vi.advanceTimersByTime(490);
    });
    expect(handleClose).not.toHaveBeenCalled();
    act(() => {
      vi.advanceTimersByTime(20);
    });
    expect(handleClose).toHaveBeenCalledTimes(1);
  });

  it("does not close while focus is inside it", () => {
    const handleClose = vi.fn();
    render(<Toast title="Message" duration={1000} onClose={handleClose} />);

    const closeButton = screen.getByLabelText("Close");
    act(() => closeButton.focus());
    act(() => {
      vi.advanceTimersByTime(5000);
    });
    expect(handleClose).not.toHaveBeenCalled();
    expect(closeButton).toHaveFocus();

    act(() => closeButton.blur());
    act(() => {
      vi.advanceTimersByTime(1000 + 300 + 10);
    });
    expect(handleClose).toHaveBeenCalledTimes(1);
  });

  it("stays paused while either the pointer or focus is still there", () => {
    const handleClose = vi.fn();
    const { container } = render(<Toast title="Message" duration={1000} onClose={handleClose} />);

    const closeButton = screen.getByLabelText("Close");
    fireEvent.mouseEnter(toastOf(container));
    act(() => closeButton.focus());
    // ポインターが離れても、フォーカスが中にあるうちは止まったまま
    fireEvent.mouseLeave(toastOf(container));
    act(() => {
      vi.advanceTimersByTime(5000);
    });
    expect(handleClose).not.toHaveBeenCalled();
  });

  it("a new toast does not extend the life of the ones already shown", () => {
    const Trigger = () => {
      const { show } = useToast();
      return (
        <>
          <button onClick={() => show({ title: "First", duration: 1000 })}>first</button>
          <button onClick={() => show({ title: "Second", duration: 1000 })}>second</button>
        </>
      );
    };
    const { container } = render(
      <ToastProvider>
        <Trigger />
      </ToastProvider>,
    );

    fireEvent.click(screen.getByText("first"));
    act(() => {
      vi.advanceTimersByTime(900);
    });
    fireEvent.click(screen.getByText("second"));
    // 1 つ目は、出てから 1300ms で消える。2 つ目が出たことで、数え直さない
    act(() => {
      vi.advanceTimersByTime(450);
    });
    const titles = Array.from(container.ownerDocument.querySelectorAll(".wim-toast")).map((el) => el.textContent);
    expect(titles.some((text) => text?.includes("First"))).toBe(false);
    expect(titles.some((text) => text?.includes("Second"))).toBe(true);
  });

  describe("ToastProvider keyboard (T426)", () => {
    const Page = () => {
      const { show } = useToast();
      return <button onClick={() => show({ title: "Saved", duration: 0 })}>Save</button>;
    };
    const setup = () => {
      render(<ToastProvider><Page /></ToastProvider>);
      const trigger = screen.getByRole("button", { name: "Save" });
      trigger.focus();
      fireEvent.click(trigger);
      return trigger;
    };

    it("has no landmark until a toast is shown", () => {
      render(<ToastProvider><Page /></ToastProvider>);
      expect(screen.queryByRole("region")).toBeNull();
      fireEvent.click(screen.getByRole("button", { name: "Save" }));
      expect(screen.getByRole("region")).toHaveAttribute("aria-keyshortcuts", "F8");
      expect(screen.getByRole("region")).toHaveAccessibleName();
    });

    it("F8 moves to the toast and Escape returns without closing it", () => {
      const trigger = setup();
      fireEvent.keyDown(document, { key: "F8" });
      const close = screen.getByLabelText("Close");
      expect(close).toHaveFocus();

      // 下の層（開いた Dialog など）が同じ Escape で閉じないよう、止めたことを示す
      expect(fireEvent.keyDown(close, { key: "Escape" })).toBe(false);
      expect(trigger).toHaveFocus();
      expect(screen.getByLabelText("Close")).toBeInTheDocument();
    });

    it("returns focus to where it was when the focused toast is closed", () => {
      const trigger = setup();
      fireEvent.keyDown(document, { key: "F8" });
      const close = screen.getByLabelText("Close");
      expect(close).toHaveFocus();
      fireEvent.click(close);
      expect(screen.queryByLabelText("Close")).toBeNull();
      expect(trigger).toHaveFocus();
    });

    it("ignores F8 with a modifier and when no toast is shown", () => {
      render(<ToastProvider><Page /></ToastProvider>);
      const trigger = screen.getByRole("button", { name: "Save" });
      trigger.focus();
      expect(fireEvent.keyDown(document, { key: "F8" })).toBe(true);
      expect(trigger).toHaveFocus();

      fireEvent.click(trigger);
      expect(fireEvent.keyDown(document, { key: "F8", ctrlKey: true })).toBe(true);
      expect(trigger).toHaveFocus();
    });
  });
});

describe("ToastProvider: show() returns the id (T440)", () => {
  beforeEach(() => {
    vi.useFakeTimers();
  });

  it("closes the toast it showed when the returned id is passed to remove()", () => {
    const Trigger = () => {
      const { show, remove } = useToast();
      const [id, setId] = React.useState<string>();
      return (
        <>
          <button onClick={() => setId(show({ title: "Uploading", duration: 60000 }))}>show</button>
          <button onClick={() => id && remove(id)}>remove</button>
        </>
      );
    };
    render(
      <ToastProvider>
        <Trigger />
      </ToastProvider>,
    );

    fireEvent.click(screen.getByText("show"));
    expect(document.querySelector(".wim-toast")).toHaveTextContent("Uploading");
    fireEvent.click(screen.getByText("remove"));
    act(() => {
      vi.advanceTimersByTime(1000);
    });
    expect(document.querySelector(".wim-toast")).toBeNull();
  });
});
