import React from "react";
import {
  ScatterChart,
  Scatter,
  XAxis,
  YAxis,
  ZAxis,
  Tooltip,
  ResponsiveContainer,
} from "recharts";
import { Title } from "../../typography/Title/Title";
import { CHART_THEME, CHART_HIDDEN_A11Y_PROPS } from "../../helpers";
import { ChartDataTable } from "../../_internal/ChartDataTable";
import { matrixTable } from "../../_internal/chartTableData";

import styles from "./heatmap.module.scss";

export type HeatmapProps = {
  /**
   * Cells to display. Each entry maps an x/y category pair to a value.
   */
  data: { x: string; y: string; value: number }[];
  /**
   * Ordered list of X axis category labels.
   */
  xAxisKey: string[];
  /**
   * Ordered list of Y axis category labels.
   */
  yAxisKey: string[];
  /**
   * The height of the chart in pixels.
   * @default 300
   */
  height?: number;
  /**
   * The width of the chart (e.g., "100%", 500).
   * @default "100%"
   */
  width?: string | number;
  /**
   * Optional title displayed above the chart.
   */
  title?: string;
  /**
   * Colors used for the lowest and highest values.
   * @default ["var(--wim-color-surface-variant)", "var(--wim-color-chart-primary)"]
   */
  colorRange?: [string, string];
  /**
   * Whether to animate the cells on mount.
   * @default false
   */
  animated?: boolean;
  /**
   * Accessible name for the chart. Defaults to `title` when omitted; pass this
   * when the chart has no visible title, or when the title is not descriptive
   * enough on its own.
   */
  "aria-label"?: string;
};

type HeatmapCell = {
  x: number;
  y: number;
  value: number;
  labelX: string;
  labelY: string;
};

/** 面の左端と上端（px）。マスの大きさをここから出すので、軸の幅と余白は固定で渡す。 */
const MARGIN = { top: 4, right: 4, bottom: 0, left: 4 };
const Y_AXIS_WIDTH = 60;
/** 隣り合うマスのすき間（px）。 */
const CELL_GAP = 2;

