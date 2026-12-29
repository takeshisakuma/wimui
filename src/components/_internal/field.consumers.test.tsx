// 入力の部品に渡した `id`・説明・エラーが、画面の要素に付くか。
//
// 2026-12-29 に、11 部品（Select・Slider・FileUpload など）で、渡した `id` がどの要素にも付いていないと分かった
// （派生の id を作る材料にだけ使う・受ける口が無い）。エラーの一覧から欄へ移る、ページ内リンクで指す、
// `document.getElementById` で探す、のどれもできなかった。決めたこと:
//
// - 操作する要素が 1 つの部品は、その要素に付く（`focus()` で、すぐ操作できる）
// - 操作する要素が複数ある部品は、まとまりの枠に付く
//
// ラベルとエラーの枠（FieldTemplate）を使う部品を数え、CASES に無ければ落とす。
import React from "react";
import fs from "node:fs";
import path from "node:path";
import process from "node:process";
import { describe, it, expect, vi } from "vitest";
import { render } from "@testing-library/react";
import * as Form from "../../form";
import { PromptInput } from "../ai/PromptInput/PromptInput";
import { RichTextEditor } from "../form/RichTextEditor/RichTextEditor";

vi.mock("react-i18next", async () => ({
  I18nContext: (await import("react")).createContext(null),
  getI18n: () => undefined,
  useTranslation: () => ({ t: (key: string) => key }),
}));

const options = [
  { label: "Alpha", value: "a" },
  { label: "Beta", value: "b" },
];

type FieldProps = { id?: string; label?: string; error?: string; "aria-describedby"?: string };
type Case = { target: "control" | "group"; el: (p: FieldProps) => React.ReactElement };

const control = (el: Case["el"]): Case => ({ target: "control", el });
const group = (el: Case["el"]): Case => ({ target: "group", el });

const CASES: Record<string, Case> = {
  Cascader: control((p) => <Form.Cascader options={options} {...p} />),
  CheckboxGroup: group((p) => <Form.CheckboxGroup options={options} {...p} />),
  ColorPicker: control((p) => <Form.ColorPicker {...p} />),
  Combobox: control((p) => <Form.Combobox options={options} {...p} />),
  CounterTextarea: control((p) => <Form.CounterTextarea maxLength={10} {...p} />),
  DatePicker: control((p) => <Form.DatePicker {...p} />),
  DateRangePicker: group((p) => <Form.DateRangePicker {...p} />),
  Dropzone: control((p) => <Form.Dropzone {...p} />),
  FileUpload: control((p) => <Form.FileUpload {...p} />),
  // 表示と編集で、操作する要素が入れ替わる
  InlineEdit: group((p) => <Form.InlineEdit {...p} />),
  Input: control((p) => <Form.Input {...p} />),
  Mentions: control((p) => <Form.Mentions options={[]} {...p} />),
  MultiSelect: control((p) => <Form.MultiSelect options={options} {...p} />),
  NumberInput: control((p) => <Form.NumberInput {...p} />),
  OtpInput: group((p) => <Form.OtpInput length={4} {...p} />),
  PhoneInput: group((p) => <Form.PhoneInput {...p} />),
  PromptInput: control((p) => <PromptInput {...p} />),
  RadioGroup: group((p) => <Form.RadioGroup name="r" options={options} {...p} />),
  RangeSlider: group((p) => <Form.RangeSlider {...p} />),
  Rating: group((p) => <Form.Rating {...p} />),
  RichTextEditor: control((p) => <RichTextEditor {...p} />),
  SegmentedControl: group((p) => <Form.SegmentedControl options={options} value="a" onChange={vi.fn()} {...p} />),
  Select: control((p) => <Form.Select options={options} {...p} />),
  SignaturePad: group((p) => <Form.SignaturePad {...p} />),
  Slider: control((p) => <Form.Slider {...p} />),
  SmartSearchInput: control((p) => <Form.SmartSearchInput {...p} />),
  SwitchGroup: group((p) => <Form.SwitchGroup options={options} {...p} />),
  TagInput: control((p) => <Form.TagInput {...p} />),
  Textarea: control((p) => <Form.Textarea {...p} />),
  TimePicker: control((p) => <Form.TimePicker {...p} />),
  ToggleGroup: group((p) => <Form.ToggleGroup options={options} {...p} />),
  Transfer: group((p) => <Form.Transfer dataSource={[{ key: "a", title: "Alpha" }]} {...p} />),
  TreeSelect: control((p) => <Form.TreeSelect treeData={options} {...p} />),
};

