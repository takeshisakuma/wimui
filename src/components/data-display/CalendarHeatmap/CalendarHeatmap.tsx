import React, { useMemo, useRef, useState, useSyncExternalStore } from "react";
import classNames from "classnames";
import { Slot, Slottable } from "@radix-ui/react-slot";
import { getWimFormatLocale, getWimLocale, subscribeWimLocale } from "@/i18n/instance";
import { useWimTranslation } from "@/i18n/useWimTranslation";
import { commonNs } from "@/i18n/generated/common";
import { dataDisplayNs } from "@/i18n/generated/data-display";
import { toIntlLocale } from "../../_internal/weekStart";
import { Tooltip, TooltipTrigger, TooltipContent } from "../../overlay/Tooltip/Tooltip";
import styles from "./calendar-heatmap.module.scss";

export type CalendarHeatmapData = {
  date: string; // YYYY-MM-DD
  count: number;
};

export type CalendarHeatmapProps = {
  /**
   * Activity data array.
   */
  data: CalendarHeatmapData[];
  /**
   * The year to display.
   * @default current year
   */
  year?: number;
  /**
   * Function to map count to a level (0-4).
   */
  getColorLevel?: (count: number) => 0 | 1 | 2 | 3 | 4;
  /**
   * Custom class name for the root element.
   */
  className?: string;
  /**
   * Custom tooltip formatter.
   */
  tooltipFormatter?: (date: string, count: number) => React.ReactNode;
  /**
   * Whether to render as a child component.
   */
  asChild?: boolean;
  /**
   * Content to render inside.
   */
  children?: React.ReactNode;
};

type HeatmapDay = { date: string; count: number; level: number };

const defaultColorLevel = (count: number) => {
  if (count === 0) return 0;
  if (count < 3) return 1;
  if (count < 6) return 2;
  if (count < 9) return 3;
  return 4;
};

/** 列が週、行が曜日なので、左右は 1 週間、上下は 1 日。 */
const DAY_STEPS: Record<string, number> = { ArrowUp: -1, ArrowDown: 1, ArrowLeft: -7, ArrowRight: 7 };

type HeatmapCellProps = HeatmapDay & {
  label: string;
  tooltipFormatter?: CalendarHeatmapProps["tooltipFormatter"];
  isTabStop: boolean;
};

// マスは約 370 個あり、それぞれが Tooltip を持つ。フォーカスを 1 つ動かすたびに全部を描き直さない
const HeatmapCell = React.memo(({ date, count, level, label, tooltipFormatter, isTabStop }: HeatmapCellProps) => (
  <Tooltip>
    <TooltipTrigger asChild>
      <div
        className={classNames(styles.cell, styles[`level${level}`])}
        data-date={date}
        data-count={count}
        role="gridcell"
        aria-label={label}
        tabIndex={isTabStop ? 0 : -1}
      />
    </TooltipTrigger>
    <TooltipContent>{tooltipFormatter ? tooltipFormatter(date, count) : label}</TooltipContent>
  </Tooltip>
));
// 先頭の `_` は「内部の部品」の印（公開の prop の記録と llms.txt に載せない）
HeatmapCell.displayName = "_HeatmapCell";

/**
 * CalendarHeatmap component (GitHub-style contribution graph).
 * Visualizes activity levels over a year.
 */
