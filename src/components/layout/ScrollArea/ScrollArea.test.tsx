import { render, screen } from "@testing-library/react";
import { describe, it, expect, vi } from "vitest";
import { ScrollArea } from "./ScrollArea";

// Mock i18next
vi.mock("react-i18next", async () => ({
  // useWimTranslation（内蔵 i18next フォールバック）が参照する API
  I18nContext: (await import("react")).createContext(null),
  getI18n: () => undefined,
  useTranslation: () => ({
    t: (key: string) => key,
  }),
}));

describe("ScrollArea", () => {
  it("renders text and content", () => {
    render(<ScrollArea text="Scrolling Content" />);
    expect(screen.getByText("Scrolling Content")).toBeInTheDocument();
  });

  it("applies maxHeight style", () => {
    render(<ScrollArea maxHeight="100px">Content</ScrollArea>);
    const element = screen.getByText("Content");
    expect(element.style.maxHeight).toBe("100px");
  });

  it("applies overflow styles based on scrollAxis", () => {
    const { rerender } = render(
      <ScrollArea scrollAxis="x">Content</ScrollArea>,
    );
    let element = screen.getByText("Content");
    expect(element.style.overflowX).toBe("auto");
    expect(element.style.overflowY).toBe("hidden");

    rerender(<ScrollArea scrollAxis="y">Content</ScrollArea>);
    expect(element.style.overflowX).toBe("hidden");
    expect(element.style.overflowY).toBe("auto");

    rerender(<ScrollArea scrollAxis="both">Content</ScrollArea>);
    expect(element.style.overflowX).toBe("auto");
    expect(element.style.overflowY).toBe("auto");
  });

  // 役割も名前も無いと、中身の文がまるごと名前の代わりに読まれる（T499）
  it("is a group with a default name that the caller can replace", () => {
    const { rerender } = render(<ScrollArea>Content</ScrollArea>);
    expect(screen.getByRole("group")).toHaveAttribute("aria-label", "Scrollable area");

    rerender(<ScrollArea aria-label="Terms of use">Content</ScrollArea>);
    expect(screen.getByRole("group", { name: "Terms of use" })).toBeInTheDocument();

    rerender(<ScrollArea aria-labelledby="heading">Content</ScrollArea>);
    expect(screen.getByRole("group")).not.toHaveAttribute("aria-label");
  });
});
