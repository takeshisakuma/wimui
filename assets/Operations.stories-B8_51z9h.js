"use client";
import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{An as c,Bn as s,Ir as r,Un as i,Vn as a,zn as o}from"./iframe-D8bTw1uu.js";import{n,t}from"./Box-BVsmZbhA.js";import{n as l,t as u}from"./Stack-DvKwdXtM.js";import{n as d,t as f}from"./Dashboard-TTupIeFo.js";import{n as p,t as m}from"./Title-B3awPmsv.js";import{n as h,t as g}from"./Text-DakNlzSq.js";import{n as _,t as v}from"./AreaChart-BK3tdI9B.js";import{n as y,t as b}from"./BarChart-BHA9rQgy.js";import{n as x,t as S}from"./Sparkline-B1zZ-4XG.js";var C,w,T,E,D,O,k,A;function j(){return(j=e((()=>{r(),a(),s(),n(),d(),l(),h(),p(),_(),y(),x(),C=c(),w={title:`Patterns/Roastery`,parameters:{docs:{description:{component:"9 枚目の合成画面（T32 / T110）。**狙いは charts** ── カテゴリまるごと未合成で、\n`Dashboard` / `DashboardWidgetCard` も一度も使われていなかった。\n\n題材は `Patterns/Admin` `Patterns/Form` `Patterns/Hiring` と同じ\nKiyosumi Roasters の運転席。**作業ごとに 3 ストーリーへ分ける**（今日の焙煎 /\n品質 / 生豆と出荷）。\n\n**形は仕事から選ぶ**（`dataviz` skill の手順 1）。同じ仕事に 2 つの形は置かない:\n- 推移で内訳も見たい → `AreaChart`（積み上げ）\n- 並べて比べる → `BarChart`\n- 1 本の推移 → `LineChart`\n- 面積で大小 → `Treemap`（**`PieChart` は同じ仕事なので載せない**）\n\n**載せなかったもの**: `PieChart`（`Treemap` と仕事が重なる）と\n`CustomizedContent`（`Treemap` の内側で使う描画部品で、単体では画面に置けない）。\n\n**色は 1 系列を基本にした。** このライブラリの `CHART_COLORS` は、隣り合う\n2 色（`chart-primary` `#4f8b96` と `chart-info` `#516691`）の差が **ΔE 10.8**\nしかなく、**色覚に関係なく見分けにくい**（`dataviz` skill の validator で実測）。\n2 系列以上が要る場所では、凡例に加えて**形や並びでも区別できる**ようにしてある。"}},layout:`fullscreen`}},T=e=>`docs_stories_recipes:roastery.${e}`,E=(e,c)=>e.map(e=>Object.fromEntries(Object.entries(c).map(([c,s])=>[s,e[c]]))),D=[{week:`W27`,house:412,wholesale:838},{week:`W28`,house:447,wholesale:902},{week:`W29`,house:398,wholesale:1074},{week:`W30`,house:465,wholesale:963},{week:`W31`,house:421,wholesale:1188},{week:`W32`,house:488,wholesale:1136}],O=[{shop:`Kiyosumi`,bags:186},{shop:`Monzen`,bags:143},{shop:`Kuramae`,bags:97},{shop:`Ryogoku`,bags:61}],k={render:function(){let{t:e}=i(o),c={week:e(T(`col_week`)),house:e(T(`col_own_shops`)),wholesale:e(T(`col_wholesale`))},s={shop:e(T(`col_shop`)),bags:e(T(`col_bags`))},r=(c,s,r,i)=>C.jsxs(u,{gap:`2xs`,children:[C.jsx(g,{size:`xl`,weight:`bold`,children:s}),C.jsx(S,{data:r,width:`100%`,height:28,ariaLabel:e(T(`kpi_spark`),{metric:c})}),C.jsx(g,{size:`xs`,color:`text-tertiary`,children:i})]});return C.jsx(t,{p:`2xl`,children:C.jsxs(u,{gap:`xl`,children:[C.jsxs(u,{gap:`2xs`,children:[C.jsx(m,{tag:`h1`,size:`md`,children:e(T(`title`))}),C.jsx(g,{size:`xs`,color:`text-tertiary`,children:e(T(`subtitle`))})]}),C.jsx(f,{titleLevel:2,columns:4,gap:`lg`,widgets:[{id:`roasted`,title:e(T(`kpi_roasted`)),content:r(e(T(`kpi_roasted`)),`264 kg`,[271,258,280,249,276,267,264],e(T(`kpi_roasted_note`)))},{id:`batches`,title:e(T(`kpi_batches`)),content:r(e(T(`kpi_batches`)),`26`,[27,25,28,25,27,26,26],e(T(`kpi_batches_note`)))},{id:`yield`,title:e(T(`kpi_yield`)),content:r(e(T(`kpi_yield`)),`84.6 %`,[85.1,84.9,84.2,85.4,84.8,84.1,84.6],e(T(`kpi_yield_note`)))},{id:`late`,title:e(T(`kpi_late`)),content:r(e(T(`kpi_late`)),`3`,[0,1,0,2,1,4,3],e(T(`kpi_late_note`)))},{id:`trend`,title:e(T(`chart_trend`)),description:e(T(`chart_trend_desc`)),span:3,content:C.jsx(v,{data:E(D,c),keys:[c.house,c.wholesale],xAxisKey:c.week,stacked:!0,height:280})},{id:`pickups`,title:e(T(`chart_pickups`)),description:e(T(`chart_pickups_desc`)),content:C.jsx(b,{data:E(O,s),keys:[s.bags],xAxisKey:s.shop,height:280})}]})]})})}},A=[`Default`],k.parameters={...k.parameters,docs:{...k.parameters?.docs,source:{originalSource:`{
  render: function Render() {
    const { t } = useTranslation(ALL_NAMESPACES);

    const roast = { week: t(ns("col_week")), house: t(ns("col_own_shops")), wholesale: t(ns("col_wholesale")) };
    const pickup = { shop: t(ns("col_shop")), bags: t(ns("col_bags")) };

    const tile = (label: string, value: string, series: number[], note: string) => (
      <Stack gap="2xs">
        <Text size="xl" weight="bold">
          {value}
        </Text>
        {/* 既定の \`width\` は 100px なので、タイルの左 3 分の 1 しか使わない。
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
}`,...k.parameters?.docs?.source},description:{story:`今日の焙煎。**主役は週次の推移**（面積の積み上げ＝合計と内訳を同時に見る）。
上の 4 つは今日の数字で、\`Sparkline\` が直近 7 焙煎日の形だけを見せる。
数は互いに合わせる: 26 回 × 12 kg × 歩留まり 84.6 % ＝ 264 kg、6 日分で週の合計（1,624 kg）とほぼ同じ。`,...k.parameters?.docs?.description}}}})))()}j();export{k as Default,A as __namedExportsOrder,w as default};