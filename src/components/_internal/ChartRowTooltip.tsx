import React from "react";
import { DefaultTooltipContent } from "recharts";
import type { ChartTable } from "./chartTableData";

type TooltipProps = React.ComponentProps<typeof DefaultTooltipContent>;

export type ChartRowTooltipProps = {
  /** recharts が `content` に渡す値。 */
  tooltip: TooltipProps & { active?: boolean };
  /** 図に渡した配列。触れている行を、同じ並びの `table.rows` から引くために使う。 */
  data: readonly unknown[];
  /** 併記の表。1 列目は吹き出しの題（軸のラベル）と同じなので出さない。 */
  table: ChartTable;
};

/**
 * 1 つの図形に複数の値がある図（`BoxPlot` / `CandlestickChart` / `WaterfallChart`）の吹き出し。
 *
 * この 3 つは、描画のための範囲（`span`）を 1 本の Bar に渡している。既定の吹き出しはその名前と範囲を
 * 出すので、「span : 680 ~ 1220」と読め、増減や中央値は出なかった（2027-01-01）。併記の表と同じ見出しと
 * 値を出せば、見える人と読み上げで聞く人に同じ情報が届く。
 */
export const ChartRowTooltip = ({ tooltip, data, table }: ChartRowTooltipProps) => {
  const entry = tooltip.payload?.[0];
  const row = entry ? table.rows[data.indexOf(entry.payload)] : undefined;
  if (!tooltip.active || !entry || !row) return null;

  return (
    <DefaultTooltipContent
      {...tooltip}
      // 既定は名前の順に並べ替える。表の列の順（始値 → 高値 → 安値 → 終値など）を保つ
      itemSorter={() => 0}
      payload={table.columns.slice(1).map((name, index) => ({
        ...entry,
        name,
        dataKey: name,
        value: row[index + 1] ?? undefined,
      }))}
    />
  );
};
