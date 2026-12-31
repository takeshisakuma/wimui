import { describe, it, expect, vi } from "vitest";
import { useState } from "react";
import { render, screen, fireEvent } from "@testing-library/react";
import { Dashboard } from "./Dashboard";
import type { DashboardWidget } from "./Dashboard";

vi.mock("react-i18next", async () => ({
  // useWimTranslation（内蔵 i18next フォールバック）が参照する API
  I18nContext: (await import("react")).createContext(null),
  getI18n: () => undefined,
  useTranslation: () => ({
    t: (key: string, opts?: Record<string, unknown>) => {
      if (opts && "title" in opts) return `${key}:${opts.title}`;
      return key;
    },
  }),
}));

const sampleWidgets: DashboardWidget[] = [
  { id: "w1", title: "Revenue", content: <p>$1,200</p> },
  { id: "w2", title: "Users", description: "Active users", content: <p>342</p> },
  { id: "w3", title: "Tasks", content: <p>12 pending</p> },
];

describe("Dashboard", () => {
  it("renders all widgets", () => {
    render(<Dashboard widgets={sampleWidgets} />);
    expect(screen.getByText("Revenue")).toBeInTheDocument();
    expect(screen.getByText("Users")).toBeInTheDocument();
    expect(screen.getByText("Tasks")).toBeInTheDocument();
  });

  it("renders widget descriptions", () => {
    render(<Dashboard widgets={sampleWidgets} />);
    expect(screen.getByText("Active users")).toBeInTheDocument();
  });

  it("renders widget content", () => {
    render(<Dashboard widgets={sampleWidgets} />);
    expect(screen.getByText("$1,200")).toBeInTheDocument();
  });

  it("does not offer editing unless the page provides it (T139)", () => {
    render(<Dashboard widgets={[{ id: "w1", title: "A", content: <p>a</p> }]} />);
    expect(screen.queryByRole("button", { name: /edit/i })).not.toBeInTheDocument();
  });

  it("shows the edit toggle when the page can actually edit", () => {
    render(
      <Dashboard
        onRemove={() => {}}
        widgets={[{ id: "w1", title: "A", content: <p>a</p> }]}
      />,
    );
    expect(screen.getByRole("button", { name: /edit/i })).toBeInTheDocument();
  });

  it("hides edit toggle when showEditToggle is false", () => {
    render(<Dashboard widgets={sampleWidgets} showEditToggle={false} />);
    expect(screen.queryByRole("button", { name: "Edit" })).not.toBeInTheDocument();
  });

  it("enters edit mode when edit button is clicked", () => {
    render(<Dashboard widgets={sampleWidgets} onRemove={vi.fn()} />);
    const editBtn = screen.getByRole("button", { name: "Edit" });
    fireEvent.click(editBtn);
    const removeBtns = screen.getAllByRole("button", { name: /^Remove /i });
    expect(removeBtns).toHaveLength(3);
  });

  it("calls onRemove when remove button is clicked in edit mode", () => {
    const onRemove = vi.fn();
    render(
      <Dashboard
        widgets={sampleWidgets}
        editable
        onRemove={onRemove}
      />,
    );
    const removeBtns = screen.getAllByRole("button", { name: /^Remove /i });
    fireEvent.click(removeBtns[0]);
    expect(onRemove).toHaveBeenCalledWith("w1");
  });

  // T402: ウィジェットを消すのは使う側。ボタンにフォーカスを置いたまま消えると、文書へ落ちていた。
  it("keeps focus on the previous widget when one is removed", () => {
    const Removable = () => {
      const [widgets, setWidgets] = useState(sampleWidgets);
      return (
        <Dashboard
          widgets={widgets}
          editable
          showEditToggle={false}
          onRemove={(id) => setWidgets((current) => current.filter((widget) => widget.id !== id))}
        />
      );
    };
    render(<Removable />);
    const users = screen.getByRole("button", { name: "Remove Users" });
    users.focus();
    fireEvent.click(users);
    expect(screen.queryByText("Users")).not.toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Remove Revenue" })).toHaveFocus();
  });

  it("does not move focus when a widget is removed from outside", () => {
    const Removable = () => {
      const [widgets, setWidgets] = useState(sampleWidgets);
      return (
        <>
          <button type="button">Before</button>
          <Dashboard
            widgets={widgets}
            editable
            showEditToggle={false}
            onRemove={(id) => setWidgets((current) => current.filter((widget) => widget.id !== id))}
          />
        </>
      );
    };
    render(<Removable />);
    const before = screen.getByRole("button", { name: "Before" });
    before.focus();
    fireEvent.click(screen.getByRole("button", { name: "Remove Users" }));
    expect(before).toHaveFocus();
  });

  it("shows add button when editable and onAdd is provided", () => {
    render(
      <Dashboard
        widgets={sampleWidgets}
        editable
        onAdd={vi.fn()}
      />,
    );
    expect(screen.getByRole("button", { name: "Add widget" })).toBeInTheDocument();
  });

  it("calls onAdd when add button is clicked", () => {
    const onAdd = vi.fn();
    render(<Dashboard widgets={sampleWidgets} editable onAdd={onAdd} />);
    fireEvent.click(screen.getByRole("button", { name: "Add widget" }));
    expect(onAdd).toHaveBeenCalledTimes(1);
  });

  it("supports controlled editable prop", () => {
    const onEditChange = vi.fn();
    render(
      <Dashboard
        widgets={sampleWidgets}
        editable={false}
        onEditChange={onEditChange}
        onRemove={vi.fn()}
      />,
    );
    expect(screen.queryByRole("button", { name: /remove/i })).not.toBeInTheDocument();
  });

  it("calls onEditChange when edit toggle is clicked", () => {
    const onEditChange = vi.fn();
    render(
      <Dashboard
        widgets={sampleWidgets}
        editable={false}
        onEditChange={onEditChange}
      />,
    );
    fireEvent.click(screen.getByRole("button", { name: "Edit" }));
    expect(onEditChange).toHaveBeenCalledTimes(1);
    expect(onEditChange).toHaveBeenCalledWith(true);
  });

  it("renders label as heading when provided", () => {
    render(<Dashboard widgets={sampleWidgets} label="My Dashboard" />);
    expect(screen.getByText("My Dashboard")).toBeInTheDocument();
  });

  it("renders children when widgets prop is not provided", () => {
    render(
      <Dashboard>
        <p>Custom widget content</p>
      </Dashboard>,
    );
    expect(screen.getByText("Custom widget content")).toBeInTheDocument();
  });
// T140: 見出しの段はページ側の構造で決まる（h1 の直後に置くと h3 では段が飛ぶ）。
  it("renders widget titles as h3 by default", () => {
    render(<Dashboard widgets={[{ id: "w1", title: "Roasted today", content: <p>1,624 kg</p> }]} />);
    expect(screen.getByRole("heading", { level: 3, name: "Roasted today" })).toBeInTheDocument();
  });

  it("takes the heading level from titleLevel", () => {
    render(
      <Dashboard
        titleLevel={2}
        widgets={[{ id: "w1", title: "Roasted today", content: <p>1,624 kg</p> }]}
      />,
    );
    expect(screen.getByRole("heading", { level: 2, name: "Roasted today" })).toBeInTheDocument();
    expect(screen.queryByRole("heading", { level: 3 })).not.toBeInTheDocument();
  });

  // T333: ダッシュボードの題は、ウィジェットの題の 1 つ上の段（2 より上へは行かない）。
  describe("label の見出しの段（T333）", () => {
    const widgets = [{ id: "w1", title: "Roasted today", content: <p>1,624 kg</p> }];

    it("既定では h2 のまま", () => {
      render(<Dashboard label="Operations" widgets={widgets} />);
      expect(screen.getByRole("heading", { level: 2, name: "Operations" })).toBeInTheDocument();
    });

    it("titleLevel が 2 のときも h2（h1 にはしない）", () => {
      render(<Dashboard label="Operations" titleLevel={2} widgets={widgets} />);
      expect(screen.getByRole("heading", { level: 2, name: "Operations" })).toBeInTheDocument();
      expect(screen.queryByRole("heading", { level: 1 })).not.toBeInTheDocument();
    });

    it("titleLevel が 4 なら h3 になり、段が飛ばない", () => {
      render(<Dashboard label="Operations" titleLevel={4} widgets={widgets} />);
      // 対照: 以前は h2 固定で、h2 の次が h4 だった
      expect(screen.getByRole("heading", { level: 3, name: "Operations" })).toBeInTheDocument();
      expect(screen.getByRole("heading", { level: 4, name: "Roasted today" })).toBeInTheDocument();
      expect(screen.queryByRole("heading", { level: 2 })).not.toBeInTheDocument();
    });
  });

  // 列数を超える span は暗黙の列を作り、本来の列が細くなる（2 列に span 4 で 612px 612px 0 0 だった）
  it("clamps a span wider than the columns", () => {
    render(<Dashboard columns={2} widgets={[{ id: "a", title: "A", content: "a", span: 4 }]} />);
    const card = screen.getByRole("heading", { name: "A" }).closest("[class*=widget][class*=span]")!;
    expect(card).toHaveClass("span-2");
    expect(card).not.toHaveClass("span-4");
  });
});
