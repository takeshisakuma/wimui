import { useState } from "react";
import { describe, it, expect, vi, afterEach } from "vitest";
import { act, render, screen, fireEvent } from "@testing-library/react";
import { SortableList } from "./SortableList";

vi.mock("react-i18next", async () => ({
  // useWimTranslation（内蔵 i18next フォールバック）が参照する API
  I18nContext: (await import("react")).createContext(null),
  getI18n: () => undefined,
  useTranslation: () => ({ t: (key: string) => key }),
}));

const Reorderable = ({ accept = true }: { accept?: boolean }) => {
  const [items, setItems] = useState(["Draft", "Review", "Publish"]);
  return (
    <SortableList
      onSortEnd={(from, to) => {
        if (!accept) return;
        const next = [...items];
        const [moved] = next.splice(from, 1);
        next.splice(to, 0, moved);
        setItems(next);
      }}
    >
      {items.map((item, index) => (
        <SortableList.Item key={item} index={index}>
          <SortableList.DragHandle />
          {item}
        </SortableList.Item>
      ))}
    </SortableList>
  );
};

describe("SortableList", () => {
  afterEach(() => {
    vi.useRealTimers();
  });

  it("names each item by its content, with the reorder hint as its description", () => {
    render(<Reorderable />);
    const items = screen.getAllByRole("listitem");
    expect(items[0]).toHaveAccessibleName("Draft");
    expect(items[1]).toHaveAccessibleName("Review");
    expect(items[0]).toHaveAccessibleDescription("Use the up and down arrow keys or the Move button to reorder");
  });

  it("keeps the consumer's id, aria-label and aria-describedby", () => {
    render(
      <>
        <span id="note">Note</span>
        <SortableList>
          <SortableList.Item index={0} id="mine" aria-label="Custom" aria-describedby="note">
            Item 1
          </SortableList.Item>
        </SortableList>
      </>
    );
    const item = screen.getByRole("listitem");
    expect(item).toHaveAttribute("id", "mine");
    expect(item).toHaveAccessibleName("Custom");
    expect(item).toHaveAccessibleDescription("Note Use the up and down arrow keys or the Move button to reorder");
  });

  it("gives no reorder hint when disabled", () => {
    render(
      <SortableList disabled>
        <SortableList.Item index={0}>Item 1</SortableList.Item>
      </SortableList>
    );
    expect(screen.getByRole("listitem")).not.toHaveAttribute("aria-describedby");
  });

  it("announces a keyboard move after focus has settled", () => {
    vi.useFakeTimers();
    render(<Reorderable />);
    const status = screen.getByRole("status");
    fireEvent.keyDown(screen.getByRole("listitem", { name: "Draft" }), { key: "ArrowDown" });
    expect(screen.getAllByRole("listitem")[1]).toHaveAccessibleName("Draft");
    expect(status).toBeEmptyDOMElement();
    act(() => vi.advanceTimersByTime(700));
    expect(status).toHaveTextContent("Moved to position 2");
  });

  it("moves an item with the Move button, keeps focus on it, and announces the move", () => {
    vi.useFakeTimers();
    render(<Reorderable />);
    const move = screen.getByRole("button", { name: "Move Draft" });
    fireEvent.click(move);
    expect(screen.getByRole("button", { name: "Move up" })).toBeDisabled();
    // 開いていても、項目の名前に一覧の文字は混ざらない
    expect(screen.getByRole("listitem", { name: "Draft" })).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: "Move down" }));
    expect(screen.getByRole("listitem", { name: "Draft" }).previousElementSibling).toHaveAccessibleName("Review");
    expect(move).toHaveFocus();
    expect(move).toHaveAttribute("aria-expanded", "false");
    act(() => vi.advanceTimersByTime(700));
    expect(screen.getByRole("status")).toHaveTextContent("Moved to position 2");
  });

  it("cannot move the last item down, also after the list gets longer or shorter", () => {
    const list = (names: string[]) => (
      <SortableList>
        {names.map((name, index) => (
          <SortableList.Item key={name} index={index}>
            {name}
          </SortableList.Item>
        ))}
      </SortableList>
    );
    const downIsDisabled = (name: string) => {
      const move = screen.getByRole("button", { name: `Move ${name}` });
      fireEvent.click(move);
      const disabled = (screen.getByRole("button", { name: "Move down" }) as HTMLButtonElement).disabled;
      fireEvent.click(move);
      return disabled;
    };
    const { rerender } = render(list(["A", "B"]));
    expect(downIsDisabled("A")).toBe(false);
    expect(downIsDisabled("B")).toBe(true);
    rerender(list(["A", "B", "C"]));
    expect(downIsDisabled("B")).toBe(false);
    rerender(list(["A"]));
    expect(downIsDisabled("A")).toBe(true);
  });

  it("offers no Move button on a disabled item", () => {
    render(
      <SortableList>
        <SortableList.Item index={0} disabled>
          Locked
        </SortableList.Item>
        <SortableList.Item index={1}>Free</SortableList.Item>
      </SortableList>
    );
    expect(screen.getAllByRole("button")).toEqual([screen.getByRole("button", { name: "Move Free" })]);
  });

  it("names the Move button after the consumer's aria-label", () => {
    render(
      <SortableList>
        <SortableList.Item index={0} aria-label="Custom">
          Item 1
        </SortableList.Item>
      </SortableList>
    );
    expect(screen.getByRole("button", { name: "Move Custom" })).toBeInTheDocument();
  });

  it("leaves arrow keys to the controls inside an item", () => {
    const onSortEnd = vi.fn();
    render(
      <SortableList onSortEnd={onSortEnd}>
        <SortableList.Item index={0}>
          <input aria-label="Memo" />
        </SortableList.Item>
        <SortableList.Item index={1}>Item 2</SortableList.Item>
      </SortableList>
    );
    expect(fireEvent.keyDown(screen.getByRole("textbox"), { key: "ArrowDown" })).toBe(true);
    expect(onSortEnd).not.toHaveBeenCalled();
  });

  it("works with asChild", () => {
    render(
      <SortableList>
        <SortableList.Item index={0} asChild>
          <li data-testid="own">Own element</li>
        </SortableList.Item>
      </SortableList>
    );
    expect(screen.getAllByRole("listitem")).toEqual([screen.getByTestId("own")]);
    expect(screen.getByTestId("own")).toHaveAccessibleName("Own element");
    expect(screen.getByRole("button", { name: "Move Own element" })).toBeInTheDocument();
  });

  it("announces a drop", () => {
    vi.useFakeTimers();
    render(<Reorderable />);
    const dataTransfer = { setDragImage: vi.fn(), effectAllowed: "" };
    fireEvent.dragStart(screen.getByRole("listitem", { name: "Draft" }), { dataTransfer });
    fireEvent.drop(screen.getByRole("listitem", { name: "Publish" }), { dataTransfer });
    expect(screen.getAllByRole("listitem")[2]).toHaveAccessibleName("Draft");
    act(() => vi.advanceTimersByTime(700));
    expect(screen.getByRole("status")).toHaveTextContent("Moved to position 3");
  });

  it.each([
    ["the last item cannot move further down", true, "Publish"],
    ["the consumer does not reorder", false, "Draft"],
  ])("announces nothing when %s", (_, accept, name) => {
    vi.useFakeTimers();
    render(<Reorderable accept={accept} />);
    fireEvent.keyDown(screen.getByRole("listitem", { name }), { key: "ArrowDown" });
    act(() => vi.advanceTimersByTime(2000));
    expect(screen.getByRole("status")).toBeEmptyDOMElement();
  });

  it("renders items correctly", () => {
    render(
      <SortableList>
        <SortableList.Item index={0}>Item 1</SortableList.Item>
        <SortableList.Item index={1}>Item 2</SortableList.Item>
      </SortableList>
    );
    expect(screen.getByText("Item 1")).toBeInTheDocument();
    expect(screen.getByText("Item 2")).toBeInTheDocument();
  });

  it("calls onSortEnd when reordered via keyboard", () => {
    const onSortEnd = vi.fn();
    render(
      <SortableList onSortEnd={onSortEnd}>
        <SortableList.Item index={0}>Item 1</SortableList.Item>
        <SortableList.Item index={1}>Item 2</SortableList.Item>
      </SortableList>
    );

    const firstItem = screen.getByText("Item 1").closest("li");
    if (firstItem) {
      fireEvent.keyDown(firstItem, { key: "ArrowDown" });
      expect(onSortEnd).toHaveBeenCalledWith(0, 1);
    }
  });

  it("supports drag handle", () => {
    render(
      <SortableList>
        <SortableList.Item index={0}>
          <SortableList.DragHandle data-testid="handle" />
          Item 1
        </SortableList.Item>
      </SortableList>
    );
    expect(screen.getByTestId("handle")).toBeInTheDocument();
  });

  it("disables dragging when disabled prop is true", () => {
    render(
      <SortableList disabled>
        <SortableList.Item index={0}>Item 1</SortableList.Item>
      </SortableList>
    );
    const item = screen.getByText("Item 1").closest("li");
    expect(item).toHaveAttribute("draggable", "false");
  });

  it("does not report a move past the last item, or onto a disabled item", () => {
    const onSortEnd = vi.fn();
    render(
      <SortableList onSortEnd={onSortEnd}>
        <SortableList.Item index={0}>One</SortableList.Item>
        <SortableList.Item index={1} disabled>Two</SortableList.Item>
        <SortableList.Item index={2}>Three</SortableList.Item>
      </SortableList>,
    );
    const items = screen.getAllByRole("listitem");
    fireEvent.keyDown(items[2], { key: "ArrowDown" });
    fireEvent.dragStart(items[0], { dataTransfer: { setDragImage: vi.fn() } });
    fireEvent.drop(items[1]);
    expect(onSortEnd).not.toHaveBeenCalled();
  });
});
