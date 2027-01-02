import { act, render } from "@testing-library/react";
import { ReactFlowProvider, useReactFlow, type ReactFlowInstance } from "@xyflow/react";
import { useEffect } from "react";
import { afterEach, describe, expect, it } from "vitest";
import { NodeGraph } from "./NodeGraph";

const nodes = [
  { id: "1", position: { x: 0, y: 0 }, data: { label: "Start" } },
  { id: "2", position: { x: 0, y: 100 }, data: { label: "End" } },
];
const edges = [{ id: "e1-2", source: "1", target: "2", label: "Go" }];

const Reader = ({ onReady }: { onReady: (flow: ReactFlowInstance) => void }) => {
  const flow = useReactFlow();
  useEffect(() => {
    onReady(flow);
  }, [flow, onReady]);
  return null;
};

describe("NodeGraph saved with toObject", () => {
  const original = Object.getOwnPropertyDescriptor(document, "fonts");
  afterEach(() => {
    if (original) Object.defineProperty(document, "fonts", original);
    else Reflect.deleteProperty(document, "fonts");
  });

  it("returns the nodes and edges as the user passed them, even after a web font loads", async () => {
    const fonts = new EventTarget();
    Object.defineProperty(document, "fonts", { value: fonts, configurable: true });
    let flow: ReactFlowInstance | undefined;
    render(
      <ReactFlowProvider>
        <NodeGraph nodes={nodes} edges={edges} onNodesChange={() => {}} onEdgesChange={() => {}} />
        <Reader onReady={(instance) => void (flow = instance)} />
      </ReactFlowProvider>,
    );
    await act(async () => {
      fonts.dispatchEvent(new Event("loadingdone"));
    });
    const saved = flow?.toObject();
    expect(saved?.edges).toEqual(edges);
    expect(saved?.nodes).toEqual(nodes);
  });
});
