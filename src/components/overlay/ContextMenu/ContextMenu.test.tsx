import { render, screen, fireEvent, waitFor } from "@testing-library/react";
import { describe, it, expect, vi } from "vitest";
import {
  ContextMenu,
  ContextMenuItem,
  ContextMenuDivider,
  ContextMenuGroup,
} from "./ContextMenu";
import { Table } from "../../data-display/Table/Table";

const menu = (
  <>
    <ContextMenuItem>Menu Item 1</ContextMenuItem>
  </>
);

describe("ContextMenu", () => {
  it("shows menu on right click", () => {
    render(
      <ContextMenu menu={menu}>
        <div data-testid="trigger">Right click me</div>
      </ContextMenu>,
    );

    expect(screen.queryByText("Menu Item 1")).not.toBeInTheDocument();

    fireEvent.contextMenu(screen.getByTestId("trigger"));

    expect(screen.getByText("Menu Item 1")).toBeInTheDocument();
  });

  it("hides menu on click outside", async () => {
    render(
      <ContextMenu menu={<ContextMenuItem>Menu Item 1</ContextMenuItem>}>
        <div data-testid="trigger">Trigger</div>
      </ContextMenu>,
    );

    fireEvent.contextMenu(screen.getByTestId("trigger"));
    expect(screen.getByText("Menu Item 1")).toBeInTheDocument();

    fireEvent.mouseDown(document.body);
    fireEvent.pointerDown(document.body);
    await waitFor(() => {
      expect(screen.queryByText("Menu Item 1")).not.toBeInTheDocument();
    }, { timeout: 2000 });
  });

  it("calls item onClick", () => {
    const handleClick = vi.fn();
    render(
      <ContextMenu
        menu={<ContextMenuItem onClick={handleClick}>Action</ContextMenuItem>}
      >
        <div data-testid="trigger">Trigger</div>
      </ContextMenu>,
    );

    fireEvent.contextMenu(screen.getByTestId("trigger"));
    fireEvent.click(screen.getByText("Action"));

    expect(handleClick).toHaveBeenCalled();
  });

  it("focuses the first item when opened", async () => {
    render(
      <ContextMenu
        menu={
          <>
            <ContextMenuItem>Item 1</ContextMenuItem>
            <ContextMenuItem>Item 2</ContextMenuItem>
          </>
        }
      >
        <div data-testid="trigger">Trigger</div>
      </ContextMenu>,
    );

    fireEvent.contextMenu(screen.getByTestId("trigger"));

    await waitFor(() => {
      expect(screen.getByText("Item 1").closest('[role="menuitem"]')).toHaveFocus();
    });
  });

  it("navigates with arrow keys", async () => {
    render(
      <ContextMenu
        menu={
          <>
            <ContextMenuItem>Item 1</ContextMenuItem>
            <ContextMenuItem>Item 2</ContextMenuItem>
          </>
        }
      >
        <div data-testid="trigger">Trigger</div>
      </ContextMenu>,
    );

    fireEvent.contextMenu(screen.getByTestId("trigger"));

    await waitFor(() => {
      expect(screen.getByText("Item 1").closest('[role="menuitem"]')).toHaveFocus();
    });

    const floatingMenu = document.querySelector('[role="menu"]') as HTMLElement;
    fireEvent.keyDown(floatingMenu, { key: "ArrowDown" });
    expect(screen.getByText("Item 2").closest('[role="menuitem"]')).toHaveFocus();

    fireEvent.keyDown(floatingMenu, { key: "ArrowUp" });
    expect(screen.getByText("Item 1").closest('[role="menuitem"]')).toHaveFocus();
  });

  // 文字を打つと、先頭が一致する項目へ移る（T425）。以前は Edit のまま動かなかった
  describe("typeahead", () => {
    const openTypeaheadMenu = async (onSelectAll = vi.fn()) => {
      render(
        <ContextMenu
          menu={
            <>
              <ContextMenuItem>Edit</ContextMenuItem>
              <ContextMenuItem>Copy</ContextMenuItem>
              <ContextMenuItem disabled>Paste</ContextMenuItem>
              <ContextMenuItem>Delete</ContextMenuItem>
              <ContextMenuItem>Cut</ContextMenuItem>
              <ContextMenuItem onClick={onSelectAll}>Select all</ContextMenuItem>
              <ContextMenuItem>Select none</ContextMenuItem>
            </>
          }
        >
          <div data-testid="trigger">Trigger</div>
        </ContextMenu>,
      );
      fireEvent.contextMenu(screen.getByTestId("trigger"));
      await waitFor(() => {
        expect(item("Edit")).toHaveFocus();
      });
      return document.querySelector('[role="menu"]') as HTMLElement;
    };
    const item = (name: string) => screen.getByText(name).closest('[role="menuitem"]');

    it("moves focus to the item starting with the typed letter", async () => {
      await openTypeaheadMenu();
      fireEvent.keyDown(item("Edit")!, { key: "d" });
      expect(item("Delete")).toHaveFocus();
    });

    it("cycles through items when the same letter is typed again", async () => {
      await openTypeaheadMenu();
      fireEvent.keyDown(item("Edit")!, { key: "c" });
      expect(item("Copy")).toHaveFocus();
      fireEvent.keyDown(item("Copy")!, { key: "c" });
      expect(item("Cut")).toHaveFocus();
    });

    it("skips disabled items", async () => {
      await openTypeaheadMenu();
      fireEvent.keyDown(item("Edit")!, { key: "p" });
      expect(item("Edit")).toHaveFocus();
    });

    it("treats a space as part of the typed text without selecting the item", async () => {
      const onSelectAll = vi.fn();
      await openTypeaheadMenu(onSelectAll);
      for (const key of ["s", "e", "l", "e", "c", "t", " "]) {
        fireEvent.keyDown(document.activeElement!, { key });
      }
      expect(item("Select all")).toHaveFocus();
      fireEvent.keyDown(document.activeElement!, { key: "n" });
      expect(item("Select none")).toHaveFocus();
      expect(onSelectAll).not.toHaveBeenCalled();
    });

    it("ignores letters typed with a modifier key", async () => {
      const floatingMenu = await openTypeaheadMenu();
      fireEvent.keyDown(floatingMenu, { key: "d", ctrlKey: true });
      expect(item("Edit")).toHaveFocus();
    });
  });

  // キーで選ぶと開いたままだった（クリックなら閉じる）
  it("closes the menu when an item is activated with Enter or Space", async () => {
    for (const key of ["Enter", " "]) {
      const handleClick = vi.fn();
      const { unmount } = render(
        <ContextMenu menu={<ContextMenuItem onClick={handleClick}>Item</ContextMenuItem>}>
          <div data-testid="trigger">Trigger</div>
        </ContextMenu>,
      );
      fireEvent.contextMenu(screen.getByTestId("trigger"));
      fireEvent.keyDown(screen.getByText("Item").closest('[role="menuitem"]')!, { key });
      expect(handleClick).toHaveBeenCalledTimes(1);
      await waitFor(() => {
        expect(screen.queryByRole("menu")).not.toBeInTheDocument();
      });
      unmount();
    }
  });

  it("keeps the menu open when a disabled item gets Enter", () => {
    render(
      <ContextMenu menu={<ContextMenuItem disabled>Item</ContextMenuItem>}>
        <div data-testid="trigger">Trigger</div>
      </ContextMenu>,
    );
    fireEvent.contextMenu(screen.getByTestId("trigger"));
    fireEvent.keyDown(screen.getByText("Item").closest('[role="menuitem"]')!, { key: "Enter" });
    expect(screen.getByRole("menu")).toBeInTheDocument();
  });

  it("does not open menu when disabled", () => {
    render(
      <ContextMenu menu={menu} disabled>
        <div data-testid="trigger">Trigger</div>
      </ContextMenu>,
    );

    fireEvent.contextMenu(screen.getByTestId("trigger"));

    expect(screen.queryByText("Menu Item 1")).not.toBeInTheDocument();
  });

  it("opens menu with Enter key", async () => {
    render(
      <ContextMenu menu={<ContextMenuItem>Item 1</ContextMenuItem>}>
        <div data-testid="trigger">Trigger</div>
      </ContextMenu>,
    );

    const container = screen.getByTestId("context-menu-trigger");
    fireEvent.keyDown(container, { key: "Enter" });

    await waitFor(() => {
      expect(screen.getByText("Item 1")).toBeInTheDocument();
    });
  });

  // Chrome は Shift+F10 とメニューキーを、要素の中央の座標で届ける（T499）
  it.each([
    ["Shift+F10", { key: "F10", shiftKey: true }, 0],
    ["the Menu key", { key: "ContextMenu" }, 0],
    ["assistive technology (button -1)", null, -1],
  ])("moves focus to the first item when opened with %s", async (_, key, button) => {
    render(
      <ContextMenu menu={<ContextMenuItem>Item 1</ContextMenuItem>}>
        <div data-testid="trigger">Trigger</div>
      </ContextMenu>,
    );

    const container = screen.getByTestId("context-menu-trigger");
    container.focus();
    if (key) fireEvent.keyDown(container, key);
    fireEvent.contextMenu(container, { clientX: 640, clientY: 360, button });

    await waitFor(() => expect(screen.getByRole("menuitem")).toHaveFocus());
  });

  it("leaves focus where it was when opened with the pointer, even after a menu key", async () => {
    render(
      <ContextMenu menu={<ContextMenuItem>Item 1</ContextMenuItem>}>
        <div data-testid="trigger">Trigger</div>
      </ContextMenu>,
    );

    const container = screen.getByTestId("context-menu-trigger");
    container.focus();
    fireEvent.keyDown(container, { key: "ContextMenu" });
    fireEvent.pointerDown(container, { button: 2 });
    fireEvent.contextMenu(container, { clientX: 640, clientY: 360, button: 2 });

    await waitFor(() => expect(screen.getByRole("menuitem")).toBeInTheDocument());
    await new Promise((resolve) => setTimeout(resolve, 50));
    expect(container).toHaveFocus();
  });

  it("describes how to open the menu, unless it is disabled", () => {
    const { rerender } = render(
      <ContextMenu menu={null}>
        <div>Trigger</div>
      </ContextMenu>,
    );
    const container = screen.getByTestId("context-menu-trigger");
    expect(container).toHaveAttribute("aria-description", expect.stringMatching(/Shift\+F10|context_menu/));

    rerender(
      <ContextMenu disabled menu={null}>
        <div>Trigger</div>
      </ContextMenu>,
    );
    expect(container).not.toHaveAttribute("aria-description");
  });

  it("opens menu with Space key", async () => {
    render(
      <ContextMenu menu={<ContextMenuItem>Item 1</ContextMenuItem>}>
        <div data-testid="trigger">Trigger</div>
      </ContextMenu>,
    );

    const container = screen.getByTestId("context-menu-trigger");
    fireEvent.keyDown(container, { key: " " });

    await waitFor(() => {
      expect(screen.getByText("Item 1")).toBeInTheDocument();
    });
  });

  it.each(["Enter", " "])("leaves %j to a control inside the region", (key) => {
    render(
      <ContextMenu menu={<ContextMenuItem>Item 1</ContextMenuItem>}>
        <button type="button">Inner</button>
        <input aria-label="Inner field" />
      </ContextMenu>,
    );

    for (const control of [screen.getByRole("button", { name: "Inner" }), screen.getByRole("textbox")]) {
      // fireEvent は preventDefault されると false を返す
      expect(fireEvent.keyDown(control, { key })).toBe(true);
      expect(screen.queryByText("Item 1")).not.toBeInTheDocument();
    }
  });

  it("does not open with keyboard when disabled", () => {
    render(
      <ContextMenu menu={menu} disabled>
        <div data-testid="trigger">Trigger</div>
      </ContextMenu>,
    );

    fireEvent.keyDown(screen.getByTestId("context-menu-trigger"), { key: "Enter" });
    expect(screen.queryByText("Menu Item 1")).not.toBeInTheDocument();
  });

  it("closes menu on Escape key in the floating menu", async () => {
    render(
      <ContextMenu menu={<ContextMenuItem>Item 1</ContextMenuItem>}>
        <div data-testid="trigger">Trigger</div>
      </ContextMenu>,
    );

    fireEvent.contextMenu(screen.getByTestId("trigger"));
    expect(screen.getByText("Item 1")).toBeInTheDocument();

    const floatingMenu = document.querySelector('[role="menu"]') as HTMLElement;
    fireEvent.keyDown(floatingMenu, { key: "Escape" });

    await waitFor(() => {
      expect(screen.queryByText("Item 1")).not.toBeInTheDocument();
    });
  });

  it("closes menu on Tab key in the floating menu", async () => {
    render(
      <ContextMenu menu={<ContextMenuItem>Item 1</ContextMenuItem>}>
        <div data-testid="trigger">Trigger</div>
      </ContextMenu>,
    );

    fireEvent.contextMenu(screen.getByTestId("trigger"));
    const floatingMenu = document.querySelector('[role="menu"]') as HTMLElement;
    fireEvent.keyDown(floatingMenu, { key: "Tab" });

    await waitFor(() => {
      expect(screen.queryByText("Item 1")).not.toBeInTheDocument();
    });
  });

  it("does not hide the page or leave broken references while the menu is open", () => {
    render(
      <ContextMenu menu={<ContextMenuItem>Item 1</ContextMenuItem>}>
        <div data-testid="trigger">Trigger</div>
      </ContextMenu>,
    );

    fireEvent.contextMenu(screen.getByTestId("trigger"));
    const floatingMenu = document.querySelector('[role="menu"]') as HTMLElement;
    // 背後を aria-hidden にしない（背後にフォーカスできる要素が残る）
    expect(screen.getByTestId("context-menu-trigger").closest('[aria-hidden="true"]')).toBeNull();
    // ガード（aria-hidden かつ tabindex=0）が無いことは実ブラウザで見る（vrt/contextmenu.e2e.spec.ts）。
    // jsdom では Floating UI がガードを出し、実ブラウザと食い違う。
    // 引き金は座標だけの仮想要素なので、その id を指す aria-labelledby は壊れた参照になる
    expect(floatingMenu).not.toHaveAttribute("aria-labelledby");
  });

  it("closes menu on click inside the floating menu", async () => {
    render(
      <ContextMenu menu={<ContextMenuItem>Item 1</ContextMenuItem>}>
        <div data-testid="trigger">Trigger</div>
      </ContextMenu>,
    );

    fireEvent.contextMenu(screen.getByTestId("trigger"));
    expect(screen.getByText("Item 1")).toBeInTheDocument();

    const floatingMenu = document.querySelector('[role="menu"]') as HTMLElement;
    fireEvent.click(floatingMenu);

    await waitFor(() => {
      expect(screen.queryByText("Item 1")).not.toBeInTheDocument();
    });
  });

  it("applies custom className to container", () => {
    const { container } = render(
      <ContextMenu menu={menu} className="my-class">
        <div>Trigger</div>
      </ContextMenu>,
    );
    expect(container.firstChild).toHaveClass("my-class");
  });

  it("sets tabIndex -1 on container when disabled", () => {
    render(
      <ContextMenu menu={menu} disabled>
        <div>Trigger</div>
      </ContextMenu>,
    );
    expect(screen.getByTestId("context-menu-trigger")).toHaveAttribute("tabIndex", "-1");
  });
});

