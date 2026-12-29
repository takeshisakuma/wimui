// 変換中の Enter / Escape を、部品の操作として扱わないか。
//
// 前半は、部品ごとに「変換中は何も起きない」と「ふつうの Enter では起きる」を対で見る（後者が無いと、
// Enter が一切効かなくなっても緑になる）。後半は、部品のソースから「文字を打てる欄を持ち、Enter か
// Escape を自分で処理する部品」を数え、isComposingKey を通すか EXEMPT（理由つき）のどちらかを求める。
import React from "react";
import fs from "node:fs";
import path from "node:path";
import process from "node:process";
import { describe, it, expect, vi } from "vitest";
import { fireEvent, render, screen } from "@testing-library/react";
import { ChatInput } from "../ai/ChatUI/ChatUI";
import { PromptInput } from "../ai/PromptInput/PromptInput";
import { SmartSearchInput } from "../form/SmartSearchInput/SmartSearchInput";
import { TagInput } from "../form/TagInput/TagInput";
import { InlineEdit } from "../form/InlineEdit/InlineEdit";
import { Combobox } from "../form/Combobox/Combobox";
import { Mentions } from "../form/Mentions/Mentions";
import { Select } from "../form/Select/Select";
import { TreeSelect } from "../form/TreeSelect/TreeSelect";
import { JsonViewer } from "../data-display/JsonViewer/JsonViewer";
import { NodeGraph } from "../data-display/NodeGraph/NodeGraph";
import {
  CommandPalette,
  CommandPaletteContent,
  CommandPaletteInput,
  CommandPaletteItem,
  CommandPaletteList,
} from "../navigation/CommandPalette/CommandPalette";
import { Pagination } from "../navigation/Pagination/Pagination";
import { Dialog, DialogContent, DialogTitle } from "../overlay/Dialog/Dialog";

vi.mock("react-i18next", async () => ({
  I18nContext: (await import("react")).createContext(null),
  getI18n: () => undefined,
  useTranslation: () => ({ t: (key: string) => key }),
}));

vi.mock("@xyflow/react", async () => {
  const actual = await vi.importActual<typeof import("@xyflow/react")>("@xyflow/react");
  return {
    NodeChangeset: actual.NodeChangeset,
    EdgeChangeset: actual.EdgeChangeset,
    ReactFlow: () => null,
    Background: () => null,
    Controls: () => null,
    MiniMap: () => null,
    BackgroundVariant: { Dots: "dots", Lines: "lines", Cross: "cross" },
  };
});

/** 変換中のキー。keyCode はどれも 229。2 つ目は Safari の確定の Enter で、変換が先に終わっている */
const composing: [string, { isComposing: boolean; keyCode: number }][] = [
  ["Chrome / Firefox", { isComposing: true, keyCode: 229 }],
  ["Safari", { isComposing: false, keyCode: 229 }],
];

const options = [
  { label: "東京", value: "tokyo" },
  { label: "大阪", value: "osaka" },
];

const textField = () =>
  document.querySelector<HTMLElement>('textarea, input:not([type="hidden"]):not([type="checkbox"])')!;
const type = (value: string) => fireEvent.change(textField(), { target: { value } });

type Case = {
  el: (onCommit: () => void) => React.ReactElement;
  /** 描いたあと、Enter を押す直前の状態まで進める */
  prepare: () => void;
};

const CASES: Record<string, Case> = {
  ChatInput: { el: (f) => <ChatInput onSend={f} />, prepare: () => type("にほんご") },
  PromptInput: { el: (f) => <PromptInput onSubmit={f} />, prepare: () => type("にほんご") },
  SmartSearchInput: {
    el: (f) => <SmartSearchInput aria-label="field" onSubmit={f} />,
    prepare: () => type("にほんご"),
  },
  TagInput: { el: (f) => <TagInput aria-label="field" onChange={f} />, prepare: () => type("にほんご") },
  InlineEdit: {
    el: (f) => <InlineEdit defaultValue="north" onSave={f} />,
    prepare: () => {
      fireEvent.click(screen.getAllByRole("button")[0]);
      type("にほんご");
    },
  },
  JsonViewer: {
    el: (f) => <JsonViewer data={{ city: "north" }} editable onChange={f} />,
    prepare: () => {
      fireEvent.click(screen.getByText('"north"'));
      type("にほんご");
    },
  },
  NodeGraph: {
    el: (f) => <NodeGraph nodes={[]} edges={[]} onNodesChange={f} onEdgesChange={vi.fn()} />,
    prepare: () => {
      fireEvent.click(screen.getAllByRole("button")[0]);
      type("にほんご");
    },
  },
  Combobox: {
    el: (f) => <Combobox aria-label="field" options={options} onChange={f} />,
    prepare: () => {
      type("東");
      fireEvent.keyDown(textField(), { key: "ArrowDown" });
    },
  },
  Mentions: {
    el: (f) => <Mentions aria-label="field" options={[{ id: "1", display: "東京" }]} onChange={f} />,
    prepare: () => {
      const field = textField() as HTMLTextAreaElement;
      fireEvent.change(field, { target: { value: "@", selectionStart: 1, selectionEnd: 1 } });
    },
  },
  Select: {
    el: (f) => <Select aria-label="field" options={options} searchable onChange={f} />,
    prepare: () => {
      fireEvent.click(screen.getByRole("combobox"));
      type("東");
      fireEvent.keyDown(textField(), { key: "ArrowDown" });
    },
  },
  Pagination: {
    el: (f) => <Pagination total={100} showQuickJumper onChange={f} />,
    prepare: () => type("3"),
  },
  CommandPalette: {
    el: (f) => (
      <CommandPalette open>
        <CommandPaletteContent>
          <CommandPaletteInput />
          <CommandPaletteList>
            <CommandPaletteItem onSelect={f}>東京</CommandPaletteItem>
          </CommandPaletteList>
        </CommandPaletteContent>
      </CommandPalette>
    ),
    prepare: () => undefined,
  },
};

