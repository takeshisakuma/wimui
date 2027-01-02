import { act, renderHook } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import { setWimLocale } from "@/i18n/instance";
import { useGraphLabels } from "./useGraphLabels";

// test-setup の代わりのフックは言語の変更を購読しないので、本物を使う
vi.unmock("@/i18n/useWimTranslation");

afterEach(() => act(() => setWimLocale("en")));

describe("useGraphLabels", () => {
  it("announces a move with its direction and position in the current language", () => {
    const { result } = renderHook(() => useGraphLabels({ canSelect: true, canMove: true, canDelete: true }));
    const moved = (direction: string) =>
      result.current["node.a11yDescription.ariaLiveMessage"]({ direction, x: 10, y: 20 });
    expect(moved("up")).toBe("Moved the selected node up. Position: x 10, y 20");
    act(() => setWimLocale("ja"));
    expect(moved("left")).toBe("選択したノードを左に動かしました。位置: x 10、y 20");
    act(() => setWimLocale("pt"));
    expect(["up", "down", "left", "right"].map((d) => moved(d).split(".")[0])).toEqual([
      "Nó selecionado movido para cima",
      "Nó selecionado movido para baixo",
      "Nó selecionado movido para a esquerda",
      "Nó selecionado movido para a direita",
    ]);
  });

  // できない操作を案内しない（T492）
  it.each([
    [{ canSelect: true, canMove: true, canDelete: true }, ["arrow keys", "Delete"], ["Delete"]],
    [{ canSelect: true, canMove: true, canDelete: false }, ["arrow keys"], []],
    [{ canSelect: true, canMove: false, canDelete: true }, ["Delete"], ["Delete"]],
    [{ canSelect: true, canMove: false, canDelete: false }, [], []],
  ])("describes only the keys that work: %j", (keyboard, node, edge) => {
    const { result } = renderHook(() => useGraphLabels(keyboard));
    const mentioned = (text: string) => ["arrow keys", "Delete"].filter((word) => text.includes(word));
    expect(mentioned(result.current["node.a11yDescription.default"])).toEqual(node);
    expect(mentioned(result.current["edge.a11yDescription.default"])).toEqual(edge);
    expect(result.current["node.a11yDescription.default"]).toContain("select a node");
  });

  it("says nothing when the keyboard can do nothing", () => {
    const { result } = renderHook(() => useGraphLabels({ canSelect: false, canMove: false, canDelete: false }));
    expect(result.current["node.a11yDescription.default"]).toBe("");
    expect(result.current["edge.a11yDescription.default"]).toBe("");
  });
});
