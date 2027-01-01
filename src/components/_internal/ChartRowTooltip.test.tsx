import React from "react";
import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { ChartRowTooltip, type ChartRowTooltipProps } from "./ChartRowTooltip";

const data = [
  { name: "Mon", span: [9, 14] },
  { name: "Tue", span: [8, 11] },
];
const table = {
  columns: ["Period", "Open", "High", "Low", "Close"],
  rows: [
    ["Mon", 10, 14, 9, 12],
    ["Tue", 11, 11, 8, 9],
  ],
};
const tooltip = (payload: unknown, active = true) =>
  ({ active, label: "Tue", payload: [{ name: "span", dataKey: "span", value: [8, 11], payload }] }) as unknown as ChartRowTooltipProps["tooltip"];

describe("ChartRowTooltip", () => {
  it("lists the values of the hovered row in table order instead of the drawing span", () => {
    const { container } = render(<ChartRowTooltip tooltip={tooltip(data[1])} data={data} table={table} />);
    expect(screen.getAllByRole("listitem").map((item) => item.textContent)).toEqual([
      "Open : 11",
      "High : 11",
      "Low : 8",
      "Close : 9",
    ]);
    expect(container).toHaveTextContent("Tue");
    expect(container).not.toHaveTextContent("span");
  });

  it("draws nothing when no row is hovered", () => {
    const { container, rerender } = render(<ChartRowTooltip tooltip={tooltip(data[1], false)} data={data} table={table} />);
    expect(container).toBeEmptyDOMElement();
    rerender(<ChartRowTooltip tooltip={tooltip({ name: "Wed" })} data={data} table={table} />);
    expect(container).toBeEmptyDOMElement();
  });
});
