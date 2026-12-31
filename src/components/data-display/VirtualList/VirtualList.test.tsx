import { render, screen, fireEvent } from "@testing-library/react";
import { describe, it, expect, vi } from "vitest";
import { VirtualList } from "./VirtualList";
import styles from "./virtual-list.module.scss";

vi.mock("react-i18next", async () => ({
  // useWimTranslation（内蔵 i18next フォールバック）が参照する API
  I18nContext: (await import("react")).createContext(null),
  getI18n: () => undefined,
  useTranslation: () => ({
    t: (key: string) => key,
  }),
}));

const items = Array.from({ length: 100 }, (_, i) => `Item ${i + 1}`);

describe("VirtualList", () => {
  it("renders visible items", () => {
    render(
      <VirtualList
        items={items}
        itemHeight={40}
        height={200}
        renderItem={(item) => <span>{item}</span>}
      />,
    );
    expect(screen.getByText("Item 1")).toBeInTheDocument();
  });

  it("renders with role list", () => {
    render(
      <VirtualList
        items={items}
        itemHeight={40}
        height={200}
        renderItem={(item) => <span>{item}</span>}
      />,
    );
    expect(screen.getByRole("list")).toBeInTheDocument();
  });

  it("renders listitems", () => {
    render(
      <VirtualList
        items={items}
        itemHeight={40}
        height={200}
        renderItem={(item) => <span>{item}</span>}
      />,
    );
    const listItems = screen.getAllByRole("listitem");
    expect(listItems.length).toBeGreaterThan(0);
  });

  it("does not render all items at once", () => {
    render(
      <VirtualList
        items={items}
        itemHeight={40}
        height={200}
        renderItem={(item) => <span>{item}</span>}
      />,
    );
    // 100アイテム全てはDOMに存在しない（仮想化により）
    expect(screen.queryByText("Item 100")).not.toBeInTheDocument();
  });

  it("applies custom className", () => {
    const { container } = render(
      <VirtualList
        items={items}
        itemHeight={40}
        height={200}
        renderItem={(item) => <span>{item}</span>}
        className="custom-class"
      />,
    );
    expect(container.firstChild).toHaveClass(styles.root);
    expect(container.firstChild).toHaveClass("custom-class");
  });

  it("applies aria-setsize with total items length", () => {
    const { container } = render(
      <VirtualList
        items={items}
        itemHeight={40}
        height={200}
        renderItem={(item) => <span>{item}</span>}
      />,
    );
    expect(container.querySelector("[aria-setsize='100']")).toBeInTheDocument();
  });

  it("updates visible items on scroll", () => {
    const { container } = render(
      <VirtualList
        items={items}
        itemHeight={40}
        height={200}
        renderItem={(item) => <span>{item}</span>}
      />,
    );
    const list = container.firstChild!;
    fireEvent.scroll(list, { target: { scrollTop: 2000 } });
    // スクロール後は後半のアイテムが表示される
    expect(screen.queryByText("Item 1")).not.toBeInTheDocument();
  });

  it("renders empty list without error", () => {
    const { container } = render(
      <VirtualList
        items={[]}
        itemHeight={40}
        height={200}
        renderItem={(item) => <span>{item as string}</span>}
      />,
    );
    expect(container.firstChild).toHaveClass(styles.root);
  });

  it("keeps following the scroll when given a function ref", () => {
    const ref = vi.fn();
    const items = Array.from({ length: 100 }, (_, i) => `Row ${i}`);
    render(<VirtualList ref={ref} items={items} itemHeight={20} height={100} renderItem={(item) => item} />);
    const list = screen.getByRole("list");
    expect(ref).toHaveBeenCalledWith(list);
    list.scrollTop = 1000;
    fireEvent.scroll(list);
    expect(screen.getByText("Row 50")).toBeInTheDocument();
  });
});
