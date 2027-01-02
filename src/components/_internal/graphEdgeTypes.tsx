import React, { useMemo } from "react";
import {
  BezierEdge,
  SimpleBezierEdge,
  SmoothStepEdge,
  StepEdge,
  StraightEdge,
  type EdgeProps,
  type EdgeTypes,
} from "@xyflow/react";
import { useFontLoadCount } from "./useFontLoadCount";

/**
 * 線の文字の地を、書体が届いたあとで測り直させる（T490）。
 * React Flow は文字の幅を、`label` が替わったときにしか測らない。あとから書体が届くと、地が狭いまま残る。
 * 描く直前に、中身の同じ新しい要素へ替えて測らせる。`edges` のほうを替えてはいけない ── 利用者が
 * `toObject()` や `getEdges()` で保存すると、React の要素が混ざる。
 */
function measured(Edge: React.ComponentType<EdgeProps>) {
  const MeasuredEdge = ({ id: _id, label, ...props }: EdgeProps) => {
    const fontLoads = useFontLoadCount();
    const fresh = useMemo(
      () => (typeof label === "string" ? <React.Fragment key={fontLoads}>{label}</React.Fragment> : label),
      [label, fontLoads],
    );
    // React Flow が自分で描くときと同じく、線の DOM に id を付けない（同じ画面に 2 つ置くと重なる）
    return <Edge {...props} id={undefined as unknown as string} label={fresh} />;
  };
  return React.memo(MeasuredEdge);
}

const builtInEdgeTypes: EdgeTypes = {
  default: measured(BezierEdge as React.ComponentType<EdgeProps>),
  straight: measured(StraightEdge as React.ComponentType<EdgeProps>),
  step: measured(StepEdge as React.ComponentType<EdgeProps>),
  smoothstep: measured(SmoothStepEdge as React.ComponentType<EdgeProps>),
  simplebezier: measured(SimpleBezierEdge as React.ComponentType<EdgeProps>),
};

/** React Flow が持つ 5 種類の線だけを替える。利用者の `edgeTypes` が優先で、そちらには触らない。 */
export function useGraphEdgeTypes(edgeTypes?: EdgeTypes): EdgeTypes {
  return useMemo(() => (edgeTypes ? { ...builtInEdgeTypes, ...edgeTypes } : builtInEdgeTypes), [edgeTypes]);
}