describe("Enter that belongs to the IME", () => {
  describe.each(Object.entries(CASES))("%s", (_name, { el, prepare }) => {
    it.each(composing)("does nothing while composing: %s", (_label, init) => {
      const onCommit = vi.fn();
      render(el(onCommit));
      prepare();
      onCommit.mockClear();
      // 部品が既定の動作を止めると、変換の確定そのものを邪魔する
      expect(fireEvent.keyDown(textField(), { key: "Enter", ...init })).toBe(true);
      expect(onCommit).not.toHaveBeenCalled();
    });

    it("still works once the composition is over", () => {
      const onCommit = vi.fn();
      render(el(onCommit));
      prepare();
      onCommit.mockClear();
      fireEvent.keyDown(textField(), { key: "Enter", keyCode: 13 });
      expect(onCommit).toHaveBeenCalled();
    });
  });
});

describe("Escape that belongs to the IME", () => {
  it.each(composing)("does not close the surrounding Dialog: %s", (_label, init) => {
    const onOpenChange = vi.fn();
    render(
      <Dialog open onOpenChange={onOpenChange}>
        <DialogContent>
          <DialogTitle>title</DialogTitle>
          <input aria-label="field" />
        </DialogContent>
      </Dialog>,
    );
    fireEvent.keyDown(screen.getByLabelText("field"), { key: "Escape", ...init });
    expect(onOpenChange).not.toHaveBeenCalled();
    fireEvent.keyDown(screen.getByLabelText("field"), { key: "Escape", keyCode: 27 });
    expect(onOpenChange).toHaveBeenCalledWith(false);
  });

  it.each(composing)("does not close the TreeSelect panel: %s", (_label, init) => {
    render(<TreeSelect aria-label="tree" searchable treeData={[{ label: "東京", value: "tokyo" }]} />);
    const trigger = screen.getByRole("combobox");
    fireEvent.click(trigger);
    const search = screen.getByTestId("tree-view-search-input");
    fireEvent.keyDown(search, { key: "Escape", ...init });
    expect(trigger).toHaveAttribute("aria-expanded", "true");
    fireEvent.keyDown(search, { key: "Escape", keyCode: 27 });
    expect(trigger).toHaveAttribute("aria-expanded", "false");
  });
});

describe("coverage", () => {
  const root = path.resolve(process.cwd(), "src/components");

  /** 文字を打てる欄を持つが、変換中のキーが部品の処理へ届かないもの */
  const EXEMPT: Record<string, string> = {
    TreeView: "キーを処理するのは項目だけで、検索欄は項目の外にある",
    Cascader: "InputBase は枠だけ。キーを受けるのは文字を打てない引き金",
    MultiSelect: "InputBase は枠だけ。キーを受けるのは文字を打てない引き金",
    DatePicker: "入力欄は readOnly で、変換が始まらない",
    Dropzone: "input は隠した type=file だけ",
    PhoneInput: "キーを処理するのは国の引き金のボタンで、番号の欄には処理が無い",
    Video: "input は type=range だけ",
  };

  const sourceOf = (dir: string): string =>
    fs
      .readdirSync(dir, { withFileTypes: true })
      .map((entry) => {
        const full = path.join(dir, entry.name);
        if (entry.isDirectory()) return sourceOf(full);
        return /\.tsx?$/.test(entry.name) && !/\.test\./.test(entry.name) ? fs.readFileSync(full, "utf8") : "";
      })
      .join("\n");

  const components = fs
    .readdirSync(root, { withFileTypes: true })
    .filter((category) => category.isDirectory() && category.name !== "_internal")
    .flatMap((category) =>
      fs
        .readdirSync(path.join(root, category.name), { withFileTypes: true })
        .filter((entry) => entry.isDirectory())
        .map((entry) => ({ name: entry.name, source: sourceOf(path.join(root, category.name, entry.name)) })),
    );

  const handlesKeysInTextField = (source: string) =>
    /<(input|textarea|Input|InputBase|Textarea|SearchInput)\b/.test(source) && /["'](Enter|Escape)["']/.test(source);

  const targets = components.filter(({ source }) => handlesKeysInTextField(source));

  it("finds the components it is meant to watch", () => {
    const names = targets.map(({ name }) => name);
    expect(names).toEqual(expect.arrayContaining(["ChatUI", "Select", "TagInput", "CommandPalette"]));
  });

  it("every component that handles Enter or Escape next to a text field checks isComposingKey", () => {
    const missing = targets
      .filter(({ name, source }) => !/\bisComposingKey\(/.test(source) && !EXEMPT[name])
      .map(({ name }) => name);
    expect(missing).toEqual([]);
  });

  it("has no stale exemptions", () => {
    const stale = Object.keys(EXEMPT).filter((name) => {
      const target = targets.find((t) => t.name === name);
      return !target || /\bisComposingKey\(/.test(target.source);
    });
    expect(stale).toEqual([]);
  });
});
