import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { TreeDiagram } from "../data-display/TreeDiagram/TreeDiagram";
import { TreeView } from "../data-display/TreeView/TreeView";
import { Stepper } from "../navigation/Stepper/Stepper";

vi.mock("react-i18next", () => ({
  useTranslation: () => ({ t: (key: string) => key, i18n: { language: "en" } }),
}));

const KEYS = ["ArrowLeft", "ArrowRight", "ArrowUp", "ArrowDown", "Home", "End", "Enter", " "];
/** 中の要素で押したとき、部品が `preventDefault` したキー */
const taken = (el: HTMLElement) => {
  el.focus();
  return KEYS.filter((key) => !fireEvent.keyDown(el, { key }));
};

describe("部品の中に置いた要素のキーを奪わない", () => {
  it("TreeView（nodes）の label の入力欄", () => {
    render(<TreeView nodes={[{ value: "a", label: <input aria-label="name" /> }, { value: "b", label: "b" }]} />);
    expect(taken(screen.getByLabelText("name"))).toEqual([]);
    expect(screen.getByLabelText("name")).toHaveFocus();
  });

  it("TreeView（children）の label の入力欄", () => {
    render(
      <TreeView>
        <TreeView.Item value="a" label={<input aria-label="name" />}>
          <TreeView.Item value="c" label="c" />
        </TreeView.Item>
        <TreeView.Item value="b" label="b" />
      </TreeView>,
    );
    expect(taken(screen.getByLabelText("name"))).toEqual([]);
    expect(screen.getByLabelText("name")).toHaveFocus();
  });

  it("TreeDiagram の renderNode の入力欄とボタン", () => {
    const onSelect = vi.fn();
    render(
      <TreeDiagram
        aria-label="t"
        nodes={[{ value: "a", label: "a", children: [{ value: "b", label: "b" }] }]}
        onSelect={onSelect}
        renderNode={(node) => (
          <>
            <input aria-label={`name-${node.value}`} />
            <button type="button">{`open-${node.value}`}</button>
          </>
        )}
      />,
    );
    expect(taken(screen.getByLabelText("name-a"))).toEqual([]);
    const button = screen.getByRole("button", { name: "open-a" });
    expect(fireEvent.keyDown(button, { key: "Enter" })).toBe(true);
    expect(fireEvent.keyDown(button, { key: " " })).toBe(true);
    expect(onSelect).not.toHaveBeenCalled();
    // ノードそのものでは、これまでどおり選べる
    fireEvent.keyDown(screen.getAllByRole("treeitem")[0], { key: "Enter" });
    expect(onSelect).toHaveBeenCalledExactlyOnceWith("a");
  });

  it("Stepper の description のリンク", () => {
    const onChange = vi.fn();
    render(
      <Stepper
        current={0}
        onChange={onChange}
        steps={[{ title: "a" }, { title: "b", description: <a href="#help">help</a> }]}
      />,
    );
    expect(taken(screen.getByRole("link", { name: "help" }))).toEqual([]);
    expect(onChange).not.toHaveBeenCalled();
    fireEvent.keyDown(screen.getAllByRole("tab")[1], { key: "Enter" });
    expect(onChange).toHaveBeenCalledExactlyOnceWith(1);
  });
});
