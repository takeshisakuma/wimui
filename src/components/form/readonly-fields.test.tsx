import { fireEvent, render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import * as React from "react";
import { describe, expect, it, vi } from "vitest";

import { ColorInput } from "./ColorInput/ColorInput";
import { ColorPicker } from "./ColorPicker/ColorPicker";
import { DatePicker } from "./DatePicker/DatePicker";
import { Input } from "./Input/Input";
import { SearchInput } from "./SearchInput/SearchInput";
import { SmartSearchInput } from "./SmartSearchInput/SmartSearchInput";
import { TimePicker } from "./TimePicker/TimePicker";

/**
 * `readOnly` の欄では、値を変える操作が 1 つも残らないこと（T476）。
 * 文字を打つのはブラウザーが止めるが、部品が足したもの（消すボタン・暦・色の見本）は止まらなかった。
 */
const clearButton = () => screen.queryByRole("button", { name: /clear_input|clear input/i });

const clearable: [string, (readOnly: boolean) => React.ReactElement][] = [
  ["Input", (readOnly) => <Input allowClear defaultValue="ABC" readOnly={readOnly} />],
  ["SearchInput", (readOnly) => <SearchInput defaultValue="ABC" readOnly={readOnly} />],
  ["TimePicker", (readOnly) => <TimePicker defaultValue="10:00" readOnly={readOnly} />],
  ["SmartSearchInput", (readOnly) => <SmartSearchInput defaultValue="ABC" readOnly={readOnly} />],
  ["DatePicker", (readOnly) => <DatePicker defaultValue={new Date(2026, 0, 5)} readOnly={readOnly} />],
];

describe("read-only fields", () => {
  it.each(clearable)("%s: offers the clear button only while the value can be edited", (_name, field) => {
    const { rerender } = render(field(false));
    expect(clearButton()).toBeInTheDocument();
    rerender(field(true));
    expect(clearButton()).not.toBeInTheDocument();
  });

  it("DatePicker: does not open the calendar by click, key or icon, and says it is read-only", async () => {
    const user = userEvent.setup();
    const { container } = render(<DatePicker defaultValue={new Date(2026, 0, 5)} readOnly />);
    const field = screen.getByRole("combobox");
    expect(field).toHaveAttribute("aria-readonly", "true");
    await user.click(field);
    await user.keyboard("{Enter} {ArrowDown}");
    container.querySelectorAll("button").forEach((button) => fireEvent.click(button));
    expect(field).toHaveAttribute("aria-expanded", "false");
    expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
  });

  it("DatePicker: an editable field is not announced as read-only", () => {
    render(<DatePicker />);
    expect(screen.getByRole("combobox")).not.toHaveAttribute("aria-readonly");
  });

  it("DatePicker: closes the calendar when it becomes read-only", async () => {
    const { rerender } = render(<DatePicker />);
    await userEvent.click(screen.getByRole("combobox"));
    expect(screen.getByRole("dialog")).toBeInTheDocument();
    rerender(<DatePicker readOnly />);
    expect(screen.getByRole("combobox")).toHaveAttribute("aria-expanded", "false");
  });

  it("TimePicker: the clock icon does not open the native picker", () => {
    const showPicker = vi.fn();
    const { container, rerender } = render(<TimePicker />);
    container.querySelector("input")!.showPicker = showPicker;
    container.querySelectorAll("button").forEach((button) => fireEvent.click(button));
    expect(showPicker).toHaveBeenCalledTimes(1);
    rerender(<TimePicker readOnly />);
    container.querySelectorAll("button").forEach((button) => fireEvent.click(button));
    expect(showPicker).toHaveBeenCalledTimes(1);
  });

  // `type="color"` には HTML の readonly が効かない。選ぶ面は click の既定の動きで開く
  it.each([
    ["ColorPicker", (readOnly: boolean) => <ColorPicker defaultValue="#112233" readOnly={readOnly} />],
    ["ColorInput", (readOnly: boolean) => <ColorInput defaultValue="#112233" readOnly={readOnly} />],
  ])("%s: does not open the native color picker", (_name, field) => {
    const { container, rerender } = render(field(false));
    const color = container.querySelector('input[type="color"]')!;
    expect(fireEvent.click(color)).toBe(true);
    rerender(field(true));
    expect(fireEvent.click(color)).toBe(false);
  });

  it("ColorPicker: swatches do not change the value by click or arrow key", async () => {
    const onChange = vi.fn();
    const user = userEvent.setup();
    render(<ColorPicker defaultValue="#112233" swatches={["#112233", "#445566"]} onChange={onChange} readOnly />);
    expect(screen.getByRole("radiogroup")).toHaveAttribute("aria-readonly", "true");
    await user.click(screen.getByRole("radio", { name: "#445566" }));
    await user.keyboard("{ArrowLeft}{ArrowRight}");
    expect(onChange).not.toHaveBeenCalled();
    expect(screen.getByRole("radio", { name: "#112233" })).toBeChecked();
  });
});
