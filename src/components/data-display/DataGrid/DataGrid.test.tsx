import React from "react";
import { createPortal } from "react-dom";
import { render, screen, fireEvent, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, it, expect, vi } from "vitest";
import { DataGrid } from "./DataGrid";
import styles from "./datagrid.module.scss";
import tableStyles from "../Table/table.module.scss";
import paginationStyles from "../../navigation/Pagination/pagination.module.scss";

describe("DataGrid", () => {
  const mockColumns = [
    { key: "id", title: "ID", sortable: true },
    { key: "name", title: "Name", sortable: true },
    { key: "age", title: "Age", sortable: false },
  ];

  const mockRows = [
    { id: "1", name: "Alice", age: 25 },
    { id: "2", name: "Bob", age: 30 },
    { id: "3", name: "Charlie", age: 35 },
  ];

  it("renders the DataGrid with columns and rows", () => {
    render(<DataGrid columns={mockColumns} data={mockRows} />);

    expect(screen.getByText("ID")).toBeInTheDocument();
    expect(screen.getByText("Name")).toBeInTheDocument();
    expect(screen.getByText("Age")).toBeInTheDocument();

    expect(screen.getByText("Alice")).toBeInTheDocument();
    expect(screen.getByText("Bob")).toBeInTheDocument();
    expect(screen.getByText("Charlie")).toBeInTheDocument();
  });

  // T85/T93: 中身を止めるのは `maxWidth` だけ。`width` は列幅の**下限**のまま。
  // 表は `table-layout: auto` なので、セル自身の `width` / `max-width` では
  // 中身に押し負ける ── 内側をブロックで包んで初めて頭打ちになる。
  describe("column width / maxWidth", () => {
    const widthColumns = [
      { key: "id", title: "ID" },
      { key: "name", title: "Name", width: "16rem", maxWidth: "16rem" },
      { key: "age", title: "Age", maxWidth: 120 },
      { key: "city", title: "City", width: 200 },
    ];

    const widthRows = mockRows.map((r, i) => ({
      ...r,
      city: ["Tokyo", "Lisbon", "Oslo"][i],
    }));

    const cellFor = (text: string) =>
      screen.getByText(text).closest("td") as HTMLElement;

    it("caps a cell whose column declares a maxWidth", () => {
      render(<DataGrid columns={widthColumns} data={widthRows} />);
      const wrapper = cellFor("Alice").firstElementChild as HTMLElement;
      expect(wrapper.tagName).toBe("DIV");
      expect(wrapper.style.maxWidth).toBe("16rem");
    });

    it("accepts a numeric maxWidth", () => {
      render(<DataGrid columns={widthColumns} data={widthRows} />);
      const wrapper = cellFor("25").firstElementChild as HTMLElement;
      expect(wrapper.style.maxWidth).toBe("120px");
    });

    // T93: `width` だけの列を包むと、同じ 1 つの値が「列幅の下限」と
    // 「中身の上限」を兼ねてしまう。#277 はそうなっており、表が余りを配ると
    // 列だけ広がって中身は宣言幅で切られ、右に空白が残った。
    it("does not cap a column that only declares a width", () => {
      render(<DataGrid columns={widthColumns} data={widthRows} />);
      expect(cellFor("Tokyo").firstElementChild).toBeNull();
    });

    it("does not wrap cells of columns without either", () => {
      render(<DataGrid columns={widthColumns} data={widthRows} />);
      // 既存の描画を変えないことの担保。包むと DOM が 1 段深くなる。
      expect(cellFor("1").firstElementChild).toBeNull();
    });

    it("still declares width and min-width on the header", () => {
      render(<DataGrid columns={widthColumns} data={widthRows} />);
      const th = screen.getByText("Name").closest("th") as HTMLElement;
      expect(th.style.width).toBe("16rem");
      expect(th.style.minWidth).toBe("16rem");
    });

    // `maxWidth` は列幅の宣言ではないので、`width` を持たない列のヘッダには
    // 何も出さない（出すと下限として効いてしまい T93 に戻る）。
    it("does not put maxWidth on the header", () => {
      render(<DataGrid columns={widthColumns} data={widthRows} />);
      const th = screen.getByText("Age").closest("th") as HTMLElement;
      expect(th.style.width).toBe("");
      expect(th.style.maxWidth).toBe("");
    });
  });

  it("renders empty state when no rows", () => {
    render(
      <DataGrid columns={mockColumns} data={[]} emptyMessage="No data found" />,
    );

    expect(screen.getByText("No data found")).toBeInTheDocument();
  });

  // T440: 既定が無いと、行が 0 件の表は見出しだけになり、空なのか分からなかった。
  it("shows a default empty message when emptyMessage is not given", () => {
    render(<DataGrid columns={mockColumns} data={[]} />);
    expect(screen.getByText("No data")).toBeInTheDocument();
  });

  it("shows nothing when emptyMessage is null", () => {
    render(<DataGrid columns={mockColumns} data={[]} emptyMessage={null} />);
    expect(screen.queryByText("No data")).not.toBeInTheDocument();
  });

  it("does not claim there is no data during a blocking load", () => {
    render(<DataGrid columns={mockColumns} data={[]} loading />);
    expect(screen.queryByText("No data")).not.toBeInTheDocument();
  });

  // T353: 空の表示を role="status" ごと差し込んでも読まれなかった（ナレーター + Chrome）。
  // 行が 0 になったら、先に在る領域へ文字を書く。ReactNode を渡しても文字で告げる
  it("announces the empty message when the rows run out, from a region that was already there", () => {
    const { rerender } = render(
      <DataGrid columns={mockColumns} data={mockRows} emptyMessage={<span>No <b>users</b> found</span>} />,
    );
    const regions = screen.getAllByRole("status");
    rerender(<DataGrid columns={mockColumns} data={[]} emptyMessage={<span>No <b>users</b> found</span>} />);
    expect(screen.getAllByRole("status")).toEqual(regions);
    expect(regions.some((r) => r.textContent === "No users found")).toBe(true);
  });

  // T446: データの無い最初の読み込みで、見出しだけになり、届いた途端に伸びていた
  it("holds a page of empty rows during a first load with no data", () => {
    const { container, rerender } = render(<DataGrid columns={mockColumns} data={[]} loading />);
    expect(container.querySelectorAll("[data-placeholder-row]")).toHaveLength(5);
    rerender(
      <DataGrid
        columns={mockColumns}
        data={[]}
        loading
        pagination={{ current: 1, pageSize: 8, total: 20, onChange: () => {} }}
      />,
    );
    expect(container.querySelectorAll("[data-placeholder-row]")).toHaveLength(8);
    container.querySelectorAll("[data-placeholder-row]").forEach((row) => {
      expect(row).toHaveAttribute("aria-hidden", "true");
    });
    rerender(<DataGrid columns={mockColumns} data={mockRows} />);
    expect(container.querySelectorAll("[data-placeholder-row]")).toHaveLength(0);
  });

  it("renders loading state", () => {
    const { container } = render(<DataGrid columns={mockColumns} data={mockRows} loading />);

    expect(container.firstChild).toHaveClass(styles.loading);
  });

  it("blocks interaction while blocking, but not while refreshing", () => {
    const blocking = render(
      <DataGrid columns={mockColumns} data={mockRows} loading="blocking" />,
    );
    const blockingRoot = blocking.container.firstChild as HTMLElement;
    expect(blockingRoot).toHaveAttribute("aria-busy", "true");
    expect(blockingRoot).toHaveClass(styles.loading);
    expect(blockingRoot.querySelector("[inert]")).not.toBeNull();
    blocking.unmount();

    // refresh は「更新中」を告げるだけ。行は読めるし触れる（inert を付けない）。
    // 減光もしない: 不透明度を落とすと二次テキストが AA を割るため。
    const refreshing = render(
      <DataGrid columns={mockColumns} data={mockRows} loading="refresh" />,
    );
    const refreshingRoot = refreshing.container.firstChild as HTMLElement;
    expect(refreshingRoot).toHaveAttribute("aria-busy", "true");
    expect(refreshingRoot).not.toHaveClass(styles.loading);
    expect(refreshingRoot.querySelector("[inert]")).toBeNull();
  });

  it("handles selection", async () => {
    const user = userEvent.setup();
    const onSelectionChange = vi.fn();

    render(
      <DataGrid
        columns={mockColumns}
        data={mockRows}
        selection
        selectedRowKeys={[]}
        onSelectionChange={onSelectionChange}
      />,
    );

    const checkboxes = screen.getAllByRole("checkbox");
    await user.click(checkboxes[1]); // Click first row checkbox

    expect(onSelectionChange).toHaveBeenCalledWith(["1"], expect.any(Array));
  });

  it("handles select all", async () => {
    const user = userEvent.setup();
    const onSelectionChange = vi.fn();

    render(
      <DataGrid
        columns={mockColumns}
        data={mockRows}
        selection
        selectedRowKeys={[]}
        onSelectionChange={onSelectionChange}
      />,
    );

    const selectAllCheckbox = screen.getAllByRole("checkbox")[0];
    await user.click(selectAllCheckbox);

    expect(onSelectionChange).toHaveBeenCalledWith(["1", "2", "3"], expect.any(Array));
  });

  it("handles sorting", async () => {
    const user = userEvent.setup();
    const onSort = vi.fn();

    render(
      <DataGrid
        columns={mockColumns}
        data={mockRows}
        sortConfig={{ key: "id", direction: "none" }}
        onSortChange={onSort}
      />,
    );

    const idHeader = screen.getByText("ID").closest("th");
    if (idHeader) {
      await user.click(idHeader);
    }

    expect(onSort).toHaveBeenCalledWith("id", "asc");
  });

  it("renders pagination when provided", () => {
    const pagination = {
      total: 100,
      pageSize: 10,
      current: 1,
      onChange: vi.fn(),
    };

    const { container } = render(
      <DataGrid
        columns={mockColumns}
        data={mockRows}
        pagination={pagination}
      />,
    );

    expect(container.querySelector(`.${paginationStyles.root}`)).toBeInTheDocument();
  });

  it("applies custom render function", () => {
    const columnsWithRender = [
      {
        key: "name",
        title: "Name",
        render: (value: unknown) => (
          <strong>{(value as string).toUpperCase()}</strong>
        ),
      },
    ];

    render(<DataGrid columns={columnsWithRender} data={mockRows} />);

    expect(screen.getByText("ALICE")).toBeInTheDocument();
    expect(screen.getByText("BOB")).toBeInTheDocument();
  });
  it("handles keyboard navigation", async () => {
    // Add an interactive column to test Enter/Space
    const interactiveCols = [
      ...mockColumns,
      {
        key: "action",
        title: "Action",
        render: (_: unknown, row: { id: number | string }) => <button data-testid={`btn-${row.id}`}>Action</button>
      }
    ];

    const { container } = render(<DataGrid columns={interactiveCols} data={mockRows} />);
    const grid = screen.getByRole("grid");
    
    // Initial state: -1, 0
    fireEvent.keyDown(grid, { key: "ArrowDown" });
    // Should focus first row, first cell (row 0, col 0)
    
    await waitFor(() => {
      expect(container.querySelector('[data-row="0"][data-col="0"]')).toHaveAttribute("tabindex", "0");
    });
    
    // ArrowRight -> row 0, col 1
    fireEvent.keyDown(grid, { key: "ArrowRight" });
    await waitFor(() => {
      expect(container.querySelector('[data-row="0"][data-col="1"]')).toHaveAttribute("tabindex", "0");
    });

    // ArrowLeft -> row 0, col 0
    fireEvent.keyDown(grid, { key: "ArrowLeft" });
    await waitFor(() => {
      expect(container.querySelector('[data-row="0"][data-col="0"]')).toHaveAttribute("tabindex", "0");
    });

    // ArrowUp -> row -1, col 0 (header)
    fireEvent.keyDown(grid, { key: "ArrowUp" });
    await waitFor(() => {
      expect(container.querySelector('[data-row="-1"][data-col="0"]')).toHaveAttribute("tabindex", "0");
    });

    // End -> row -1, col 3
    fireEvent.keyDown(grid, { key: "End" });
    await waitFor(() => {
      expect(container.querySelector('[data-row="-1"][data-col="3"]')).toHaveAttribute("tabindex", "0");
    });

    // Home -> row -1, col 0
    fireEvent.keyDown(grid, { key: "Home" });
    await waitFor(() => {
      expect(container.querySelector('[data-row="-1"][data-col="0"]')).toHaveAttribute("tabindex", "0");
    });

    // ctrl+End -> maxRow, maxCol (row 2, col 3)
    fireEvent.keyDown(grid, { key: "End", ctrlKey: true });
    await waitFor(() => {
      expect(container.querySelector('[data-row="2"][data-col="3"]')).toHaveAttribute("tabindex", "0");
    });

    // ctrl+Home -> minRow, minCol (row -1, col 0)
    fireEvent.keyDown(grid, { key: "Home", ctrlKey: true });
    await waitFor(() => {
      expect(container.querySelector('[data-row="-1"][data-col="0"]')).toHaveAttribute("tabindex", "0");
    });

    // Test Enter/Space on an interactive element
    // Go to row 0, col 3 (button)
    fireEvent.keyDown(grid, { key: "ArrowDown" });
    fireEvent.keyDown(grid, { key: "End" });
    await waitFor(() => {
      expect(container.querySelector('[data-row="0"][data-col="3"]')).toHaveAttribute("tabindex", "0");
    });
    
    const actionCell = container.querySelector('[data-row="0"][data-col="3"]') as HTMLElement;
    actionCell.focus();

    const onClick = vi.spyOn(HTMLElement.prototype, 'click');
    fireEvent.keyDown(actionCell, { key: "Enter" });
    expect(onClick).toHaveBeenCalled();
    
    fireEvent.keyDown(actionCell, { key: " " });
    expect(onClick).toHaveBeenCalledTimes(2);

    onClick.mockRestore();

    // Ignore other keys
    fireEvent.keyDown(grid, { key: "a" });
  });

  it("handles load more with IntersectionObserver", () => {
    const onLoadMore = vi.fn();
    const mockObserve = vi.fn();
    const mockDisconnect = vi.fn();
    
    let observerCallback: IntersectionObserverCallback = vi.fn();

    class MockObserver {
      observe = mockObserve;
      unobserve = vi.fn();
      disconnect = mockDisconnect;
      takeRecords = vi.fn();
      root = null;
      rootMargin = "";
      thresholds = [];
      constructor(callback: IntersectionObserverCallback) {
        observerCallback = callback;
      }
    }
    vi.stubGlobal("IntersectionObserver", MockObserver as unknown as typeof IntersectionObserver);

    render(
      <DataGrid
        columns={mockColumns}
        data={mockRows}
        infiniteScroll={{
          onLoadMore,
          hasMore: true,
        }}
      />
    );

    expect(mockObserve).toHaveBeenCalled();
    
    // Simulate intersection
    observerCallback([{ isIntersecting: true } as IntersectionObserverEntry], {} as IntersectionObserver);
    
    expect(onLoadMore).toHaveBeenCalled();
    vi.unstubAllGlobals();
  });

  it("handles custom rowKey", () => {
    const onSelectionChange = vi.fn();
    const rowsWithUuid = [
      { uuid: "u1", name: "Alice" },
      { uuid: "u2", name: "Bob" },
    ];
    render(
      <DataGrid
        columns={[{ key: "name", title: "Name" }]}
        data={rowsWithUuid}
        selection={{
          selectedRowKeys: [],
          onChange: onSelectionChange,
        }}
        rowKey="uuid"
      />
    );

    const checkbox = screen.getAllByRole("checkbox")[1];
    fireEvent.click(checkbox);
    expect(onSelectionChange).toHaveBeenCalledWith(["u1"], expect.any(Array));
  });

  it("shows indeterminate state when some (but not all) rows are selected", () => {
    render(
      <DataGrid
        columns={mockColumns}
        data={mockRows}
        selection={{
          selectedRowKeys: ["1"],
          onChange: vi.fn(),
        }}
      />,
    );
    const selectAllCheckbox = screen.getAllByRole("checkbox")[0] as HTMLInputElement;
    expect(selectAllCheckbox.indeterminate).toBe(true);
    expect(selectAllCheckbox.checked).toBe(false);
  });

  it("shows checked state for select-all when all rows are selected", () => {
    render(
      <DataGrid
        columns={mockColumns}
        data={mockRows}
        selection={{
          selectedRowKeys: ["1", "2", "3"],
          onChange: vi.fn(),
        }}
      />,
    );
    const selectAllCheckbox = screen.getAllByRole("checkbox")[0] as HTMLInputElement;
    expect(selectAllCheckbox.checked).toBe(true);
    expect(selectAllCheckbox.indeterminate).toBe(false);
  });

  it("deselects all rows when select-all is clicked while all are selected", async () => {
    const onSelectionChange = vi.fn();
    const user = userEvent.setup();
    render(
      <DataGrid
        columns={mockColumns}
        data={mockRows}
        selection={{
          selectedRowKeys: ["1", "2", "3"],
          onChange: onSelectionChange,
        }}
      />,
    );
    const selectAllCheckbox = screen.getAllByRole("checkbox")[0];
    await user.click(selectAllCheckbox);
    expect(onSelectionChange).toHaveBeenCalledWith([], []);
  });

  it("uses dataIndex to read cell value when different from key", () => {
    const columnsWithDataIndex = [
      { key: "display_name", title: "Name", dataIndex: "name" as const },
    ];
    render(<DataGrid columns={columnsWithDataIndex} data={mockRows} />);
    expect(screen.getByText("Alice")).toBeInTheDocument();
    expect(screen.getByText("Bob")).toBeInTheDocument();
  });

  it("accepts rowKey as a function", () => {
    const onSelectionChange = vi.fn();
    render(
      <DataGrid
        columns={mockColumns}
        data={mockRows}
        selection
        rowKey={(row) => `row-${row.id}`}
        onSelectionChange={onSelectionChange}
      />,
    );
    const checkbox = screen.getAllByRole("checkbox")[1];
    fireEvent.click(checkbox);
    expect(onSelectionChange).toHaveBeenCalledWith(["row-1"], expect.any(Array));
  });

  it("renders custom ReactNode emptyMessage", () => {
    render(
      <DataGrid
        columns={mockColumns}
        data={[]}
        emptyMessage={<span data-testid="custom-empty">Nothing here</span>}
      />,
    );
    expect(screen.getByTestId("custom-empty")).toBeInTheDocument();
  });

  it("applies aria-rowcount and aria-colcount on the grid element", () => {
    render(<DataGrid columns={mockColumns} data={mockRows} />);
    const grid = screen.getByRole("grid");
    // rows.length + 1 (header row)
    expect(grid).toHaveAttribute("aria-rowcount", "4");
    // 3 columns, no selection
    expect(grid).toHaveAttribute("aria-colcount", "3");
  });

  // T421: ページ送りでは、全体の件数と全体での位置を伝える。以前は aria-rowcount がそのページの行数 + 見出しで、
  // 各行に aria-rowindex が無く、2 ページ目の 1 行目も「4 行のうち 2 行目」と読まれていた
  it("reports the total row count and each row's position across pages", () => {
    render(
      <DataGrid
        columns={mockColumns}
        data={mockRows}
        pagination={{ current: 2, pageSize: 3, total: 50, onChange: () => {} }}
      />,
    );
    const grid = screen.getByRole("grid");
    expect(grid).toHaveAttribute("aria-rowcount", "51");
    const rows = screen.getAllByRole("row");
    expect(rows[0]).toHaveAttribute("aria-rowindex", "1");
    // 2 ページ目の 1 行目は、全体で 4 件目＝見出しを含めて 5 行目
    expect(rows[1]).toHaveAttribute("aria-rowindex", "5");
    expect(rows[3]).toHaveAttribute("aria-rowindex", "7");
  });

  it("numbers rows from the header when there is no pagination", () => {
    render(<DataGrid columns={mockColumns} data={mockRows} />);
    const rows = screen.getAllByRole("row");
    expect(rows.map((r) => r.getAttribute("aria-rowindex"))).toEqual(["1", "2", "3", "4"]);
  });

  it("reports an unknown row count while infinite scroll has more to load", () => {
    const { rerender } = render(
      <DataGrid columns={mockColumns} data={mockRows} infiniteScroll={{ hasMore: true, onLoadMore: () => {} }} />,
    );
    expect(screen.getByRole("grid")).toHaveAttribute("aria-rowcount", "-1");
    rerender(<DataGrid columns={mockColumns} data={mockRows} infiniteScroll={{ hasMore: false, onLoadMore: () => {} }} />);
    expect(screen.getByRole("grid")).toHaveAttribute("aria-rowcount", "4");
  });

  it("applies aria-colcount including selection column", () => {
    render(
      <DataGrid
        columns={mockColumns}
        data={mockRows}
        selection
        selectedRowKeys={[]}
        onSelectionChange={vi.fn()}
      />,
    );
    const grid = screen.getByRole("grid");
    expect(grid).toHaveAttribute("aria-colcount", "4");
  });

  it("renders fixed-left and fixed-right columns without error", () => {
    const fixedColumns = [
      { key: "id", title: "ID", fixed: "left" as const, width: "80px" },
      { key: "name", title: "Name" },
      { key: "action", title: "Action", fixed: "right" as const, width: "100px" },
    ];
    render(<DataGrid columns={fixedColumns} data={mockRows} />);
    expect(screen.getByText("ID")).toBeInTheDocument();
    expect(screen.getByText("Action")).toBeInTheDocument();
  });

  it("renders striped and bordered variants without error", () => {
    const { container } = render(
      <DataGrid columns={mockColumns} data={mockRows} striped bordered />,
    );
    expect(container.querySelector(`.${tableStyles.striped}`)).toBeInTheDocument();
    expect(container.querySelector(`.${tableStyles.bordered}`)).toBeInTheDocument();
  });

  it("renders with mobileCard layout without error", () => {
    const { container } = render(
      <DataGrid columns={mockColumns} data={mockRows} mobileCard />,
    );
    expect(container.querySelector(`.${tableStyles.mobileCard}`)).toBeInTheDocument();
  });

  describe("並べ替えの見せ方は、並べ替えられるかで決まる", () => {
    /**
     * `col.sortable` だけで判定していたため、`onSortChange` を渡していない画面でも
     * 記号・`aria-sort`・フォーカスが付き、**押しても何も起きなかった**。
     * 見た目だけの話ではない ── 読み上げには「並べ替え可能」と伝わる。
     */
    it("names each row checkbox after its row, so they can be told apart", () => {
      render(<DataGrid columns={mockColumns} data={mockRows} selection={{ selectedRowKeys: [], onChange: () => {} }} />);
      // 以前は、どの行も同じ「Select row」だった
      expect(screen.getByRole("checkbox", { name: "Select row 1" })).toBeInTheDocument();
      expect(screen.getByRole("checkbox", { name: "Select row 3" })).toBeInTheDocument();
      expect(screen.queryByRole("checkbox", { name: "Select row" })).not.toBeInTheDocument();
    });

    it("announces the new sort order through a status region that was already there", async () => {
      const user = userEvent.setup();
      const Harness = () => {
        const [sort, setSort] = React.useState<{ key: string; direction: "asc" | "desc" | "none" }>({
          key: "id",
          direction: "none",
        });
        return (
          <DataGrid
            columns={mockColumns}
            data={mockRows}
            sortConfig={sort}
            onSortChange={(key, direction) => setSort({ key, direction })}
          />
        );
      };
      const { container } = render(<Harness />);
      const status = container.querySelector('.wim-data-grid > [role="status"]') as HTMLElement;
      // 対照: 並べ替える前から、領域は在る（空）
      expect(status).toBeEmptyDOMElement();

      const idHeader = screen.getByText("ID").closest("th") as HTMLElement;
      // 見出しを押してもフォーカスは見出しに残る。ここが空のままだと、昇順・降順が読まれない
      await user.click(idHeader);
      expect(status).toHaveTextContent("Sorted by ID, ascending");
      await user.click(idHeader);
      expect(status).toHaveTextContent("Sorted by ID, descending");
      await user.click(idHeader);
      expect(status).toHaveTextContent("Sorting by ID cleared");
    });

    it("does not advertise sorting when there is no handler", () => {
      render(<DataGrid columns={mockColumns} data={mockRows} />);
      expect(
        screen.queryAllByRole("columnheader").filter((h) => h.hasAttribute("aria-sort")),
      ).toHaveLength(0);
    });

    it("advertises sorting when a handler is wired up", () => {
      render(
        <DataGrid
          columns={mockColumns}
          data={mockRows}
          sortConfig={{ key: "id", direction: "none" }}
          onSortChange={() => {}}
        />,
      );
      // mockColumns は id / name が sortable、age はそうでない
      const sortable = screen
        .getAllByRole("columnheader")
        .filter((h) => h.hasAttribute("aria-sort"));
      expect(sortable).toHaveLength(2);
    });

    // 並べ替えできない列は、ハンドラがあっても名乗らない
    it("leaves non-sortable columns alone even with a handler", () => {
      render(
        <DataGrid
          columns={mockColumns}
          data={mockRows}
          sortConfig={{ key: "id", direction: "none" }}
          onSortChange={() => {}}
        />,
      );
      const age = screen.getByRole("columnheader", { name: /Age/ });
      expect(age).not.toHaveAttribute("aria-sort");
    });
  });

  it("empty state live region has role=status", () => {
    render(<DataGrid columns={mockColumns} data={[]} emptyMessage="Empty" />);
    const statusEl = document.querySelector('[role="status"]');
    expect(statusEl).toBeInTheDocument();
  });

  // T420: Tab で入るのは「いまのセル」だけ。セルの間は矢印、セルの中の操作は、いまのセルのものだけが Tab に乗る
  describe("Tab の止まり先は表の中で 1 つ", () => {
    const actionCols = [
      ...mockColumns,
      {
        key: "action",
        title: "Action",
        render: (_: unknown, row: { id: string }) => <button data-testid={`btn-${row.id}`}>Edit</button>,
      },
    ];
    const selection = { selectedRowKeys: [], onChange: () => {} };
    const tabbable = (container: HTMLElement) =>
      [...container.querySelectorAll<HTMLElement>("[tabindex], button, input")].filter(
        (el) => !el.hasAttribute("disabled") && el.getAttribute("tabindex") !== "-1",
      );

    it("does not make the table element itself a tab stop", () => {
      render(<DataGrid columns={mockColumns} data={mockRows} />);
      expect(screen.getByRole("grid")).not.toHaveAttribute("tabindex");
    });

    it("leaves only the current cell and what is inside it in the tab order", async () => {
      const { container } = render(<DataGrid columns={actionCols} data={mockRows} selection={selection} />);
      const grid = screen.getByRole("grid");
      // 始めのいまのセルは見出しの全選択のセル。止まり先はそのセルと、中の全選択のチェックボックス
      await waitFor(() => expect(tabbable(grid)).toHaveLength(2));
      expect(screen.getByTestId("btn-1")).toHaveAttribute("tabindex", "-1");

      // 1 行目の操作のセルへ移ると、そのセルのボタンだけが Tab に戻る
      fireEvent.keyDown(grid, { key: "ArrowDown" });
      fireEvent.keyDown(grid, { key: "End" });
      await waitFor(() =>
        expect(container.querySelector('[data-row="0"][data-col="3"]')).toHaveAttribute("tabindex", "0"),
      );
      expect(screen.getByTestId("btn-1")).not.toHaveAttribute("tabindex");
      expect(screen.getByTestId("btn-2")).toHaveAttribute("tabindex", "-1");
      expect(tabbable(grid)).toHaveLength(2);
    });

    // 以前は選択の列があると、描画が列の番号を 1 つずらし（data-col が 1 から）、キー操作は 0 から数えていた。
    // 右矢印は選択の列で 1 回空振りし、最後の列には届かなかった
    it("reaches every column with the arrow keys when rows can be selected", async () => {
      const { container } = render(<DataGrid columns={actionCols} data={mockRows} selection={selection} />);
      const grid = screen.getByRole("grid");
      const current = () => container.querySelector('[tabindex="0"][data-row]') as HTMLElement;
      fireEvent.keyDown(grid, { key: "ArrowRight" });
      await waitFor(() => expect(current().dataset.col).toBe("0"));
      fireEvent.keyDown(grid, { key: "End" });
      await waitFor(() => expect(current().dataset.col).toBe(String(actionCols.length - 1)));
      expect(current()).toHaveTextContent("Action");
    });

    it("makes the cell the user clicked into the current cell", async () => {
      const { container } = render(<DataGrid columns={actionCols} data={mockRows} />);
      fireEvent.focus(screen.getByTestId("btn-3"));
      await waitFor(() =>
        expect(container.querySelector('[data-row="2"][data-col="3"]')).toHaveAttribute("tabindex", "0"),
      );
      expect(screen.getByTestId("btn-3")).not.toHaveAttribute("tabindex");
    });
  });

  describe("page and selection keys (T423)", () => {
    const keyColumns = [
      { key: "name", title: "Name" },
      { key: "note", title: "Note", render: () => <input aria-label="note" /> },
    ];
    const keyRows = Array.from({ length: 25 }, (_, i) => ({ id: String(i), name: "Row " + i }));

    const Selectable = ({ onChange }: { onChange: (keys: string[]) => void }) => {
      const [keys, setKeys] = React.useState<string[]>([]);
      return (
        <DataGrid
          columns={keyColumns}
          data={keyRows}
          rowKey="id"
          selection
          selectedRowKeys={keys}
          onSelectionChange={(next) => {
            setKeys(next);
            onChange(next);
          }}
        />
      );
    };
    const cell = (row: number, col: number) =>
      document.querySelector<HTMLElement>('[data-row="' + row + '"][data-col="' + col + '"]')!;

    it("PageDown and PageUp move by a page and stop at the ends", () => {
      render(<DataGrid columns={keyColumns} data={keyRows} rowKey="id" />);
      cell(0, 0).focus();
      fireEvent.keyDown(cell(0, 0), { key: "PageDown" });
      expect(cell(10, 0)).toHaveFocus();
      fireEvent.keyDown(cell(10, 0), { key: "PageDown" });
      fireEvent.keyDown(cell(20, 0), { key: "PageDown" });
      expect(cell(24, 0)).toHaveFocus();
      fireEvent.keyDown(cell(24, 0), { key: "PageUp" });
      expect(cell(14, 0)).toHaveFocus();
      fireEvent.keyDown(cell(14, 0), { key: "PageUp" });
      fireEvent.keyDown(cell(4, 0), { key: "PageUp" });
      expect(cell(0, 0)).toHaveFocus();
    });

    it("Shift+Space toggles the current row and does not scroll the page", () => {
      const onChange = vi.fn();
      render(<Selectable onChange={onChange} />);
      cell(2, 0).focus();
      expect(fireEvent.keyDown(cell(2, 0), { key: " ", shiftKey: true })).toBe(false);
      expect(onChange).toHaveBeenLastCalledWith(["2"]);
      fireEvent.keyDown(cell(2, 0), { key: " ", shiftKey: true });
      expect(onChange).toHaveBeenLastCalledWith([]);
    });

    it("Ctrl+A and Cmd+A select every row, and pressing again keeps them selected", () => {
      const onChange = vi.fn();
      render(<Selectable onChange={onChange} />);
      cell(1, 0).focus();
      expect(fireEvent.keyDown(cell(1, 0), { key: "a", ctrlKey: true })).toBe(false);
      expect(onChange).toHaveBeenLastCalledWith(keyRows.map((r) => r.id));
      expect(onChange).toHaveBeenCalledTimes(1);
      fireEvent.keyDown(cell(1, 0), { key: "a", metaKey: true });
      expect(onChange).toHaveBeenCalledTimes(1);
    });

    it("leaves the keys to a text field inside a cell", () => {
      const onChange = vi.fn();
      render(<Selectable onChange={onChange} />);
      const input = screen.getAllByLabelText("note")[0];
      input.focus();
      expect(fireEvent.keyDown(input, { key: "a", ctrlKey: true })).toBe(true);
      expect(fireEvent.keyDown(input, { key: " ", shiftKey: true })).toBe(true);
      expect(fireEvent.keyDown(input, { key: "PageDown" })).toBe(true);
      expect(onChange).not.toHaveBeenCalled();
      expect(input).toHaveFocus();
    });

    it("leaves the arrow keys, Home and End to a text field, and Escape goes back to the cell", () => {
      render(<DataGrid columns={keyColumns} data={keyRows} rowKey="id" />);
      const input = screen.getAllByLabelText("note")[1];
      input.focus();
      for (const key of ["ArrowLeft", "ArrowRight", "ArrowUp", "ArrowDown", "Home", "End"]) {
        expect(fireEvent.keyDown(input, { key })).toBe(true);
        expect(input).toHaveFocus();
      }
      // 変換を取り消す Escape は IME のもの
      expect(fireEvent.keyDown(input, { key: "Escape", keyCode: 229 })).toBe(true);
      expect(input).toHaveFocus();
      expect(fireEvent.keyDown(input, { key: "Escape" })).toBe(false);
      expect(cell(1, 1)).toHaveFocus();
      fireEvent.keyDown(cell(1, 1), { key: "ArrowDown" });
      expect(cell(2, 1)).toHaveFocus();
    });

    it("lets Escape close an open list first", () => {
      const columns = [{ key: "pick", title: "Pick", render: () => <input role="combobox" aria-label="pick" aria-expanded="true" aria-controls="x" /> }];
      render(<DataGrid columns={columns} data={keyRows.slice(0, 1)} rowKey="id" />);
      const input = screen.getByLabelText("pick");
      input.focus();
      expect(fireEvent.keyDown(input, { key: "Escape" })).toBe(true);
      expect(input).toHaveFocus();
    });

    it("does not move when a control in the cell, or a surface drawn in body, used the key", () => {
      const columns = [
        { key: "name", title: "Name" },
        {
          key: "menu",
          title: "Menu",
          render: () => (
            <>
              <button type="button" onKeyDown={(e) => e.preventDefault()}>
                menu
              </button>
              {createPortal(<button type="button">in body</button>, document.body)}
            </>
          ),
        },
      ];
      render(<DataGrid columns={columns} data={keyRows.slice(0, 1)} rowKey="id" />);
      for (const name of ["menu", "in body"]) {
        const button = screen.getByRole("button", { name });
        button.focus();
        fireEvent.keyDown(button, { key: "ArrowLeft" });
        fireEvent.keyDown(button, { key: "ArrowUp" });
        expect(button).toHaveFocus();
      }
    });

    it("does not take Ctrl+A without selection", () => {
      render(<DataGrid columns={keyColumns} data={keyRows} rowKey="id" />);
      cell(0, 0).focus();
      expect(fireEvent.keyDown(cell(0, 0), { key: "a", ctrlKey: true })).toBe(true);
    });
  });

  describe("row headers (T422)", () => {
    const rows = [
      { id: "1", name: "Ana", role: "Admin" },
      { id: "2", name: "Kenji", role: "User" },
    ];

    it("renders the cells of a rowHeader column as rowheader", () => {
      render(
        <DataGrid
          rowKey="id"
          data={rows}
          columns={[
            { key: "name", title: "Name", rowHeader: true },
            { key: "role", title: "Role" },
          ]}
        />,
      );
      expect(screen.getAllByRole("rowheader").map((el) => el.textContent)).toEqual(["Ana", "Kenji"]);
      expect(screen.getAllByRole("gridcell").map((el) => el.textContent)).toEqual(["Admin", "User"]);
    });

    it("keeps every cell a gridcell without rowHeader", () => {
      render(<DataGrid rowKey="id" data={rows} columns={[{ key: "name", title: "Name" }]} />);
      expect(screen.queryByRole("rowheader")).toBeNull();
      expect(screen.getAllByRole("gridcell")).toHaveLength(2);
    });

    it("keeps arrow-key navigation through a rowheader cell", () => {
      render(
        <DataGrid
          rowKey="id"
          data={rows}
          columns={[
            { key: "name", title: "Name", rowHeader: true },
            { key: "role", title: "Role" },
          ]}
        />,
      );
      const header = screen.getByRole("rowheader", { name: "Ana" });
      header.focus();
      fireEvent.keyDown(header, { key: "ArrowRight" });
      expect(screen.getByRole("gridcell", { name: "Admin" })).toHaveFocus();
      fireEvent.keyDown(screen.getByRole("gridcell", { name: "Admin" }), { key: "ArrowLeft" });
      expect(header).toHaveFocus();
    });
  });

  describe('selection.type = "radio"', () => {
    const radioRows = [
      { id: "1", name: "Ana" },
      { id: "2", name: "Kenji" },
      { id: "3", name: "Yui" },
    ];
    const RadioGrid = ({ onChange, initial = [] }: { onChange: (keys: string[]) => void; initial?: string[] }) => {
      const [keys, setKeys] = React.useState<string[]>(initial);
      return (
        <DataGrid
          columns={[{ key: "name", title: "Name" }]}
          data={radioRows}
          rowKey="id"
          selection={{
            type: "radio",
            selectedRowKeys: keys,
            onChange: (next) => {
              setKeys(next);
              onChange(next);
            },
          }}
        />
      );
    };

    it("renders radios in one group, without a select-all control", () => {
      render(<RadioGrid onChange={vi.fn()} />);
      const radios = screen.getAllByRole("radio");
      expect(radios).toHaveLength(3);
      expect(new Set(radios.map((el) => el.getAttribute("name"))).size).toBe(1);
      expect(radios[0].getAttribute("name")).toBeTruthy();
      expect(screen.queryByRole("checkbox")).toBeNull();
      expect(screen.queryByRole("columnheader", { name: "Select all rows" })).toBeNull();
      // キーのまま出ていないこと（内蔵の翻訳に入っていないと `a11y.select_row` と読まれる）
      expect(screen.getByRole("columnheader", { name: "Select row" })).toHaveTextContent("Select row");
    });

    it("keeps only the newest row selected", () => {
      const onChange = vi.fn();
      render(<RadioGrid onChange={onChange} />);
      const radios = screen.getAllByRole("radio");
      fireEvent.click(radios[0]);
      expect(onChange).toHaveBeenLastCalledWith(["1"]);
      fireEvent.click(radios[2]);
      expect(onChange).toHaveBeenLastCalledWith(["3"]);
      expect(radios[0]).not.toBeChecked();
      expect(radios[2]).toBeChecked();
    });

    it("Shift+Space selects the current row, and Ctrl+A selects nothing", () => {
      const onChange = vi.fn();
      render(<RadioGrid onChange={onChange} initial={["1"]} />);
      const cell = document.querySelector<HTMLElement>('[data-row="1"][data-col="0"]')!;
      cell.focus();
      fireEvent.keyDown(cell, { key: " ", shiftKey: true });
      expect(onChange).toHaveBeenLastCalledWith(["2"]);
      onChange.mockClear();
      fireEvent.keyDown(cell, { key: "a", ctrlKey: true });
      expect(onChange).not.toHaveBeenCalled();
    });

    it("does not let an arrow key change the radio natively, even at the edge of the grid", () => {
      render(<RadioGrid onChange={vi.fn()} initial={["3"]} />);
      const last = screen.getAllByRole("radio")[2];
      last.focus();
      expect(fireEvent.keyDown(last, { key: "ArrowDown" })).toBe(false);
    });
  });

  it("keeps the selection of other pages when toggling select all", () => {
    const onChange = vi.fn();
    const grid = (keys: string[]) => (
      <DataGrid columns={mockColumns} data={mockRows} selection={{ selectedRowKeys: keys, onChange }} />
    );
    const { rerender } = render(grid(["99"]));
    fireEvent.click(screen.getAllByRole("checkbox")[0]);
    expect(onChange).toHaveBeenLastCalledWith(["99", "1", "2", "3"], expect.any(Array));
    rerender(grid(["99", "1", "2", "3"]));
    fireEvent.click(screen.getAllByRole("checkbox")[0]);
    expect(onChange).toHaveBeenLastCalledWith(["99"], []);
  });

  it("does not observe again on re-render until rows are added", () => {
    const observe = vi.fn();
    vi.stubGlobal(
      "IntersectionObserver",
      class {
        observe = observe;
        disconnect() {}
      },
    );
    const grid = (rows: typeof mockRows) => (
      <DataGrid columns={mockColumns} data={rows} infiniteScroll={{ hasMore: true, onLoadMore: () => {} }} />
    );
    const { rerender } = render(grid(mockRows));
    rerender(grid(mockRows));
    expect(observe).toHaveBeenCalledTimes(1);
    rerender(grid([...mockRows, { ...mockRows[0], id: "4" }]));
    expect(observe).toHaveBeenCalledTimes(2);
    vi.unstubAllGlobals();
  });
});