export const CalendarHeatmap = React.forwardRef<HTMLDivElement, CalendarHeatmapProps>(
  (
    {
      data = [],
      year = new Date().getFullYear(),
      getColorLevel = defaultColorLevel,
      className,
      tooltipFormatter,
      asChild = false,
      children,
      ...props
    },
    ref,
  ) => {
    const { t } = useWimTranslation([commonNs, dataDisplayNs]);
    const Component = asChild ? Slot : "div";
    const dataMap = useMemo(() => {
      const map = new Map<string, number>();
      data.forEach((d) => map.set(d.date, d.count));
      return map;
    }, [data]);

    const weeks = useMemo(() => {
      const result: HeatmapDay[][] = [];
      // 日付は UTC で数える。現地時刻の 0 時を `toISOString()` に渡すと、UTC より進んだ地域
      // （日本など）では前の日になり、マスが 1 日ずれた行に入る
      const current = new Date(Date.UTC(year, 0, 1));
      const lastDay = Date.UTC(year, 11, 31);
      // Start from the beginning of the week (Sunday)
      current.setUTCDate(current.getUTCDate() - current.getUTCDay());

      // 週の数は年で変わる（土曜に始まるうるう年は 54 週）
      while (current.getTime() <= lastDay) {
        const week: HeatmapDay[] = [];
        for (let d = 0; d < 7; d++) {
          const dateStr = current.toISOString().split("T")[0];
          const count = dataMap.get(dateStr) || 0;
          week.push({
            date: dateStr,
            count,
            level: getColorLevel(count),
          });
          current.setUTCDate(current.getUTCDate() + 1);
        }
        result.push(week);
      }
      return result;
    }, [year, dataMap, getColorLevel]);

    // 月の名前は、暦を持つほかの部品（Calendar など）と同じく、表示中の言語と地域に合わせる
    const requestedLocale = useSyncExternalStore(subscribeWimLocale, getWimFormatLocale, getWimFormatLocale);
    const monthFormat = useMemo(
      () => new Intl.DateTimeFormat(toIntlLocale(requestedLocale, getWimLocale()), { month: "short", timeZone: "UTC" }),
      [requestedLocale],
    );

    // Tab で止まるのは 1 つのマスだけ（roving tabindex）。年が変わって消えたら、1 月 1 日に戻す
    const gridRef = useRef<HTMLDivElement>(null);
    const [focusedDate, setFocusedDate] = useState("");
    const days = useMemo(() => weeks.flat().map((day) => day.date), [weeks]);
    const tabStop = days.includes(focusedDate) ? focusedDate : `${year}-01-01`;

    const handleKeyDown = (event: React.KeyboardEvent) => {
      if (event.altKey || event.ctrlKey || event.metaKey) return;
      const from = days.indexOf((event.target as HTMLElement).dataset.date ?? "");
      if (from < 0) return;
      const to =
        event.key === "Home" ? 0 : event.key === "End" ? days.length - 1 : from + (DAY_STEPS[event.key] ?? NaN);
      if (Number.isNaN(to)) return;
      event.preventDefault();
      gridRef.current?.querySelector<HTMLElement>(`[data-date="${days[to]}"]`)?.focus();
    };

    const dayLabels = [
      t("sun"),
      t("mon"),
      t("tue"),
      t("wed"),
      t("thu"),
      t("fri"),
      t("sat")
    ];

    return (
      <Component className={classNames("wim-calendar-heatmap", styles.root, className)} ref={ref} {...props}>
        <Slottable>{children}</Slottable>
        <div className={styles.internalWrapper}>
          {/* フォーカスは中のマスが受ける（roving tabindex）。表そのものは受けない */}
          {/* eslint-disable-next-line jsx-a11y/interactive-supports-focus */}
          <div
            ref={gridRef}
            className={styles.grid}
            role="grid"
            aria-readonly="true"
            onKeyDown={handleKeyDown}
            onFocus={(event) => setFocusedDate((event.target as HTMLElement).dataset.date ?? "")}
          >
            <div className={styles.labels}>
              {dayLabels.map((day, i) => (
                <span key={i}>
                  {day}
                </span>
              ))}
            </div>
            {weeks.map((week, i) => {
              // 最後の週には翌年の 1 月 1 日が入ることがあるので、年も見る
              const monthStart = week.find(({ date }) => date.startsWith(`${year}`) && date.endsWith("-01"));
              return (
                <div key={i} className={styles.week} role="row">
                  {/* マスの名前に日付が入っているので、読み上げには出さない */}
                  {monthStart && (
                    <span className={styles.monthLabel} aria-hidden="true" data-part="month-label">
                      {monthFormat.format(new Date(monthStart.date))}
                    </span>
                  )}
                  {week.map((day) => (
                    <HeatmapCell
                      key={day.date}
                      {...day}
                      label={t("calendar_heatmap.cell", { date: day.date, count: day.count })}
                      tooltipFormatter={tooltipFormatter}
                      isTabStop={day.date === tabStop}
                    />
                  ))}
                </div>
              );
            })}
          </div>
        </div>
        <div className={styles.footer}>
          <span>{t("calendar_heatmap.less")}</span>
          <div className={styles.legend}>
            {[0, 1, 2, 3, 4].map((level) => (
              <div key={level} className={classNames(styles.cell, styles[`level${level}`])} />
            ))}
          </div>
          <span>{t("calendar_heatmap.more")}</span>
        </div>
      </Component>
    );
  },
);

CalendarHeatmap.displayName = "CalendarHeatmap";

