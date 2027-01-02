import { act, render, screen, waitFor } from "@testing-library/react";
import type { Edge, Node } from "@xyflow/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import { setWimLocale } from "@/i18n/instance";
import { NodeGraph } from "../data-display/NodeGraph/NodeGraph";

// test-setup の代わりのフックは言語の変更を購読しないので、本物を使う
vi.unmock("@/i18n/useWimTranslation");

// jsdom では大きさが 0 で、線が描かれない。大きさと接続点を渡しておく
const node = (id: string, extra: Partial<Node>): Node => ({
  id,
  position: { x: 0, y: Number(id) * 100 },
  data: {},
  width: 100,
  height: 40,
  handles: [
    { type: "target", position: "top" as never, x: 50, y: 0, width: 1, height: 1 },
    { type: "source", position: "bottom" as never, x: 50, y: 40, width: 1, height: 1 },
  ],
  ...extra,
});

const Custom = () => (
  <div>
    <b>Kiln</b>
    <span>ready</span>
  </div>
);
const nodeTypes = { custom: Custom };

const show = (nodes: Node[], edges: Edge[] = []) => (
  <NodeGraph nodes={nodes} edges={edges} nodeTypes={nodeTypes} onNodesChange={() => {}} onEdgesChange={() => {}} />
);
const named = (id: string) => screen.getByTestId(`rf__node-${id}`);

// jsdom の SVG は文字の大きさを測れない
Object.assign(SVGElement.prototype, { getBBox: () => ({ x: 0, y: 0, width: 10, height: 10 }) });

describe("names of graph nodes and edges (T496)", () => {
  afterEach(() => act(() => setWimLocale("en")));

  it("names a node after its label, and follows a change of the label and of the language", () => {
    const { rerender } = render(show([node("1", { data: { label: "Start" } })]));
    expect(named("1")).toHaveAttribute("aria-label", "Start");
    expect(named("1")).toHaveAttribute("aria-roledescription", "node");
    rerender(show([node("1", { data: { label: "Begin" } })]));
    expect(named("1")).toHaveAttribute("aria-label", "Begin");
    act(() => setWimLocale("ja"));
    expect(named("1")).toHaveAttribute("aria-roledescription", "ノード");
  });

  it("names a custom node after the text inside it", async () => {
    render(show([node("1", { type: "custom" })]));
    await waitFor(() => expect(named("1")).toHaveAttribute("aria-label", "Kiln ready"));
  });

  it("names a node that is added later", async () => {
    const first = node("1", { data: { label: "Start" } });
    const { rerender } = render(show([first]));
    rerender(show([first, node("2", { data: { label: "End" } })]));
    await waitFor(() => expect(named("2")).toHaveAttribute("aria-label", "End"));
  });

  it("keeps the names that the user set", async () => {
    render(show([node("1", { data: { label: "Start" }, ariaLabel: "First step" })]));
    await waitFor(() => expect(named("1")).toHaveAttribute("aria-roledescription", "node"));
    expect(named("1")).toHaveAttribute("aria-label", "First step");
  });

  it("does not name a node that cannot be focused, because it has no role", () => {
    render(show([node("1", { data: { label: "Start" }, focusable: false })]));
    expect(named("1")).not.toHaveAttribute("aria-label");
  });

  it("names a connection after its label and both ends", async () => {
    const nodes = [node("1", { data: { label: "Start" } }), node("2", { data: { label: "End" } })];
    render(
      show(nodes, [
        { id: "a", source: "1", target: "2", label: "Go" },
        { id: "b", source: "1", target: "2" },
        { id: "c", source: "1", target: "2", ariaLabel: "Mine" },
        { id: "d", source: "1", target: "2", ariaLabel: null as unknown as string },
      ]),
    );
    const edge = (id: string) => screen.getByTestId(`rf__edge-${id}`);
    await waitFor(() => expect(edge("a")).toHaveAttribute("aria-label", "Go: Start to End"));
    expect(edge("a")).toHaveAttribute("aria-roledescription", "connection");
    expect(edge("b")).toHaveAttribute("aria-label", "Start to End");
    expect(edge("c")).toHaveAttribute("aria-label", "Mine");
    expect(edge("d")).not.toHaveAttribute("aria-label");
  });
});
