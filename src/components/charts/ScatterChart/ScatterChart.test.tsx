import React from "react";
import { act, render, screen } from "@testing-library/react";
import { describe, it, expect, vi } from "vitest";
import { setWimLocale } from "@/i18n/instance";
import { ScatterChart } from "./ScatterChart";

// Mock ResponsiveContainer and other Recharts components
vi.mock("recharts", async () => {
  const original = await vi.importActual<typeof import("recharts")>("recharts");
  return {
    ...original,
    ResponsiveContainer: ({ children }: React.PropsWithChildren<object>) => (
      <div style={{ width: 800, height: 600 }}>{children}</div>
    ),
  };
});

describe("ScatterChart", () => {
  const data = [
    { x: 100, y: 200, z: 200, name: "Point 1" },
    { x: 120, y: 100, z: 260, name: "Point 2" },
  ];

  it("renders title if provided", () => {
    render(<ScatterChart data={data} title="Analysis" />);
    expect(screen.getByText("Analysis")).toBeInTheDocument();
  });

  it("renders without crashing", () => {
    const { container } = render(<ScatterChart data={data} />);
    expect(container.firstChild).toBeInTheDocument();
  });

  it.each([
    ["en", "Name"],
    ["ja", "名前"],
    ["pt", "Nome"],
  ])("names the point column of the data table in %s", (locale, label) => {
    act(() => setWimLocale(locale));
    try {
      render(<ScatterChart data={data} title="Analysis" />);
      expect(screen.getAllByRole("columnheader")[0]).toHaveTextContent(label);
    } finally {
      act(() => setWimLocale("en"));
    }
  });
});
