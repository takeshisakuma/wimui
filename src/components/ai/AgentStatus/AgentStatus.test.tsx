import { describe, it, expect, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import { AgentStatus } from "./AgentStatus";

vi.mock("react-i18next", async () => ({
  // useWimTranslation（内蔵 i18next フォールバック）が参照する API
  I18nContext: (await import("react")).createContext(null),
  getI18n: () => undefined,
  useTranslation: () => ({ t: (key: string) => key }),
}));

describe("AgentStatus", () => {
  it("renders without crashing", () => {
    const { container } = render(<AgentStatus status="idle" />);
    expect(container.firstChild).toBeInTheDocument();
  });

  it("renders the localized label by default", () => {
    render(<AgentStatus status="thinking" />);
    expect(screen.getByText("Thinking…")).toBeInTheDocument();
  });

  it("renders a custom message when provided", () => {
    render(<AgentStatus status="running" message="Building project…" />);
    expect(screen.getByText("Building project…")).toBeInTheDocument();
  });

  it("keeps the label for screen readers only when showLabel is false", () => {
    const { container } = render(<AgentStatus status="done" showLabel={false} />);
    expect(screen.getByRole("status")).toHaveTextContent("Done");
    expect(container.querySelector(".label")).not.toBeInTheDocument();
  });

  // 告げられるのは、領域の中の、隠されていない文字が変わったとき（T501）
  it.each([true, false])("changes readable text inside the same live region (showLabel=%s)", (showLabel) => {
    const { rerender } = render(<AgentStatus status="thinking" showLabel={showLabel} />);
    const region = screen.getByRole("status");
    rerender(<AgentStatus status="waiting" message="Review the diff" showLabel={showLabel} />);
    expect(screen.getByRole("status")).toBe(region);
    expect(region).toHaveTextContent("Review the diff");
    expect(screen.getByText("Review the diff").closest('[aria-hidden="true"]')).toBeNull();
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
