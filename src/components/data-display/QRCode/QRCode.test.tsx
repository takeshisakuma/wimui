import { render, waitFor } from "@testing-library/react";
import { describe, it, expect, vi } from "vitest";
import { QRCode } from "./QRCode";

describe("QRCode", () => {
  it("renders svg by default", () => {
    const { container } = render(<QRCode value="https://example.com" />);
    expect(container.querySelector("svg")).toBeInTheDocument();
  });

  it("renders canvas when renderAs='canvas'", () => {
    const { container } = render(
      <QRCode value="https://example.com" renderAs="canvas" />,
    );
    expect(container.querySelector("canvas")).toBeInTheDocument();
  });

  it("gives the canvas real colors and follows the theme", async () => {
    const fills: string[] = [];
    const context = {
      clearRect() {},
      scale() {},
      fill() {},
      fillRect() {},
      drawImage() {},
      set fillStyle(value: string) {
        fills.push(value);
      },
    };
    const getContext = vi
      .spyOn(HTMLCanvasElement.prototype, "getContext")
      .mockReturnValue(context as unknown as CanvasRenderingContext2D);
    const real = window.getComputedStyle;
    const computed = vi.spyOn(window, "getComputedStyle").mockImplementation((el, pseudo) => {
      const color = (el as HTMLElement).style.color;
      const dark = document.documentElement.dataset.theme === "dark";
      if (!color.startsWith("var(")) return real(el, pseudo);
      return { color: color.includes("surface") === dark ? "rgb(0, 0, 0)" : "rgb(255, 255, 255)" } as CSSStyleDeclaration;
    });

    render(<QRCode value="x" renderAs="canvas" />);
    expect(fills.some((fill) => fill.includes("var("))).toBe(true); // 対照: 最初の 1 回は、まだ解決前
    expect(fills.slice(-2)).toEqual(["rgb(255, 255, 255)", "rgb(0, 0, 0)"]);

    document.documentElement.dataset.theme = "dark";
    await waitFor(() => expect(fills.slice(-2)).toEqual(["rgb(0, 0, 0)", "rgb(255, 255, 255)"]));

    delete document.documentElement.dataset.theme;
    computed.mockRestore();
    getContext.mockRestore();
  });
});
