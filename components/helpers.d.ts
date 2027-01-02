/**
 * チャートコンポーネントの `data` prop に渡す1件分のデータ型。
 * 各キーの値は文字列・数値・null のいずれかです。
 */
export type ChartDataPoint = Record<string, string | number | null>;
/** Soft-tone series palette — kept separate from Vivid UI semantics. */
export declare const CHART_COLORS: string[];
export declare const CHART_TEXT_COLORS: string[];
/**
 * 縦軸のある図の左の余白（px）。`<YAxis width="auto">` は、Web フォントに替わる前の文字で幅を測ることがあり、
 * 実際の文字が 1〜4px はみ出す（11 桁まで実測）。その分を空ける。
 */
export declare const AXIS_MARGIN_LEFT = 5;
export declare const CHART_THEME: {
    axis: {
        stroke: string;
        fontSize: number;
        tick: {
            fill: string;
        };
    };
    legend: {
        labelStyle: {
            color: string;
        };
    };
    grid: {
        stroke: string;
        strokeDasharray: string;
    };
    tooltip: {
        contentStyle: {
            backgroundColor: string;
            border: string;
            borderRadius: string;
            fontSize: string;
            backdropFilter: string;
            color: string;
        };
        cursor: {
            fill: string;
            stroke: string;
            strokeWidth: number;
            fillOpacity: number;
            strokeOpacity: number;
        };
    };
};
/**
 * 軸の範囲（recharts の domain と同じ書き方）。T134 で追加。
 * 0 起点が要るのは面積で比べる図（棒）だけで、折れ線や散布図は
 * データに合わせたほうが差が読める。
 */
export type ChartAxisDomain = [
    number | "auto" | "dataMin" | (string & {}),
    number | "auto" | "dataMax" | (string & {})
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
export declare const CHART_HIDDEN_A11Y_PROPS: {
    readonly accessibilityLayer: false;
    readonly tabIndex: -1;
};
