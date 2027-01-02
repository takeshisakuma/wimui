import { useMemo } from "react";
import type { ReactFlowProps } from "@xyflow/react";
import { useWimTranslation } from "@/i18n/useWimTranslation";
import { graphNs } from "@/i18n/generated/graph";

/** 省略できない形にする。React Flow が文言を足したら tsc が落ち、英語のまま残らない。 */
type GraphLabels = Required<NonNullable<ReactFlowProps["ariaLabelConfig"]>>;

/** キーボードで実際にできること。できない操作は案内しない（T492）。 */
type GraphKeyboard = { canSelect: boolean; canMove: boolean; canDelete: boolean };

/**
 * React Flow が自分で描く文言（拡大・縮小などのボタン、キー操作の説明、移動の読み上げ）を、表示言語に合わせる。
 * 渡さないと英語のまま残る（T489）。
 */
export function useGraphLabels({ canSelect, canMove, canDelete }: GraphKeyboard): GraphLabels {
  const { t, i18n } = useWimTranslation(graphNs);
  const { language } = i18n;
  return useMemo(() => {
    let nodeHelp = "";
    let edgeHelp = "";
    if (canSelect) {
      if (canMove) nodeHelp = canDelete ? t("graph.node_help") : t("graph.node_help_no_delete");
      else nodeHelp = canDelete ? t("graph.node_help_no_move") : t("graph.node_help_select_only");
      edgeHelp = canDelete ? t("graph.edge_help") : t("graph.edge_help_select_only");
    }
    return {
      "controls.ariaLabel": t("graph.controls"),
      "controls.zoomIn.ariaLabel": t("graph.zoom_in"),
      "controls.zoomOut.ariaLabel": t("graph.zoom_out"),
      "controls.fitView.ariaLabel": t("graph.fit_view"),
      "controls.interactive.ariaLabel": t("graph.toggle_interactivity"),
      "minimap.ariaLabel": t("graph.minimap"),
      "handle.ariaLabel": t("graph.handle"),
      "node.a11yDescription.default": nodeHelp,
      "node.a11yDescription.keyboardDisabled": nodeHelp,
      "edge.a11yDescription.default": edgeHelp,
      "node.a11yDescription.ariaLiveMessage": ({ direction, x, y }: { direction: string; x: number; y: number }) => {
        const at = { x, y };
        if (direction === "up") return t("graph.moved_up", at);
        if (direction === "down") return t("graph.moved_down", at);
        if (direction === "left") return t("graph.moved_left", at);
        return t("graph.moved_right", at);
      },
    };
    // t は言語が変わっても同じ参照なので、言語も見る
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [t, language, canSelect, canMove, canDelete]);
}
