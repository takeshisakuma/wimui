import React from "react";
import { describe, expect, it, vi } from "vitest";
import { act, fireEvent, render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import * as Form from "../../form";
import { Splitter } from "../layout/Splitter/Splitter";

// 年末の通読で見つけ、実物で確かめた不具合（T485）
describe("caret in formatted inputs", () => {
  const edit = async (field: React.ReactElement, caret: number, keys: string) => {
    const user = userEvent.setup();
    render(field);
    const input = screen.getByRole<HTMLInputElement>("textbox");
    await user.click(input);
    input.setSelectionRange(caret, caret);
    await user.keyboard(keys);
    return [input.value, input.selectionStart];
  };

  it.each([
    ["deletes in the middle", 2, "{Backspace}", ["134-567-89", 1]],
    ["steps over a separator", 4, "{Backspace}{Backspace}", ["124-567-89", 2]],
    ["keeps typing at the end", 11, "{Backspace}0", ["123-456-780", 11]],
  ])("InputMask %s", async (_name, caret, keys, expected) => {
    expect(await edit(<Form.InputMask mask="999-999-999" defaultValue="123-456-789" aria-label="Code" />, caret, keys)).toEqual(expected);
  });

  it("CreditCardInput deletes and types in the middle", async () => {
    expect(await edit(<Form.CreditCardInput defaultValue="4242 1234 5678 9010" aria-label="Card" />, 7, "{Backspace}9")).toEqual(["4242 1934 5678 9010", 7]);
  });

  it("keeps the caret when the value is controlled", async () => {
    const Controlled = () => {
      const [value, setValue] = React.useState("4242 1234 5678 9010");
      return <Form.CreditCardInput value={value} onChange={(e) => setValue(e.target.value)} aria-label="Card" />;
    };
    expect(await edit(<Controlled />, 2, "{Backspace}")).toEqual(["4421 2345 6789 010", 1]);
  });
});

describe("onAfterChange from the keyboard", () => {
  it("Slider reports once, when the key is released", () => {
    const onAfterChange = vi.fn();
    render(<Form.Slider defaultValue={5} min={0} max={10} onAfterChange={onAfterChange} />);
    const thumb = screen.getByRole("slider");
    act(() => thumb.focus());
    fireEvent.keyDown(thumb, { key: "ArrowRight" });
    fireEvent.keyDown(thumb, { key: "ArrowRight", repeat: true });
    expect(onAfterChange).not.toHaveBeenCalled();
    fireEvent.keyUp(thumb, { key: "ArrowRight" });
    act(() => thumb.blur());
    expect(onAfterChange.mock.calls).toEqual([[7]]);
  });

  it("does not report a key that changes nothing", () => {
    const onAfterChange = vi.fn();
    render(<Form.Slider defaultValue={10} min={0} max={10} onAfterChange={onAfterChange} />);
    fireEvent.keyDown(screen.getByRole("slider"), { key: "ArrowRight" });
    fireEvent.keyUp(screen.getByRole("slider"), { key: "ArrowRight" });
    expect(onAfterChange).not.toHaveBeenCalled();
  });

  it("RangeSlider reports the range, also when focus leaves before the key is released", () => {
    const onAfterChange = vi.fn();
    render(<Form.RangeSlider defaultValue={[2, 5]} min={0} max={10} onAfterChange={onAfterChange} />);
    const thumb = screen.getAllByRole("slider")[1];
    act(() => thumb.focus());
    fireEvent.keyDown(thumb, { key: "ArrowRight" });
    act(() => thumb.blur());
    expect(onAfterChange.mock.calls).toEqual([[[2, 6]]]);
  });
});

describe("Splitter", () => {
  it("tells how far each handle can move", () => {
    render(
      <Splitter>
        <Splitter.Panel defaultSize={30} minSize={20} maxSize={50}>A</Splitter.Panel>
        <Splitter.Handle />
        <Splitter.Panel defaultSize={30}>B</Splitter.Panel>
        <Splitter.Handle />
        <Splitter.Panel defaultSize={40} minSize={10}>C</Splitter.Panel>
      </Splitter>,
    );
    const range = screen.getAllByRole("separator").map((el) => ["min", "now", "max"].map((k) => el.getAttribute(`aria-value${k}`)));
    expect(range).toEqual([["20", "30", "50"], ["30", "60", "90"]]);
  });
});
