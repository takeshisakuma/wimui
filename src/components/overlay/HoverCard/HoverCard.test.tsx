import { createRef } from "react";
import { render, screen, fireEvent, act } from "@testing-library/react";
import { describe, it, expect, vi, beforeEach, afterEach } from "vitest";
import { HoverCard, HoverCardTrigger, HoverCardContent } from "./HoverCard";
import { OverlayBase } from "../../_internal/OverlayBase";

describe("HoverCard", () => {
  beforeEach(() => {
    vi.useFakeTimers();
  });

  afterEach(() => {
    vi.useRealTimers();
  });

  it("shows content on hover after delay", () => {
    render(
      <HoverCard openDelay={100} closeDelay={100}>
        <HoverCardTrigger>Trigger</HoverCardTrigger>
        <HoverCardContent>Content</HoverCardContent>
      </HoverCard>,
    );

    expect(screen.queryByText("Content")).not.toBeInTheDocument();

    fireEvent.mouseEnter(screen.getByText("Trigger"));

    expect(screen.queryByText("Content")).not.toBeInTheDocument();

    act(() => {
      vi.advanceTimersByTime(150);
    });

    expect(screen.getByText("Content")).toBeInTheDocument();
  });

  it("hides content on leave after delay", () => {
    render(
      <HoverCard openDelay={0} closeDelay={100}>
        <HoverCardTrigger>Trigger</HoverCardTrigger>
        <HoverCardContent>Content</HoverCardContent>
      </HoverCard>,
    );

    fireEvent.mouseEnter(screen.getByText("Trigger"));
    act(() => {
      vi.advanceTimersByTime(10);
    });
    expect(screen.getByText("Content")).toBeInTheDocument();

    fireEvent.mouseLeave(screen.getByText("Trigger"));
    expect(screen.getByText("Content")).toBeInTheDocument();

    act(() => {
      vi.advanceTimersByTime(150);
    });

    expect(screen.queryByText("Content")).not.toBeInTheDocument();
  });

  it("does not open again if already open", () => {
    render(
      <HoverCard openDelay={0} closeDelay={0}>
        <HoverCardTrigger>Trigger</HoverCardTrigger>
        <HoverCardContent>Content</HoverCardContent>
      </HoverCard>,
    );

    fireEvent.mouseEnter(screen.getByText("Trigger"));
    act(() => { vi.runAllTimers(); });
    expect(screen.getByText("Content")).toBeInTheDocument();

    // Second mouseEnter while open does not break anything
    fireEvent.mouseEnter(screen.getByText("Trigger"));
    act(() => { vi.runAllTimers(); });
    expect(screen.getByText("Content")).toBeInTheDocument();
  });

  it("cancels close timer when mouse re-enters", () => {
    render(
      <HoverCard openDelay={0} closeDelay={300}>
        <HoverCardTrigger>Trigger</HoverCardTrigger>
        <HoverCardContent>Content</HoverCardContent>
      </HoverCard>,
    );

    fireEvent.mouseEnter(screen.getByText("Trigger"));
    act(() => { vi.runAllTimers(); });
    expect(screen.getByText("Content")).toBeInTheDocument();

    // Leave starts close timer
    fireEvent.mouseLeave(screen.getByText("Trigger"));
    // Quickly re-enter before close fires
    fireEvent.mouseEnter(screen.getByText("Trigger"));
    act(() => { vi.advanceTimersByTime(400); });
    // Should still be open
    expect(screen.getByText("Content")).toBeInTheDocument();
  });

  it("cancels open timer when mouse leaves before delay", () => {
    render(
      <HoverCard openDelay={300} closeDelay={0}>
        <HoverCardTrigger>Trigger</HoverCardTrigger>
        <HoverCardContent>Content</HoverCardContent>
      </HoverCard>,
    );

    fireEvent.mouseEnter(screen.getByText("Trigger"));
    // Leave before open delay fires
    fireEvent.mouseLeave(screen.getByText("Trigger"));
    act(() => { vi.advanceTimersByTime(400); });
    expect(screen.queryByText("Content")).not.toBeInTheDocument();
  });

  it("respects controlled open=true", () => {
    render(
      <HoverCard open={true}>
        <HoverCardTrigger>Trigger</HoverCardTrigger>
        <HoverCardContent>Controlled Content</HoverCardContent>
      </HoverCard>,
    );
    expect(screen.getByText("Controlled Content")).toBeInTheDocument();
  });

  it("calls onOpenChange when opening in uncontrolled mode", () => {
    const onOpenChange = vi.fn();
    render(
      <HoverCard openDelay={0} onOpenChange={onOpenChange}>
        <HoverCardTrigger>Trigger</HoverCardTrigger>
        <HoverCardContent>Content</HoverCardContent>
      </HoverCard>,
    );

    fireEvent.mouseEnter(screen.getByText("Trigger"));
    act(() => { vi.runAllTimers(); });
    expect(onOpenChange).toHaveBeenCalledWith(true);
  });

  it("calls onOpenChange when closing in uncontrolled mode", () => {
    const onOpenChange = vi.fn();
    render(
      <HoverCard openDelay={0} closeDelay={0} onOpenChange={onOpenChange}>
        <HoverCardTrigger>Trigger</HoverCardTrigger>
        <HoverCardContent>Content</HoverCardContent>
      </HoverCard>,
    );

    fireEvent.mouseEnter(screen.getByText("Trigger"));
    act(() => { vi.runAllTimers(); });
    fireEvent.mouseLeave(screen.getByText("Trigger"));
    act(() => { vi.runAllTimers(); });
    expect(onOpenChange).toHaveBeenCalledWith(false);
  });

  it("HoverCardTrigger as asChild merges events and className", () => {
    const onMouseEnter = vi.fn();
    render(
      <HoverCard openDelay={0}>
        <HoverCardTrigger asChild className="trigger-class">
          <button className="child-class" onMouseEnter={onMouseEnter}>Trigger</button>
        </HoverCardTrigger>
        <HoverCardContent>Content</HoverCardContent>
      </HoverCard>,
    );

    const btn = screen.getByText("Trigger");
    expect(btn).toHaveClass("trigger-class");
    expect(btn).toHaveClass("child-class");
    fireEvent.mouseEnter(btn);
    expect(onMouseEnter).toHaveBeenCalled();
  });

  it("HoverCardTrigger asChild handles focus and blur", () => {
    const onFocus = vi.fn();
    const onBlur = vi.fn();
    render(
      <HoverCard openDelay={0} closeDelay={0}>
        <HoverCardTrigger asChild>
          <button onFocus={onFocus} onBlur={onBlur}>Trigger</button>
        </HoverCardTrigger>
        <HoverCardContent>Content</HoverCardContent>
      </HoverCard>,
    );

    const btn = screen.getByText("Trigger");
    fireEvent.focus(btn);
    expect(onFocus).toHaveBeenCalled();
    act(() => { vi.runAllTimers(); });
    expect(screen.getByText("Content")).toBeInTheDocument();

    fireEvent.blur(btn);
    expect(onBlur).toHaveBeenCalled();
    act(() => { vi.runAllTimers(); });
    expect(screen.queryByText("Content")).not.toBeInTheDocument();
  });

  it("HoverCardContent renders with align and side attributes", () => {
    render(
      <HoverCard open={true}>
        <HoverCardTrigger>Trigger</HoverCardTrigger>
        <HoverCardContent align="left" side="top">Content</HoverCardContent>
      </HoverCard>,
    );
    const content = screen.getByText("Content");
    expect(content).toHaveAttribute("data-align", "left");
    expect(content).toHaveAttribute("data-side", "top");
  });

  it("HoverCardContent mouse enter/leave keeps card open/closes", () => {
    render(
      <HoverCard openDelay={0} closeDelay={0}>
        <HoverCardTrigger>Trigger</HoverCardTrigger>
        <HoverCardContent>Content</HoverCardContent>
      </HoverCard>,
    );

    fireEvent.mouseEnter(screen.getByText("Trigger"));
    act(() => { vi.runAllTimers(); });
    expect(screen.getByText("Content")).toBeInTheDocument();

    // Mouse enters content area — should stay open
    const content = screen.getByText("Content").closest('[data-side]') as HTMLElement;
    fireEvent.mouseEnter(content);
    act(() => { vi.runAllTimers(); });
    expect(screen.getByText("Content")).toBeInTheDocument();

    // Mouse leaves content
    fireEvent.mouseLeave(content);
    act(() => { vi.runAllTimers(); });
    expect(screen.queryByText("Content")).not.toBeInTheDocument();
  });

  it("closes on Escape when opened by hover", () => {
    const onOpenChange = vi.fn();
    render(
      <HoverCard openDelay={0} onOpenChange={onOpenChange}>
        <HoverCardTrigger>Trigger</HoverCardTrigger>
        <HoverCardContent>Content</HoverCardContent>
      </HoverCard>,
    );
    fireEvent.mouseEnter(screen.getByText("Trigger"));
    act(() => { vi.runAllTimers(); });
    expect(screen.getByText("Content")).toBeInTheDocument();

    // 対照: ほかのキーでは閉じない
    fireEvent.keyDown(document.body, { key: "a" });
    expect(screen.getByText("Content")).toBeInTheDocument();

    fireEvent.keyDown(document.body, { key: "Escape" });
    expect(screen.queryByText("Content")).not.toBeInTheDocument();
    expect(onOpenChange).toHaveBeenLastCalledWith(false);
  });

  it("closes only the card, not the dialog around it, on the first Escape", () => {
    const onDialogChange = vi.fn();
    render(
      <OverlayBase open onOpenChange={onDialogChange}>
        <HoverCard openDelay={0}>
          <HoverCardTrigger>Trigger</HoverCardTrigger>
          <HoverCardContent>Content</HoverCardContent>
        </HoverCard>
      </OverlayBase>,
    );
    fireEvent.mouseEnter(screen.getByText("Trigger"));
    act(() => { vi.runAllTimers(); });
    expect(screen.getByText("Content")).toBeInTheDocument();

    fireEvent.keyDown(document.body, { key: "Escape" });
    expect(screen.queryByText("Content")).not.toBeInTheDocument();
    expect(onDialogChange).not.toHaveBeenCalled();

    fireEvent.keyDown(document.body, { key: "Escape" });
    expect(onDialogChange).toHaveBeenCalledWith(false);
  });

  // 子の ref で引き金の ref が上書きされ、面が開かなかった（Popover の T416 と同じ形）
  it("opens from an asChild trigger that has its own ref", () => {
    const own = createRef<HTMLButtonElement>();
    render(
      <HoverCard openDelay={100}>
        <HoverCardTrigger asChild>
          <button ref={own}>Trigger</button>
        </HoverCardTrigger>
        <HoverCardContent>Content</HoverCardContent>
      </HoverCard>,
    );
    fireEvent.mouseEnter(screen.getByText("Trigger"));
    act(() => {
      vi.advanceTimersByTime(150);
    });
    expect(screen.getByText("Content")).toBeInTheDocument();
    expect(own.current).toBe(screen.getByText("Trigger"));
  });

  it("applies custom className to HoverCard", () => {
    const { container } = render(
      <HoverCard className="my-card">
        <HoverCardTrigger>T</HoverCardTrigger>
      </HoverCard>,
    );
    expect(container.firstChild).toHaveClass("my-card");
  });

  // T350: `sideOffset` は受け取るだけで、間隔は固定だった
  it("applies sideOffset as the gap between trigger and card", () => {
    const { rerender } = render(
      <HoverCard open>
        <HoverCardTrigger>Trigger</HoverCardTrigger>
        <HoverCardContent sideOffset={20}>Card</HoverCardContent>
      </HoverCard>,
    );
    expect(screen.getByText("Card").style.getPropertyValue("--wim-hover-card-offset")).toBe("20px");
    rerender(
      <HoverCard open>
        <HoverCardTrigger>Trigger</HoverCardTrigger>
        <HoverCardContent>Card</HoverCardContent>
      </HoverCard>,
    );
    // 渡さなければ、CSS の既定（--wim-spacing-md）のまま
    expect(screen.getByText("Card").style.getPropertyValue("--wim-hover-card-offset")).toBe("");
  });

  // 結び付けないと、開いたカードの中身が読み上げに届かない（T499）
  it("describes the trigger with the card only while it is open", () => {
    const card = (open: boolean) => (
      <HoverCard open={open}>
        <HoverCardTrigger>Trigger</HoverCardTrigger>
        <HoverCardContent>Card</HoverCardContent>
      </HoverCard>
    );
    const { rerender } = render(card(false));
    expect(screen.getByText("Trigger")).not.toHaveAttribute("aria-describedby");

    rerender(card(true));
    expect(screen.getByText("Trigger")).toHaveAccessibleDescription("Card");

    rerender(card(false));
    expect(screen.getByText("Trigger")).not.toHaveAttribute("aria-describedby");
  });

  it("keeps the child's own description and the caller's id", () => {
    render(
      <>
        <p id="hint">Hint</p>
        <HoverCard open>
          <HoverCardTrigger asChild>
            <button type="button" aria-describedby="hint">Trigger</button>
          </HoverCardTrigger>
          <HoverCardContent id="card">Card</HoverCardContent>
        </HoverCard>
      </>,
    );
    expect(screen.getByRole("button")).toHaveAttribute("aria-describedby", "hint card");
    expect(screen.getByRole("button")).toHaveAccessibleDescription("Hint Card");
  });
});
