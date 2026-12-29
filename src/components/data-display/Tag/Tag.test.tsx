import { render, screen } from "@testing-library/react";
import { describe, it, expect, vi } from "vitest";
import { Tag } from "./Tag";
import styles from "./tag.module.scss";

vi.mock("react-i18next", async () => ({
  // useWimTranslation（内蔵 i18next フォールバック）が参照する API
  I18nContext: (await import("react")).createContext(null),
  getI18n: () => undefined,
  useTranslation: () => ({
    t: (key: string) => key,
  }),
}));

describe("Tag", () => {
  // T474: 型も通ること（以前は文字列しか渡せなかった）
  it("accepts an element as content", () => {
    render(<Tag content={<strong>Beta</strong>} />);
    expect(screen.getByText("Beta").tagName).toBe("STRONG");
  });

  it("renders children", () => {
    render(<Tag>New</Tag>);
    expect(screen.getByText("New")).toBeInTheDocument();
  });

  it("applies variant and status classes", () => {
    const { container } = render(
      <Tag variant="outline" intent="success">
        Success
      </Tag>,
    );
    expect(container.firstChild).toHaveClass(styles.outline);
    expect(container.firstChild).toHaveClass(styles.success);
  });

  it("renders with icon", () => {
    render(
      <Tag icon={<span data-testid="icon" />}>Icon</Tag>,
    );
    expect(screen.getByTestId("icon")).toBeInTheDocument();
  });

  // T99: 以前は children が配列になり Slottable が必ず落ちていた。
  it("supports asChild", () => {
    render(
      <Tag asChild>
        <button type="button">slotted</button>
      </Tag>,
    );
    expect(screen.getByRole("button", { name: "slotted" })).toBeInTheDocument();
  });

  it("rejects asChild combined with onDelete", () => {
    expect(() =>
      render(
        <Tag asChild onDelete={() => {}}>
          <button type="button">x</button>
        </Tag>,
      ),
    ).toThrow(/asChild.*onDelete/);
  });

  // T250 ①。クラス名を直書きする理由は Badge.test.tsx の同名テストに書いた。
  it("defaults to the neutral intent, not primary", () => {
    const { container } = render(<Tag>draft</Tag>);
    expect(container.firstChild).toHaveClass("neutral");
    expect(container.firstChild).not.toHaveClass("primary");
  });

  it("names the delete button after a text label, and falls back to Delete otherwise (T441)", () => {
    const { rerender } = render(<Tag onDelete={() => {}}>Design</Tag>);
    expect(screen.getByRole("button", { name: "Delete Design" })).toBeInTheDocument();
    rerender(<Tag onDelete={() => {}}><strong>Design</strong></Tag>);
    expect(screen.getByRole("button", { name: "Delete" })).toBeInTheDocument();
  });
});
