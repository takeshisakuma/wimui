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
    expect(items[0]).toHaveAccessibleDescription("Use the up and down arrow keys to reorder");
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
    expect(item).toHaveAccessibleDescription("Note Use the up and down arrow keys to reorder");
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
});
