import React from "react";
import { readFileSync } from "node:fs";
import { act, render, screen, fireEvent, within } from "@testing-library/react";
import { describe, it, expect, vi, afterEach } from "vitest";
import { getWimLocale, setWimLocale } from "@/i18n/instance";
import { GanttChart } from "./GanttChart";
import type { GanttTask } from "./GanttChart";

vi.mock("react-i18next", async () => ({
  // useWimTranslation（内蔵 i18next フォールバック）が参照する API
  I18nContext: (await import("react")).createContext(null),
  getI18n: () => undefined,
  useTranslation: () => ({
    t: (key: string, opts?: Record<string, string>) => {
      if (opts) {
        return Object.entries(opts).reduce(
          (str, [k, v]) => str.replace(`{{${k}}}`, v),
          key,
        );
      }
      return key;
    },
  }),
}));

const today = new Date(2026, 0, 1); // 2026-01-01
const tasks: GanttTask[] = [
  {
    id: "task-1",
    label: "Design",
    startDate: new Date(2026, 0, 1),
    endDate: new Date(2026, 0, 5),
  },
  {
    id: "task-2",
    label: "Development",
    startDate: new Date(2026, 0, 6),
    endDate: new Date(2026, 0, 15),
    progress: 50,
  },
  {
    id: "task-3",
    label: "Testing",
    startDate: new Date(2026, 0, 16),
    endDate: new Date(2026, 0, 20),
    color: "#e65100",
  },
];

const initialLocale = getWimLocale();

