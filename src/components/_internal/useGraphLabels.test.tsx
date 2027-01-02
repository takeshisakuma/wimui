import { act, renderHook } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import { setWimLocale } from "@/i18n/instance";
import { useGraphLabels } from "./useGraphLabels";

// test-setup の代わりのフックは言語の変更を購読しないので、本物を使う
vi.unmock("@/i18n/useWimTranslation");

afterEach(() => act(() => setWimLocale("en")));

describe("useGraphLabels", () => {
  it("announces a move with its direction and position in the current language", () => {
    const { result } = renderHook(() => useGraphLabels());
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
});