/** `id` を見る対象から外すもの */
const EXEMPT: Record<string, string> = {};

describe("the id given to a field reaches the DOM", () => {
  it.each(Object.entries(CASES))("%s", (_name, { target, el }) => {
    const { container } = render(el({ id: "billing", label: "Billing", error: "Required" }));
    const found = container.querySelectorAll('[id="billing"]');
    expect(found).toHaveLength(1);

    const field = found[0] as HTMLElement;
    if (target === "control") {
      field.focus();
      expect(field).toHaveFocus();
    }

    // 派生の id（ラベル・エラー）とぶつからず、aria の参照先が全部ある
    const ids = [...container.querySelectorAll("[id]")].map((node) => node.id);
    expect(new Set(ids).size).toBe(ids.length);
    for (const attribute of ["aria-labelledby", "aria-describedby"]) {
      for (const node of container.querySelectorAll(`[${attribute}]`)) {
        for (const ref of node.getAttribute(attribute)!.split(/\s+/)) expect(ids).toContain(ref);
      }
    }
  });
});

/** エラー文を持たないもの */
const NO_ERROR = ["InlineEdit"];
/** 操作する要素のロールが `aria-invalid` を持てないもの（`img` と `group`）。エラー文だけで伝える */
const NO_INVALID = ["SignaturePad", "Transfer"];

// 2026-12-29 に、説明（利用者の `aria-describedby`）とエラーを両方渡すと、片方が捨てられる部品が
// 15 あると分かった（スプレッドがエラー文を上書きする・`errorId || ariaDescribedBy` で片方を選ぶ・口が無い）。
describe("a field with both a description and an error announces both", () => {
  it.each(Object.entries(CASES).filter(([name]) => !NO_ERROR.includes(name)))("%s", (name, { el }) => {
    const { container } = render(
      <>
        <p id="hint">Use 8 or more characters</p>
        {el({ label: "Billing", error: "Too short", "aria-describedby": "hint" })}
      </>,
    );
    const textOf = (id: string) => container.querySelector(`[id="${id}"]`)?.textContent ?? "";
    const descriptions = [...container.querySelectorAll("[aria-describedby]")].map((node) =>
      node.getAttribute("aria-describedby")!.split(/\s+/).map(textOf).join(" | "),
    );
    // 両方が、同じ要素に付いている
    expect(descriptions).toContainEqual(expect.stringMatching(/Use 8 or more characters.*Too short/));
    if (!NO_INVALID.includes(name)) expect(container.querySelector('[aria-invalid="true"]')).not.toBeNull();
  });
});

describe("coverage", () => {
  it("every component built on FieldTemplate is listed", () => {
    const root = path.resolve(process.cwd(), "src/components");
    const names = fs
      .readdirSync(root)
      .flatMap((category) => {
        const dir = path.join(root, category);
        return fs.statSync(dir).isDirectory() ? fs.readdirSync(dir).map((name) => [name, path.join(dir, name, `${name}.tsx`)]) : [];
      })
      .filter(([, file]) => fs.existsSync(file) && /<FieldTemplate\b/.test(fs.readFileSync(file, "utf8")))
      .map(([name]) => name);
    expect(names).toContain("Select");
    expect(names.filter((name) => !CASES[name] && !EXEMPT[name])).toEqual([]);
  });
});