describe("ContextMenuItem", () => {
  // 引き金の部品（Popover など）が差し込む onClick は event を読む。イベントなしで呼ぶと、
  // 項目を Popover の引き金にしたとき nativeEvent の例外で落ちていた（2026-11-24 の 7-4 で見つけた）
  it.each([
    ["click", (item: HTMLElement) => fireEvent.click(item)],
    ["Enter", (item: HTMLElement) => fireEvent.keyDown(item, { key: "Enter" })],
  ])("passes the event to onClick on %s", (_name, choose) => {
    const handleClick = vi.fn();
    render(
      <ContextMenu menu={<ContextMenuItem onClick={handleClick}>Archive</ContextMenuItem>}>
        <div data-testid="trigger">Trigger</div>
      </ContextMenu>,
    );

    fireEvent.contextMenu(screen.getByTestId("trigger"));
    choose(screen.getByText("Archive"));

    expect(handleClick.mock.calls[0][0]).toHaveProperty("nativeEvent");
  });

  it("does not call onClick when disabled", () => {
    const handleClick = vi.fn();
    render(
      <ContextMenu
        menu={
          <ContextMenuItem onClick={handleClick} disabled>
            Disabled Item
          </ContextMenuItem>
        }
      >
        <div data-testid="trigger">Trigger</div>
      </ContextMenu>,
    );

    fireEvent.contextMenu(screen.getByTestId("trigger"));
    fireEvent.click(screen.getByText("Disabled Item"));

    expect(handleClick).not.toHaveBeenCalled();
  });

  it("renders with icon", () => {
    render(
      <ContextMenu
        menu={
          <ContextMenuItem icon={<span data-testid="icon">★</span>}>
            With Icon
          </ContextMenuItem>
        }
      >
        <div data-testid="trigger">Trigger</div>
      </ContextMenu>,
    );

    fireEvent.contextMenu(screen.getByTestId("trigger"));
    expect(screen.getByTestId("icon")).toBeInTheDocument();
  });

  it("renders with danger style", () => {
    render(
      <ContextMenu
        menu={<ContextMenuItem danger>Delete</ContextMenuItem>}
      >
        <div data-testid="trigger">Trigger</div>
      </ContextMenu>,
    );

    fireEvent.contextMenu(screen.getByTestId("trigger"));
    const item = screen.getByText("Delete").closest('[role="menuitem"]');
    expect(item?.className).toMatch(/danger/);
  });

  it("works without onClick callback", () => {
    render(
      <ContextMenu
        menu={<ContextMenuItem>No Handler</ContextMenuItem>}
      >
        <div data-testid="trigger">Trigger</div>
      </ContextMenu>,
    );

    fireEvent.contextMenu(screen.getByTestId("trigger"));
    expect(() => fireEvent.click(screen.getByText("No Handler"))).not.toThrow();
  });

  it("applies custom className", () => {
    render(
      <ContextMenu
        menu={<ContextMenuItem className="my-item">Item</ContextMenuItem>}
      >
        <div data-testid="trigger">Trigger</div>
      </ContextMenu>,
    );

    fireEvent.contextMenu(screen.getByTestId("trigger"));
    expect(screen.getByText("Item").closest('[role="menuitem"]')).toHaveClass("my-item");
  });

  it("activates item with Enter key", () => {
    const handleClick = vi.fn();
    render(
      <ContextMenu
        menu={<ContextMenuItem onClick={handleClick}>Item</ContextMenuItem>}
      >
        <div data-testid="trigger">Trigger</div>
      </ContextMenu>,
    );

    fireEvent.contextMenu(screen.getByTestId("trigger"));
    const item = screen.getByText("Item").closest('[role="menuitem"]') as HTMLElement;
    fireEvent.keyDown(item, { key: "Enter" });

    expect(handleClick).toHaveBeenCalled();
  });
});

