import { describe, it, expect, vi, afterEach } from "vitest";
import { act, render, screen } from "@testing-library/react";
import { Autosave } from "./Autosave";
import { getWimFormatLocale, setWimLocale } from "@/i18n/instance";

const initialLocale = getWimFormatLocale();
afterEach(() => act(() => setWimLocale(initialLocale)));

vi.mock("react-i18next", async () => ({
  // useWimTranslation（内蔵 i18next フォールバック）が参照する API
  I18nContext: (await import("react")).createContext(null),
  getI18n: () => undefined,
  useTranslation: () => ({ t: (key: string, params?: Record<string, unknown>) => {
    if (params) return `${key}:${JSON.stringify(params)}`;
    return key;
  }}),
}));

describe("Autosave", () => {
  it("renders nothing when idle", () => {
    const { container } = render(<Autosave status="idle" />);
    expect(container).toBeEmptyDOMElement();
  });

  it("renders saving state", () => {
    render(<Autosave status="saving" />);
    expect(screen.getByText("Saving...")).toBeInTheDocument();
  });

  it("renders saved state", () => {
    render(<Autosave status="saved" />);
    expect(screen.getByText("Saved")).toBeInTheDocument();
  });

  it("renders saved state with time", () => {
    const date = new Date("2024-01-01T12:30:00");
    render(<Autosave status="saved" savedAt={date} />);
    expect(screen.getByText(/Saved at/)).toBeInTheDocument();
  });

  // T481: ブラウザの言語ではなく、WIM の表示言語で書く
  it("writes the time in the display language, and follows it when it changes", () => {
    render(<Autosave status="saved" savedAt={new Date(2024, 0, 1, 18, 5)} />);
    expect(screen.getByRole("status")).toHaveTextContent(/06:05\sPM/);
    act(() => setWimLocale("ja"));
    expect(screen.getByRole("status")).toHaveTextContent("18:05");
    act(() => setWimLocale("en-GB"));
    expect(screen.getByRole("status")).toHaveTextContent("18:05");
  });

  it("renders error state with default message", () => {
    render(<Autosave status="error" />);
    expect(screen.getByText("Failed to save")).toBeInTheDocument();
  });

  it("renders error state with custom message", () => {
    render(<Autosave status="error" errorMessage="Network error" />);
    expect(screen.getByText("Network error")).toBeInTheDocument();
  });

  it("has role status and aria-live", () => {
    render(<Autosave status="saving" />);
    const el = screen.getByRole("status");
    expect(el).toHaveAttribute("aria-live", "polite");
  });
});
