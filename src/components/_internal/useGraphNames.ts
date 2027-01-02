import { useLayoutEffect, type RefObject } from "react";
import type { Edge, Node } from "@xyflow/react";
import { useWimTranslation } from "@/i18n/useWimTranslation";
import { graphNs } from "@/i18n/generated/graph";

const textOf = (value: unknown) => (typeof value === "string" || typeof value === "number" ? String(value).trim() : "");

/** 中の文字を、要素の切れ目で空白を入れてつなぐ（`textContent` は単語がくっつく） */
function contentOf(element: Element | null | undefined): string {
  if (!element) return "";
  const walker = document.createTreeWalker(element, NodeFilter.SHOW_TEXT);
  const parts: string[] = [];
  while (walker.nextNode()) {
    const text = walker.currentNode.nodeValue?.trim();
    if (text) parts.push(text);
  }
  return parts.join(" ");
}

function setAttribute(element: Element, name: string, value: string) {
  if (element.getAttribute(name) !== value) element.setAttribute(name, value);
}

/**
 * ノードと線に、読み上げ用の名前と、訳した種類の名前を付ける（T496）。
 * React Flow は、ノードに名前を付けず、線は「Edge from 1 to 2」と id で呼び、種類は英語の node / edge のまま。
 * `nodes` / `edges` に `ariaLabel` を足して渡せば済みそうに見えるが、利用者が `toObject()` で保存した
 * グラフに混ざり、古い名前が残る。DOM のほうに付ける。利用者が自分で渡した名前には触らない。
 */
export function useGraphNames(root: RefObject<HTMLElement | null>, nodes: Node[], edges: Edge[]) {
  const { t, i18n } = useWimTranslation(graphNs);
  const { language } = i18n;
  useLayoutEffect(() => {
    const container = root.current;
    if (!container) return;
    const nodeById = new Map(nodes.map((node) => [node.id, node]));
    const edgeById = new Map(edges.map((edge) => [edge.id, edge]));

    const apply = () => {
      const names = new Map<string, string>();
      for (const element of container.querySelectorAll(".react-flow__node[data-id]")) {
        const node = nodeById.get(element.getAttribute("data-id") ?? "");
        if (!node) continue;
        const own = node.ariaLabel;
        const name = own ?? (textOf(node.data?.label) || contentOf(element));
        names.set(node.id, name);
        // 役割の無い要素（フォーカスできないノード）に、名前は付けられない
        if (!element.hasAttribute("role")) continue;
        if (own == null) {
          if (name) setAttribute(element, "aria-label", name);
          else element.removeAttribute("aria-label");
        }
        if (node.domAttributes?.["aria-roledescription"] == null)
          setAttribute(element, "aria-roledescription", t("graph.node"));
      }
      // 画面の外などで描かれていないノードは、渡されたデータから呼ぶ
      const nameOf = (id: string) =>
        names.get(id) || nodeById.get(id)?.ariaLabel || textOf(nodeById.get(id)?.data?.label) || id;
      for (const element of container.querySelectorAll(".react-flow__edge[data-id]")) {
        const edge = edgeById.get(element.getAttribute("data-id") ?? "");
        if (!edge) continue;
        // null は「名前を付けない」という利用者の指定
        if (edge.ariaLabel === undefined) {
          const ends = { source: nameOf(edge.source), target: nameOf(edge.target) };
          const label = textOf(edge.label);
          setAttribute(
            element,
            "aria-label",
            label ? t("graph.edge_name_labeled", { ...ends, label }) : t("graph.edge_name", ends),
          );
        }
        if (edge.domAttributes?.["aria-roledescription"] == null)
          setAttribute(element, "aria-roledescription", t("graph.edge"));
      }
    };

    apply();
    // React Flow は、この部品より後にノードを描く。中の文字だけが変わることもある
    const observer = new MutationObserver(apply);
    observer.observe(container, {
      childList: true,
      characterData: true,
      subtree: true,
      attributeFilter: ["aria-label", "role"],
    });
    return () => observer.disconnect();
    // t は言語が変わっても同じ参照なので、言語も見る
     
  }, [root, nodes, edges, t, language]);
}
