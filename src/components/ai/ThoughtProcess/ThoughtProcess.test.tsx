import { describe, it, expect } from "vitest";
import { render, screen, fireEvent } from "@testing-library/react";
import { ThoughtProcess, ThoughtStep } from "./ThoughtProcess";

describe("ThoughtStep", () => {
  it("renders child content", () => {
    render(
      <ThoughtProcess>
        <ThoughtStep isLast>Reasoning step A</ThoughtStep>
      </ThoughtProcess>,
    );
    expect(screen.getByText("Reasoning step A")).toBeInTheDocument();
  });

  it("renders an optional label above the content", () => {
    render(
      <ThoughtProcess>
        <ThoughtStep label="Step label" isLast>Content</ThoughtStep>
      </ThoughtProcess>,
    );
    expect(screen.getByText("Step label")).toBeInTheDocument();
  });

  it("marks the item as aria-busy when status is pending", () => {
    const { container } = render(
      <ThoughtProcess>
        <ThoughtStep status="pending" isLast>Loading…</ThoughtStep>
      </ThoughtProcess>,
    );
    expect(container.querySelector('[aria-busy="true"]')).not.toBeNull();
  });

  it("does not set aria-busy for completed status", () => {
    const { container } = render(
      <ThoughtProcess>
        <ThoughtStep status="completed" isLast>Done</ThoughtStep>
      </ThoughtProcess>,
    );
    expect(container.querySelector('[aria-busy]')).toBeNull();
  });

  it("does not set aria-busy for error status", () => {
    const { container } = render(
      <ThoughtProcess>
        <ThoughtStep status="error" isLast>Failed</ThoughtStep>
      </ThoughtProcess>,
    );
    expect(container.querySelector('[aria-busy]')).toBeNull();
  });
});

describe("ThoughtProcess", () => {
  const steps = (
    <>
      <ThoughtStep>First step</ThoughtStep>
      <ThoughtStep isLast>Second step</ThoughtStep>
    </>
  );

  // ── Rendering ─────────────────────────────────────────────────────────────

  it("renders the title", () => {
    render(<ThoughtProcess title="My Reasoning">{steps}</ThoughtProcess>);
    expect(screen.getByText("My Reasoning")).toBeInTheDocument();
  });

  it("renders all child steps", () => {
    render(<ThoughtProcess>{steps}</ThoughtProcess>);
    expect(screen.getByText("First step")).toBeInTheDocument();
    expect(screen.getByText("Second step")).toBeInTheDocument();
  });

  // ── Collapsible ───────────────────────────────────────────────────────────

  it("renders a toggle button when isCollapsible is true", () => {
    render(<ThoughtProcess isCollapsible>{steps}</ThoughtProcess>);
    expect(screen.getByRole("button")).toBeInTheDocument();
  });

  it("starts expanded by default", () => {
    render(<ThoughtProcess isCollapsible>{steps}</ThoughtProcess>);
    expect(screen.getByRole("button")).toHaveAttribute("aria-expanded", "true");
  });

  it("starts collapsed when defaultExpanded is false", () => {
    render(
      <ThoughtProcess isCollapsible defaultExpanded={false}>
        {steps}
      </ThoughtProcess>,
    );
    expect(screen.getByRole("button")).toHaveAttribute("aria-expanded", "false");
  });

  it("toggles aria-expanded when the header button is clicked", () => {
    render(<ThoughtProcess isCollapsible>{steps}</ThoughtProcess>);
    const btn = screen.getByRole("button");
    expect(btn).toHaveAttribute("aria-expanded", "true");
    fireEvent.click(btn);
    expect(btn).toHaveAttribute("aria-expanded", "false");
    fireEvent.click(btn);
    expect(btn).toHaveAttribute("aria-expanded", "true");
  });

  it("aria-controls on the button matches the id of the body wrapper", () => {
    render(<ThoughtProcess isCollapsible>{steps}</ThoughtProcess>);
    const btn = screen.getByRole("button");
    const controlsId = btn.getAttribute("aria-controls");
    expect(controlsId).toBeTruthy();
    expect(document.getElementById(controlsId!)).toBeInTheDocument();
  });

  // ── Non-collapsible ───────────────────────────────────────────────────────

  it("renders a heading instead of a button when isCollapsible is false", () => {
    render(<ThoughtProcess isCollapsible={false}>{steps}</ThoughtProcess>);
    expect(screen.queryByRole("button")).not.toBeInTheDocument();
    expect(screen.getByRole("heading", { level: 3 })).toBeInTheDocument();
  });

  // T333: 段はページ側の構造で決まるので、呼び出し元が決められる。
  it("titleLevel で見出しの段を変えられる", () => {
    render(
      <ThoughtProcess isCollapsible={false} titleLevel={4}>
        {steps}
      </ThoughtProcess>,
    );
    expect(screen.getByRole("heading", { level: 4 })).toBeInTheDocument();
    // 対照: 以前は、何を渡しても 3 だった
    expect(screen.queryByRole("heading", { level: 3 })).not.toBeInTheDocument();
  });

  it("isCollapsible のときは、titleLevel を渡しても題はボタンのまま", () => {
    render(
      <ThoughtProcess isCollapsible titleLevel={4}>
        {steps}
      </ThoughtProcess>,
    );
    expect(screen.getByRole("button")).toBeInTheDocument();
    expect(screen.queryByRole("heading")).not.toBeInTheDocument();
  });

  it("always shows body content when isCollapsible is false", () => {
    render(<ThoughtProcess isCollapsible={false}>{steps}</ThoughtProcess>);
    expect(screen.getByText("First step")).toBeVisible();
  });

  it("keeps the collapsed steps out of the tab order", () => {
    render(
      <ThoughtProcess defaultExpanded={false}>
        <ThoughtStep><a href="#log">log</a></ThoughtStep>
      </ThoughtProcess>,
    );
    expect(screen.getByText("log").closest("[inert]")).not.toBeNull();
    fireEvent.click(screen.getByRole("button"));
    expect(screen.getByText("log").closest("[inert]")).toBeNull();
  });

  it("shows the steps when it is not collapsible, whatever defaultExpanded says", () => {
    render(
      <ThoughtProcess isCollapsible={false} defaultExpanded={false}>
        <ThoughtStep>step</ThoughtStep>
      </ThoughtProcess>,
    );
    expect(screen.getByText("step").closest("[inert]")).toBeNull();
  });
});
