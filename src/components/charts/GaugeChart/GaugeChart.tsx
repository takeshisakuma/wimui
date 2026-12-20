import React from "react";
import { PieChart, Pie, Cell, ResponsiveContainer } from "recharts";
import { CHART_COLORS, CHART_HIDDEN_A11Y_PROPS } from "../../helpers";

export type GaugeChartProps = {
  /**
   * Current value displayed by the gauge. Clamped between min and max.
   */
  value: number;
  /**
   * Minimum value of the gauge.
   * @default 0
   */
  min?: number;
  /**
   * Maximum value of the gauge.
   * @default 100
   */
  max?: number;
  /**
   * The height of the chart in pixels.
   * @default 200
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
   * Text label displayed with the value inside the gauge.
   */
  label?: string;
  /**
   * Color of the gauge arc. Defaults to the first chart color.
   */
  color?: string;
  /**
   * If true, animates the chart on mount.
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

import { Title } from "../../typography/Title/Title";

import classNames from "classnames";
import styles from "./gauge-chart.module.scss";

export const GaugeChart = ({
  value,
  min = 0,
  max = 100,
  height = 200,
  width = "100%",
  title,
  label,
  color,
  animated = false,
  "aria-label": ariaLabel,
}: GaugeChartProps) => {
  const name = ariaLabel ?? title;
  // Ensure value is within bounds
  const normalizedValue = Math.max(min, Math.min(max, value));

  const data = [
    { value: normalizedValue - min },
    { value: max - normalizedValue },
  ];
  const fill = color || CHART_COLORS[0];

  return (
    /* T230: ここだけ他のチャートと扱いが違う。
       ①**値は既に可視テキスト**（`gaugeLabel`）として描かれているので、
         併記の表を足すと同じ数字が DOM に 2 つ並び、使う側の
         `getByText(value)` を多重一致で壊す。テキスト代替は既にある。
       ②図の SVG には**テキストが 1 つも無い**（Tooltip も Legend も置いて
         いない＝ただの弧）ので、`aria-hidden` で隠す必要も無い。隠すと
         むしろ `gaugeLabel` まで巻き込む。
       足りていなかったのは**名前だけ**なので、名前だけを足す。 */
    <div
      className={classNames("wim-gauge-chart", styles.root)}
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
      <div className={styles.container} style={{ height }}>
        <ResponsiveContainer width="100%" height="100%">
          {/* 弧には読むものも押すものも無いので、recharts が付ける Tab の停止点（svg と弧の 2 つ）を切る（T461） */}
          <PieChart {...CHART_HIDDEN_A11Y_PROPS}>
            <Pie
              rootTabIndex={-1}
              data={data}
              cx="50%"
              cy="80%"
              startAngle={180}
              endAngle={0}
              innerRadius="60%"
              outerRadius="80%"
              paddingAngle={0}
              dataKey="value"
              stroke="none"
              isAnimationActive={animated}
            >
              <Cell fill={fill} />
              <Cell fill="var(--wim-color-surface-variant)" />
            </Pie>
          </PieChart>
        </ResponsiveContainer>
        <div className={styles.gaugeLabel}>{label || value}</div>
      </div>
    </div>
  );
};
