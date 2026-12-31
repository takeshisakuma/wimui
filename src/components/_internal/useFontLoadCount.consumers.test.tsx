import { act, render } from "@testing-library/react";
import React from "react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { AreaChart } from "../charts/AreaChart/AreaChart";
import { BarChart } from "../charts/BarChart/BarChart";
import { BoxPlot } from "../charts/BoxPlot/BoxPlot";
import { CandlestickChart } from "../charts/CandlestickChart/CandlestickChart";
import { LineChart } from "../charts/LineChart/LineChart";
import { ScatterChart } from "../charts/ScatterChart/ScatterChart";
import { WaterfallChart } from "../charts/WaterfallChart/WaterfallChart";

vi.mock("recharts", async () => {
  const original = await vi.importActual<typeof import("recharts")>("recharts");
  return {
    ...original,
    ResponsiveContainer: ({ children }: { children: React.ReactElement<object> }) =>
      React.cloneElement(children, { width: 800, height: 300 } as object),
  };
});

const series = [
  { name: "a", v: 10 },
  { name: "b", v: 30 },
];

const CASES: [string, React.ReactElement][] = [
  ["AreaChart", <AreaChart key="a" data={series} keys={["v"]} xAxisKey="name" />],
  ["BarChart", <BarChart key="b" data={series} keys={["v"]} xAxisKey="name" />],
  ["LineChart", <LineChart key="l" data={series} keys={["v"]} xAxisKey="name" />],
  ["ScatterChart", <ScatterChart key="s" data={[{ name: "a", x: 1, y: 2 }, { name: "b", x: 3, y: 4 }]} />],
  ["BoxPlot", <BoxPlot key="p" data={[{ name: "a", min: 1, q1: 2, median: 3, q3: 4, max: 5 }]} />],
  ["CandlestickChart", <CandlestickChart key="c" data={[{ name: "1/1", open: 1, close: 3, high: 4, low: 0 }]} />],
  ["WaterfallChart", <WaterfallChart key="w" data={[{ name: "a", value: 10 }, { name: "b", value: -4 }]} />],
];

/** 書体が届くと目盛りの文字の幅が変わる。Recharts はデータか大きさが変わるまで測り直さない。 */
describe("縦軸の幅は、書体が届いたあとの文字に合わせて測り直す", () => {
  let textWidth = 20;
  const fonts = new EventTarget();
  const originalFonts = Object.getOwnPropertyDescriptor(document, "fonts");

  beforeEach(() => {
    textWidth = 20;
    Object.defineProperty(document, "fonts", { configurable: true, value: fonts });
    vi.spyOn(Element.prototype, "getBoundingClientRect").mockImplementation(
      () => ({ x: 0, y: 0, top: 0, left: 0, right: textWidth, bottom: 10, width: textWidth, height: 10 }) as DOMRect,
    );
  });

  afterEach(() => {
    vi.restoreAllMocks();
    if (originalFonts) Object.defineProperty(document, "fonts", originalFonts);
    else delete (document as unknown as { fonts?: unknown }).fonts;
  });

  it.each(CASES)("%s", (_name, chart) => {
    const { container } = render(chart);
    const left = () => Number(container.querySelector(".recharts-cartesian-grid line")?.getAttribute("x1"));
    const before = left();
    expect(before).toBeGreaterThan(0);

    textWidth = 60;
    act(() => {
      fonts.dispatchEvent(new Event("loadingdone"));
    });

    expect(left() - before).toBe(40);
  });
});
