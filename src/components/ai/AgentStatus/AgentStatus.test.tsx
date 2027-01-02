import { describe, it, expect, vi, afterEach } from "vitest";
import { render, screen, act } from "@testing-library/react";
import { AgentStatus } from "./AgentStatus";

vi.mock("react-i18next", async () => ({
  // useWimTranslation（内蔵 i18next フォールバック）が参照する API
  I18nContext: (await import("react")).createContext(null),
  getI18n: () => undefined,
  useTranslation: () => ({ t: (key: string) => key }),
}));

describe("AgentStatus", () => {
  afterEach(() => vi.useRealTimers());

  it("renders without crashing", () => {
    const { container } = render(<AgentStatus status="idle" />);
    expect(container.firstChild).toBeInTheDocument();
  });

  it("renders the localized label by default", () => {
    render(<AgentStatus status="thinking" />);
    expect(screen.getByText("Thinking…", { selector: ".label" })).toBeInTheDocument();
  });

  it("renders a custom message when provided", () => {
    render(<AgentStatus status="running" message="Building project…" />);
    expect(screen.getByText("Building project…", { selector: ".label" })).toBeInTheDocument();
  });

  it("keeps the label for screen readers only when showLabel is false", () => {
    const { container } = render(<AgentStatus status="done" showLabel={false} />);
    expect(screen.getByRole("status")).toHaveTextContent("Done");
    expect(container.querySelector(".label")).not.toBeInTheDocument();
  });

  // T501: 会話への追加と同時に告げると読まれなかった。見える文字はすぐ替え、同じ領域の文字は遅れて替える
  it.each([true, false])("rewrites the same live region a moment after the label changes (showLabel=%s)", (showLabel) => {
    vi.useFakeTimers();
    const { rerender, container } = render(<AgentStatus status="thinking" showLabel={showLabel} />);
    const region = screen.getByRole("status");
    expect(region).toHaveTextContent("Thinking…");
    rerender(<AgentStatus status="waiting" message="Review the diff" showLabel={showLabel} />);
    if (showLabel) expect(container.querySelector(".label")).toHaveTextContent("Review the diff");
    act(() => void vi.advanceTimersByTime(600));
    expect(region).toBeEmptyDOMElement();
    act(() => void vi.advanceTimersByTime(200));
    expect(screen.getByRole("status")).toBe(region);
    expect(region).toHaveTextContent("Review the diff");
  });

  it("announces only the last of several quick changes", () => {
    vi.useFakeTimers();
    const { rerender } = render(<AgentStatus status="idle" />);
    rerender(<AgentStatus status="thinking" />);
    act(() => void vi.advanceTimersByTime(300));
    rerender(<AgentStatus status="done" />);
    act(() => void vi.advanceTimersByTime(500));
    expect(screen.getByRole("status")).toBeEmptyDOMElement();
    act(() => void vi.advanceTimersByTime(300));
    expect(screen.getByRole("status")).toHaveTextContent("Done");
  });

  it("has role=status for live region", () => {
    render(<AgentStatus status="error" />);
    expect(screen.getByRole("status")).toBeInTheDocument();
  });

  it("renders Icon for waiting/done/error statuses", () => {
    const { rerender, container } = render(<AgentStatus status="done" />);
    expect(container.querySelector("svg")).toBeInTheDocument();

    rerender(<AgentStatus status="error" />);
    expect(container.querySelector("svg")).toBeInTheDocument();

    rerender(<AgentStatus status="waiting" />);
    expect(container.querySelector("svg")).toBeInTheDocument();
  });

  it("renders dot span for idle/thinking/running", () => {
    const { rerender, container } = render(<AgentStatus status="idle" />);
    expect(container.querySelector("svg")).not.toBeInTheDocument();

    rerender(<AgentStatus status="thinking" />);
    expect(container.querySelector("svg")).not.toBeInTheDocument();

    rerender(<AgentStatus status="running" />);
    expect(container.querySelector("svg")).not.toBeInTheDocument();
  });

  it("applies size class", () => {
    const { container } = render(<AgentStatus status="idle" size="lg" />);
    expect(container.firstChild).toHaveClass("lg");
  });
});