export const Heatmap = ({
  data,
  xAxisKey,
  yAxisKey,
  height = 300,
  width = "100%",
  title,
  // prettier-ignore — 1 行に保つ。`check:prop-values` は docs の `@default` と
  // この既定値を字面で突き合わせるので、折り返すと同じ値なのに不一致になる。
  colorRange = ["var(--wim-color-surface-variant)", "var(--wim-color-chart-primary)"],
  animated = false,
  "aria-label": ariaLabel,
}: HeatmapProps) => {
  const name = ariaLabel ?? title;
  // 行が y、列が x。交点に値が無いセルは空欄のままにする（0 と混ぜない）。
  const table = matrixTable(data, xAxisKey, yAxisKey);
  // Convert x/y labels to numeric indexes for ScatterChart
  const formattedData: HeatmapCell[] = data.map((d) => ({
    x: xAxisKey.indexOf(d.x),
    y: yAxisKey.indexOf(d.y),
    value: d.value,
    labelX: d.x,
    labelY: d.y,
  }));

  const values = data.map((d) => d.value);
  const maxValue = Math.max(...values);
  const minValue = Math.min(...values);

  /**
   * 値を色に写す。**以前は 2 値しか返していなかった**（`ratio < 0.1` なら薄い色、
   * それ以外は一律に濃い色）ので、12 と 63 が同じ色で描かれ、ヒートマップが
   * 大小を伝えていなかった（T133）。
   *
   * トークン（`var(--wim-color-…)`）のまま混ぜられるよう `color-mix` を使う。
   * 最小値を 0%、最大値を 100% として 2 色の間を線形に取る。
   */
  const getColor = (value: number) => {
    const span = maxValue - minValue;
    const ratio = span === 0 ? 1 : (value - minValue) / span;
    const percent = Math.round(ratio * 100);
    return `color-mix(in oklch, ${colorRange[1]} ${percent}%, ${colorRange[0]})`;
  };

  /**
   * 面を列数 × 行数で等分したマスを描く。以前は散布図の点（20px 四方の固定）だったので、面が
   * 大きいほどまばらな点に見え、下の段は軸の線の上に乗って横軸の文字に重なっていた（2027-01-01）。
   *
   * 軸の範囲は両端に半マスぶん広げてあるので、中心の座標は「端 + (番号 + 0.5) × マスの大きさ」。
   * そこから大きさを逆算する（recharts の `usePlotArea` は 3.0 に無く、peer の下限が 3.0 のため使わない）。
   */
  const renderCell = ({ cx = 0, cy = 0, payload }: { cx?: number; cy?: number; payload?: HeatmapCell }) => {
    if (!payload || payload.x < 0 || payload.y < 0) return <g />;
    const width = (cx - MARGIN.left - Y_AXIS_WIDTH) / (payload.x + 0.5);
    const height = (cy - MARGIN.top) / (yAxisKey.length - payload.y - 0.5);
    return (
      <rect
        x={cx - width / 2 + CELL_GAP / 2}
        y={cy - height / 2 + CELL_GAP / 2}
        width={Math.max(width - CELL_GAP, 0)}
        height={Math.max(height - CELL_GAP, 0)}
        rx={2}
        fill={getColor(payload.value)}
      />
    );
  };

  return (
    <div
      className={`wim-heatmap ${styles.root}`}
      style={{ width }}
      role={name ? "figure" : undefined}
      aria-label={name}
    >
      {title && (
        <Title
          tag="h3"
          size="md"
          style={{ marginBottom: "var(--wim-spacing-md)" }}
        >
          {title}
        </Title>
      )}
      {/* 描画そのものは支援技術から隠し、同じ値を下の表で渡す（T230）。 */}
      <div className={styles.container} style={{ height }} aria-hidden="true">
        <ResponsiveContainer width="100%" height="100%">
          <ScatterChart {...CHART_HIDDEN_A11Y_PROPS} margin={MARGIN}>
            <XAxis
              type="number"
              dataKey="x"
              domain={[-0.5, xAxisKey.length - 0.5]}
              ticks={Array.from({ length: xAxisKey.length }, (_, i) => i)}
              tickFormatter={(val) => xAxisKey[val]}
              {...CHART_THEME.axis}
              axisLine={false}
              tickLine={false}
            />
            <YAxis
              type="number"
              dataKey="y"
              width={Y_AXIS_WIDTH}
              domain={[-0.5, yAxisKey.length - 0.5]}
              ticks={Array.from({ length: yAxisKey.length }, (_, i) => i)}
              tickFormatter={(val) => yAxisKey[val]}
              {...CHART_THEME.axis}
              axisLine={false}
              tickLine={false}
            />
            <ZAxis type="number" dataKey="value" />
            <Tooltip
              cursor={false}
              content={({ active, payload }) => {
                if (active && payload && payload.length) {
                  const d = payload[0].payload;
                  return (
                    <div
                      style={{
                        ...CHART_THEME.tooltip.contentStyle,
                        padding: "8px",
                      }}
                    >
                      <div>
                        {d.labelX} / {d.labelY}
                      </div>
                      <div style={{ fontWeight: "bold" }}>{d.value}</div>
                    </div>
                  );
                }
                return null;
              }}
            />
            {/* 既定でアニメーション無効（他チャートの animated 規約と統一。
                有効のままだと VRT update がセル描画前の空フレームを掴み得る） */}
            <Scatter
              data={formattedData}
              shape={renderCell}
              isAnimationActive={animated}
            />
          </ScatterChart>
        </ResponsiveContainer>
      </div>
      <ChartDataTable
        caption={name}
        columns={table.columns}
        rows={table.rows}
      />
    </div>
  );
};
