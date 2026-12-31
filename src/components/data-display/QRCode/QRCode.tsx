import React, { useLayoutEffect, useRef, useState } from "react";
import classNames from "classnames";
import { QRCodeSVG, QRCodeCanvas } from "qrcode.react";
import styles from "./qrcode.module.scss";

type QRCodeProps = {
  /** Value encoded in the QR code */
  value: string;
  /** Size of the QR code in px */
  size?: number;
  /** Error correction level */
  level?: "L" | "M" | "Q" | "H";
  /** Background color */
  bgColor?: string;
  /** Foreground (module) color */
  fgColor?: string;
  /** Size of the quiet-zone margin, in modules */
  marginSize?: number;
  /** Whether to render as an SVG or a canvas */
  renderAs?: "svg" | "canvas";
  /** Settings for an image embedded in the center of the QR code */
  imageSettings?: React.ComponentProps<typeof QRCodeSVG>["imageSettings"];
  /** Additional class names */
  className?: string;
  /** Accessible label describing what the QR code represents */
  "aria-label"?: string;
};

/** CSS の色（`var()` や色名）を、`root` の位置で計算した実際の色にする。 */
const resolveColor = (root: HTMLElement, color: string): string => {
  const probe = document.createElement("span");
  probe.style.color = color;
  root.appendChild(probe);
  const resolved = getComputedStyle(probe).color;
  probe.remove();
  return resolved || color;
};

/** canvas は CSS 変数を読めず、渡すと黒で塗る。描く前に実際の色へ直し、テーマが替わったら直し直す。 */
const useCanvasColors = (enabled: boolean, bg: string, fg: string) => {
  const rootRef = useRef<HTMLDivElement>(null);
  const [colors, setColors] = useState({ bg, fg });

  useLayoutEffect(() => {
    const root = rootRef.current;
    if (!enabled || !root) return;
    const update = () => {
      const next = { bg: resolveColor(root, bg), fg: resolveColor(root, fg) };
      setColors((prev) => (prev.bg === next.bg && prev.fg === next.fg ? prev : next));
    };
    update();
    // テーマは `html` 以外の要素にも付けられる（WimProvider の root）
    const observer = new MutationObserver(update);
    observer.observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"], subtree: true });
    const media = window.matchMedia?.("(prefers-color-scheme: dark)");
    media?.addEventListener?.("change", update);
    return () => {
      observer.disconnect();
      media?.removeEventListener?.("change", update);
    };
  }, [enabled, bg, fg]);

  return { rootRef, colors };
};

export const QRCode = ({
  value,
  size = 128,
  level = "M",
  bgColor = "var(--wim-color-surface)",
  fgColor = "var(--wim-color-text-primary)",
  marginSize = 0,
  renderAs = "svg",
  imageSettings,
  className,
  "aria-label": ariaLabel,
}: QRCodeProps) => {
  const isCanvas = renderAs === "canvas";
  const Component = isCanvas ? QRCodeCanvas : QRCodeSVG;
  const { rootRef, colors } = useCanvasColors(isCanvas, bgColor, fgColor);

  return (
    <div ref={rootRef} className={classNames("wim-qr-code", styles.root, className)}>
      <Component
        value={value}
        size={size}
        level={level}
        bgColor={isCanvas ? colors.bg : bgColor}
        fgColor={isCanvas ? colors.fg : fgColor}
        marginSize={marginSize}
        imageSettings={imageSettings}
        aria-label={ariaLabel ?? value}
      />
    </div>
  );
};
