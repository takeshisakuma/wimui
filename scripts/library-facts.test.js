/** ストーリーに出す数（stories/libraryFacts.ts）が、実物と合っているか。 */
import fs from "node:fs";
import { describe, expect, it } from "vitest";
import { CHART_COUNT, COMPONENT_COUNT } from "../stories/libraryFacts";

describe("stories/libraryFacts", () => {
  it("部品の数は llms.txt と同じ（違ったら COMPONENT_COUNT を直す）", () => {
    const [, count] = fs.readFileSync("public/llms.txt", "utf8").match(/: (\d+) documented components/);
    expect(COMPONENT_COUNT).toBe(Number(count));
  });

  it("チャートの数は wimui/charts が出す部品と同じ（違ったら CHART_COUNT を直す）", () => {
    const charts = fs.readFileSync("src/charts.ts", "utf8").match(/^export \* from "\.\/components\/charts\//gm);
    expect(CHART_COUNT).toBe(charts.length);
  });
});
