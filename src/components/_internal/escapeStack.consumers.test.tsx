import { useState, type ReactNode } from "react";
import { beforeEach, describe, expect, it, vi } from "vitest";
import { fireEvent, render, screen } from "@testing-library/react";
import { useEscapeLayer } from "./escapeStack";
import { JsonViewer } from "../data-display/JsonViewer/JsonViewer";
import { KanbanBoard } from "../data-display/Kanban/Kanban";
import { Tour } from "../feedback/Tour/Tour";
import { Mentions } from "../form/Mentions/Mentions";
import {
  CommandPalette,
  CommandPaletteContent,
  CommandPaletteInput,
  CommandPaletteTrigger,
} from "../navigation/CommandPalette/CommandPalette";
import { HamburgerMenu } from "../navigation/HamburgerMenu/HamburgerMenu";
import { Menubar } from "../navigation/Menubar/Menubar";
import { ContextMenu, ContextMenuItem } from "../overlay/ContextMenu/ContextMenu";

/**
 * Dialog や Drawer の中で開いたものに Escape を 1 回押したとき、外側まで閉じない部品。
 * 外側の代わりに、Dialog と同じ `useEscapeLayer` を先に積む。
 */
const Outer = ({ onClose, children }: { onClose: () => void; children: ReactNode }) => {
  useEscapeLayer(true, onClose);
  return <>{children}</>;
};

const Toggle = ({ children }: { children: (open: boolean, setOpen: (open: boolean) => void) => ReactNode }) => {
  const [open, setOpen] = useState(false);
  return <>{children(open, setOpen)}</>;
};

const columns = [
  { id: "todo", title: "To Do", items: [] },
  { id: "done", title: "Done", items: [] },
];

const CASES: { name: string; ui: ReactNode; open: () => void; isOpen: () => boolean }[] = [
  {
    name: "Kanban (move menu)",
    ui: (
      <KanbanBoard columns={columns}>
        <KanbanBoard.Column id="todo" title="To Do">
          <KanbanBoard.Card id="card-1">Card 1</KanbanBoard.Card>
        </KanbanBoard.Column>
      </KanbanBoard>
    ),
    open: () => {
      const button = screen.getByRole("button", { name: /^Move card/ });
      button.focus();
      fireEvent.click(button);
    },
    isOpen: () => screen.queryByRole("group", { name: "Move to column" }) !== null,
  },
  {
    name: "Menubar",
    ui: (
      <Menubar>
        <Menubar.Menu value="file">
          <Menubar.Trigger>File</Menubar.Trigger>
          <Menubar.Content>
            <Menubar.Item>New</Menubar.Item>
          </Menubar.Content>
        </Menubar.Menu>
      </Menubar>
    ),
    open: () => {
      screen.getByRole("menuitem", { name: "File" }).focus();
      fireEvent.click(screen.getByRole("menuitem", { name: "File" }));
    },
    isOpen: () => screen.getByRole("menuitem", { name: "File" }).getAttribute("aria-expanded") === "true",
  },
  {
    name: "HamburgerMenu",
    ui: <Toggle>{(open, setOpen) => <HamburgerMenu open={open} onOpenChange={setOpen} />}</Toggle>,
    open: () => fireEvent.click(screen.getByRole("button")),
    isOpen: () => screen.getByRole("button").getAttribute("aria-expanded") === "true",
  },
  {
    name: "Tour",
    ui: (
      <Toggle>
        {(open, setOpen) => (
          <>
            <button type="button" id="target" data-open={open} onClick={() => setOpen(true)}>
              Start
            </button>
            <Tour
              steps={[{ target: "#target", title: "Step", description: "First" }]}
              open={open}
              onClose={() => setOpen(false)}
            />
          </>
        )}
      </Toggle>
    ),
    open: () => fireEvent.click(screen.getByText("Start")),
    isOpen: () => screen.getByText("Start").dataset.open === "true",
  },
  {
    name: "Mentions",
    ui: <Mentions options={[{ id: "1", display: "Alice" }]} />,
    open: () => {
      const textarea = screen.getByRole("textbox");
      textarea.focus();
      fireEvent.change(textarea, { target: { value: "@", selectionStart: 1 } });
    },
    isOpen: () => screen.queryByRole("listbox") !== null,
  },
  {
    name: "JsonViewer (editing a value)",
    ui: <JsonViewer data={{ name: "foo" }} editable />,
    open: () => fireEvent.click(screen.getByText('"foo"')),
    isOpen: () => screen.queryByDisplayValue("foo") !== null,
  },
  {
    name: "ContextMenu",
    ui: (
      <ContextMenu menu={<ContextMenuItem>Copy</ContextMenuItem>}>
        <span data-testid="area">Area</span>
      </ContextMenu>
    ),
    // 右クリックで開いたときは、フォーカスが面に入らない。その形で測る
    open: () => fireEvent.contextMenu(screen.getByTestId("area")),
    isOpen: () => screen.queryByRole("menu") !== null,
  },
  {
    name: "CommandPalette",
    ui: (
      <CommandPalette>
        <CommandPaletteTrigger>Open palette</CommandPaletteTrigger>
        <CommandPaletteContent>
          <CommandPaletteInput placeholder="Search" />
        </CommandPaletteContent>
      </CommandPalette>
    ),
    open: () => {
      fireEvent.click(screen.getByText("Open palette"));
      screen.getByPlaceholderText("Search").focus();
    },
    isOpen: () => screen.queryByRole("dialog") !== null,
  },
];

describe("Escape inside an outer layer (Dialog / Drawer)", () => {
  beforeEach(() => {
    window.HTMLElement.prototype.scrollIntoView = vi.fn();
  });

  it.each(CASES)("$name: the first Escape closes only the inner one; the next one reaches the outer layer", async ({ ui, open, isOpen }) => {
    const onClose = vi.fn();
    render(<Outer onClose={onClose}>{ui}</Outer>);
    open();
    expect(isOpen()).toBe(true);

    fireEvent.keyDown(document.activeElement ?? document.body, { key: "Escape" });
    expect(onClose).not.toHaveBeenCalled();
    await vi.waitFor(() => expect(isOpen()).toBe(false));

    fireEvent.keyDown(document.activeElement ?? document.body, { key: "Escape" });
    expect(onClose).toHaveBeenCalledTimes(1);
  });
});