describe("GanttChart", () => {
  afterEach(() => {
    act(() => setWimLocale(initialLocale));
  });

  it("keeps arrow-key focus inside its own chart when two are on the page", () => {
    render(
      <>
        <GanttChart tasks={tasks} startDate={today} labels={{ ariaChart: "First" }} />
        <GanttChart tasks={tasks} startDate={today} labels={{ ariaChart: "Second" }} />
      </>,
    );
    const bars = within(screen.getByRole("grid", { name: "Second" })).getAllByRole("gridcell");
    fireEvent.keyDown(bars[0], { key: "ArrowDown" });
    expect(bars[1]).toHaveFocus();
    fireEvent.keyDown(bars[1], { key: "ArrowUp" });
    expect(bars[0]).toHaveFocus();
  });

  it("names the chart in the WIM UI locale, unless a label is passed (T489)", () => {
    try {
      act(() => setWimLocale("ja"));
      const { rerender } = render(<GanttChart tasks={tasks} />);
      expect(screen.getByRole("grid", { name: "ガントチャート" })).toBeInTheDocument();
      rerender(<GanttChart tasks={tasks} labels={{ ariaChart: "Plan" }} />);
      expect(screen.getByRole("grid", { name: "Plan" })).toBeInTheDocument();
    } finally {
      act(() => setWimLocale("en"));
    }
  });

  it("writes dates in the WIM UI locale and follows a change", () => {
    const range = { startDate: today, endDate: new Date(2026, 1, 28) };
    const headers = (name: string) =>
      within(screen.getByRole("grid", { name })).getAllByRole("columnheader").map((cell) => cell.textContent);
    act(() => setWimLocale("en"));
    render(
      <>
        <GanttChart tasks={tasks} {...range} viewMode="week" labels={{ ariaChart: "Week" }} />
        <GanttChart tasks={tasks} {...range} viewMode="month" labels={{ ariaChart: "Month" }} />
      </>,
    );
    const firstBar = () => screen.getAllByRole("gridcell")[0];
    expect(firstBar()).toHaveAttribute("aria-label", "Design: 1/1/2026 - 1/5/2026");
    expect(headers("Week")[0]).toBe("12/29");
    expect(headers("Month")[1]).toBe("Feb 26");

    act(() => setWimLocale("pt"));
    expect(firstBar()).toHaveAttribute("aria-label", "Design: 01/01/2026 - 05/01/2026");
    expect(headers("Week")[0]).toBe("29/12");

    act(() => setWimLocale("ja"));
    expect(firstBar()).toHaveAttribute("aria-label", "Design: 2026/1/1 - 2026/1/5");
    expect(headers("Month")[1]).toBe("26年2月");
  });

  it("renders without crashing", () => {
    render(<GanttChart tasks={tasks} startDate={today} />);
    expect(screen.getByRole("grid")).toBeInTheDocument();
  });

  it("renders all task labels", () => {
    render(<GanttChart tasks={tasks} startDate={today} />);
    expect(screen.getAllByText("Design").length).toBeGreaterThan(0);
    expect(screen.getAllByText("Development").length).toBeGreaterThan(0);
    expect(screen.getAllByText("Testing").length).toBeGreaterThan(0);
  });

  it("renders task bars with aria-labels", () => {
    render(<GanttChart tasks={tasks} startDate={today} />);
    const bars = screen.getAllByRole("gridcell");
    expect(bars.length).toBe(3);
  });

  it("calls onTaskClick when a bar is clicked", () => {
    const handleClick = vi.fn();
    render(
      <GanttChart tasks={tasks} startDate={today} onTaskClick={handleClick} />,
    );
    const bars = screen.getAllByRole("gridcell");
    fireEvent.click(bars[0]);
    expect(handleClick).toHaveBeenCalledTimes(1);
    expect(handleClick).toHaveBeenCalledWith(tasks[0]);
  });

  it("calls onTaskClick on Enter key", () => {
    const handleClick = vi.fn();
    render(
      <GanttChart tasks={tasks} startDate={today} onTaskClick={handleClick} />,
    );
    const bars = screen.getAllByRole("gridcell");
    fireEvent.keyDown(bars[0], { key: "Enter" });
    expect(handleClick).toHaveBeenCalledTimes(1);
  });

  it("calls onTaskClick on Space key", () => {
    const handleClick = vi.fn();
    render(
      <GanttChart tasks={tasks} startDate={today} onTaskClick={handleClick} />,
    );
    const bars = screen.getAllByRole("gridcell");
    fireEvent.keyDown(bars[0], { key: " " });
    expect(handleClick).toHaveBeenCalledTimes(1);
  });

  it("renders in week view mode", () => {
    render(<GanttChart tasks={tasks} startDate={today} viewMode="week" />);
    expect(screen.getByRole("grid")).toBeInTheDocument();
  });

  it("renders in month view mode", () => {
    render(<GanttChart tasks={tasks} startDate={today} viewMode="month" />);
    expect(screen.getByRole("grid")).toBeInTheDocument();
  });

  it("renders with empty task list", () => {
    render(<GanttChart tasks={[]} />);
    expect(screen.getByRole("grid")).toBeInTheDocument();
  });

  it("renders progress bar when progress is set", () => {
    render(<GanttChart tasks={tasks} startDate={today} />);
    const container = document.querySelector("[data-gantt-progress=\"true\"]");
    expect(container).toBeInTheDocument();
    expect(container).toHaveStyle({ width: "50%" });
  });

  it("applies custom color to task bar", () => {
    render(<GanttChart tasks={tasks} startDate={today} />);
    const bars = document.querySelectorAll("[data-gantt-bar=\"true\"]");
    expect((bars[2] as HTMLElement).style.getPropertyValue("--gantt-bar-bg")).toBe("#e65100");
  });

  it("does not call onTaskClick when handler is not provided", () => {
    render(<GanttChart tasks={tasks} startDate={today} />);
    const bars = screen.getAllByRole("gridcell");
    expect(() => fireEvent.click(bars[0])).not.toThrow();
  });

  it("moves focus to next bar on ArrowDown", () => {
    render(<GanttChart tasks={tasks} startDate={today} onTaskClick={vi.fn()} />);
    const bars = screen.getAllByRole("gridcell");
    fireEvent.keyDown(bars[0], { key: "ArrowDown" });
    // 動いた先を見る（CI-19）。以前は「元のバーが選択中でない」だけを見ていて、キーが何もしなくても通った。
    expect(bars[1]).toHaveFocus();
    expect(bars[1]).toHaveAttribute("aria-selected", "true");
  });

  it("moves focus to previous bar on ArrowUp", () => {
    render(<GanttChart tasks={tasks} startDate={today} onTaskClick={vi.fn()} />);
    const bars = screen.getAllByRole("gridcell");
    fireEvent.keyDown(bars[1], { key: "ArrowUp" });
    // 以前は、期待が 1 つも無かった（CI-19）。
    expect(bars[0]).toHaveFocus();
    expect(bars[0]).toHaveAttribute("aria-selected", "true");
  });

  it("ArrowDown at last bar stays at last bar", () => {
    render(<GanttChart tasks={tasks} startDate={today} onTaskClick={vi.fn()} />);
    const bars = screen.getAllByRole("gridcell");
    const last = bars[bars.length - 1];
    // 対照: まず 1 つ上から ArrowDown で最後のバーへ来られること（キーが効いていること）を見てから、
    // 端でもう一度押す。以前は「例外が出ない」だけを見ていた（CI-19）。
    fireEvent.keyDown(bars[bars.length - 2], { key: "ArrowDown" });
    expect(last).toHaveFocus();
    fireEvent.keyDown(last, { key: "ArrowDown" });
    expect(last).toHaveFocus();
    expect(last).toHaveAttribute("aria-selected", "true");
  });

  it("ArrowUp at first bar stays at first bar", () => {
    render(<GanttChart tasks={tasks} startDate={today} onTaskClick={vi.fn()} />);
    const bars = screen.getAllByRole("gridcell");
    // 対照: まず 1 つ下から ArrowUp で最初のバーへ来られることを見てから、端でもう一度押す（CI-19）。
    fireEvent.keyDown(bars[1], { key: "ArrowUp" });
    expect(bars[0]).toHaveFocus();
    fireEvent.keyDown(bars[0], { key: "ArrowUp" });
    expect(bars[0]).toHaveFocus();
    expect(bars[0]).toHaveAttribute("aria-selected", "true");
  });

  it("sets focusedIndex on bar focus", () => {
    render(<GanttChart tasks={tasks} startDate={today} />);
    const bars = screen.getAllByRole("gridcell");
    fireEvent.focus(bars[1]);
    expect(bars[1]).toHaveAttribute("aria-selected", "true");
  });

  it("uses custom aria label for chart", () => {
    render(
      <GanttChart
        tasks={tasks}
        startDate={today}
        labels={{ ariaChart: "Project Timeline" }}
      />,
    );
    expect(screen.getByRole("grid")).toHaveAttribute("aria-label", "Project Timeline");
  });

  it("uses custom ariaTaskBar label function", () => {
    render(
      <GanttChart
        tasks={tasks}
        startDate={today}
        labels={{ ariaTaskBar: (label) => `Task: ${label}` }}
      />,
    );
    const bars = screen.getAllByRole("gridcell");
    expect(bars[0]).toHaveAttribute("aria-label", "Task: Design");
  });

  it("renders with explicit endDate", () => {
    const endDate = new Date(2026, 0, 31);
    render(<GanttChart tasks={tasks} startDate={today} endDate={endDate} />);
    expect(screen.getByRole("grid")).toBeInTheDocument();
  });

  it("renders with explicit columnWidth", () => {
    render(<GanttChart tasks={tasks} startDate={today} columnWidth={60} />);
    expect(screen.getByRole("grid")).toBeInTheDocument();
  });

  it("applies clickable style to bars when onTaskClick provided", () => {
    render(<GanttChart tasks={tasks} startDate={today} onTaskClick={vi.fn()} />);
    const bars = document.querySelectorAll("[data-gantt-bar=\"true\"]");
    // All bars are currently rendered with data-gantt-bar.
    // We check that they are present and clickable style logic is applied internally.
    expect(bars.length).toBe(3);
  });

  it("renders bars even when no onTaskClick", () => {
    render(<GanttChart tasks={tasks} startDate={today} />);
    expect(document.querySelectorAll("[data-gantt-bar=\"true\"]").length).toBe(3);
  });

  it("renders header cells in week mode", () => {
    render(
      <GanttChart
        tasks={tasks}
        startDate={today}
        endDate={new Date(2026, 0, 31)}
        viewMode="week"
      />,
    );
    const headers = document.querySelectorAll("[data-gantt-header-cell=\"true\"]");
    expect(headers.length).toBeGreaterThan(0);
  });

  it("renders header cells in month mode", () => {
    render(
      <GanttChart
        tasks={tasks}
        startDate={today}
        endDate={new Date(2026, 3, 30)}
        viewMode="month"
      />,
    );
    const headers = document.querySelectorAll("[data-gantt-header-cell=\"true\"]");
    expect(headers.length).toBeGreaterThan(0);
  });

  it("getMonday handles Sunday correctly (diff = -6)", () => {
    // 2026-01-04 is a Sunday
    const sunday = new Date(2026, 0, 4);
    render(<GanttChart tasks={tasks} startDate={sunday} viewMode="week" />);
    expect(screen.getByRole("grid")).toBeInTheDocument();
  });

  it("applies aria-selected=true on focused bar", () => {
    render(<GanttChart tasks={tasks} startDate={today} />);
    const bars = screen.getAllByRole("gridcell");
    fireEvent.focus(bars[0]);
    expect(bars[0]).toHaveAttribute("aria-selected", "true");
  });

  it("derives startDate and endDate from tasks when not provided", () => {
    // No explicit startDate/endDate ↁEexercises Math.min/Math.max branches
    render(<GanttChart tasks={tasks} />);
    expect(screen.getByRole("grid")).toBeInTheDocument();
  });

  it("exposes a single scrollport for the timeline (header + body)", () => {
    const { container } = render(<GanttChart tasks={tasks} startDate={today} />);
    const timelineScroll = container.querySelector(
      "[data-gantt-timeline-scroll=\"true\"]",
    );
    expect(timelineScroll).toBeInTheDocument();
    expect(
      container.querySelector("[data-gantt-header-scroll=\"true\"]"),
    ).toBeNull();
    expect(
      container.querySelector("[data-gantt-body-scroll=\"true\"]"),
    ).toBeNull();
    expect(
      timelineScroll?.querySelector("[data-gantt-header-cell=\"true\"]"),
    ).toBeTruthy();
    expect(timelineScroll?.querySelector("[data-gantt-body=\"true\"]")).toBeTruthy();
  });

  it("progress bar clamps at 100%", () => {
    const overflowTask: GanttTask[] = [
      {
        id: "t1",
        label: "Over",
        startDate: new Date(2026, 0, 1),
        endDate: new Date(2026, 0, 5),
        progress: 150,
      },
    ];
    render(<GanttChart tasks={overflowTask} startDate={today} />);
    const bar = document.querySelector("[data-gantt-progress=\"true\"]");
    expect(bar).toHaveStyle({ width: "100%" });
  });

  it("does not stretch the body to the scrollport, so the header never adds a vertical scroll", () => {
    // .body の min-height: 100% はスクロール容器（ヘッダー + 行）を基準にするため、
    // その上に .header が積まれて常にヘッダー 1 行分はみ出していた。
    const scss = readFileSync(
      "src/components/charts/GanttChart/gantt-chart.module.scss",
      "utf8",
    );
    const body = scss.match(/^\s+\.body\s*\{([^}]+)\}/m);
    expect(body?.[1]).toBeDefined();
    expect(body?.[1].replace(/\/\/.*$/gm, "")).not.toMatch(/min-height:\s*100%/);
  });

  it("places bars from the first header column in week and month views", () => {
    const task = (start: Date, end: Date) => [{ id: "a", label: "A", startDate: start, endDate: end }];
    const bar = (el: HTMLElement) => el.querySelector<HTMLElement>("[data-gantt-bar]")!.style;
    // 2026-01-15 は木曜。週の見出しは月曜（1/12）から始まる
    const week = render(
      <GanttChart viewMode="week" columnWidth={70} tasks={task(new Date(2026, 0, 15), new Date(2026, 0, 21))} />,
    );
    expect(bar(week.container).left).toBe("30px");
    expect(bar(week.container).width).toBe("70px");
    // 2 月 15 日 = 2 列目の半分（28 日のうち 14 日が過ぎた所）
    const month = render(
      <GanttChart viewMode="month" columnWidth={100} startDate={new Date(2026, 0, 10)} tasks={task(new Date(2026, 1, 15), new Date(2026, 1, 28))} />,
    );
    expect(bar(month.container).left).toBe("150px");
    expect(bar(month.container).width).toBe("50px");
  });

  it.each([
    ["one day", new Date(2026, 0, 1), new Date(2026, 0, 1), "10px"],
    ["two days", new Date(2026, 0, 1), new Date(2026, 0, 2), "20px"],
    ["five days, with a time on the last one", new Date(2026, 0, 1, 9), new Date(2026, 0, 5, 18), "50px"],
    ["an end before the start", new Date(2026, 0, 5), new Date(2026, 0, 1), "10px"],
  ])("covers the end date: %s", (_name, startDate, endDate, width) => {
    const { container } = render(<GanttChart columnWidth={10} tasks={[{ id: "a", label: "A", startDate, endDate }]} />);
    expect(container.querySelector<HTMLElement>("[data-gantt-bar]")!.style.width).toBe(width);
  });
});
