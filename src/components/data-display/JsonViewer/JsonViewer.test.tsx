import { StrictMode } from "react";
import { describe, it, expect, vi, beforeEach } from "vitest";
import { render, screen, fireEvent, waitFor } from "@testing-library/react";
import { JsonViewer } from "./JsonViewer";
import styles from "./json-viewer.module.scss";

vi.mock("react-i18next", async () => ({
  // useWimTranslation（内蔵 i18next フォールバック）が参照する API
  I18nContext: (await import("react")).createContext(null),
  getI18n: () => undefined,
  useTranslation: () => ({ t: (key: string) => key }),
}));

const writeText = vi.fn();

beforeEach(() => {
  writeText.mockClear();
  Object.defineProperty(navigator, "clipboard", {
    value: { writeText },
    configurable: true,
  });
});

describe("JsonViewer", () => {
  it("renders correctly", () => {
    render(<JsonViewer data={{ key: "value" }} />);
    // 題は見た目だけ大文字。名前は元の大小のまま（VisualUppercase）
    expect(screen.getByRole("group", { name: "JSON Viewer" })).toBeInTheDocument();
    expect(screen.getByText("key:")).toBeInTheDocument();
    expect(screen.getByText(/"value"/)).toBeInTheDocument();
  });

  it("renders primitive value types", () => {
    render(<JsonViewer data={{ s: "x", n: 5, b: true, z: null }} />);
    expect(screen.getByText('"x"')).toBeInTheDocument();
    expect(screen.getByText("5")).toBeInTheDocument();
    expect(screen.getByText("true")).toBeInTheDocument();
    expect(screen.getByText("null")).toBeInTheDocument();
  });

  it("collapses nodes beyond expandDepth and expands on click", () => {
    render(<JsonViewer data={{ a: { b: 1 } }} expandDepth={1} />);
    expect(screen.queryByText("b:")).not.toBeInTheDocument();
    fireEvent.click(screen.getByText("a:"));
    expect(screen.getByText("b:")).toBeInTheDocument();
    // 再クリックで折りたたみ
    fireEvent.click(screen.getByText("a:"));
    expect(screen.queryByText("b:")).not.toBeInTheDocument();
  });

  it("toggles a node with Enter and Space keys", () => {
    render(<JsonViewer data={{ a: { b: 1 } }} expandDepth={1} />);
    const header = screen.getByText("a:").closest(`.${styles.header}`)!;
    fireEvent.keyDown(header, { key: "Enter" });
    expect(screen.getByText("b:")).toBeInTheDocument();
    fireEvent.keyDown(header, { key: " " });
    expect(screen.queryByText("b:")).not.toBeInTheDocument();
  });

  it("shows item/key counts when expanded", () => {
    render(<JsonViewer data={{ list: [1, 2, 3] }} expandDepth={2} />);
    expect(screen.getByText("1 keys")).toBeInTheDocument();
    expect(screen.getByText("3 items")).toBeInTheDocument();
  });

  it("renders empty object without toggle affordance", () => {
    const { container } = render(<JsonViewer data={{}} />);
    const header = container.querySelector(`.${styles.header}`)!;
    expect(header).toHaveAttribute("tabindex", "-1");
    expect(header.className).not.toContain(styles.collapsible);
    fireEvent.click(header); // クラッシュしないこと
  });

  it("copies JSON to clipboard", () => {
    const data = { a: 1 };
    render(<JsonViewer data={data} />);
    fireEvent.click(screen.getByLabelText("Copy JSON"));
    expect(writeText).toHaveBeenCalledWith(JSON.stringify(data, null, 2));
  });

  it("hides toolbar and copy button when disabled", () => {
    const { rerender } = render(<JsonViewer data={{}} showToolbar={false} />);
    expect(screen.queryByText("JSON Viewer")).not.toBeInTheDocument();
    rerender(<JsonViewer data={{}} showCopy={false} />);
    expect(screen.queryByLabelText("Copy JSON")).not.toBeInTheDocument();
  });

  it("resets internal state when the data prop changes", () => {
    const { rerender } = render(<JsonViewer data={{ a: 1 }} />);
    expect(screen.getByText("a:")).toBeInTheDocument();
    rerender(<JsonViewer data={{ b: 2 }} />);
    expect(screen.queryByText("a:")).not.toBeInTheDocument();
    expect(screen.getByText("b:")).toBeInTheDocument();
  });

  describe("editable mode", () => {
    it("shows edit title", () => {
      render(<JsonViewer data={{}} editable />);
      expect(screen.getByRole("group", { name: "Edit JSON" })).toBeInTheDocument();
    });

    it("edits a string value via input and Enter", () => {
      const onChange = vi.fn();
      render(<JsonViewer data={{ name: "foo" }} editable onChange={onChange} />);
      fireEvent.click(screen.getByText('"foo"'));
      const input = screen.getByDisplayValue("foo");
      fireEvent.change(input, { target: { value: "bar" } });
      fireEvent.keyDown(input, { key: "Enter" });
      expect(onChange).toHaveBeenCalledWith({ name: "bar" });
      expect(screen.getByText('"bar"')).toBeInTheDocument();
    });

    it("opens the editor with keyboard (Enter / Space)", () => {
      render(<JsonViewer data={{ name: "foo" }} editable />);
      fireEvent.keyDown(screen.getByText('"foo"'), { key: "Enter" });
      expect(screen.getByDisplayValue("foo")).toBeInTheDocument();
      fireEvent.keyDown(screen.getByDisplayValue("foo"), { key: "Escape" });
      fireEvent.keyDown(screen.getByText('"foo"'), { key: " " });
      expect(screen.getByDisplayValue("foo")).toBeInTheDocument();
    });

    it("preserves number type when editing", () => {
      const onChange = vi.fn();
      render(<JsonViewer data={{ n: 5 }} editable onChange={onChange} />);
      fireEvent.click(screen.getByText("5"));
      const input = screen.getByDisplayValue("5");
      fireEvent.change(input, { target: { value: "10" } });
      fireEvent.blur(input);
      expect(onChange).toHaveBeenCalledWith({ n: 10 });
    });

    it("preserves boolean type when editing", () => {
      const onChange = vi.fn();
      render(<JsonViewer data={{ b: true }} editable onChange={onChange} />);
      fireEvent.click(screen.getByText("true"));
      const input = screen.getByDisplayValue("true");
      fireEvent.change(input, { target: { value: "false" } });
      fireEvent.blur(input);
      expect(onChange).toHaveBeenCalledWith({ b: false });
    });

    it("converts the literal 'null' to null", () => {
      const onChange = vi.fn();
      render(<JsonViewer data={{ s: "x" }} editable onChange={onChange} />);
      fireEvent.click(screen.getByText('"x"'));
      const input = screen.getByDisplayValue("x");
      fireEvent.change(input, { target: { value: "null" } });
      fireEvent.blur(input);
      expect(onChange).toHaveBeenCalledWith({ s: null });
    });

    it("cancels editing with Escape without saving", () => {
      const onChange = vi.fn();
      render(<JsonViewer data={{ s: "x" }} editable onChange={onChange} />);
      fireEvent.click(screen.getByText('"x"'));
      const input = screen.getByDisplayValue("x");
      fireEvent.change(input, { target: { value: "changed" } });
      fireEvent.keyDown(input, { key: "Escape" });
      expect(onChange).not.toHaveBeenCalled();
      expect(screen.getByText('"x"')).toBeInTheDocument();
    });

    it("edits a nested value inside an array", () => {
      const onChange = vi.fn();
      render(
        <JsonViewer data={{ list: ["a", "b"] }} editable expandDepth={2} onChange={onChange} />,
      );
      fireEvent.click(screen.getByText('"b"'));
      const input = screen.getByDisplayValue("b");
      fireEvent.change(input, { target: { value: "b2" } });
      fireEvent.blur(input);
      expect(onChange).toHaveBeenCalledWith({ list: ["a", "b2"] });
    });

    it("adds a key to an object", () => {
      const onChange = vi.fn();
      render(<JsonViewer data={{ a: 1 }} editable onChange={onChange} />);
      fireEvent.click(screen.getAllByTitle("Add item")[0]);
      expect(onChange).toHaveBeenCalledWith({ a: 1, new_key: "" });
      expect(screen.getByText("new_key:")).toBeInTheDocument();
    });

    it("appends an item to an array", () => {
      const onChange = vi.fn();
      render(<JsonViewer data={[1]} editable onChange={onChange} />);
      fireEvent.click(screen.getAllByTitle("Add item")[0]);
      expect(onChange).toHaveBeenCalledWith([1, ""]);
    });

    it("deletes a key from an object", () => {
      const onChange = vi.fn();
      render(<JsonViewer data={{ a: 1, b: 2 }} editable onChange={onChange} />);
      fireEvent.click(screen.getAllByTitle("Delete item")[0]);
      expect(onChange).toHaveBeenCalledWith({ b: 2 });
      expect(screen.queryByText("a:")).not.toBeInTheDocument();
    });

    // T392: 削除ボタンは自分の行ごと消える。フォーカスを置いたまま消えると、文書へ落ちていた。
    // 配列の途中の行は、直す前から残っていた（key が添字なので、同じ要素が次の値を映す）。
    // 1 本目は、直したあとも行き先が 1 つ先へずれないことの確認。落ちていたのは 2 本目の形。
    it("keeps focus on the delete button of the row that takes the place of the deleted one", async () => {
      render(<JsonViewer data={[1, 2, 3]} editable />);
      const first = screen.getAllByTitle("Delete item")[0];
      first.focus();
      fireEvent.click(first);

      await waitFor(() => expect(screen.getAllByTitle("Delete item")[0]).toHaveFocus());
      expect(screen.getAllByTitle("Delete item")).toHaveLength(2);
    });

    it("moves focus to the previous row when the last row is deleted, and to the parent's add button when none is left", async () => {
      render(<JsonViewer data={{ a: 1, b: 2 }} editable />);
      const last = screen.getAllByTitle("Delete item")[1];
      last.focus();
      fireEvent.click(last);
      await waitFor(() => expect(screen.getAllByTitle("Delete item")[0]).toHaveFocus());
      expect(screen.getAllByTitle("Delete item")).toHaveLength(1);

      fireEvent.click(screen.getAllByTitle("Delete item")[0]);
      await waitFor(() => expect(screen.getByTitle("Add item")).toHaveFocus());
    });

    it("deletes an item from an array", () => {
      const onChange = vi.fn();
      render(<JsonViewer data={[1, 2]} editable onChange={onChange} />);
      fireEvent.click(screen.getAllByTitle("Delete item")[0]);
      expect(onChange).toHaveBeenCalledWith([2]);
    });

    // T453: 以前はどの行でも「Delete item」で、読み上げではどの行を消すボタンか区別できなかった。
    // 配列の要素はキーを持たず、同じキーが要素ごとに繰り返されるので、パスで呼ぶ
    it("names each delete button after the path of its row", () => {
      render(<JsonViewer data={{ items: [{ id: 1 }, { id: 2 }] }} editable expandDepth={3} />);
      for (const name of ["Delete items", "Delete items[0]", "Delete items[0].id", "Delete items[1].id"]) {
        expect(screen.getByRole("button", { name })).toBeInTheDocument();
      }
    });

    it("deletes a nested key", () => {
      const onChange = vi.fn();
      render(<JsonViewer data={{ o: { x: 1 } }} editable expandDepth={2} onChange={onChange} />);
      // ネストの delete ボタンは後ろ側（x の行）
      const buttons = screen.getAllByTitle("Delete item");
      fireEvent.click(buttons[buttons.length - 1]);
      expect(onChange).toHaveBeenCalledWith({ o: {} });
    });

    // T460: 以前はどの階層も「Add item」で、読み上げでは区別できなかった
    it("names each add button after the place it adds to", () => {
      render(<JsonViewer data={{ items: [{ id: 1 }] }} editable expandDepth={3} />);
      for (const name of ["Add item", "Add item to items", "Add item to items[0]"]) {
        expect(screen.getByRole("button", { name })).toBeInTheDocument();
      }
    });
  });

  // T464: 以前は、配列の中の畳んだ行がどれも「{ ... }」で、開いているかどうかも伝わらなかった
  it("names each toggle after its place and exposes whether it is open", () => {
    render(<JsonViewer data={{ items: [{ id: 1 }, { id: 2 }], none: {} }} expandDepth={2} />);
    const first = screen.getByRole("button", { name: "items[0]: { ... }" });
    expect(screen.getByRole("button", { name: "items[1]: { ... }" })).toBeInTheDocument();
    expect(first).toHaveAttribute("aria-expanded", "false");
    fireEvent.click(first);
    expect(first).toHaveAttribute("aria-expanded", "true");
    expect(first).toHaveAccessibleName("items[0]: { 1 keys");
    expect(screen.getByRole("button", { name: "items: [ 2 items" })).toHaveAttribute("aria-expanded", "true");
    // 空の入れ物は開閉できないので、状態も付けない
    expect(screen.getByRole("button", { name: /^none: / })).not.toHaveAttribute("aria-expanded");
  });

  // 通知を state の更新関数の中で呼ぶと、StrictMode で 2 回届く
  it("calls onChange once per edit in StrictMode, with the edits kept", () => {
    const onChange = vi.fn();
    render(
      <StrictMode>
        <JsonViewer editable data={{ a: 1, b: 2, c: 3 }} onChange={onChange} />
      </StrictMode>,
    );
    const remove = () => screen.getAllByRole("button", { name: /delete/i })[0];
    fireEvent.click(remove());
    fireEvent.click(remove());
    expect(onChange.mock.calls).toEqual([[{ b: 2, c: 3 }], [{ c: 3 }]]);
  });

  describe("editing keeps the data intact", () => {
    const edit = (text: string, value: string, key = "Enter") => {
      fireEvent.click(screen.getByText(text));
      const input = screen.getByRole("textbox");
      fireEvent.change(input, { target: { value } });
      fireEvent.keyDown(input, { key });
    };

    it("starts from the current value after the data changes", () => {
      const { rerender } = render(<JsonViewer data={{ a: "old" }} editable />);
      rerender(<JsonViewer data={{ a: "new" }} editable />);
      fireEvent.click(screen.getByText('"new"'));
      expect(screen.getByRole("textbox")).toHaveValue("new");
    });

    it.each(["abc", "", " "])("ignores %j for a number", (value) => {
      const onChange = vi.fn();
      render(<JsonViewer data={{ a: 5 }} editable onChange={onChange} />);
      edit("5", value);
      expect(onChange).not.toHaveBeenCalled();
      expect(screen.getByText("5")).toBeInTheDocument();
    });

    it("does not turn an untouched string into null", () => {
      const onChange = vi.fn();
      render(<JsonViewer data={{ a: "null" }} editable onChange={onChange} />);
      edit('"null"', "null");
      expect(onChange).not.toHaveBeenCalled();
    });

    it.each(["Enter", "Escape"])("returns focus to the value on %s", (key) => {
      render(<JsonViewer data={{ a: 5 }} editable />);
      edit("5", "5", key);
      expect(screen.getByText("5")).toHaveFocus();
    });

    it("adds under a free name when new_key is taken", () => {
      const onChange = vi.fn();
      render(<JsonViewer data={{ new_key: "keep" }} editable onChange={onChange} />);
      fireEvent.click(screen.getAllByTitle("Add item")[0]);
      expect(onChange).toHaveBeenCalledWith({ new_key: "keep", new_key_2: "" });
    });
  });
});
