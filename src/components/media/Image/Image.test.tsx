import { render, screen, fireEvent } from "@testing-library/react";
import { describe, it, expect, vi } from "vitest";
import { Image } from "./Image";
import styles from "./image.module.scss";

describe("Image", () => {
  it("renders image with src and alt", () => {
    render(<Image src="test.jpg" alt="Test Image" />);
    const img = screen.getByRole("img");
    expect(img).toHaveAttribute("src", "test.jpg");
    expect(img).toHaveAttribute("alt", "Test Image");
  });

  it("renders caption", () => {
    render(<Image src="test.jpg" alt="Test Image" caption="Image Caption" />);
    expect(screen.getByText("Image Caption")).toBeInTheDocument();
  });

  it("applies basic styles (radius, shadow, border)", () => {
    render(<Image src="test.jpg" alt="Test" radius="md" shadow border />);
    const inner = screen.getByRole("img").parentElement;
    expect(inner).toHaveClass(styles.radiusMd);
    expect(inner).toHaveClass(styles.shadow);
    expect(inner).toHaveClass(styles.border);
  });

  // T446: width と height が両方そろえば、読み込み前から縦横の比で場所を取る（高さ 0 から伸びない）
  it("reserves the width / height ratio before the image loads", () => {
    render(<Image src="test.jpg" alt="Test" width={500} height="300px" />);
    const figure = screen.getByTestId("image-root");
    expect(figure).toHaveStyle({ maxWidth: "500px" });
    expect(screen.getByTestId("image-inner").style.aspectRatio).toBe("500 / 300");
    expect(screen.getByRole("img")).toHaveStyle({ height: "100%" });
  });

  it("keeps a fixed height when only height is given", () => {
    render(<Image src="test.jpg" alt="Test" height={240} />);
    const inner = screen.getByTestId("image-inner");
    expect(inner.style.aspectRatio).toBe("");
    expect(inner).toHaveStyle({ height: "240px" });
  });

  it("does not make a ratio from a width it cannot measure", () => {
    render(<Image src="test.jpg" alt="Test" width="50%" height={240} />);
    expect(screen.getByTestId("image-inner").style.aspectRatio).toBe("");
  });

  it("applies fit prop", () => {
    render(<Image src="test.jpg" alt="Test" fit="contain" />);
    const img = screen.getByRole("img");
    expect(img).toHaveStyle({ objectFit: "contain" });
  });

  it("applies filter presets", () => {
    render(
      <Image 
        src="test.jpg" 
        alt="Test" 
        filter={{ blur: "sm", grayscale: true, brightness: "md", contrast: "lg", sepia: "sm", saturate: "md", invert: "lg", opacity: "sm" }} 
      />
    );
    const figure = screen.getByTestId("image-root");
    const style = figure.getAttribute("style") || "";
    expect(style).toContain("--wim-image-filter: blur(4px) grayscale(100%) brightness(0.5) contrast(2) sepia(33%) saturate(2) invert(100%) opacity(0.8)");
  });

  it("applies hueRotate filter", () => {
    render(<Image src="test.jpg" alt="Test" filter={{ hueRotate: "90" }} />);
    const figure = screen.getByTestId("image-root");
    expect(figure.getAttribute("style")).toContain("--wim-image-filter: hue-rotate(90deg)");
  });

  it("applies hoverFilter and backdropFilter", () => {
    render(
      <Image 
        src="test.jpg" 
        alt="Test" 
        hoverFilter={{ blur: "md" }}
        backdropFilter={{ blur: "sm" }}
        hoverBackdropFilter={{ blur: "lg" }}
      />
    );
    const figure = screen.getByTestId("image-root");
    const style = figure.getAttribute("style") || "";
    expect(style).toContain("--wim-image-hover-filter: blur(8px)");
    expect(style).toContain("--wim-image-backdrop: blur(4px)");
    expect(style).toContain("--wim-image-hover-backdrop: blur(16px)");
  });

  it("applies noise effect", () => {
    render(<Image src="test.jpg" alt="Test" noise="md" />);
    const figure = screen.getByTestId("image-root");
    expect(figure?.getAttribute("style")).toContain("--wim-image-noise-opacity: 0.1");
    const inner = screen.getByTestId("image-inner");
    expect(inner).toHaveClass(styles.hasNoise);
  });


  it("applies overlay settings", () => {
    render(
      <Image 
        src="test.jpg" 
        alt="Test" 
        overlay={{ color: "red", intensity: "lg", blendMode: "multiply" }} 
      />
    );
    const figure = screen.getByTestId("image-root");
    const style = figure?.getAttribute("style") || "";
    expect(style).toContain("--wim-image-overlay-color: red");
    expect(style).toContain("--wim-image-overlay-opacity: 0.9");
    expect(style).toContain("--wim-image-overlay-blend: multiply");
  });

  it("applies overlay with numeric intensity and showOnHover", () => {
    render(
      <Image 
        src="test.jpg" 
        alt="Test" 
        overlay={{ intensity: 0.4, showOnHover: true }} 
      />
    );
    const figure = screen.getByTestId("image-root");
    const style = figure.getAttribute("style") || "";
    expect(style).toContain("--wim-image-overlay-opacity: 0");
    expect(style).toContain("--wim-image-overlay-hover-opacity: 0.4");
  });

  it("applies zoom effect", () => {
    render(<Image src="test.jpg" alt="Test" zoom={1.2} />);
    const figure = screen.getByTestId("image-root");
    expect(figure.getAttribute("style")).toContain("--wim-image-zoom-scale: 1.2");
  });

  it("applies zoom boolean effect", () => {
    render(<Image src="test.jpg" alt="Test" zoom />);
    const figure = screen.getByTestId("image-root");
    expect(figure.getAttribute("style")).toContain("--wim-image-zoom-scale: 1.05");
  });

  it("applies tilt effect on mouse move", () => {
    render(<Image src="test.jpg" alt="Test" tilt />);
    const figure = screen.getByTestId("image-root");
    
    // Resize figure to mock dimensions
    vi.spyOn(figure, "getBoundingClientRect").mockReturnValue({
      width: 200,
      height: 200,
      top: 0,
      left: 0,
      bottom: 200,
      right: 200,
      x: 0,
      y: 0,
      toJSON: () => {},
    });

    fireEvent.mouseMove(figure, { clientX: 150, clientY: 150 });
    expect(figure).toHaveStyle("transform: perspective(1000px) rotateX(-5deg) rotateY(5deg)");

    fireEvent.mouseLeave(figure);
    expect(figure).toHaveStyle("transform: perspective(1000px) rotateX(0deg) rotateY(0deg)");
  });

  it("renders duotone SVG filter", () => {
    const { container } = render(
      <Image src="test.jpg" alt="Test" duotone={{ light: "#ffffff", dark: "#000000" }} />
    );
    const svg = container.querySelector("svg");
    expect(svg).toBeInTheDocument();
    const filter = svg?.querySelector("filter");
    expect(filter).toBeInTheDocument();
    const matrix = filter?.querySelector("feColorMatrix");
    expect(matrix).toHaveAttribute("type", "matrix");
    // #ffffff -> 1,1,1, #000000 -> 0,0,0
    // l.r - d.r = 1-0 = 1
    expect(matrix?.getAttribute("values")).toContain("1 0 0 0 0");
  });

  it("applies fadeIn effect class", () => {
    render(<Image src="test.jpg" alt="Test" fadeIn />);
    const inner = screen.getByTestId("image-inner");
    expect(inner).toHaveClass(styles.fadeIn);
  });

  it("applies blendMode and bgColor", () => {
    render(<Image src="test.jpg" alt="Test" blendMode="screen" bgColor="blue" />);
    const figure = screen.getByTestId("image-root");
    const style = figure.getAttribute("style") || "";
    expect(style).toContain("--wim-image-blend-mode: screen");
    expect(style).toContain("--wim-image-bg-color: blue");
  });

  it("passes native props and priority to img", () => {
    render(<Image src="test.jpg" alt="Test" priority data-custom="test" />);
    const img = screen.getByRole("img");
    expect(img).toHaveAttribute("fetchpriority", "high");
    expect(img).toHaveAttribute("data-custom", "test");
  });

  it("handles transition preset none", () => {
    render(<Image src="test.jpg" alt="Test" transition="none" />);
    const figure = screen.getByTestId("image-root");
    expect(figure.getAttribute("style")).toContain("--wim-image-transition-duration: 0s");
  });

  // T351: フィルタの定義だけを持つ幅 0 の svg。名前の無い「画像」として読み上げの木に残っていた
  it("hides the duotone filter svg from assistive technology", () => {
    const { container } = render(<Image src="test.jpg" alt="Test" duotone={{ light: "#ffffff", dark: "#000000" }} />);
    const filterSvg = container.querySelector("filter")?.closest("svg");
    expect(filterSvg).toHaveAttribute("aria-hidden", "true");
  });

  it("tries again when src changes after an error", () => {
    const { rerender } = render(<Image src="broken.png" alt="A" />);
    fireEvent.error(screen.getByTestId("image-element"));
    expect(screen.getByTestId("image-fallback")).toBeInTheDocument();
    rerender(<Image src="ok.png" alt="A" />);
    expect(screen.getByTestId("image-element")).toHaveAttribute("src", "ok.png");
  });
});
