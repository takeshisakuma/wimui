import React, { useMemo } from "react";
import {
  ReactFlow,
  Background,
  Controls,
  MiniMap,
  Node,
  Edge,
  ReactFlowProvider,
} from "@xyflow/react";
import "@xyflow/react/dist/style.css";
import classNames from "classnames";
import { useGraphLabels } from "../../_internal/useGraphLabels";
import { useEdgesMeasuredWithFonts } from "../../_internal/useEdgesMeasuredWithFonts";
import styles from "./interactive-graph.module.scss";

export interface InteractiveGraphProps {
  /** Initial nodes */
  nodes: Node[];
  /** Initial edges */
  edges: Edge[];
  /** Height of the container */
  height?: string | number;
  /** Width of the container */
  width?: string | number;
  /** Additional CSS class */
  className?: string;
  /** Whether to show the background grid */
  showGrid?: boolean;
  /** Whether to show the minimap */
  showMiniMap?: boolean;
  /** Whether to show controls */
  showControls?: boolean;
}

/** 見るだけのグラフ。変更を受け取る props が無いので、キーボードでは選択も移動も削除もできない（T492）。 */
const KEYBOARD = { canSelect: false, canMove: false, canDelete: false };

/**
 * InteractiveGraph provides a canvas for visualizing node-based data.
 * Ideal for RAG knowledge bases, agent workflows, or state machines.
 * Built on @xyflow/react with WIM UI styling.
 */
const InteractiveGraphContent: React.FC<InteractiveGraphProps> = ({
  nodes,
  edges,
  height = 500,
  width = "100%",
  className,
  showGrid = true,
  showMiniMap = true,
  showControls = true,
}) => {
  const graphLabels = useGraphLabels(KEYBOARD);
  const measuredEdges = useEdgesMeasuredWithFonts(edges);
  const containerStyle = useMemo(
    () => ({
      height,
      width,
    }),
    [height, width],
  );

  return (
    <div
      className={classNames("wim-interactive-graph", styles.root, className)}
      style={containerStyle}
    >
      {/* 色のモードは渡さない。React Flow 13 は祖先の `data-theme`（WIM のテーマの契約）を自分で読み、
          無ければ OS に従う。12 のときは `colorMode` で渡していた（`<html>` しか見ないので、
          `WimProvider` の `root` を別の要素にしたときは外れていた） */}
      <ReactFlow
        nodes={nodes}
        edges={measuredEdges}
        fitView
        ariaLabelConfig={graphLabels}
      >
        {showGrid && <Background />}
        {showMiniMap && <MiniMap className={styles.minimap} />}
        {showControls && <Controls className={styles.controls} />}
      </ReactFlow>
    </div>
  );
};

export const InteractiveGraph: React.FC<InteractiveGraphProps> = (props) => (
  <ReactFlowProvider>
    <InteractiveGraphContent {...props} />
  </ReactFlowProvider>
);

InteractiveGraph.displayName = "InteractiveGraph";
