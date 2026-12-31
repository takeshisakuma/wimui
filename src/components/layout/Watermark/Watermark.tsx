import React, { useEffect, useRef, useState } from "react";
import classNames from "classnames";
import { useResolvedColor } from "../../_internal/useResolvedColor";
import styles from "./watermark.module.scss";

type WatermarkProps = {
  /** Text content of the watermark (a string or multiple lines). Drawn in the theme's text color. */
  content?: string | string[];
  /** Image URL used as the watermark instead of text */
  image?: string;
  /** Width of a single watermark tile (px) */
  width?: number;
  /** Height of a single watermark tile (px) */
  height?: number;
  /** Rotation angle of the watermark (degrees) */
  rotate?: number;
  /** z-index of the watermark layer */
  zIndex?: number;
  /** Opacity of the watermark */
  opacity?: number;
  /** Gap between watermark tiles [x, y] (px) */
  gap?: [number, number];
  /** Offset of the watermark pattern [x, y] (px) */
  offset?: [number, number];
  /** Content overlaid by the watermark */
  children?: React.ReactNode;
  /** Additional class names */
  className?: string;
};

export const Watermark = (props: WatermarkProps) => {
  const {
    content,
    image,
    width = 125,
    height = 64,
    rotate = -22,
    zIndex = 9,
    opacity = 0.15,
    gap = [100, 100],
    offset = [50, 50],
    children,
    className,
  } = props;

  // 配列のまま effect の依存に入れると、既定値や直書きの配列は描画のたびに別物なので、描き直しが止まらない
  const [gapX, gapY] = gap;
  const [offsetX, offsetY] = offset;
  const contentKey = Array.isArray(content) ? content.join("\n") : (content ?? "");

  const layerRef = useRef<HTMLDivElement>(null);
  const textColor = useResolvedColor(layerRef, "var(--wim-color-text-primary)");

  const [base64, setBase64] = useState("");
  const [markSize, setMarkSize] = useState({ w: width, h: height });

  useEffect(() => {
    if (!textColor) return;
    const canvas = document.createElement("canvas");
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    let cancelled = false;
    const show = (w: number, h: number) => {
      if (cancelled) return;
      setBase64(canvas.toDataURL());
      setMarkSize((prev) => (prev.w === w && prev.h === h ? prev : { w, h }));
    };

    const ratio = window.devicePixelRatio || 1;

    if (image) {
      const img = new Image();
      img.crossOrigin = "anonymous";
      img.src = image;
      img.onload = () => {
        const aspect = img.width / img.height;
        let w = props.width;
        let h = props.height;

        if (w === undefined && h === undefined) {
          w = 125;
          h = w / aspect;
        } else if (w !== undefined && h === undefined) {
          h = w / aspect;
        } else if (w === undefined && h !== undefined) {
          w = h * aspect;
        } else {
          w = w!;
          h = h!;
        }

        const canvasWidth = (gapX + w) * ratio;
        const canvasHeight = (gapY + h) * ratio;
        canvas.width = canvasWidth;
        canvas.height = canvasHeight;

        ctx.translate(offsetX * ratio, offsetY * ratio);
        ctx.rotate((rotate * Math.PI) / 180);
        ctx.globalAlpha = opacity;
        ctx.drawImage(img, 0, 0, w * ratio, h * ratio);
        show(w, h);
      };
    } else if (contentKey) {
      const w = width;
      const h = height;
      const canvasWidth = (gapX + w) * ratio;
      const canvasHeight = (gapY + h) * ratio;
      canvas.width = canvasWidth;
      canvas.height = canvasHeight;

      ctx.translate(offsetX * ratio, offsetY * ratio);
      ctx.rotate((rotate * Math.PI) / 180);
      ctx.globalAlpha = opacity;

      const fontSize = 16 * ratio;
      ctx.font = `${fontSize}px sans-serif`;
      ctx.fillStyle = textColor;
      ctx.textBaseline = "top";

      contentKey.split("\n").forEach((item, index) => {
        ctx.fillText(item, 0, index * fontSize * 1.5);
      });
      setTimeout(() => show(w, h), 0);
    } else {
      // 文も画像も無くなったら、前の透かしを消す
      setTimeout(() => {
        if (!cancelled) setBase64("");
      }, 0);
    }
    return () => {
      cancelled = true;
    };
  }, [contentKey, image, props.width, props.height, rotate, opacity, gapX, gapY, offsetX, offsetY, width, height, textColor]);

  return (
    <div className={classNames("wim-watermark", styles.wrapper, className)}>
      {children}
      <div
        ref={layerRef}
        className={styles.root}
        data-testid="watermark"
        style={{
          zIndex,
          backgroundImage: base64 ? `url(${base64})` : undefined,
          backgroundSize: `${gapX + markSize.w}px ${gapY + markSize.h}px`,
        }}
      />
    </div>
  );
};
