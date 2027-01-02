import React, { useMemo } from "react";
import type { Edge, EdgeTypes } from "@xyflow/react";
import { useFontLoadCount } from "./useFontLoadCount";

/**
 * 線の文字の地を、書体が届いたあとで測り直させる（T490）。
 * React Flow は文字の幅を、`label` が替わったときにしか測らない。あとから書体が届くと、地が狭いまま残る。
 * 文字だけのラベルを、中身の同じ新しい要素に替えて測らせる。利用者が自分で描く線（`edgeTypes`）には渡さない
 * ── 文字列を受け取るつもりの部品かもしれない。
 */
export function useEdgesMeasuredWithFonts(edges: Edge[], edgeTypes?: EdgeTypes): Edge[] {
  const fontLoads = useFontLoadCount();
  return useMemo(() => {
    if (fontLoads === 0) return edges;
    return edges.map((edge) =>
      typeof edge.label === "string" && !edgeTypes?.[edge.type ?? "default"]
        ? { ...edge, label: <React.Fragment key={fontLoads}>{edge.label}</React.Fragment> }
        : edge,
    );
  }, [edges, edgeTypes, fontLoads]);
}
