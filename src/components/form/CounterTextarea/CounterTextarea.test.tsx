import { describe, it, expect, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import { CounterTextarea } from "./CounterTextarea";

vi.mock("react-i18next", async () => ({
  // useWimTranslation（内蔵 i18next フォールバック）が参照する API
  I18nContext: (await import("react")).createContext(null),
  getI18n: () => undefined,
  useTranslation: () => ({ t: (key: string) => key }),
}));

describe("CounterTextarea", () => {
  it("renders correctly", () => {
    render(<CounterTextarea defaultValue="Test content" />);
    expect(screen.getByDisplayValue("Test content")).toBeInTheDocument();
  });

  // エラー文の二重表示を避けて中の Textarea へ error を渡さないので、エラーの状態まで消えていた
  it("marks the field itself as invalid when it has an error", () => {
    render(<CounterTextarea label="Notes" error="Enter your notes" />);
    const field = screen.getByRole("textbox", { name: "Notes" });
    expect(field).toBeInvalid();
    expect(field).toHaveAccessibleDescription("Enter your notes");
    expect(field).toHaveClass("danger");
    expect(screen.getAllByText("Enter your notes")).toHaveLength(1);
  });

  it("keeps the given intent when there is no error", () => {
    const { rerender } = render(<CounterTextarea label="Notes" />);
    expect(screen.getByRole("textbox")).toHaveAttribute("aria-invalid", "false");
    rerender(<CounterTextarea label="Notes" intent="danger" />);
    expect(screen.getByRole("textbox")).toBeInvalid();
  });
});
