import React from "react";
import { render, screen, fireEvent, waitFor, within } from "@testing-library/react";
import { describe, it, expect, vi } from "vitest";
import { KanbanBoard } from "./Kanban";
import styles from "./kanban.module.scss";

vi.mock("react-i18next", async () => ({
  // useWimTranslation（内蔵 i18next フォールバック）が参照する API
  I18nContext: (await import("react")).createContext(null),
  getI18n: () => undefined,
  useTranslation: () => ({
    t: (key: string) => key,
  }),
}));

const mockColumns = [
  { id: "todo", title: "To Do", items: [] },
  { id: "done", title: "Done", items: [] },
];

const DefaultBoard = ({
  onCardMove,
}: {
  onCardMove?: (cardId: string, fromColumnId: string, toColumnId: string) => void;
}) => (
  <KanbanBoard onCardMove={onCardMove} columns={mockColumns}>
    <KanbanBoard.Column id="todo" title="To Do" cardCount={2}>
      <KanbanBoard.Card id="card-1">Card 1</KanbanBoard.Card>
      <KanbanBoard.Card id="card-2">Card 2</KanbanBoard.Card>
    </KanbanBoard.Column>
    <KanbanBoard.Column id="done" title="Done" cardCount={1}>
      <KanbanBoard.Card id="card-3">Card 3</KanbanBoard.Card>
    </KanbanBoard.Column>
  </KanbanBoard>
);

