/**
 * チャートコンポーネントの `data` prop に渡す1件分のデータ型。
 * 各キーの値は文字列・数値・null のいずれかです。
 */
export type ChartDataPoint = Record<string, string | number | null>;

// SVG presentation attribute として使用するため CSS カスタムプロパティは利用不可。
// とされていますが、現代のブラウザ（Recharts環境）では `fill` や `stroke` への `var()` 指定が有効なため、
// ダークモード対応とブランドカラー統一のためにトークンを適用します。
/** Soft-tone series palette — kept separate from Vivid UI semantics. */
export const CHART_COLORS = [
  "var(--wim-color-chart-primary)",
  "var(--wim-color-chart-info)",
  "var(--wim-color-chart-success)",
  "var(--wim-color-chart-warning)",
  "var(--wim-color-chart-danger)",
  "var(--wim-color-chart-secondary)",
  "var(--wim-color-text-tertiary)",
  "var(--wim-color-disabled)",
];

export const CHART_TEXT_COLORS = [
  "var(--wim-color-text-on-chart-primary)",
  "var(--wim-color-text-on-chart-info)",
  "var(--wim-color-text-on-chart-success)",
  "var(--wim-color-text-on-chart-warning)",
  "var(--wim-color-text-on-chart-danger)",
  "var(--wim-color-text-on-chart-secondary)",
  "var(--wim-color-text-primary)",
  "var(--wim-color-text-primary)",
];

/**
 * 縦軸のある図の左の余白（px）。`<YAxis width="auto">` は、Web フォントに替わる前の文字で幅を測ることがあり、
 * 実際の文字が 1〜4px はみ出す（11 桁まで実測）。その分を空ける。
 */
export const AXIS_MARGIN_LEFT = 5;

export const CHART_THEME = {
  axis: {
    // 軸線と目盛り線は**非テキスト**（WCAG 1.4.11 の 3:1）。
    // **`text-disabled` はサーフェスの上でしか足りていなかった**（light 3.45 /
    // dark 3.35）── チャートは自分の背景を塗らないので、Card に入れず
    // ページ地（`surface-app` = `#dcdcdc`）に直接置くと、`text-disabled` は **2.52** まで落ちる（T215。旧ページ `#e5e5e5` では 2.74）。
    // `text-disabled` と `text-tertiary` の間に通るトークンは無い（border 系は
    // すべて 3:1 に届かない）ので、通るうちで一番軽い `text-tertiary` を採る。
    // ページ地の上では 5.97。**グリッド線（`grid.stroke`）は変えていない** ── あれは読み取りの
    // 補助であって、無くてもデータは読める＝装飾なので 1.4.11 の対象外。
    stroke: "var(--wim-color-text-tertiary)",
    fontSize: 12,
    // 目盛りの**文字**は本文と同じ 4.5 が要る（T212）。recharts は目盛りラベルを
    // `fill: stroke` で描くので（`CartesianAxis.js` / `PolarAngleAxis.js`）、
    // 明示しないと**無効状態のための色が文字色になる** ── 実測 light 3.45 / dark 3.34。
    // `tick` は `fill: stroke` の**後に** spread されるため、これで上書きできる。
    tick: { fill: "var(--wim-color-text-secondary)" },
  },
  // recharts の `<Legend>` は既定でラベルの文字色に**系列色**を使う。系列パレットは
  // `check-chart-palette.js` が `contrastMin: 3` ＝**非テキスト前提**で設計しているので、
  // 文字に使うと構造的に 4.5 に届かない（実測: light の secondary で 2.02）。
  // **色による識別は凡例のスウォッチが担う**ので、文字はテキスト用トークンに寄せる（T212）。
  // `labelStyle.color` は `entry.color` に勝つ（`DefaultLegendContent.js`）。
  legend: {
    labelStyle: { color: "var(--wim-color-text-secondary)" },
  },
  grid: {
    stroke: "var(--wim-color-border-secondary)",
    strokeDasharray: "3 3",
  },
  // tooltip.contentStyle は div へのインラインスタイルのため CSS カスタムプロパティが使用可能。
  tooltip: {
    contentStyle: {
      backgroundColor: "var(--wim-color-glass-bg)",
      border: "1px solid var(--wim-color-glass-border)",
      borderRadius: "var(--wim-radius-overlay)",
      fontSize: "var(--wim-font-size-sm)",
      backdropFilter: "blur(8px)",
      color: "var(--wim-color-text-primary)",
    },
    cursor: {
      fill: "var(--wim-color-text-primary)",
      stroke: "var(--wim-color-border)",
      strokeWidth: 1,
      fillOpacity: 0.05,
      strokeOpacity: 0.5,
    },
  },
};

/**
 * 軸の範囲（recharts の domain と同じ書き方）。T134 で追加。
 * 0 起点が要るのは面積で比べる図（棒）だけで、折れ線や散布図は
 * データに合わせたほうが差が読める。
 */
export type ChartAxisDomain = [
  number | "auto" | "dataMin" | (string & {}),
  number | "auto" | "dataMax" | (string & {}),
];

/**
 * `aria-hidden` の内側に置く recharts へ必ず渡す props（T230）。
 *
 * recharts はアクセシビリティレイヤーとしてラッパーに `tabindex=0` を付ける。
 * **`aria-hidden` の内側にフォーカス可能な要素が残ると axe の
 * `aria-hidden-focus`（serious）になる**ので、隠す図では常に無効化する。
 *
 * `Sparkline` が先に同じ問題を踏んで同じ対処をしていた。T230 で 9 チャートが
 * 同型になったため、各所に散らさずここへ集めた ── 片方だけ直して片方が腐る
 * のを避ける。
 *
 * 図を隠していない `GaugeChart` にも渡す（T461）。違反ではないが、読むものも押すものも無い弧で
 * Tab が 2 回止まっていた。
 */
export const CHART_HIDDEN_A11Y_PROPS = {
  accessibilityLayer: false,
  tabIndex: -1,
} as const;
