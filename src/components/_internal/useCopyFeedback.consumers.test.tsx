import type { ReactElement } from "react";
import { act, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { CodeBlock } from "../ai/CodeBlock/CodeBlock";
import { CodeDiffViewer } from "../ai/CodeDiffViewer/CodeDiffViewer";
import { Terminal } from "../ai/Terminal/Terminal";
import { JsonViewer } from "../data-display/JsonViewer/JsonViewer";
import { CopyButton } from "../form/CopyButton/CopyButton";
import { InputGroup } from "../form/InputGroup/InputGroup";

vi.mock("react-i18next", async () => ({
  // useWimTranslation（内蔵 i18next フォールバック）が参照する API
  I18nContext: (await import("react")).createContext(null),
  getI18n: () => undefined,
  useTranslation: () => ({ t: (key: string) => key }),
}));

const writeText = vi.fn();

const press = async (button: HTMLElement) => {
  await act(async () => {
    fireEvent.click(button);
  });
};
const wait = (ms: number) => act(() => vi.advanceTimersByTime(ms));
const status = () => screen.getByRole("status");

const cases: [string, ReactElement, string, string][] = [
  ["CopyButton", <CopyButton key="a" value="x" />, "Copy to clipboard", "Copied"],
  ["JsonViewer", <JsonViewer key="b" data={{ a: 1 }} />, "Copy JSON", "Copied"],
  ["CodeBlock", <CodeBlock key="c" code="x" />, "Copy code", "Copied!"],
  ["Terminal", <Terminal key="d" lines={[{ content: "x" }]} />, "Copy output", "Copied!"],
  ["CodeDiffViewer", <CodeDiffViewer key="e" before="x" after="y" />, "Copy", "Copied!"],
];

describe("コピーの結果を伝える（T483）", () => {
  beforeEach(() => {
    vi.useFakeTimers();
    writeText.mockReset().mockResolvedValue(undefined);
    Object.defineProperty(navigator, "clipboard", { value: { writeText }, configurable: true });
  });
  afterEach(() => {
    vi.useRealTimers();
    vi.restoreAllMocks();
  });

  describe.each(cases)("%s", (_name, element, idle, done) => {
    it("名前を替え、先に在る領域で告げ、2 秒で戻す", async () => {
      render(element);
      const region = status();
      expect(region).toBeEmptyDOMElement();

      await press(screen.getByRole("button", { name: idle }));
      expect(screen.getByRole("button", { name: done })).toBeInTheDocument();
      expect(status()).toBe(region);
      expect(region).toHaveTextContent(done);

      wait(2000);
      expect(screen.getByRole("button", { name: idle })).toBeInTheDocument();
      expect(region).toBeEmptyDOMElement();
    });

    it("続けて押したら、最後に押したところから 2 秒数える", async () => {
      render(element);
      await press(screen.getByRole("button", { name: idle }));
      wait(1500);
      await press(screen.getByRole("button", { name: done }));
      // 同じ文は、いったん空にしてから入れ直す（そのままだと読まれない）
      expect(status()).toBeEmptyDOMElement();
      wait(1000);
      expect(screen.getByRole("button", { name: done })).toBeInTheDocument();
      expect(status()).toHaveTextContent(done);
      wait(1000);
      expect(screen.getByRole("button", { name: idle })).toBeInTheDocument();
    });

    it("書き込めなかったら、コピーしたとは言わない", async () => {
      vi.spyOn(console, "error").mockImplementation(() => {});
      writeText.mockRejectedValue(new Error("denied"));
      render(element);
      await press(screen.getByRole("button", { name: idle }));
      expect(screen.getByRole("button", { name: idle })).toBeInTheDocument();
      expect(status()).toBeEmptyDOMElement();
    });
  });

  it("CopyButton は、aria-label を固定しても、コピーできたことを告げる", async () => {
    render(<CopyButton value="x" aria-label="Copy order id" />);
    await press(screen.getByRole("button", { name: "Copy order id" }));
    expect(status()).toHaveTextContent("Copied");
  });

  // 隣に置くと、InputGroup・ButtonGroup の `:last-child` がボタンの側でなくなり、角丸が消える
  it("CopyButton の領域は、並びの最後の子を奪わない", () => {
    const { container } = render(
      <InputGroup>
        <input aria-label="URL" />
        <CopyButton value="x" />
      </InputGroup>,
    );
    expect(container.querySelector(".wim-input-group")?.lastElementChild).toContainElement(screen.getByRole("button"));
  });
});
