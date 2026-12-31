import { describe, it, expect, vi } from "vitest";
import { render } from "@testing-library/react";
import { MarkdownRenderer } from "./MarkdownRenderer";

// test-setup.ts の差し替えは描画ごとに新しい `t` を返すので、本物のフック（`t` は安定）で確かめる
vi.unmock("@/i18n/useWimTranslation");

describe("MarkdownRenderer: re-rendering", () => {
  it("keeps the content mounted when the parent re-renders", () => {
    const md = "```js\nlet a\n```";
    const { container, rerender } = render(<MarkdownRenderer content={md} />);
    const before = container.querySelector(".wim-code-block");
    rerender(<MarkdownRenderer content={md} className="x" />);
    expect(container.querySelector(".wim-code-block")).toBe(before);
    expect(before).not.toBeNull();
  });

  it("keeps an earlier code block mounted while more text is appended", () => {
    const md = "```js\nlet a\n```\n\nnext";
    const { container, rerender } = render(<MarkdownRenderer content={md} />);
    const before = container.querySelector(".wim-code-block");
    rerender(<MarkdownRenderer content={`${md} words`} />);
    expect(container.querySelector(".wim-code-block")).toBe(before);
  });
});
