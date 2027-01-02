import React, { useMemo, useRef, useState, useSyncExternalStore } from "react";
import classNames from "classnames";
import { getWimFormatLocale, getWimLocale, subscribeWimLocale } from "@/i18n/instance";
import { useWimTranslation } from "@/i18n/useWimTranslation";
import { chartsNs } from "@/i18n/generated/charts";
import { toIntlLocale } from "../../_internal/weekStart";
import styles from "./gantt-chart.module.scss";

export type GanttTask = {
  id: string;
  label: string;
  startDate: Date;
  /** Last day of the task. The bar covers this day too, so a task from the 1st to the 5th is five days long. */
  endDate: Date;
  color?: string;
  progress?: number;
};

export type GanttViewMode = "day" | "week" | "month";

export type GanttChartLabels = {
  ariaChart?: string;
  ariaTaskBar?: (label: string, start: string, end: string) => string;
};

export type GanttChartProps = {
  /**
   * Tasks to render as bars in the chart. Each bar runs from `startDate` through the end of `endDate`.
   */
  tasks: GanttTask[];
  /**
   * Start of the visible date range. Defaults to the earliest task start date.
   */
  startDate?: Date;
  /**
   * End of the visible date range. Defaults to the latest task end date.
   */
  endDate?: Date;
  /**
   * Granularity of the time axis.
   * @default "day"
   */
  viewMode?: GanttViewMode;
  /**
   * Width of one time column in pixels. Defaults to a value suited to the view mode.
   */
  columnWidth?: number;
  /**
   * Height of one task row in pixels.
   * @default 40
   */
  rowHeight?: number;
  /**
   * Called when a task bar is clicked.
   */
  onTaskClick?: (task: GanttTask) => void;
  /**
   * Additional CSS class name for the container.
   */
  className?: string;
  /** Labels for manual translation overrides. */
  labels?: GanttChartLabels;
};

const defaultTaskBarLabel = (label: string, start: string, end: string) => `${label}: ${start} - ${end}`;

function startOfDay(date: Date): Date {
  return new Date(date.getFullYear(), date.getMonth(), date.getDate());
}

function getDaysDiff(a: Date, b: Date): number {
  return Math.round(
    (startOfDay(b).getTime() - startOfDay(a).getTime()) / (1000 * 60 * 60 * 24),
  );
}

function getMonday(date: Date): Date {
  const d = startOfDay(date);
  const day = d.getDay();
  const diff = day === 0 ? -6 : 1 - day;
  d.setDate(d.getDate() + diff);
  return d;
}

type HeaderCell = { label: string; date: Date };

function getHeaderCells(
  chartStart: Date,
  chartEnd: Date,
  viewMode: GanttViewMode,
  locale: string,
): HeaderCell[] {
  const cells: HeaderCell[] = [];
  if (viewMode === "day") {
    const current = startOfDay(chartStart);
    const end = startOfDay(chartEnd);
    while (current <= end) {
      cells.push({ label: String(current.getDate()), date: new Date(current) });
      current.setDate(current.getDate() + 1);
    }
  } else if (viewMode === "week") {
    const current = getMonday(chartStart);
    const end = startOfDay(chartEnd);
    const format = new Intl.DateTimeFormat(locale, { month: "numeric", day: "numeric" });
    while (current <= end) {
      cells.push({ label: format.format(current), date: new Date(current) });
      current.setDate(current.getDate() + 7);
    }
  } else {
    const current = new Date(chartStart.getFullYear(), chartStart.getMonth(), 1);
    const end = startOfDay(chartEnd);
    const format = new Intl.DateTimeFormat(locale, { month: "short", year: "2-digit" });
    while (current <= end) {
      cells.push({ label: format.format(current), date: new Date(current) });
      current.setMonth(current.getMonth() + 1);
    }
  }
  return cells;
}

/**
 * 日付が、見出しの何列目に当たるか。`axisStart` は先頭の見出しの日付 ── 週の表示では月曜、月の表示では
 * 1 日へ切り下げてあるので、表の開始日から測ると、その分だけ棒が左へずれる。
 */
function toColumns(date: Date, axisStart: Date, viewMode: GanttViewMode): number {
  if (viewMode !== "month") return getDaysDiff(axisStart, date) / (viewMode === "week" ? 7 : 1);
  const months =
    (date.getFullYear() - axisStart.getFullYear()) * 12 + date.getMonth() - axisStart.getMonth();
  const daysInMonth = new Date(date.getFullYear(), date.getMonth() + 1, 0).getDate();
  return months + (date.getDate() - 1) / daysInMonth;
}

function getBarWidth(
  task: GanttTask,
  axisStart: Date,
  viewMode: GanttViewMode,
  columnWidth: number,
): number {
  // 終了日を含む（T485・ユーザー判断）。棒は、終了日の列の終わり＝翌日の始まりまで伸ばす
  const lastDay = task.endDate < task.startDate ? task.startDate : task.endDate;
  const end = new Date(lastDay.getFullYear(), lastDay.getMonth(), lastDay.getDate() + 1);
  const columns = toColumns(end, axisStart, viewMode) - toColumns(task.startDate, axisStart, viewMode);
  return Math.max(columns, 0.5) * columnWidth;
}

const DEFAULT_COLUMN_WIDTHS: Record<GanttViewMode, number> = {
  day: 40,
  week: 80,
  month: 120,
};

