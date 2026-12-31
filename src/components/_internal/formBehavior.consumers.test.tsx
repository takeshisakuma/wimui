// フォームの部品の通読（2026-12-31）で見つけた不具合の回帰。部品をまたぐ同じ形が多いので、1 か所に並べる。
import React from "react";
import { describe, it, expect, vi } from "vitest";
import { act, createEvent, fireEvent, render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import * as Form from "../../form";
import { Label } from "../typography/Label/Label";
import { RichTextEditor } from "../form/RichTextEditor/RichTextEditor";
import { trimFloat } from "../../utilities/slider-utils";

const abc = [
  { label: "Alpha", value: "a" },
  { label: "Beta", value: "b" },
  { label: "Gamma", value: "c" },
];
const reset = (container: HTMLElement) => act(async () => container.querySelector("form")!.reset());

describe("form reset also resets the value the component holds", () => {
  it("CheckboxGroup notices the first change after a reset", async () => {
    const onChange = vi.fn();
    const { container } = render(<form><Form.CheckboxGroup options={abc} defaultValue={["a"]} onChange={onChange} /></form>);
    fireEvent.click(screen.getByRole("checkbox", { name: "Beta" }));
    await reset(container);
    fireEvent.click(screen.getByRole("checkbox", { name: "Beta" }));
    // 前は、古い値のまま変化なしと見なされ、onChange が呼ばれなかった
    expect(onChange).toHaveBeenCalledTimes(2);
    expect(onChange).toHaveBeenLastCalledWith(["a", "b"]);
  });

  it("SwitchGroup", async () => {
    const onChange = vi.fn();
    const { container } = render(<form><Form.SwitchGroup options={abc} onChange={onChange} /></form>);
    fireEvent.click(screen.getByRole("switch", { name: "Beta" }));
    await reset(container);
    fireEvent.click(screen.getByRole("switch", { name: "Alpha" }));
    expect(onChange).toHaveBeenLastCalledWith(["a"]);
  });

  it("RadioGroup keeps the default after a re-render", async () => {
    const el = (dir: "vertical" | "horizontal") => <form><Form.RadioGroup name="f" options={abc} defaultValue="a" direction={dir} /></form>;
    const { container, rerender } = render(el("vertical"));
    fireEvent.click(screen.getByRole("radio", { name: "Beta" }));
    await reset(container);
    rerender(el("horizontal"));
    expect(screen.getByRole("radio", { name: "Alpha" })).toBeChecked();
  });

  it("CounterTextarea counts again", async () => {
    const { container } = render(<form><Form.CounterTextarea aria-label="t" defaultValue="abc" maxLength={10} /></form>);
    fireEvent.change(screen.getByRole("textbox"), { target: { value: "abcdefg" } });
    expect(container.querySelector("form")!.textContent).toContain("7");
    await reset(container);
    expect(container.querySelector("form")!.textContent).toContain("3");
    expect(container.querySelector("form")!.textContent).not.toContain("7");
  });
});

describe("RadioGroup / CheckboxGroup: ids and names", () => {
  it("connects the radios of a group that has no name", () => {
    render(<><Form.RadioGroup options={abc} /><Form.RadioGroup options={abc} /></>);
    const names = screen.getAllByRole("radio").map((r) => (r as HTMLInputElement).name);
    expect(names[0]).not.toBe("");
    expect(new Set(names.slice(0, 3)).size).toBe(1);
    expect(names[3]).not.toBe(names[0]);
  });

  it.each(["RadioGroup", "CheckboxGroup"] as const)("%s keeps the description of a value with a space", (name) => {
    const Group = Form[name] as React.ComponentType<{ options: { label: string; value: string; description: string }[] }>;
    render(<Group options={[{ label: "Next day", value: "next day", description: "Arrives tomorrow" }]} />);
    const input = screen.getByRole(name === "RadioGroup" ? "radio" : "checkbox");
    expect(input).toHaveAccessibleName("Next day");
    expect(input).toHaveAccessibleDescription("Arrives tomorrow");
  });
});

describe("Combobox keys", () => {
  const input = () => screen.getByRole("combobox");
  it("choosing an option with Enter does not submit the form; Enter after that does", () => {
    render(<Form.Combobox options={abc} />);
    fireEvent.focus(input());
    fireEvent.keyDown(input(), { key: "ArrowDown" });
    expect(fireEvent.keyDown(input(), { key: "Enter" })).toBe(false);
    expect(input()).toHaveValue("Alpha");
    expect(fireEvent.keyDown(input(), { key: "Enter" })).toBe(true);
  });

  it("the arrows do not move the caret", () => {
    render(<Form.Combobox options={abc} />);
    expect(fireEvent.keyDown(input(), { key: "ArrowDown" })).toBe(false);
    expect(fireEvent.keyDown(input(), { key: "ArrowUp" })).toBe(false);
  });
});

describe("InputMask", () => {
  const type = (value: string) => fireEvent.change(screen.getByRole("textbox"), { target: { value } });
  it("can delete past a separator, and to empty", () => {
    render(<Form.InputMask mask="(999) 999" aria-label="m" />);
    type("123");
    expect(screen.getByRole("textbox")).toHaveValue("(123) ");
    type("(123)");
    expect(screen.getByRole("textbox")).toHaveValue("(123");
    type("(1");
    type("(");
    expect(screen.getByRole("textbox")).toHaveValue("");
  });

  it("does not repeat the digits that belong to the mask", () => {
    render(<Form.InputMask mask="+81 99 99" aria-label="m" />);
    type("3");
    expect(screen.getByRole("textbox")).toHaveValue("+81 3");
    type("+81 34");
    expect(screen.getByRole("textbox")).toHaveValue("+81 34 ");
  });
});

describe("OtpInput", () => {
  it("does not shift the other digits when one in the middle is deleted (controlled)", () => {
    const Controlled = () => {
      const [v, setV] = React.useState("123456");
      return <Form.OtpInput value={v} onChange={setV} />;
    };
    render(<Controlled />);
    const boxes = screen.getAllByRole("textbox");
    fireEvent.keyDown(boxes[1], { key: "Backspace" });
    expect(boxes.map((b) => (b as HTMLInputElement).value)).toEqual(["1", "", "3", "4", "5", "6"]);
  });

  it("drops separators from a pasted code", () => {
    const onChange = vi.fn();
    render(<Form.OtpInput onChange={onChange} />);
    fireEvent.paste(screen.getAllByRole("textbox")[0], { clipboardData: { getData: () => "123-456 " } });
    expect(onChange).toHaveBeenCalledWith("123456");
  });
});

describe("Slider / RangeSlider", () => {
  const rect = { left: 0, width: 100, top: 0, height: 10, right: 100, bottom: 10, x: 0, y: 0, toJSON: () => ({}) } as DOMRect;

  it("a press on the track keeps the other thumb where the keyboard left it", () => {
    vi.spyOn(HTMLElement.prototype, "getBoundingClientRect").mockReturnValue(rect);
    const onChange = vi.fn();
    render(<Form.RangeSlider defaultValue={[20, 60]} onChange={onChange} />);
    fireEvent.keyDown(screen.getAllByRole("slider")[0], { key: "ArrowRight" });
    fireEvent.mouseDown(screen.getByTestId("range-slider-root"), { clientX: 80 });
    expect(onChange).toHaveBeenLastCalledWith([21, 80]);
    vi.restoreAllMocks();
  });

  it("steps by a fraction without a rounding tail", () => {
    const one = vi.fn(), two = vi.fn();
    render(<><Form.Slider aria-label="a" min={0} max={1} step={0.1} defaultValue={0.2} onChange={one} /><Form.RangeSlider min={0} max={1} step={0.1} defaultValue={[0.2, 0.9]} onChange={two} /></>);
    const [a, b] = screen.getAllByRole("slider");
    fireEvent.keyDown(a, { key: "ArrowRight" });
    fireEvent.keyDown(b, { key: "ArrowRight" });
    expect(one).toHaveBeenCalledWith(0.3);
    expect(two).toHaveBeenCalledWith([0.3, 0.9]);
    expect(trimFloat(1798700000123)).toBe(1798700000123);
  });

  it("a cancelled touch ends the drag, and the right button does not start one", () => {
    const after = vi.fn(), change = vi.fn();
    const { container } = render(<Form.Slider aria-label="a" onChange={change} onAfterChange={after} />);
    const root = container.querySelector(".wim-slider")!;
    fireEvent.mouseDown(root, { clientX: 5, button: 2 });
    expect(change).not.toHaveBeenCalled();
    fireEvent.touchStart(root, { touches: [{ clientX: 5 }] });
    fireEvent.touchCancel(document);
    expect(after).toHaveBeenCalledTimes(1);
  });

  it("does not submit the value of a disabled slider", () => {
    const { container } = render(<form><Form.Slider name="s" disabled /><Form.RangeSlider name="r" disabled /></form>);
    expect([...new FormData(container.querySelector("form")!).keys()]).toEqual([]);
  });
});

describe("focus after the pressed element disappears", () => {
  it("InlineEdit returns to the text after saving and after cancelling", async () => {
    render(<Form.InlineEdit defaultValue="Draft" />);
    for (const key of ["{Enter}", "{Escape}"]) {
      await userEvent.click(screen.getByRole("button"));
      await userEvent.keyboard(key);
      expect(screen.getByRole("button")).toHaveFocus();
    }
  });

  it("InlineEdit does not take focus on mount", () => {
    render(<Form.InlineEdit defaultValue="Draft" />);
    expect(document.body).toHaveFocus();
  });

  it("MultiSelect: Enter on a chip removes it without opening the list, and focus goes to the trigger", async () => {
    render(<Form.MultiSelect aria-label="m" options={abc} defaultValue={["a", "b"]} />);
    const trigger = screen.getByTestId("multiselect-trigger");
    within(trigger).getAllByRole("button")[0].focus();
    await userEvent.keyboard("{Enter}");
    expect(screen.getAllByTestId("multiselect-chip")).toHaveLength(1);
    expect(trigger).toHaveAttribute("aria-expanded", "false");
    expect(trigger).toHaveFocus();
  });
});

describe("Dropzone", () => {
  const area = () => screen.getByRole("button");
  it("ignores a drop without files", () => {
    const onChange = vi.fn();
    render(<Form.Dropzone onChange={onChange} />);
    fireEvent.drop(area(), { dataTransfer: { files: [] } });
    expect(onChange).not.toHaveBeenCalled();
  });

  it("takes only the first file unless `multiple`", () => {
    const files = [new File(["a"], "a.txt"), new File(["b"], "b.txt")];
    class FakeTransfer { files: File[] = []; items = { add: (f: File) => this.files.push(f) }; }
    vi.stubGlobal("DataTransfer", FakeTransfer);
    const one = vi.fn(), many = vi.fn();
    const { unmount } = render(<Form.Dropzone onChange={one} />);
    fireEvent.drop(area(), { dataTransfer: { files } });
    expect(one.mock.calls[0][0]).toHaveLength(1);
    unmount();
    render(<Form.Dropzone multiple onChange={many} />);
    fireEvent.drop(area(), { dataTransfer: { files } });
    expect(many.mock.calls[0][0]).toHaveLength(2);
    vi.unstubAllGlobals();
  });

  it("stays highlighted while the pointer moves over its own content", () => {
    render(<Form.Dropzone description="Drop here" />);
    const idle = area().className;
    fireEvent.dragOver(area());
    const dragging = area().className;
    expect(dragging).not.toBe(idle);
    const leave = (to: Element) => {
      const e = createEvent.dragLeave(area());
      Object.defineProperty(e, "relatedTarget", { value: to });
      fireEvent(area(), e);
    };
    leave(screen.getByText("Drop here"));
    expect(area().className).toBe(dragging);
    leave(document.body);
    expect(area().className).toBe(idle);
  });
});

describe("keys on what is already selected", () => {
  it("Rating: Enter on the half star keeps the half", () => {
    const onChange = vi.fn();
    render(<Form.Rating allowHalf defaultValue={3.5} onChange={onChange} />);
    fireEvent.keyDown(screen.getAllByRole("radio")[3], { key: "Enter" });
    expect(onChange).not.toHaveBeenCalled();
  });

  it("ToggleGroup: moving onto the selected option does not deselect it", () => {
    const onChange = vi.fn();
    render(<Form.ToggleGroup aria-label="t" options={abc} value="b" onChange={onChange} />);
    fireEvent.keyDown(screen.getByRole("radio", { name: "Alpha" }), { key: "ArrowRight" });
    expect(onChange).not.toHaveBeenCalled();
  });

  it("Select: the highlighted option is the one that Enter picks, in a filtered grouped list", () => {
    const onChange = vi.fn();
    const options = [
      { label: "One", options: [{ label: "Tokyo", value: "osa-1" }, { type: "separator" as const }] },
      { label: "Two", options: [{ label: "Osaka", value: "osa-2" }] },
    ];
    render(<Form.Select aria-label="s" grouped searchable searchPlaceholder="find" options={options} onChange={onChange} />);
    fireEvent.click(screen.getByRole("combobox"));
    const search = screen.getByPlaceholderText("find");
    fireEvent.change(search, { target: { value: "osa" } });
    expect(screen.getAllByRole("option").map((o) => o.textContent)).toEqual(["Tokyo", "Osaka"]);
    fireEvent.mouseEnter(screen.getByRole("option", { name: "Osaka" }));
    fireEvent.keyDown(search, { key: "Enter" });
    expect(onChange).toHaveBeenCalledWith("osa-2");
  });
});

describe("events that reach the wrong place", () => {
  it("RichTextEditor: applying a link does not submit the surrounding form", async () => {
    const onSubmit = vi.fn((e: React.FormEvent) => e.preventDefault());
    render(<form onSubmit={onSubmit}><RichTextEditor toolbar={["link"]} /></form>);
    await userEvent.click(within(screen.getByRole("toolbar")).getByRole("button"));
    fireEvent.submit((await screen.findByRole("dialog")).querySelector("form")!);
    expect(onSubmit).not.toHaveBeenCalled();
  });

  it("Mentions calls each handler once, and closes on a line break", () => {
    const h = { onClick: vi.fn(), onFocus: vi.fn(), onKeyDown: vi.fn(), onBlur: vi.fn() };
    const { container } = render(<Form.Mentions options={[{ id: 1, display: "ann" }]} tabIndex={0} name="f" {...h} />);
    const box = screen.getByRole("textbox");
    fireEvent.click(box);
    fireEvent.focus(box);
    fireEvent.keyDown(box, { key: "x" });
    fireEvent.blur(box);
    for (const [name, fn] of Object.entries(h)) expect(fn, name).toHaveBeenCalledTimes(1);
    expect(container.querySelector("div[tabindex], div[name]")).toBeNull();
    fireEvent.change(box, { target: { value: "@a", selectionStart: 2 } });
    expect(screen.getByRole("listbox")).toBeInTheDocument();
    fireEvent.change(box, { target: { value: "@a\n", selectionStart: 3 } });
    expect(screen.queryByRole("listbox")).toBeNull();
  });
});

describe("SignaturePad", () => {
  it("can be cleared from the keyboard, and keeps focus on the button", async () => {
    const ctx = { scale() {}, beginPath() {}, moveTo() {}, lineTo() {}, stroke() {}, clearRect: vi.fn(), getImageData: () => ({ data: [0, 0, 0, 255] }) };
    vi.spyOn(HTMLCanvasElement.prototype, "getContext").mockReturnValue(ctx as unknown as CanvasRenderingContext2D);
    vi.spyOn(HTMLCanvasElement.prototype, "toDataURL").mockReturnValue("data:x");
    const onChange = vi.fn();
    render(<Label label="Sign here"><Form.SignaturePad onChange={onChange} /></Label>);
    const canvas = screen.getByTestId("signature-canvas");
    fireEvent.mouseDown(canvas);
    fireEvent.mouseMove(canvas);
    fireEvent.mouseUp(canvas);
    // <label> の中の click は、最初のボタン（「消す」）へも届く。描いたものは残る
    fireEvent.click(canvas);
    fireEvent.click(screen.getByText("Sign here"));
    expect(ctx.clearRect).not.toHaveBeenCalled();
    const clear = screen.getByTestId("signature-clear");
    clear.focus();
    await userEvent.keyboard("{Enter}");
    expect(onChange).toHaveBeenLastCalledWith(null);
    expect(clear).toHaveFocus();
    expect(clear).toHaveAttribute("aria-disabled", "true");
    vi.restoreAllMocks();
  });
});

describe("ThemeToggle", () => {
  it("works when storage is not available", () => {
    vi.spyOn(Storage.prototype, "getItem").mockImplementation(() => { throw new Error("denied"); });
    vi.spyOn(Storage.prototype, "setItem").mockImplementation(() => { throw new Error("denied"); });
    const onChange = vi.fn();
    render(<Form.ThemeToggle applyToDocument={false} onChange={onChange} />);
    fireEvent.click(screen.getByRole("button"));
    expect(onChange).toHaveBeenCalledTimes(1);
    vi.restoreAllMocks();
  });
});
