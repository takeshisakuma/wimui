import React from "react";
import { render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import * as F from "@/form";
import { Label } from "@/typography";

vi.unmock("react-i18next");

const options = [
  { label: "Apple", value: "a" },
  { label: "Pear", value: "b" },
];

/** T463: `Label` で囲むだけで、欄の名前が見出しの文字と一致する */
const cases: [string, () => React.ReactElement, string][] = [
  ["Select", () => <F.Select options={options} defaultValue="a" allowClear />, "combobox"],
  ["MultiSelect", () => <F.MultiSelect options={options} defaultValue={["a", "b"]} allowClear />, "combobox"],
  ["Cascader", () => <F.Cascader options={options} allowClear />, "combobox"],
  ["TreeSelect", () => <F.TreeSelect treeData={options} value="a" allowClear />, "combobox"],
  ["Combobox", () => <F.Combobox options={options} defaultValue="zzz" />, "combobox"],
  ["Input with a suffix", () => <F.Input suffix="kg" allowClear defaultValue="12" />, "textbox"],
  ["ColorInput", () => <F.ColorInput />, "textbox"],
  ["CounterTextarea", () => <F.CounterTextarea maxLength={100} showCount defaultValue="abc" />, "textbox"],
  ["Mentions", () => <F.Mentions options={[{ id: "a", display: "Apple" }]} />, "textbox"],
  ["TagInput", () => <F.TagInput defaultValue={["one"]} />, "textbox"],
  ["PhoneInput", () => <F.PhoneInput />, "textbox"],
  ["Slider", () => <F.Slider defaultValue={20} />, "slider"],
  ["Rating", () => <F.Rating defaultValue={2} />, "radiogroup"],
];

describe("a field wrapped in Label is named by the label text alone", () => {
  it.each(cases)("%s", (_name, renderField, role) => {
    render(<Label label="Field" required>{renderField()}</Label>);
    expect(screen.getByRole(role, { name: "Field" })).toBeInTheDocument();
  });

  it("keeps the name a field has of its own", () => {
    render(
      <>
        <span id="elsewhere">Elsewhere</span>
        <Label label="Field"><F.Input label="Own label" /></Label>
        <Label label="Field"><F.Input aria-label="Own aria-label" /></Label>
        <Label label="Field"><F.Select options={options} aria-labelledby="elsewhere" /></Label>
      </>,
    );
    expect(screen.getByRole("textbox", { name: "Own label" })).toBeInTheDocument();
    expect(screen.getByRole("textbox", { name: "Own aria-label" })).toBeInTheDocument();
    expect(screen.getByRole("combobox")).toHaveAccessibleName("Elsewhere");
  });

  it("does not name a wrapped field when htmlFor points at another one", () => {
    render(<Label label="Field" htmlFor="other"><F.Select options={options} placeholder="Choose" /></Label>);
    expect(screen.getByRole("combobox")).toHaveAccessibleName("Choose");
  });

  it("still works on a caller's element with asChild", () => {
    render(<Label label="Field" asChild><div data-testid="root"><F.Slider /></div></Label>);
    expect(screen.getByTestId("root")).toHaveClass("wim-label");
    expect(screen.getByRole("slider")).toHaveAccessibleName("Field");
  });
});