export const GanttChart = ({
  tasks,
  startDate,
  endDate,
  viewMode = "day",
  columnWidth,
  rowHeight = 40, /* Exception: Structural Logic — チャートの行高。行数×高さで全体の寸法が決まる座標値 */
  onTaskClick,
  className,
  labels,
}: GanttChartProps): React.ReactElement => {
  const { t } = useWimTranslation(chartsNs);
  const ariaChart = labels?.ariaChart ?? t("gantt_chart.label");
  const taskBarLabel = labels?.ariaTaskBar ?? defaultTaskBarLabel;
  const [focusedIndex, setFocusedIndex] = useState<number>(-1);
  const rootRef = useRef<HTMLDivElement>(null);

  // 日付はブラウザの言語ではなく WIM UI の表示言語で書く
  const requestedLocale = useSyncExternalStore(subscribeWimLocale, getWimFormatLocale, getWimFormatLocale);
  const locale = toIntlLocale(requestedLocale, getWimLocale());
  const dateFormat = useMemo(() => new Intl.DateTimeFormat(locale), [locale]);

  const colWidth = columnWidth ?? DEFAULT_COLUMN_WIDTHS[viewMode];

  const chartStart = useMemo(() => {
    if (startDate) return startOfDay(startDate);
    if (tasks.length === 0) return startOfDay(new Date());
    return startOfDay(
      new Date(Math.min(...tasks.map((t) => t.startDate.getTime()))),
    );
  }, [startDate, tasks]);

  const chartEnd = useMemo(() => {
    if (endDate) return startOfDay(endDate);
    if (tasks.length === 0) {
      const d = startOfDay(new Date());
      d.setDate(d.getDate() + 30);
      return d;
    }
    return startOfDay(
      new Date(Math.max(...tasks.map((t) => t.endDate.getTime()))),
    );
  }, [endDate, tasks]);

  const headerCells = useMemo(
    () => getHeaderCells(chartStart, chartEnd, viewMode, locale),
    [chartStart, chartEnd, viewMode, locale],
  );

  const axisStart = headerCells[0]?.date ?? chartStart;
  const totalWidth = headerCells.length * colWidth;

  // 棒は自分の表の中から探す（文書全体から探すと、2 つ並べたときに 1 つ目へ飛ぶ）
  const focusBar = (index: number) => {
    setFocusedIndex(index);
    rootRef.current?.querySelectorAll<HTMLElement>("[data-gantt-bar=\"true\"]")[index]?.focus();
  };

  const handleTaskKeyDown = (e: React.KeyboardEvent, task: GanttTask, index: number) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      onTaskClick?.(task);
    } else if (e.key === "ArrowDown") {
      e.preventDefault();
      focusBar(Math.min(index + 1, tasks.length - 1));
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      focusBar(Math.max(index - 1, 0));
    }
  };

  return (
    <div
      ref={rootRef}
      className={classNames("wim-gantt-chart", styles.root, className)}
      role="grid"
      aria-label={ariaChart}
    >
      <div className={styles.layout}>
        {/* Left: task label panel */}
        <div className={styles.labelPanel} aria-hidden="true">
          <div
            className={styles.headerCell}
            data-gantt-header-cell="label"
            style={{ height: rowHeight }}
          />
          {tasks.map((task) => (
            <div
              key={task.id}
              className={styles.labelRow}
              style={{ height: rowHeight }}
            >
              <span className={styles.labelText}>{task.label}</span>
            </div>
          ))}
        </div>

        {/* Right: one scrollport for header + body (keeps them in sync) */}
        <div
          className={styles.timelineScroll}
          data-gantt-timeline-scroll="true"
        >
          <div
            className={styles.header}
            style={{ width: totalWidth, height: rowHeight }}
            role="row"
          >
            {headerCells.map((cell) => (
              <div
                key={cell.date.toISOString()}
                className={styles.headerCell}
                data-gantt-header-cell="true"
                style={{ width: colWidth }}
                role="columnheader"
              >
                {cell.label}
              </div>
            ))}
          </div>

          <div
            className={styles.body}
            style={{ width: totalWidth, "--gantt-col-width": `${colWidth}px`, "--gantt-row-height": `${rowHeight}px` } as React.CSSProperties}
            data-gantt-body="true"
          >
            {tasks.map((task, index) => {
              const left = toColumns(task.startDate, axisStart, viewMode) * colWidth;
              const width = getBarWidth(task, axisStart, viewMode, colWidth);
              const startStr = dateFormat.format(task.startDate);
              const endStr = dateFormat.format(task.endDate);

              return (
                <div
                  key={task.id}
                  className={styles.row}
                  style={{ height: rowHeight }}
                  role="row"
                >
                  <div
                    role="gridcell"
                    data-gantt-bar="true"
                    // フォーカスの表示は `.bar:focus-visible` が描く。`focusedIndex` は
                    // `onFocus` でも更新されるので DOM フォーカスと同義で、別クラスは要らない（T58）。
                    className={classNames(styles.bar, {
                      [styles.clickable]: !!onTaskClick,
                    })}
                    style={{
                      left,
                      width,
                      height: rowHeight - 12,
                      top: 6,
                      "--gantt-bar-bg": task.color ?? "var(--wim-color-primary)",
                    } as React.CSSProperties}
                    tabIndex={0}
                    aria-label={taskBarLabel(
                      task.label,
                      startStr,
                      endStr,
                    )}
                    aria-selected={focusedIndex === index}
                    onClick={() => onTaskClick?.(task)}
                    onKeyDown={(e) => handleTaskKeyDown(e, task, index)}
                    onFocus={() => setFocusedIndex(index)}
                  >
                    {task.progress !== undefined && (
                      <div
                        className={styles.progress}
                        data-gantt-progress="true"
                        style={{ width: `${Math.min(task.progress, 100)}%` }}
                        aria-hidden="true"
                      />
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
};
