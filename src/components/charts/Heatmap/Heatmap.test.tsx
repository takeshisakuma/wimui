import React from "react";
import { render, screen } from "@testing-library/react";
import { describe, it, expect, vi } from "vitest";
import { Heatmap } from "./Heatmap";

type TooltipContentProps = {
  active?: boolean;
  payload?: Array<{ payload: { labelX: string; labelY: string; value: number } }>;
};

type XAxisProps = {
  tickFormatter?: (val: number) => string;
};

type ScatterProps = {
  data: Array<{ x: number; y: number }>;
  shape: (props: { cx: number; cy: number; payload: unknown }) => React.ReactNode;
};

// Mock Recharts components
vi.mock("recharts", async () => {
  const original = await vi.importActual<typeof import("recharts")>("recharts");
  return {
    ...original,
    ResponsiveContainer: ({ children }: React.PropsWithChildren<object>) => (
      <div style={{ width: 800, height: 600 }}>{children}</div>
    ),
    ScatterChart: ({ children }: React.PropsWithChildren<object>) => (
      <div data-testid="scatter-chart">{children}</div>
    ),
    Tooltip: ({ content }: { content: (props: TooltipContentProps) => React.ReactNode }) => {
      const rendered = content({
        active: true,
        payload: [{ payload: { labelX: "A", labelY: "1", value: 42 } }],
      });
      return <div data-testid="tooltip">{rendered}</div>;
    },
    XAxis: ({ tickFormatter }: XAxisProps) => {
      const label = tickFormatter ? tickFormatter(0) : "";
      return <div data-testid="xaxis">{label}</div>;
    },
    YAxis: ({ tickFormatter }: XAxisProps) => {
      const label = tickFormatter ? tickFormatter(0) : "";
      return <div data-testid="yaxis">{label}</div>;
    },
    ZAxis: () => null,
    // 本物と同じく、面（左 64・上 4・幅 200・高さ 100、2 列 × 2 行）の中の座標を渡して形を描かせる
    Scatter: ({ data, shape }: ScatterProps) => (
      <svg>
        {data.map((d, i) => (
          <React.Fragment key={i}>
            {shape({ cx: 64 + (d.x + 0.5) * 100, cy: 4 + (2 - d.y - 0.5) * 50, payload: d })}
          </React.Fragment>
        ))}
      </svg>
    ),
  };
});

describe("Heatmap", () => {
  const data = [
    { x: "A", y: "1", value: 10 },
    { x: "B", y: "2", value: 20 },
  ];
  const xAxisKey = ["A", "B"];
  const yAxisKey = ["1", "2"];

  it("renders title if provided", () => {
    render(
      <Heatmap
        data={data}
        xAxisKey={xAxisKey}
        yAxisKey={yAxisKey}
        title="Activity Map"
      />,
    );
    expect(screen.getByText("Activity Map")).toBeInTheDocument();
  });

  it("renders without crashing", () => {
    const { container } = render(
      <Heatmap data={data} xAxisKey={xAxisKey} yAxisKey={yAxisKey} />,
    );
    expect(container.firstChild).toBeInTheDocument();
  });

  it("renders tooltip content with active payload", () => {
    render(
      <Heatmap data={data} xAxisKey={xAxisKey} yAxisKey={yAxisKey} />,
    );
    expect(screen.getByText("A / 1")).toBeInTheDocument();
    expect(screen.getByText("42")).toBeInTheDocument();
  });

  it("renders x-axis tick label", () => {
    render(
      <Heatmap data={data} xAxisKey={xAxisKey} yAxisKey={yAxisKey} />,
    );
    expect(screen.getByTestId("xaxis")).toHaveTextContent("A");
  });

  it("renders y-axis tick label", () => {
    render(
      <Heatmap data={data} xAxisKey={xAxisKey} yAxisKey={yAxisKey} />,
    );
    expect(screen.getByTestId("yaxis")).toHaveTextContent("1");
  });

  it("fills the plot area with cells that touch neither each other nor the axis labels", () => {
    const { container } = render(<Heatmap data={data} xAxisKey={xAxisKey} yAxisKey={yAxisKey} />);
    const box = (rect: Element) => ["x", "y", "width", "height"].map((name) => Number(rect.getAttribute(name)));
    const [first, second] = container.querySelectorAll("rect");
    // A / 1 は左下、B / 2 は右上。どちらも 100 × 50 のマスから、すき間の 2px を引いた大きさ
    expect(box(first)).toEqual([65, 55, 98, 48]);
    expect(box(second)).toEqual([165, 5, 98, 48]);
  });

  it("skips a cell whose category is not in the axis", () => {
    const { container } = render(
      <Heatmap data={[...data, { x: "Z", y: "1", value: 5 }]} xAxisKey={xAxisKey} yAxisKey={yAxisKey} />,
    );
    expect(container.querySelectorAll("rect")).toHaveLength(2);
  });

  it("renders without title", () => {
    const { container } = render(
      <Heatmap data={data} xAxisKey={xAxisKey} yAxisKey={yAxisKey} />,
    );
    expect(container.querySelector("h3")).not.toBeInTheDocument();
  });
});
