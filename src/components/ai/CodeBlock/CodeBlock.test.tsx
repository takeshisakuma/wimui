import { describe, it, expect, vi } from "vitest";
import { render, screen, fireEvent, waitFor } from "@testing-library/react";
import { CodeBlock } from "./CodeBlock";

vi.mock("react-i18next", async () => ({
  // useWimTranslation（内蔵 i18next フォールバック）が参照する API
  I18nContext: (await import("react")).createContext(null),
  getI18n: () => undefined,
  useTranslation: () => ({ t: (key: string) => key }),
}));

const sampleCode = `function hello() {\n  console.log("Hello!");\n}`;

describe("CodeBlock", () => {
  it("renders code content", () => {
    render(<CodeBlock code={sampleCode} />);
    expect(screen.getByText(/function hello/)).toBeInTheDocument();
  });

  it("renders language label", () => {
    render(<CodeBlock code={sampleCode} language="tsx" />);
    expect(screen.getByText("tsx")).toBeInTheDocument();
  });

  it("renders filename over language label", () => {
    render(<CodeBlock code={sampleCode} language="tsx" filename="App.tsx" />);
    expect(screen.getByText("App.tsx")).toBeInTheDocument();
    expect(screen.queryByText("tsx")).not.toBeInTheDocument();
  });

  // T504: ファイル名に小文字化を当てていて、`dueDate.ts` が `duedate.ts` と見えていた
  it("does not lowercase a filename, only a language name", () => {
    const { rerender } = render(<CodeBlock code={sampleCode} filename="dueDate.ts" language="ts" />);
    expect(screen.getByText("dueDate.ts")).not.toHaveClass("language");
    rerender(<CodeBlock code={sampleCode} language="TypeScript" />);
    expect(screen.getByText("TypeScript")).toHaveClass("language");
  });

  it("shows copy button by default", () => {
    render(<CodeBlock code={sampleCode} />);
    expect(screen.getByLabelText("Copy code")).toBeInTheDocument();
  });

  it("hides copy button when showCopy is false", () => {
    render(<CodeBlock code={sampleCode} showCopy={false} />);
    expect(screen.queryByLabelText("Copy code")).not.toBeInTheDocument();
  });

  it("renders line numbers when showLineNumbers is true", () => {
    render(<CodeBlock code={"line1\nline2\nline3"} showLineNumbers showCopy={false} />);
    // aria-hidden line numbers are excluded from accessible queries; use hidden: true
    expect(screen.getByText("1")).toBeInTheDocument();
    expect(screen.getByText("3")).toBeInTheDocument();
  });

  it("renders expand/collapse button when maxLines is exceeded", () => {
    const longCode = Array.from({ length: 20 }, (_, i) => `line ${i + 1}`).join("\n");
    render(<CodeBlock code={longCode} maxLines={5} />);
    expect(screen.getByLabelText("Expand")).toBeInTheDocument();
  });

  it("does not render expand button when lines are within maxLines", () => {
    render(<CodeBlock code="short\ncode" maxLines={10} />);
    expect(screen.queryByLabelText("Expand")).not.toBeInTheDocument();
  });

  it("calls clipboard API on copy click", async () => {
    const writeText = vi.fn().mockResolvedValue(undefined);
    Object.defineProperty(navigator, "clipboard", {
      value: { writeText },
      writable: true,
    });
    render(<CodeBlock code={sampleCode} />);
    fireEvent.click(screen.getByLabelText("Copy code"));
    await waitFor(() => expect(writeText).toHaveBeenCalledWith(sampleCode));
  });

  it("offers the expand toggle even without a header label or copy button", () => {
    render(<CodeBlock code={"a\nb\nc"} maxLines={1} showCopy={false} />);
    expect(screen.getByRole("button")).toHaveAttribute("aria-expanded", "false");
  });
});
