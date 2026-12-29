import { render, screen, fireEvent } from "@testing-library/react";
import { describe, it, expect, vi } from "vitest";
import { Chip } from "./Chip";

describe("Chip", () => {
  // T474: 型も通ること（以前は文字列しか渡せなかった）
  it("accepts an element as content", () => {
    render(<Chip content={<strong>Beta</strong>} />);
    expect(screen.getByText("Beta").tagName).toBe("STRONG");
  });

  it("renders children", () => {
    render(<Chip>Test Chip</Chip>);
    expect(screen.getByText("Test Chip")).toBeInTheDocument();
  });

  it("handles onClick", () => {
    const handleClick = vi.fn();
    render(<Chip onClick={handleClick}>Clickable</Chip>);

    fireEvent.click(screen.getByRole("button", { name: /Clickable/i }));
    expect(handleClick).toHaveBeenCalledTimes(1);
  });

  it("handles onDelete", () => {
    const handleDelete = vi.fn();
    render(<Chip onDelete={handleDelete}>Deletable</Chip>);

    const deleteButton = screen.getByRole("button", { name: /Delete/i });
    fireEvent.click(deleteButton);
    expect(handleDelete).toHaveBeenCalledTimes(1);
  });

  it("renders avatar", () => {
    render(<Chip avatar={<span>A</span>}>With Avatar</Chip>);
    expect(screen.getByText("A")).toBeInTheDocument();
  });

  it("can be disabled", () => {
    const handleClick = vi.fn();
    render(<Chip onClick={handleClick} disabled>Disabled</Chip>);
    expect(screen.getByRole("button", { name: "Disabled" })).toBeDisabled();

    fireEvent.click(screen.getByRole("button", { name: "Disabled" }));
    expect(handleClick).not.toHaveBeenCalled();
  });

  it("does not trigger onDelete on non-click events", () => {
    const handleDelete = vi.fn();
    render(<Chip onDelete={handleDelete}>Deletable</Chip>);
    const deleteButton = screen.getByRole("button", { name: /Delete/i });
    fireEvent.keyDown(deleteButton, { key: "Escape" });
    expect(handleDelete).not.toHaveBeenCalled();
  });

  // T99: 以前は Slottable が label span の内側にあり、asChild が必ず落ちていた。
  it("supports asChild", () => {
    render(
      <Chip asChild>
        <button type="button">slotted</button>
      </Chip>,
    );
    expect(screen.getByRole("button", { name: "slotted" })).toBeInTheDocument();
  });

  it("rejects asChild combined with onDelete", () => {
    expect(() =>
      render(
        <Chip asChild onDelete={() => {}}>
          <button type="button">x</button>
        </Chip>,
      ),
    ).toThrow(/asChild.*onDelete/);
  });

  // T250 ①。Chip は IndicatorBase を通らず自前で styles[intent] を引くので、
  // Badge / Tag が直っても Chip だけ取り残される形になりうる（実際 primary は
  // ここに独立して書かれていた）。
  it("defaults to the neutral intent, not primary", () => {
    const { container } = render(<Chip>filter</Chip>);
    expect(container.firstChild).toHaveClass("neutral");
    expect(container.firstChild).not.toHaveClass("primary");
  });

  // T453: 以前はどの Chip でも「Delete」で、並べると読み上げでは区別できなかった。
  it("names the delete button after a text chip, falls back to Delete, and keeps the override", () => {
    const { rerender } = render(<Chip onDelete={() => {}}>Design</Chip>);
    expect(screen.getByRole("button", { name: "Delete Design" })).toBeInTheDocument();
    rerender(<Chip onDelete={() => {}}><strong>Design</strong></Chip>);
    expect(screen.getByRole("button", { name: "Delete" })).toBeInTheDocument();
    rerender(<Chip onDelete={() => {}} deleteAriaLabel="Remove filter">Design</Chip>);
    expect(screen.getByRole("button", { name: "Remove filter" })).toBeInTheDocument();
  });

  // T462: 以前は、押せるチップの <button> の中に削除の <button> を描いていた
  it("keeps the action and the delete button as siblings when both are given", () => {
    const onClick = vi.fn();
    const onDelete = vi.fn();
    const ref = { current: null as HTMLElement | null };
    render(
      <Chip ref={ref} className="mine" data-testid="chip" aria-pressed onClick={onClick} onDelete={onDelete}>
        Design
      </Chip>,
    );
    const action = screen.getByRole("button", { name: "Design" });
    const del = screen.getByRole("button", { name: "Delete Design" });
    expect(document.querySelector("button button")).toBeNull();
    // 根の class・data-*・ref はチップ全体に、aria-* は押すボタンに付く
    expect(screen.getByTestId("chip")).toHaveClass("mine");
    expect(ref.current).toBe(screen.getByTestId("chip"));
    expect(action).toHaveAttribute("aria-pressed", "true");
    fireEvent.click(action);
    expect(onClick).toHaveBeenCalledTimes(1);
    fireEvent.click(del);
    expect(onDelete).toHaveBeenCalledTimes(1);
    expect(onClick).toHaveBeenCalledTimes(1);
  });

  it("looks disabled when aria-disabled is passed", () => {
    render(<Chip onClick={() => {}} aria-disabled>Design</Chip>);
    const chip = screen.getByRole("button", { name: "Design" });
    expect(chip).toHaveClass("disabled");
    expect(chip).not.toHaveClass("clickable");
    expect(chip).not.toBeDisabled();
  });
});