describe("ContextMenuDivider", () => {
  it("renders a separator element", () => {
    render(
      <ContextMenu menu={<ContextMenuDivider />}>
        <div data-testid="trigger">Trigger</div>
      </ContextMenu>,
    );

    fireEvent.contextMenu(screen.getByTestId("trigger"));
    expect(screen.getByRole("separator")).toBeInTheDocument();
  });

  it("applies custom className", () => {
    render(
      <ContextMenu menu={<ContextMenuDivider className="my-divider" />}>
        <div data-testid="trigger">Trigger</div>
      </ContextMenu>,
    );

    fireEvent.contextMenu(screen.getByTestId("trigger"));
    expect(screen.getByRole("separator")).toHaveClass("my-divider");
  });
});

describe("ContextMenuGroup", () => {
  it("renders children", () => {
    render(
      <ContextMenu
        menu={
          <ContextMenuGroup>
            <ContextMenuItem>Grouped Item</ContextMenuItem>
          </ContextMenuGroup>
        }
      >
        <div data-testid="trigger">Trigger</div>
      </ContextMenu>,
    );

    fireEvent.contextMenu(screen.getByTestId("trigger"));
    expect(screen.getByText("Grouped Item")).toBeInTheDocument();
  });

  it("renders title when provided", () => {
    render(
      <ContextMenu
        menu={
          <ContextMenuGroup title="Group Title">
            <ContextMenuItem>Item</ContextMenuItem>
          </ContextMenuGroup>
        }
      >
        <div data-testid="trigger">Trigger</div>
      </ContextMenu>,
    );

    fireEvent.contextMenu(screen.getByTestId("trigger"));
    expect(screen.getByText("Group Title")).toBeInTheDocument();
  });

  // T211: `role="group"` はあったが名前が無く、支援技術からは区切りが分からなかった。
  // **アクセシブル名で引く** ── クラス名や id を見ても「読み上げに出るか」の証拠に
  // ならない（testing-library は dom-accessibility-api で実際に名前を計算する）。
  it("グループにタイトルがアクセシブル名として付く", () => {
    render(
      <ContextMenu
        menu={
          <ContextMenuGroup title="Group Title">
            <ContextMenuItem>Item</ContextMenuItem>
          </ContextMenuGroup>
        }
      >
        <div data-testid="trigger">Trigger</div>
      </ContextMenu>,
    );

    fireEvent.contextMenu(screen.getByTestId("trigger"));
    expect(screen.getByRole("group", { name: "Group Title" })).toBeInTheDocument();
  });

  it("タイトルが無いときはグループに名前を付けない（空の labelledby を残さない）", () => {
    render(
      <ContextMenu
        menu={
          <ContextMenuGroup>
            <ContextMenuItem>Item</ContextMenuItem>
          </ContextMenuGroup>
        }
      >
        <div data-testid="trigger">Trigger</div>
      </ContextMenu>,
    );

    fireEvent.contextMenu(screen.getByTestId("trigger"));
    expect(screen.getByRole("group")).not.toHaveAttribute("aria-labelledby");
  });

  it("does not render title element when title is not provided", () => {
    render(
      <ContextMenu
        menu={
          <ContextMenuGroup>
            <ContextMenuItem>Item</ContextMenuItem>
          </ContextMenuGroup>
        }
      >
        <div data-testid="trigger">Trigger</div>
      </ContextMenu>,
    );

    fireEvent.contextMenu(screen.getByTestId("trigger"));
    expect(screen.queryByTestId("context-menu-group-title")).not.toBeInTheDocument();
  });

  it("applies custom className", () => {
    render(
      <ContextMenu
        menu={<ContextMenuGroup className="my-group"><ContextMenuItem>Item</ContextMenuItem></ContextMenuGroup>}
      >
        <div data-testid="trigger">Trigger</div>
      </ContextMenu>,
    );

    fireEvent.contextMenu(screen.getByTestId("trigger"));
    expect(screen.getByTestId("context-menu-group")).toHaveClass("my-group");
  });

  it("supports asChild on the trigger", () => {
    render(
      <ContextMenu asChild menu={<ContextMenuItem>Menu Item 1</ContextMenuItem>}>
        <div data-testid="trigger-slot">Right click me</div>
      </ContextMenu>,
    );
    const trigger = screen.getByTestId("trigger-slot");
    // role="button" / aria-haspopup は nested-interactive / aria-allowed-attr
    // 違反になるため付与しない（フォーカス可能な汎用領域）
    expect(trigger).toHaveAttribute("tabIndex", "0");
    fireEvent.contextMenu(trigger);
    expect(screen.getByText("Menu Item 1")).toBeInTheDocument();
  });

  it("supports asChild on ContextMenuItem", () => {
    const handleClick = vi.fn();
    render(
      <ContextMenu
        menu={
          <ContextMenuItem asChild onClick={handleClick}>
            <a href="/settings" data-testid="menu-link">
              Settings
            </a>
          </ContextMenuItem>
        }
      >
        <div data-testid="trigger">Trigger</div>
      </ContextMenu>,
    );
    fireEvent.contextMenu(screen.getByTestId("trigger"));
    const link = screen.getByTestId("menu-link");
    expect(link.tagName).toBe("A");
    expect(link).toHaveAttribute("role", "menuitem");
    fireEvent.click(link);
    expect(handleClick).toHaveBeenCalled();
  });
});

