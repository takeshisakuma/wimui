import { describe, it, expect, vi } from "vitest";
import { render, screen, fireEvent } from "@testing-library/react";
import { PromptInput } from "./PromptInput";

vi.mock("react-i18next", async () => ({
  // useWimTranslation（内蔵 i18next フォールバック）が参照する API
  I18nContext: (await import("react")).createContext(null),
  getI18n: () => undefined,
  useTranslation: () => ({ t: (key: string) => key }),
}));

vi.mock("@/icon", () => ({
  SendIcon: () => <svg data-testid="send-icon" />,
  PaperclipIcon: () => <svg data-testid="paperclip-icon" />,
}));

describe("PromptInput", () => {
  it("renders a textarea", () => {
    render(<PromptInput />);
    expect(screen.getByRole("textbox")).toBeInTheDocument();
  });

  it("calls onSubmit when the send button is clicked", () => {
    const onSubmit = vi.fn();
    render(<PromptInput defaultValue="Hello" onSubmit={onSubmit} />);
    fireEvent.click(screen.getByLabelText("Send"));
    expect(onSubmit).toHaveBeenCalledWith("Hello");
  });

  it("calls onSubmit on Enter key", () => {
    const onSubmit = vi.fn();
    render(<PromptInput defaultValue="Hello" onSubmit={onSubmit} />);
    fireEvent.keyDown(screen.getByRole("textbox"), { key: "Enter", shiftKey: false });
    expect(onSubmit).toHaveBeenCalledWith("Hello");
  });

  it("does not submit on Shift+Enter", () => {
    const onSubmit = vi.fn();
    render(<PromptInput defaultValue="Hello" onSubmit={onSubmit} />);
    fireEvent.keyDown(screen.getByRole("textbox"), { key: "Enter", shiftKey: true });
    expect(onSubmit).not.toHaveBeenCalled();
  });

  // T452: 押せないことは aria-disabled で伝える。disabled 属性だと、送った直後にフォーカスが落ちる
  it("marks the send button as unavailable when input is empty", () => {
    const onSubmit = vi.fn();
    render(<PromptInput defaultValue="" onSubmit={onSubmit} />);
    const send = screen.getByLabelText("Send");
    expect(send).not.toBeDisabled();
    expect(send).toHaveAttribute("aria-disabled", "true");
    fireEvent.click(send);
    expect(onSubmit).not.toHaveBeenCalled();
  });

  it("keeps the text box focusable but read-only while loading", () => {
    const onSubmit = vi.fn();
    render(<PromptInput defaultValue="hello" loading showAttach onSubmit={onSubmit} />);
    const box = screen.getByRole("textbox");
    expect(box).not.toBeDisabled();
    expect(box).toHaveAttribute("readonly");
    expect(screen.getByLabelText("Send")).toHaveAttribute("aria-disabled", "true");
    expect(screen.getByLabelText("Attach file")).toHaveAttribute("aria-disabled", "true");
    fireEvent.keyDown(box, { key: "Enter" });
    fireEvent.click(screen.getByLabelText("Send"));
    expect(onSubmit).not.toHaveBeenCalled();
  });

  it("shows char count when maxLength is set", () => {
    render(<PromptInput defaultValue="Hi" maxLength={100} />);
    // FieldCharacterCount renders count, separator, and max in separate spans,
    // so we match by the container's combined text content.
    const counter = screen.getByText((_, element) =>
      element?.textContent?.replace(/\s+/g, " ").trim() === "2 / 100"
    );
    expect(counter).toBeInTheDocument();
  });

  it("shows attachment button when showAttach is true", () => {
    render(<PromptInput showAttach />);
    expect(screen.getByLabelText("Attach file")).toBeInTheDocument();
  });

  it("disables all interactions when disabled", () => {
    render(<PromptInput disabled defaultValue="test" />);
    expect(screen.getByRole("textbox")).toBeDisabled();
  });
});
