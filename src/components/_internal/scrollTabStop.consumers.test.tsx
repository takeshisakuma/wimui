import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import type { ReactElement } from "react";
import { AppShell } from "../layout/AppShell/AppShell";
import { Splitter } from "../layout/Splitter/Splitter";
import { CodeBlock } from "../ai/CodeBlock/CodeBlock";
import { CodeDiffViewer } from "../ai/CodeDiffViewer/CodeDiffViewer";
import { ChatToolCall } from "../ai/ChatUI/ChatUI";
import { Terminal } from "../ai/Terminal/Terminal";
import { KanbanBoard } from "../data-display/Kanban/Kanban";

/**
 * スクロールする器は、はみ出しているときだけ Tab の停止点になる（T461）。
 * 以前はいつも止まり、押すものもスクロールする先も無い箱を Tab が通っていた。
 * jsdom は寸法を持たないので、はみ出しは scrollWidth で作る。
 */
const cases: [string, ReactElement, () => HTMLElement, string | null][] = [
  ["Splitter.Panel", <Splitter key="s"><Splitter.Panel>Body</Splitter.Panel></Splitter>, () => screen.getByTestId("splitter-panel"), null],
  ["CodeBlock", <CodeBlock key="c" code="const a = 1" />, () => screen.getByText("const a = 1").closest("pre")!.parentElement!, null],
  ["CodeDiffViewer", <CodeDiffViewer key="d" before="a" after="b" />, () => document.querySelector<HTMLElement>(".body")!, null],
  ["ChatToolCall", <ChatToolCall key="t" name="ping" input="payload" defaultExpanded />, () => screen.getByText("payload"), null],
  ["Terminal", <Terminal key="e" title="Build" lines={[{ content: "ok" }]} />, () => screen.getByRole("log"), null],
  // 本文へ飛ぶリンクの飛び先なので、Tab では止まらなくても、フォーカスは受け取る
  ["AppShell", <AppShell key="a">Body</AppShell>, () => screen.getByRole("main"), "-1"],
  ["Kanban", <KanbanBoard key="k" columns={[]} aria-label="Board" />, () => screen.getByRole("region", { name: "Board" }), null],
];

describe("scroll containers are Tab stops only while they overflow", () => {
  let contentWidth = 0;
  beforeEach(() => {
    vi.spyOn(HTMLElement.prototype, "clientWidth", "get").mockReturnValue(100);
    vi.spyOn(Element.prototype, "scrollWidth", "get").mockImplementation(() => contentWidth);
  });
  afterEach(() => vi.restoreAllMocks());

  it.each(cases)("%s", (_name, element, target, resting) => {
    contentWidth = 100;
    const { rerender } = render(element);
    expect(target().getAttribute("tabindex")).toBe(resting);
    contentWidth = 300;
    rerender(<div>{element}</div>);
    expect(target()).toHaveAttribute("tabindex", "0");
  });

  // Tab で止まるのに役割も名前も無いと、中身がまるごと名前の代わりに読まれる（T499）。
  // 本文の領域（AppShell の main）は、ランドマークとして伝わるので名前は要らない
  it.each(cases.filter(([name]) => name !== "AppShell"))("%s has a role and a name while it is a stop", (_name, element, target) => {
    contentWidth = 300;
    render(element);
    expect(target()).toHaveAttribute("tabindex", "0");
    expect(target()).toHaveAttribute("role");
    expect(target()).toHaveAccessibleName();
  });
});