// T96: 表の行を包むと `<tbody>` の直下に `<div>` が出て表が組み上がらない。
// asChild で `<tr>` になるが、**それだけでは直らない** ── コンテナの
// `display: inline-block` が `<tr>` にマージされると行がインラインで流れ、
// ヘッダと本文の列が完全にずれる（tbody の子は tr のままなので、構造だけを
// 見る検査は素通りする）。**2 つを別々に固定する。**
describe("asChild inside a table (T96)", () => {
  const Rows = ({ asChild }: { asChild?: boolean }) => (
    <Table>
      <Table.Header>
        <Table.Row>
          <Table.Head>TC</Table.Head>
          <Table.Head>Text</Table.Head>
        </Table.Row>
      </Table.Header>
      <Table.Body data-testid="tbody">
        {["a", "b"].map((id) => (
          <ContextMenu key={id} menu={menu} asChild={asChild}>
            <Table.Row>
              <Table.Cell>{id}</Table.Cell>
              <Table.Cell>text {id}</Table.Cell>
            </Table.Row>
          </ContextMenu>
        ))}
      </Table.Body>
    </Table>
  );

  it("leaves only <tr> under <tbody>", () => {
    render(<Rows asChild />);
    const tbody = screen.getByTestId("tbody");
    expect([...tbody.children].map((c) => c.tagName)).toEqual(["TR", "TR"]);
  });

  it("does not merge the container display onto the row", () => {
    render(<Rows asChild />);
    const row = screen.getByTestId("tbody").querySelector("tr")!;
    // `container` は `display: inline-block` を持つ。`<tr>` に乗ると
    // 構造が正しいまま描画だけが崩れるので、クラス自体を付けない
    expect(row.className).not.toMatch(/container/);
    expect(row.className).toMatch(/wim-context-menu/);
  });

  it("still opens the menu from the row", () => {
    render(<Rows asChild />);
    fireEvent.contextMenu(screen.getByTestId("tbody").querySelector("tr")!);
    expect(screen.getByText("Menu Item 1")).toBeInTheDocument();
  });

  // 鳴ってはいけない経路: asChild でないときは従来どおりコンテナを出す
  it("keeps the container element when asChild is not set", () => {
    render(<Rows />);
    const tbody = screen.getByTestId("tbody");
    expect([...tbody.children].map((c) => c.tagName)).toEqual(["DIV", "DIV"]);
    expect((tbody.firstElementChild as HTMLElement).className).toMatch(/container/);
  });

  it("stays open when a disabled item is clicked", async () => {
    render(
      <ContextMenu menu={<ContextMenuItem disabled>Locked</ContextMenuItem>}><div>Trigger</div></ContextMenu>,
    );
    fireEvent.contextMenu(screen.getByText("Trigger"));
    fireEvent.click(screen.getByText("Locked"));
    await new Promise((resolve) => setTimeout(resolve, 400));
    expect(screen.getByText("Locked")).toBeInTheDocument();
  });

  it("leaves the browser's own menu alone when disabled", () => {
    const { rerender } = render(<ContextMenu menu={<span />} disabled><span>Area</span></ContextMenu>);
    expect(fireEvent.contextMenu(screen.getByText("Area"))).toBe(true);
    rerender(<ContextMenu menu={<span />}><span>Area</span></ContextMenu>);
    expect(fireEvent.contextMenu(screen.getByText("Area"))).toBe(false);
  });
});