describe("KanbanBoard", () => {
  it("renders board with role region", () => {
    render(<DefaultBoard />);
    expect(screen.getByRole("region")).toBeInTheDocument();
  });

  // はみ出したときに止まることは _internal/scrollTabStop.consumers.test.tsx（jsdom は寸法を持たない）
  it("is not a Tab stop while the board fits", () => {
    render(<DefaultBoard />);
    expect(screen.getByRole("region")).not.toHaveAttribute("tabindex");
  });

  // T211: 列見出しは素の `div` で、列そのものにもロールと名前が無かったため、
  // 支援技術からは**どのカードがどの列のものか分からなかった**。
  // クラス名や id ではなく**アクセシブル名で引く**（読み上げに出ることの証拠になる）。
  it("列がタイトルをアクセシブル名として持つ", () => {
    render(<DefaultBoard />);
    expect(screen.getByRole("group", { name: "To Do" })).toBeInTheDocument();
    expect(screen.getByRole("group", { name: "Done" })).toBeInTheDocument();
  });

  it("カードだけの列は、カードをリストの項目として出す", () => {
    render(<DefaultBoard />);
    const todo = screen.getByRole("group", { name: "To Do" });
    const list = within(todo).getByRole("list");
    expect(within(list).getAllByRole("listitem")).toHaveLength(2);
  });

  it("columns で渡した列も、カードをリストの項目として出す", () => {
    render(
      <KanbanBoard
        columns={[{ id: "todo", title: "To Do", items: [{ id: "a", content: "A" }] }]}
      />,
    );
    expect(screen.getAllByRole("listitem")).toHaveLength(1);
  });

  it("空の列と、カード以外が混ざる列は、リストにしない", () => {
    render(
      <KanbanBoard>
        <KanbanBoard.Column id="empty" title="Empty" />
        <KanbanBoard.Column id="mixed" title="Mixed">
          <KanbanBoard.Card id="card">Card</KanbanBoard.Card>
          <button type="button">Add</button>
        </KanbanBoard.Column>
      </KanbanBoard>,
    );
    expect(screen.queryByRole("list")).not.toBeInTheDocument();
    expect(screen.queryByRole("listitem")).not.toBeInTheDocument();
  });

  it("renders columns with titles", () => {
    render(<DefaultBoard />);
    expect(screen.getByText("To Do")).toBeInTheDocument();
    expect(screen.getByText("Done")).toBeInTheDocument();
  });

  it("renders cards", () => {
    render(<DefaultBoard />);
    expect(screen.getByText("Card 1")).toBeInTheDocument();
    expect(screen.getByText("Card 2")).toBeInTheDocument();
    expect(screen.getByText("Card 3")).toBeInTheDocument();
  });

  it("renders card count badges", () => {
    render(<DefaultBoard />);
    // 枚数は「見える数字（aria-hidden）」と「読み上げ用テキスト」に分かれている
    // ── 素の div に aria-label を付けても読まれる保証が無いため（T205）。
    expect(screen.getByText("Cards: 2")).toBeInTheDocument();
    expect(screen.getByText("Cards: 1")).toBeInTheDocument();
  });

  it("calls onCardMove when card dropped on different column", () => {
    const onCardMove = vi.fn();
    const { container } = render(<DefaultBoard onCardMove={onCardMove} />);

    const card = container.querySelector(`.${styles.card}`)!;
    const doneColumn = container.querySelectorAll(`.${styles.column}`)[1]!;

    const dataTransfer = {
      setData: vi.fn(),
      getData: vi.fn(() => "todo:card-1"),
      effectAllowed: "",
    };

    fireEvent.dragStart(card, { dataTransfer });
    fireEvent.dragOver(doneColumn);
    fireEvent.drop(doneColumn, { dataTransfer });

    expect(onCardMove).toHaveBeenCalledWith("card-1", "todo", "done");
  });

  it("calls onCardMove when dropped on same column (reordering)", () => {
    const onCardMove = vi.fn();
    const { container } = render(<DefaultBoard onCardMove={onCardMove} />);

    const card = container.querySelector(`.${styles.card}`)!;
    const todoColumn = container.querySelector(`.${styles.column}`)!;

    const dataTransfer = {
      setData: vi.fn(),
      getData: vi.fn(() => "todo:card-1"),
      effectAllowed: "",
    };

    fireEvent.dragStart(card, { dataTransfer });
    fireEvent.dragOver(todoColumn);
    fireEvent.drop(todoColumn, { dataTransfer });

    expect(onCardMove).toHaveBeenCalledWith("card-1", "todo", "todo");
  });

  it("disabled card is not draggable", () => {
    render(
      <KanbanBoard columns={mockColumns}>
        <KanbanBoard.Column id="todo" title="To Do">
          <KanbanBoard.Card id="card-disabled" disabled>
            Disabled Card
          </KanbanBoard.Card>
        </KanbanBoard.Column>
      </KanbanBoard>,
    );
    const card = screen.getByText("Disabled Card").closest(`.${styles.card}`)!;
    expect(card).toHaveClass(styles.disabled);
    expect(card).not.toHaveAttribute("draggable", "true");
  });

  it("applies custom className to board", () => {
    const { container } = render(
      <KanbanBoard className="custom-board">
        <KanbanBoard.Column id="col" title="Col" />
      </KanbanBoard>,
    );
    expect(container.firstChild).toHaveClass("custom-board");
  });

  it("supports compound component syntax", () => {
    render(
      <KanbanBoard>
        <KanbanBoard.Column id="col" title="Col">
          <KanbanBoard.Card id="card">Content</KanbanBoard.Card>
        </KanbanBoard.Column>
      </KanbanBoard>,
    );
    expect(screen.getByText("Content")).toBeInTheDocument();
  });

  it("shows move menu when move button is clicked", async () => {
    render(<DefaultBoard />);
    const moveBtns = screen.getAllByRole("button", { name: /^Move card/ });
    fireEvent.click(moveBtns[0]);
    await waitFor(() => {
      expect(screen.getByRole("group", { name: "Move to column" })).toBeInTheDocument();
    });
    expect(moveBtns[0]).toHaveAttribute("aria-expanded", "true");
  });

  it("calls onCardMove via move menu", async () => {
    const onCardMove = vi.fn();
    render(<DefaultBoard onCardMove={onCardMove} />);

    const moveBtns = screen.getAllByRole("button", { name: /^Move card/ });
    fireEvent.click(moveBtns[0]);

    await waitFor(() => {
      expect(screen.getByRole("group", { name: "Move to column" })).toBeInTheDocument();
    });

    fireEvent.click(screen.getByRole("button", { name: "Done" }));
    expect(onCardMove).toHaveBeenCalledWith("card-1", "todo", "done");
  });

  // T379: 移動ボタンは、マウスのドラッグができない人がカードを動かす唯一の経路
  describe("moving a card without dragging (T379)", () => {
    const StatefulBoard = () => {
      const [cols, setCols] = React.useState([
        { id: "todo", title: "To Do", items: [{ id: "card-1", content: "Card 1" }] },
        { id: "done", title: "Done", items: [] as { id: string; content: string }[] },
      ]);
      return (
        <KanbanBoard
          columns={cols}
          onMove={(itemId, from, to) =>
            setCols((prev) => {
              const item = prev.find((c) => c.id === from)!.items.find((i) => i.id === itemId)!;
              return prev.map((c) =>
                c.id === from
                  ? { ...c, items: c.items.filter((i) => i.id !== itemId) }
                  : c.id === to
                    ? { ...c, items: [...c.items, item] }
                    : c,
              );
            })
          }
        />
      );
    };

    it("closes the menu with Escape and returns focus to the move button", async () => {
      render(<DefaultBoard />);
      const moveBtn = screen.getAllByRole("button", { name: /^Move card/ })[0];
      fireEvent.click(moveBtn);
      const done = await screen.findByRole("button", { name: "Done" });
      done.focus();
      fireEvent.keyDown(done, { key: "Escape" });
      expect(screen.queryByRole("group", { name: "Move to column" })).not.toBeInTheDocument();
      expect(moveBtn).toHaveFocus();
      expect(moveBtn).toHaveAttribute("aria-expanded", "false");
    });

    it("keeps focus on the moved card's move button in its new column", async () => {
      render(<StatefulBoard />);
      fireEvent.click(screen.getByRole("button", { name: /^Move card/ }));
      fireEvent.click(await screen.findByRole("button", { name: "Done" }));

      const doneColumn = screen.getByRole("group", { name: "Done" });
      await waitFor(() => {
        expect(within(doneColumn).getByRole("button", { name: /^Move card/ })).toHaveFocus();
      });
    });

    it("announces the destination column after the move", async () => {
      render(<StatefulBoard />);
      fireEvent.click(screen.getByRole("button", { name: /^Move card/ }));
      fireEvent.click(await screen.findByRole("button", { name: "Done" }));

      // 文はフォーカスの読み上げと重ならないよう遅れて入る（内蔵の翻訳で英語になる）
      await waitFor(
        () => {
          expect(screen.getByRole("status")).toHaveTextContent("Moved to Done");
        },
        { timeout: 2000 },
      );
    });

    it("keeps the move button in the tab order on pointer devices", () => {
      render(<DefaultBoard />);
      for (const btn of screen.getAllByRole("button", { name: /^Move card/ })) {
        expect(btn).not.toHaveAttribute("tabindex", "-1");
        expect(btn).toBeEnabled();
      }
    });
  });

  it("renders columns and cards via columns prop (prop-driven)", () => {
    const columnsWithItems = [
      {
        id: "c1",
        title: "Col 1",
        items: [{ id: "i1", content: "Item 1" }],
      },
    ];
    render(<KanbanBoard columns={columnsWithItems} />);
    expect(screen.getByText("Col 1")).toBeInTheDocument();
    expect(screen.getByText("Item 1")).toBeInTheDocument();
  });

  it("supports asChild prop", () => {
    render(
      <KanbanBoard asChild>
        <section data-testid="kanban-section">
          <KanbanBoard.Column id="c1" title="Col 1" />
        </section>
      </KanbanBoard>,
    );
    const element = screen.getByTestId("kanban-section");
    expect(element.tagName).toBe("SECTION");
    expect(element).toHaveClass(styles.root);
  });

  it("forwards ref to the board element", () => {
    const ref = React.createRef<HTMLDivElement>();
    render(
      <KanbanBoard ref={ref}>
        <KanbanBoard.Column id="c" title="T" />
      </KanbanBoard>,
    );
    expect(ref.current).toBeInstanceOf(HTMLDivElement);
  });

  it("applies touch class when forceMobileUI is true", () => {
    const { container } = render(
      <KanbanBoard forceMobileUI>
        <KanbanBoard.Column id="todo" title="To Do" />
      </KanbanBoard>,
    );
    expect(container.firstChild).toHaveClass(styles.touch);
  });

  it("calls onMove when provided instead of onCardMove", () => {
    const onMove = vi.fn();
    const { container } = render(
      <KanbanBoard
        onMove={onMove}
        columns={[
          { id: "todo", title: "To Do", items: [{ id: "card-1", content: "C1" }] },
          { id: "done", title: "Done", items: [] },
        ]}
      >
        <KanbanBoard.Column id="todo" title="To Do">
          <KanbanBoard.Card id="card-1">C1</KanbanBoard.Card>
        </KanbanBoard.Column>
        <KanbanBoard.Column id="done" title="Done" />
      </KanbanBoard>,
    );

    const card = container.querySelector(`.${styles.card}`)!;
    const doneColumn = container.querySelectorAll(`.${styles.column}`)[1]!;

    const dataTransfer = {
      setData: vi.fn(),
      getData: vi.fn(() => "todo:card-1"),
      effectAllowed: "",
    };

    fireEvent.dragStart(card, { dataTransfer });
    fireEvent.drop(doneColumn, { dataTransfer });

    expect(onMove).toHaveBeenCalledWith("card-1", "todo", "done");
  });

  // T460: 以前はどのカードの移動ボタンも「Move card」で、読み上げでは区別できなかった
  it("names each move button after its card", () => {
    render(
      <KanbanBoard
        columns={[
          { id: "todo", title: "To Do", items: [{ id: "1", content: "Fix login" }, { id: "2", content: <><b>Write docs</b><span>Sato</span></> }] },
          { id: "done", title: "Done", items: [] },
        ]}
      />,
    );
    expect(screen.getByRole("button", { name: "Move card Fix login" })).toBeInTheDocument();
    expect(screen.getByRole("button", { name: /^Move card Write docs ?Sato$/ })).toBeInTheDocument();
  });

  it("clears the dragging look when a drag is cancelled", () => {
    const { container } = render(<DefaultBoard />);
    const card = container.querySelector(`.${styles.card}`)!;
    fireEvent.dragStart(card, { dataTransfer: { setData: vi.fn(), effectAllowed: "" } });
    expect(card).toHaveClass(styles.dragging);
    fireEvent.dragEnd(card);
    expect(card).not.toHaveClass(styles.dragging);
  });

  it("ignores text dropped from outside the board", () => {
    const onCardMove = vi.fn();
    const { container } = render(<DefaultBoard onCardMove={onCardMove} />);
    fireEvent.drop(container.querySelector(`.${styles.column}`)!, {
      dataTransfer: { getData: () => "https://example.com" },
    });
    expect(onCardMove).not.toHaveBeenCalled();
  });

  it("moves cards whose ids contain a colon", () => {
    const onMove = vi.fn();
    const { container } = render(
      <KanbanBoard
        onMove={onMove}
        columns={[
          { id: "s:1", title: "A", items: [{ id: "c:1", content: "Card" }] },
          { id: "s:2", title: "B", items: [] },
        ]}
      />,
    );
    const data = { dataTransfer: { setData: vi.fn(), getData: () => "s:1:c:1", effectAllowed: "" } };
    fireEvent.dragStart(container.querySelector(`.${styles.card}`)!, data);
    fireEvent.drop(container.querySelectorAll(`.${styles.column}`)[1], data);
    expect(onMove).toHaveBeenCalledWith("c:1", "s:1", "s:2");
  });
});
