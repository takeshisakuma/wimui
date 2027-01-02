import { describe, it, expect, vi } from "vitest";
import { readFileSync } from "node:fs";
import { render, screen, fireEvent, waitFor } from "@testing-library/react";
import { Terminal, type TerminalLine } from "./Terminal";

vi.mock("react-i18next", async () => ({
  // useWimTranslation（内蔵 i18next フォールバック）が参照する API
  I18nContext: (await import("react")).createContext(null),
  getI18n: () => undefined,
  useTranslation: () => ({ t: (key: string) => key }),
}));

const lines: TerminalLine[] = [
  { id: "1", type: "input", content: "npm run build" },
  { id: "2", type: "output", content: "Build complete." },
  { id: "3", type: "error", content: "Error: module not found" },
  { id: "4", type: "info", content: "Tip: run with --verbose" },
];

describe("Terminal", () => {
  it("renders lines", () => {
    render(<Terminal lines={lines} />);
    expect(screen.getByText("npm run build")).toBeInTheDocument();
    expect(screen.getByText("Build complete.")).toBeInTheDocument();
    expect(screen.getByText("Error: module not found")).toBeInTheDocument();
  });

  it("renders title in the title bar", () => {
    render(<Terminal lines={[]} title="my-app" />);
    expect(screen.getByText("my-app")).toBeInTheDocument();
  });

  it("shows prompt prefix for input lines", () => {
    render(<Terminal lines={[{ type: "input", content: "ls" }]} prompt=">" />);
    expect(screen.getByText(">")).toBeInTheDocument();
  });

  it("shows copy button by default", () => {
    render(<Terminal lines={lines} />);
    expect(screen.getByLabelText("Copy output")).toBeInTheDocument();
  });

  it("hides copy button when showCopy is false", () => {
    render(<Terminal lines={lines} showCopy={false} />);
    expect(screen.queryByLabelText("Copy output")).not.toBeInTheDocument();
  });

  it("shows clear button when onClear is provided", () => {
    const onClear = vi.fn();
    render(<Terminal lines={lines} onClear={onClear} />);
    const btn = screen.getByLabelText("Clear");
    expect(btn).toBeInTheDocument();
    fireEvent.click(btn);
    expect(onClear).toHaveBeenCalledOnce();
  });

  it("does not wrap CLI tokens mid-word (T166)", () => {
    const scss = readFileSync("src/components/ai/Terminal/terminal.module.scss", "utf8");
    const content = scss.match(/\.content\s*\{([^}]+)\}/);
    expect(content?.[1]).toMatch(/white-space:\s*pre;/);
    expect(content?.[1]).not.toMatch(/pre-wrap/);
    expect(content?.[1]).not.toMatch(/word-break:\s*break-all/);
    expect(scss).toMatch(/\.body\s*\{[^}]*overflow:\s*auto/);
    expect(scss).toMatch(/\.line\s*\{[^}]*width:\s*max-content/);
  });

  it("renders ANSI-colored output without error", () => {
    const ansiLines: TerminalLine[] = [
      { type: "output", content: "\x1b[32mSuccess\x1b[0m: done" },
    ];
    render(<Terminal lines={ansiLines} />);
    expect(screen.getByText("Success")).toBeInTheDocument();
    expect(screen.getByText(": done")).toBeInTheDocument();
  });

  it("ends the color on SGR 39 and bold on SGR 22", () => {
    const esc = String.fromCharCode(27);
    render(<Terminal lines={[{ content: `${esc}[31mred${esc}[39m plain ${esc}[1mbold${esc}[22m thin` }]} />);
    expect(screen.getByText("red").style.color).not.toBe("");
    expect(screen.getByText("plain").style.color).toBe("");
    expect(screen.getByText("bold").style.fontWeight).toBe("bold");
    expect(screen.getByText("thin").style.fontWeight).toBe("");
  });

  // T503: 制御コードがそのままコピーされていた
  it("copies the text without ANSI codes", async () => {
    const writeText = vi.fn().mockResolvedValue(undefined);
    vi.stubGlobal("navigator", { ...navigator, clipboard: { writeText } });
    const esc = String.fromCharCode(27);
    render(<Terminal lines={[{ type: "input", content: "test" }, { content: `${esc}[32m✓${esc}[39m ${esc}[1;31mdone${esc}[0m` }]} />);
    fireEvent.click(screen.getByLabelText("Copy output"));
    await waitFor(() => expect(writeText).toHaveBeenCalledWith("$ test\n✓ done"));
    vi.unstubAllGlobals();
  });

  // T503: 上へ戻って読んでいても、次の行で末尾へ引き戻されていた
  describe("autoScroll", () => {
    const setup = (autoScroll = true) => {
      const size = { scrollHeight: 500, clientHeight: 100 };
      const view = (n: number, auto = autoScroll) => (
        <Terminal autoScroll={auto} lines={Array.from({ length: n }, (_, i) => ({ content: `line ${i}` }))} />
      );
      const result = render(view(1));
      const log = screen.getByRole("log");
      Object.defineProperty(log, "scrollHeight", { configurable: true, get: () => size.scrollHeight });
      Object.defineProperty(log, "clientHeight", { configurable: true, get: () => size.clientHeight });
      const scrollTo = (top: number) => {
        log.scrollTop = top;
        fireEvent.scroll(log);
      };
      return { size, log, scrollTo, show: (n: number, auto?: boolean) => result.rerender(view(n, auto)) };
    };

    it("follows new lines while the reader is at the bottom", () => {
      const { log, show } = setup();
      show(2);
      expect(log.scrollTop).toBe(500);
    });

    it("stays where the reader scrolled up to, and resumes at the bottom", () => {
      const { log, show, scrollTo, size } = setup();
      show(2);
      scrollTo(50);
      show(3);
      expect(log.scrollTop).toBe(50);
      scrollTo(400);
      size.scrollHeight = 600;
      show(4);
      expect(log.scrollTop).toBe(600);
    });

    it("follows again after the output is cleared, or when autoScroll is turned back on", () => {
      const { log, show, scrollTo, size } = setup();
      show(2);
      scrollTo(0);
      size.scrollHeight = 100;
      show(0);
      size.scrollHeight = 500;
      show(5);
      expect(log.scrollTop).toBe(500);
      scrollTo(0);
      show(5, false);
      expect(log.scrollTop).toBe(0);
      show(5, true);
      expect(log.scrollTop).toBe(500);
    });
  });

  it("names the log by aria-label, then title, then a default", () => {
    const { rerender } = render(<Terminal lines={lines} />);
    expect(screen.getByRole("log", { name: "Terminal" })).toBeInTheDocument();

    rerender(<Terminal lines={lines} title="Build" />);
    expect(screen.getByRole("log", { name: "Build" })).toBeInTheDocument();

    rerender(<Terminal lines={lines} title="Build" aria-label="Deploy log" />);
    expect(screen.getByRole("log", { name: "Deploy log" })).toBeInTheDocument();
  });
});
