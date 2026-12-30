import { act, fireEvent, render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";
import { DataGrid } from "../data-display/DataGrid/DataGrid";
import { TreeView } from "../data-display/TreeView/TreeView";
import { ToggleGroup } from "../form/ToggleGroup/ToggleGroup";
import { Menu, MenuItem, SubMenu } from "../overlay/Menu/Menu";

vi.mock("react-i18next", () => ({
  useTranslation: () => ({ t: (key: string) => key, i18n: { language: "en" } }),
}));

/** 矢印で動く部品は、項目が減っても、Tab で入れる場所をちょうど 1 つ残す。 */
const stops = () => document.querySelectorAll('[tabindex="0"]').length;
const press = (key: string) => fireEvent.keyDown(document.activeElement as HTMLElement, { key });

describe("いまの項目が減っても、Tab で入れる", () => {
  const columns = [
    { key: "id", title: "ID" },
    { key: "name", title: "Name" },
  ];
  const rows = [1, 2, 3].map((id) => ({ id, name: `n${id}` }));
  const goToLastCell = () => {
    act(() => document.querySelector<HTMLElement>('[tabindex="0"]')?.focus());
    press("ArrowRight");
    for (let i = 0; i < 3; i++) press("ArrowDown");
    expect(document.activeElement).toHaveTextContent("n3");
  };

  it("DataGrid: 行が減る", () => {
    const { rerender } = render(<DataGrid columns={columns} data={rows} rowKey="id" aria-label="g" />);
    goToLastCell();
    rerender(<DataGrid columns={columns} data={rows.slice(0, 1)} rowKey="id" aria-label="g" />);
    expect(stops()).toBe(1);
    expect(document.querySelector('[tabindex="0"]')).toHaveTextContent("n1");
  });

  it("DataGrid: 列が減る・行が 0 になる", () => {
    const { rerender } = render(<DataGrid columns={columns} data={rows} rowKey="id" aria-label="g" />);
    goToLastCell();
    rerender(<DataGrid columns={columns.slice(0, 1)} data={rows} rowKey="id" aria-label="g" />);
    expect(stops()).toBe(1);
    rerender(<DataGrid columns={columns} data={[]} rowKey="id" aria-label="g" />);
    expect(stops()).toBe(1);
  });

  const option = (value: string, disabled = false) => ({ value, label: value, disabled });

  it("ToggleGroup: 項目が減る・無効になる", () => {
    const { rerender } = render(
      <ToggleGroup aria-label="t" selectionMode="multiple" options={[option("a"), option("b"), option("c")]} />,
    );
    act(() => screen.getByRole("button", { name: "a" }).focus());
    press("End");
    expect(screen.getByRole("button", { name: "c" })).toHaveFocus();
    rerender(<ToggleGroup aria-label="t" selectionMode="multiple" options={[option("a"), option("b")]} />);
    expect(screen.getByRole("button", { name: "a" })).toHaveAttribute("tabindex", "0");
    rerender(<ToggleGroup aria-label="t" selectionMode="multiple" options={[option("a", true), option("b")]} />);
    expect(stops()).toBe(1);
    expect(screen.getByRole("button", { name: "b" })).toHaveAttribute("tabindex", "0");
  });

  const items = (names: string[], disabled: string[] = []) =>
    names.map((name) => (
      <MenuItem key={name} disabled={disabled.includes(name)}>
        {name}
      </MenuItem>
    ));

  it("Menu: 項目が減る・先頭が無効", () => {
    const { rerender } = render(<Menu>{items(["a", "b", "c"])}</Menu>);
    act(() => screen.getByRole("menuitem", { name: "a" }).focus());
    press("End");
    rerender(<Menu>{items(["a", "b"])}</Menu>);
    expect(stops()).toBe(1);
    expect(screen.getByRole("menuitem", { name: "a" })).toHaveAttribute("tabindex", "0");
    rerender(<Menu>{items(["a", "b"], ["a"])}</Menu>);
    expect(screen.getByRole("menuitem", { name: "b" })).toHaveAttribute("tabindex", "0");
  });

  it("Menu: あとから増えた項目が、2 つ目の停止点にならない", () => {
    const { rerender } = render(<Menu>{items(["a", "b"])}</Menu>);
    rerender(<Menu>{items(["a", "b", "c"])}</Menu>);
    expect(stops()).toBe(1);
  });

  it("Menu: サブメニューを開いても、停止点は 1 つ", () => {
    render(
      <Menu>
        {items(["a"])}
        <SubMenu title="s" itemKey="s">
          {items(["x", "y"])}
        </SubMenu>
      </Menu>,
    );
    fireEvent.click(screen.getByRole("menuitem", { name: "s" }));
    expect(screen.getByRole("menuitem", { name: "x" })).toBeInTheDocument();
    expect(stops()).toBe(1);
  });

  const node = (value: string) => ({ value, label: value });

  it("TreeView（nodes）: 項目が減ると先頭から入り、戻れば元の項目から入る", async () => {
    const all = [node("a"), node("b"), node("c")];
    const { rerender } = render(<TreeView nodes={all} />);
    act(() => screen.getByRole("treeitem", { name: "a" }).focus());
    press("End");
    rerender(<TreeView nodes={all.slice(0, 2)} />);
    expect(stops()).toBe(1);
    await userEvent.tab();
    expect(screen.getByRole("treeitem", { name: "a" })).toHaveFocus();
  });

  it("TreeView（nodes）: 閉じた枝の中の項目が選択されていても入れる", async () => {
    render(<TreeView nodes={[{ ...node("p"), children: [node("c")] }]} defaultSelectedValues={["c"]} />);
    await userEvent.tab();
    expect(screen.getByRole("treeitem")).toHaveFocus();
  });

  it("TreeView（children）: 項目が減っても入れる", async () => {
    const tree = (values: string[]) => (
      <TreeView>
        {values.map((v) => (
          <TreeView.Item key={v} value={v} label={v} />
        ))}
      </TreeView>
    );
    const { rerender } = render(tree(["a", "b", "c"]));
    act(() => screen.getAllByRole("treeitem")[0].focus());
    press("End");
    rerender(tree(["a", "b"]));
    await act(async () => {});
    expect(stops()).toBe(1);
    await userEvent.tab();
    expect(screen.getAllByRole("treeitem")[0]).toHaveFocus();
  });
});
