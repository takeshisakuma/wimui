import type { Meta, StoryObj } from "@storybook/react-vite";
import React from "react";
import { useTranslation } from "react-i18next";
import { ALL_NAMESPACES } from "../../i18nConstants";
import { Box, Dashboard, Stack, Text, Title } from "wimui";
// charts は optional peer（recharts）なので `wimui/charts` から取る。
// ルートのバレルには載っていない（`src/charts.ts` → `./charts`）。
import {
  AreaChart,
  BarChart,
  Sparkline,
} from "wimui/charts";

/**
 * 9 枚目の合成画面（T32 / T110）。**狙いは charts** ── カテゴリまるごと未合成で、
 * `Dashboard` / `DashboardWidgetCard` も一度も使われていなかった。
 *
 * 題材は `Patterns/Admin` `Patterns/Form` `Patterns/Hiring` と同じ
 * Kiyosumi Roasters の運転席。**作業ごとに 3 ストーリーへ分ける**（今日の焙煎 /
 * 品質 / 生豆と出荷）。
 *
 * **形は仕事から選ぶ**（`dataviz` skill の手順 1）。同じ仕事に 2 つの形は置かない:
 * - 推移で内訳も見たい → `AreaChart`（積み上げ）
 * - 並べて比べる → `BarChart`
 * - 1 本の推移 → `LineChart`
 * - 面積で大小 → `Treemap`（**`PieChart` は同じ仕事なので載せない**）
 *
 * **載せなかったもの**: `PieChart`（`Treemap` と仕事が重なる）と
 * `CustomizedContent`（`Treemap` の内側で使う描画部品で、単体では画面に置けない）。
 *
 * **色は 1 系列を基本にした。** このライブラリの `CHART_COLORS` は、隣り合う
 * 2 色（`chart-primary` `#4f8b96` と `chart-info` `#516691`）の差が **ΔE 10.8**
 * しかなく、**色覚に関係なく見分けにくい**（`dataviz` skill の validator で実測）。
 * 2 系列以上が要る場所では、凡例に加えて**形や並びでも区別できる**ようにしてある。
 */
const meta = {
  title: "Patterns/Roastery",
  parameters: { layout: "fullscreen" },
} satisfies Meta;

export default meta;
type Story = StoryObj<typeof meta>;

const ns = (k: string) => `docs_stories_recipes:roastery.${k}`;

type Row = Record<string, string | number>;
type ColumnNames = Record<string, string>;

/** 図の凡例と読み上げ用の表には、データの列名がそのまま出る。列名を、読む人の言葉に替えて渡す。 */
const renameColumns = (rows: Row[], names: ColumnNames) =>
  rows.map((row) => Object.fromEntries(Object.entries(names).map(([column, name]) => [name, row[column]])));

/** 週次の焙煎量（kg）。丸めない・等間隔にしない。 */
const ROAST_WEEKS = [
  { week: "W27", house: 412, wholesale: 838 },
  { week: "W28", house: 447, wholesale: 902 },
  { week: "W29", house: 398, wholesale: 1074 },
  { week: "W30", house: 465, wholesale: 963 },
  { week: "W31", house: 421, wholesale: 1188 },
  { week: "W32", house: 488, wholesale: 1136 },
];

/** 店舗別の受け渡し（今週・袋）。 */
const PICKUPS = [
  { shop: "Kiyosumi", bags: 186 },
  { shop: "Monzen", bags: 143 },
  { shop: "Kuramae", bags: 97 },
  { shop: "Ryogoku", bags: 61 },
];

/**
 * 今日の焙煎。**主役は週次の推移**（面積の積み上げ＝合計と内訳を同時に見る）。
 * 上の 4 つは今日の数字で、`Sparkline` が直近 7 焙煎日の形だけを見せる。
 * 数は互いに合わせる: 26 回 × 12 kg × 歩留まり 84.6 % ＝ 264 kg、6 日分で週の合計（1,624 kg）とほぼ同じ。
 */
export const Default: Story = {
  render: function Render() {
    const { t } = useTranslation(ALL_NAMESPACES);

    const roast = { week: t(ns("col_week")), house: t(ns("col_own_shops")), wholesale: t(ns("col_wholesale")) };
    const pickup = { shop: t(ns("col_shop")), bags: t(ns("col_bags")) };

    const tile = (label: string, value: string, series: number[], note: string) => (
      <Stack gap="2xs">
        <Text size="xl" weight="bold">
          {value}
        </Text>
        {/* 既定の `width` は 100px なので、タイルの左 3 分の 1 しか使わない。
            文字列を渡すと器は伸びる（VRT の撮影経路だけは 100px に落ちる＝T141）。 */}
        {/* 名前はタイルの見出しの繰り返しにしない（同じ名前が並ぶと 2 回読まれる。T447） */}
        <Sparkline data={series} width="100%" height={28} ariaLabel={t(ns("kpi_spark"), { metric: label })} />
        <Text size="xs" color="text-tertiary">
          {note}
        </Text>
      </Stack>
    );

    return (
      <Box p="2xl">
        <Stack gap="xl">
          <Stack gap="2xs">
            <Title tag="h1" size="md">
              {t(ns("title"))}
            </Title>
            <Text size="xs" color="text-tertiary">
              {t(ns("subtitle"))}
            </Text>
          </Stack>

          {/* T140 が直ったので、回避（節見出しの h2）ではなく段そのものを渡す。
              ページの見出しが h1 なので、ウィジェットは h2。 */}
          <Dashboard
            titleLevel={2}
            columns={4}
            gap="lg"
            widgets={[
              {
                id: "roasted",
                title: t(ns("kpi_roasted")),
                content: tile(
                  t(ns("kpi_roasted")),
                  "264 kg",
                  [271, 258, 280, 249, 276, 267, 264],
                  t(ns("kpi_roasted_note")),
                ),
              },
              {
                id: "batches",
                title: t(ns("kpi_batches")),
                content: tile(
                  t(ns("kpi_batches")),
                  "26",
                  [27, 25, 28, 25, 27, 26, 26],
                  t(ns("kpi_batches_note")),
                ),
              },
              {
                id: "yield",
                title: t(ns("kpi_yield")),
                content: tile(
                  t(ns("kpi_yield")),
                  "84.6 %",
                  [85.1, 84.9, 84.2, 85.4, 84.8, 84.1, 84.6],
                  t(ns("kpi_yield_note")),
                ),
              },
              {
                id: "late",
                title: t(ns("kpi_late")),
                content: tile(
                  t(ns("kpi_late")),
                  "3",
                  [0, 1, 0, 2, 1, 4, 3],
                  t(ns("kpi_late_note")),
                ),
              },
              {
                id: "trend",
                title: t(ns("chart_trend")),
                description: t(ns("chart_trend_desc")),
                span: 3,
                content: (
                  <AreaChart
                    data={renameColumns(ROAST_WEEKS, roast)}
                    keys={[roast.house, roast.wholesale]}
                    xAxisKey={roast.week}
                    stacked
                    height={280}
                  />
                ),
              },
              {
                id: "pickups",
                title: t(ns("chart_pickups")),
                description: t(ns("chart_pickups_desc")),
                content: (
                  <BarChart
                    data={renameColumns(PICKUPS, pickup)}
                    keys={[pickup.bags]}
                    xAxisKey={pickup.shop}
                    height={280}
                  />
                ),
              },
            ]}
          />
        </Stack>
      </Box>
    );
  },
};
