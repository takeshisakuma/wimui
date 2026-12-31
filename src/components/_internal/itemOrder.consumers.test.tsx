import React, { StrictMode, useState } from "react";
import { describe, it, expect, vi } from "vitest";
import { render, screen, fireEvent } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { Dropdown } from "../overlay/Dropdown/Dropdown";
import {
  CommandPalette,
  CommandPaletteContent,
  CommandPaletteInput,
  CommandPaletteItem,
  CommandPaletteList,
} from "../navigation/CommandPalette/CommandPalette";
import { Menubar } from "../navigation/Menubar/Menubar";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "../navigation/Tabs/Tabs";

// 項目の番号を、項目が並んだときに 1 回だけ決めていた部品。無効の項目・絞り込み・StrictMode・途中への追加で、
// 矢印キーの数え方と食い違っていた。並びは毎回 DOM から読む。
const DropdownDemo = () => (
  <Dropdown>
    <Dropdown.Trigger>open</Dropdown.Trigger>
    <Dropdown.Menu>
      <Dropdown.Item>one</Dropdown.Item>
      <Dropdown.Item disabled>two</Dropdown.Item>
      <Dropdown.Item>three</Dropdown.Item>
      <Dropdown.Item>four</Dropdown.Item>
    </Dropdown.Menu>
  </Dropdown>
);

const Palette = ({ onSelect, disabled }: { onSelect: (name: string) => void; disabled?: string }) => {
  const [query, setQuery] = useState("");
  return (
    <CommandPalette open onOpenChange={() => {}}>
      <CommandPaletteContent>
        <CommandPaletteInput value={query} onChange={setQuery} />
        <CommandPaletteList>
          {["alpha", "beta", "gamma"].filter((name) => name.includes(query)).map((name) => (
            <CommandPaletteItem key={name} disabled={name === disabled} onSelect={() => onSelect(name)}>
              {name}
            </CommandPaletteItem>
          ))}
        </CommandPaletteList>
      </CommandPaletteContent>
    </CommandPalette>
  );
};

describe("item order is read from the DOM", () => {
  it.each([["plain", React.Fragment], ["StrictMode", StrictMode]])("Dropdown: arrows visit every enabled item (%s)", async (_name, Wrapper) => {
    const user = userEvent.setup();
    render(<Wrapper><DropdownDemo /></Wrapper>);
    screen.getByText("open").focus();
    await user.keyboard("{Enter}");
    const visited = [document.activeElement?.textContent];
    for (let i = 0; i < 3; i++) {
      await user.keyboard("{ArrowDown}");
      visited.push(document.activeElement?.textContent);
    }
    expect(visited).toEqual(["one", "three", "four", "one"]);
  });

  it("CommandPalette: Enter runs the first result after filtering", async () => {
    const user = userEvent.setup();
    const onSelect = vi.fn();
    render(<Palette onSelect={onSelect} />);
    const input = screen.getByRole("combobox");
    await user.type(input, "gam");
    expect(input).toHaveAttribute("aria-activedescendant", screen.getByRole("option").id);
    await user.keyboard("{Enter}");
    expect(onSelect).toHaveBeenCalledExactlyOnceWith("gamma");
  });

  it.each([["plain", React.Fragment], ["StrictMode", StrictMode]])("CommandPalette: arrows skip a disabled item (%s)", async (_name, Wrapper) => {
    const user = userEvent.setup();
    const onSelect = vi.fn();
    render(<Wrapper><Palette onSelect={onSelect} disabled="beta" /></Wrapper>);
    await user.click(screen.getByRole("combobox"));
    await user.keyboard("{ArrowDown}{Enter}");
    expect(onSelect).toHaveBeenCalledExactlyOnceWith("gamma");
  });

  it("CommandPalette: has no active option when nothing matches", async () => {
    const user = userEvent.setup();
    render(<Palette onSelect={() => {}} />);
    await user.type(screen.getByRole("combobox"), "zzz");
    expect(screen.getByRole("combobox")).not.toHaveAttribute("aria-activedescendant");
  });

  it("Menubar: arrows skip a disabled menu and follow the DOM order", () => {
    const Bar = ({ names }: { names: string[] }) => (
      <Menubar>
        {names.map((name) => (
          <Menubar.Menu key={name} value={name}>
            <Menubar.Trigger disabled={name === "off"}>{name}</Menubar.Trigger>
          </Menubar.Menu>
        ))}
      </Menubar>
    );
    const { rerender } = render(<Bar names={["file", "off", "help"]} />);
    rerender(<Bar names={["file", "off", "edit", "help"]} />);
    screen.getByText("file").focus();
    fireEvent.keyDown(document.activeElement!, { key: "ArrowRight" });
    expect(document.activeElement).toHaveTextContent("edit");
  });

  it("Tabs: arrows follow the DOM order after a tab is inserted, and ids survive a space in the value", () => {
    const Bar = ({ names }: { names: string[] }) => (
      <Tabs defaultValue="First tab">
        <TabsList>{names.map((name) => <TabsTrigger key={name} value={name}>{name}</TabsTrigger>)}</TabsList>
        {names.map((name) => <TabsContent key={name} value={name}>panel of {name}</TabsContent>)}
      </Tabs>
    );
    const { rerender } = render(<Bar names={["First tab", "Last tab"]} />);
    rerender(<Bar names={["First tab", "Middle tab", "Last tab"]} />);
    expect(screen.getByRole("tabpanel", { name: "First tab" })).toBeInTheDocument();
    fireEvent.keyDown(screen.getByRole("tab", { name: "First tab" }), { key: "ArrowRight" });
    expect(document.activeElement).toHaveTextContent("Middle tab");
  });
});

describe("user handlers are not dropped", () => {
  it("Dropdown: root, trigger and item call the handlers that were passed", () => {
    const calls: string[] = [];
    render(
      <Dropdown onKeyDown={() => calls.push("root")}>
        <Dropdown.Trigger onClick={() => calls.push("trigger")}>open</Dropdown.Trigger>
        <Dropdown.Menu>
          <Dropdown.Item onFocus={() => calls.push("focus")} onKeyDown={() => calls.push("key")}>one</Dropdown.Item>
        </Dropdown.Menu>
      </Dropdown>,
    );
    fireEvent.click(screen.getByText("open"));
    fireEvent.keyDown(screen.getByRole("menuitem"), { key: "ArrowDown" });
    expect(calls).toEqual(["trigger", "focus", "key", "root"]);
  });

  it("Menubar.Trigger: onClick runs and the menu still opens", () => {
    const onClick = vi.fn();
    render(
      <Menubar>
        <Menubar.Menu value="file"><Menubar.Trigger onClick={onClick}>File</Menubar.Trigger></Menubar.Menu>
      </Menubar>,
    );
    fireEvent.click(screen.getByText("File"));
    expect(onClick).toHaveBeenCalledOnce();
    expect(screen.getByText("File").closest("button")).toHaveAttribute("aria-expanded", "true");
  });
});
