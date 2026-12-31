import React from "react";
import classNames from "classnames";
import { useMediaLoader } from "@/hooks/useMediaLoader";
import { Icon } from "../Icon/Icon";
import type { ComponentSize, MediaRadius } from "../../../types/tokens";
import styles from "./image.module.scss";
import { ImageIcon } from "@/icon";
import { composeEventHandlers } from "../../_internal/composeEventHandlers";

/**
 * フィルタの強さを定義する型
 */
export type ImageFilterIntensity = ComponentSize | "none";

/**
 * 画像に適用するフィルタオプション
 */
export interface ImageFilterOptions {
  /** ぼかし */
  blur?: ImageFilterIntensity;
  /** グレースケール（白黒） */
  grayscale?: ImageFilterIntensity | boolean;
  /** 明るさ */
  brightness?: ImageFilterIntensity;
  /** コントラスト */
  contrast?: ImageFilterIntensity;
  /** セピア */
  sepia?: ImageFilterIntensity;
  /** 彩度 */
  saturate?: ImageFilterIntensity;
  /** 色相回転（角度） */
  hueRotate?: "none" | "90" | "180" | "270";
  /** 反転 */
  invert?: ImageFilterIntensity;
  /** 不透明度 */
  opacity?: ImageFilterIntensity;
}

/**
 * オーバーレイのオプション
 */
export interface ImageOverlayOptions {
  /** カラーまたはグラデーション（CSS） */
  color?: string;
  /** 強度（不透明度） */
  intensity?: number | "sm" | "md" | "lg";
  /** ホバー時のみ表示するか */
  showOnHover?: boolean;
  /** ブレンドモード */
  blendMode?: React.CSSProperties["mixBlendMode"];
}

/**
 * デュオトーン（2色塗り）のオプション
 */
export interface ImageDuotoneOptions {
  /** ハイライト（明るい部分）の色 */
  light: string;
  /** シャドウ（暗い部分）の色 */
  dark: string;
}

export type ImageProps = React.ComponentPropsWithoutRef<"img"> & {
  /** Source URL of the image */
  src: string;
  /** Alternative text for the image */
  alt: string;
  /** Width of the image */
  width?: string | number;
  /**
   * Height of the image. With a `width` that is also a number or a px value, the two set the
   * aspect ratio instead: the image takes that shape before it loads and scales down with its
   * container. Alone, it is a fixed height.
   */
  height?: string | number;
  /** Corner radius size */
  radius?: MediaRadius;
  /** Whether to show a shadow */
  shadow?: boolean;
  /** Whether to show a border */
  border?: boolean;
  /** How the image fits its box */
  fit?: "contain" | "cover" | "fill" | "none" | "scale-down";
  /** Lazy-loading behavior */
  loading?: "eager" | "lazy";
  /** Caption shown below the image */
  caption?: string;
  /** Filter applied to the image itself */
  filter?: ImageFilterOptions;
  /** Filter applied on hover (when omitted, `filter` is kept) */
  hoverFilter?: ImageFilterOptions;
  /** Filter applied to the background (effective with transparent images) */
  backdropFilter?: ImageFilterOptions;
  /** Filter applied to the background on hover */
  hoverBackdropFilter?: ImageFilterOptions;
  /** Animation speed when switching filters */
  transition?: "none" | "fast" | "normal" | "slow";
  /** Intensity of the film-grain (noise) effect */
  noise?: ImageFilterIntensity;
  /** Duotone settings */
  duotone?: ImageDuotoneOptions;
  /** Overlay settings */
  overlay?: ImageOverlayOptions;
  /** Zoom factor on hover (e.g. 1.1) or true (defaults to 1.05) */
  zoom?: boolean | number;
  /** Tilt effect that follows the mouse */
  tilt?: boolean;
  /** Whether to fade in when loading completes */
  fadeIn?: boolean;
  /** Blend mode of the image itself */
  blendMode?: React.CSSProperties["mixBlendMode"];
  /** Background color used for blending */
  bgColor?: string;
  /** Demo only: milliseconds to intentionally delay load completion */
  demoDelay?: number;
  /** Whether to raise loading priority (e.g. an LCP candidate; sets fetchpriority="high") */
  priority?: boolean;
  /** Custom element shown when loading fails */
  fallback?: React.ReactNode;
};

/**
 * 強度プリセットをCSSの値に変換するヘルパー
 */
const getFilterValue = (type: keyof ImageFilterOptions, intensity?: string | boolean): string | undefined => {
  if (intensity === undefined || intensity === "none" || intensity === false) return undefined;

  const presets: Record<string, Record<string, string>> = {
    blur: { sm: "4px", md: "8px", lg: "16px" },
    grayscale: { sm: "33%", md: "66%", lg: "100%", true: "100%" },
    brightness: { sm: "0.8", md: "0.5", lg: "0.3" }, // 暗くする方向をデフォルト
    contrast: { sm: "1.2", md: "1.5", lg: "2" },
    sepia: { sm: "33%", md: "66%", lg: "100%" },
    saturate: { sm: "1.5", md: "2", lg: "3" },
    invert: { sm: "33%", md: "66%", lg: "100%" },
    opacity: { sm: "0.8", md: "0.5", lg: "0.2" },
  };

  if (type === "hueRotate") {
    return `${intensity}deg`;
  }

  const val = typeof intensity === "boolean" ? "true" : (intensity as string);
  return presets[type]?.[val];
};

/**
 * カラーコードをSVG ColorMatrix用に正規化する (rgb値に変換)
 */
const hexToRgbValues = (hex: string) => {
  // 簡易版: hexから数値を抽出（実際はもっと堅牢な変換が必要だが、wimuiの基準に合わせて調整）
  const shorthandRegex = /^#?([a-f\d])([a-f\d])([a-f\d])$/i;
  const fullHex = hex.replace(shorthandRegex, (_m, r, g, b) => r + r + g + g + b + b);
  const result = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(fullHex);
  return result
    ? {
        r: parseInt(result[1], 16) / 255,
        g: parseInt(result[2], 16) / 255,
        b: parseInt(result[3], 16) / 255,
      }
    : { r: 0, g: 0, b: 0 };
};

/**
 * フィルタオブジェクトをCSSのfilter文字列に変換するヘルパー
 */
const buildFilterString = (options?: ImageFilterOptions): string | undefined => {
  if (!options) return undefined;

  const filters: string[] = [];
  const blur = getFilterValue("blur", options.blur);
  if (blur) filters.push(`blur(${blur})`);

  const grayscale = getFilterValue("grayscale", options.grayscale);
  if (grayscale) filters.push(`grayscale(${grayscale})`);

  const brightness = getFilterValue("brightness", options.brightness);
  if (brightness) filters.push(`brightness(${brightness})`);

  const contrast = getFilterValue("contrast", options.contrast);
  if (contrast) filters.push(`contrast(${contrast})`);

  const sepia = getFilterValue("sepia", options.sepia);
  if (sepia) filters.push(`sepia(${sepia})`);

  const saturate = getFilterValue("saturate", options.saturate);
  if (saturate) filters.push(`saturate(${saturate})`);

  const hueRotate = getFilterValue("hueRotate", options.hueRotate);
  if (hueRotate) filters.push(`hue-rotate(${hueRotate})`);

  const invert = getFilterValue("invert", options.invert);
  if (invert) filters.push(`invert(${invert})`);

  const opacity = getFilterValue("opacity", options.opacity);
  if (opacity) filters.push(`opacity(${opacity})`);

  return filters.length > 0 ? filters.join(" ") : "none";
};


/** `300` / `"300px"` を数に。ほかの単位（%・rem）は比にできないので null */
const toPx = (value: string | number | undefined): number | null => {
  if (typeof value === "number") return value > 0 ? value : null;
  if (typeof value === "string" && /^\d+(\.\d+)?(px)?$/.test(value.trim())) {
    const n = parseFloat(value);
    return n > 0 ? n : null;
  }
  return null;
};

const toAspectRatio = (width: string | number | undefined, height: string | number | undefined): string | undefined => {
  const w = toPx(width);
  const h = toPx(height);
  return w && h ? `${w} / ${h}` : undefined;
};

export const Image = ({
  src,
  alt,
  width,
  height,
  radius = "none",
  shadow = false,
  border = false,
  fit = "cover",
  loading,
  caption,
  filter,
  hoverFilter,
  backdropFilter,
  hoverBackdropFilter,
  transition = "normal",
  noise,
  duotone,
  overlay,
  zoom = false,
  tilt = false,
  fadeIn = false,
  blendMode,
  bgColor,
  demoDelay,
  priority = false,
  fallback,
  className,
  style,
  ...props
}: ImageProps) => {
  // 失敗は src ごとに覚える。真偽値で持つと、src を替えても代わりの表示のまま戻らない
  const [failedSrc, setFailedSrc] = React.useState<string>();
  const hasError = !!src && failedSrc === src;

  // 共通メディアローダーフックの使用
  const {
    containerRef,
    isLoaded,
    isIntersecting,
    notifyLoaded,
    shouldShowSkeleton
  } = useMediaLoader({
    loading,
    src,
    demoDelay,
  });

  // チルト状態
  const [tiltStyle, setTiltStyle] = React.useState<React.CSSProperties>({});
  
  // ユニークID（Duotoneフィルタ用）
  const filterId = React.useId().replace(/:/g, "");

  const handleMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    if (!tilt) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    
    const centerX = rect.width / 2;
    const centerY = rect.height / 2;
    
    // 傾きを計算（最大10度程度）
    const rotateX = ((y - centerY) / centerY) * -10;
    const rotateY = ((x - centerX) / centerX) * 10;
    
    setTiltStyle({
      transform: `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg)`,
    });
  };

  const handleMouseLeave = () => {
    if (!tilt) return;
    setTiltStyle({
      transform: "perspective(1000px) rotateX(0deg) rotateY(0deg)",
    });
  };

  const filterStyles = React.useMemo(() => {
    const stylesMap: Record<string, string> = {};

    // Zoom
    if (zoom) {
      const scale = typeof zoom === "number" ? zoom : 1.05;
      stylesMap["--wim-image-zoom-scale"] = scale.toString();
    }
    // Base filters
    const baseFilter = buildFilterString(filter);
    if (baseFilter) stylesMap["--wim-image-filter"] = baseFilter;

    // Duotone
    if (duotone) {
      stylesMap["--wim-image-filter"] = `${stylesMap["--wim-image-filter"] || ""} url(#${filterId})`.trim();
    }

    const baseBackdrop = buildFilterString(backdropFilter);
    if (baseBackdrop) stylesMap["--wim-image-backdrop"] = baseBackdrop;

    // Hover filters
    const hFilter = buildFilterString(hoverFilter);
    if (hFilter) stylesMap["--wim-image-hover-filter"] = hFilter;

    const hBackdrop = buildFilterString(hoverBackdropFilter);
    if (hBackdrop) stylesMap["--wim-image-hover-backdrop"] = hBackdrop;

    // Noise
    if (noise && noise !== "none") {
      const opacity = { xs: "0.02", sm: "0.05", md: "0.1", lg: "0.2", xl: "0.3", "2xl": "0.4", "3xl": "0.5", "4xl": "0.6", "5xl": "0.7" }[noise];
      stylesMap["--wim-image-noise-opacity"] = opacity || "0";
    }

    // Overlay
    if (overlay) {
      const opacityPresets: Record<string, string> = { sm: "0.3", md: "0.6", lg: "0.9" };
      const opacity = typeof overlay.intensity === "number" 
        ? overlay.intensity.toString() 
        : (opacityPresets[overlay.intensity as string] || "0.5");
      
      stylesMap["--wim-image-overlay-color"] = overlay.color || "rgba(0,0,0,0.5)";
      stylesMap["--wim-image-overlay-opacity"] = overlay.showOnHover ? "0" : opacity;
      stylesMap["--wim-image-overlay-hover-opacity"] = opacity;
      if (overlay.blendMode) {
        stylesMap["--wim-image-overlay-blend"] = overlay.blendMode;
      }
    }

    // Blend mode & BG color for image
    if (blendMode) stylesMap["--wim-image-blend-mode"] = blendMode;
    if (bgColor) stylesMap["--wim-image-bg-color"] = bgColor;

    // Transition duration
    const durations = { none: "0s", fast: "var(--wim-duration-fast)", normal: "var(--wim-duration-base)", slow: "var(--wim-duration-extra-slow)" };
    stylesMap["--wim-image-transition-duration"] = durations[transition];

    return stylesMap;
  }, [filter, hoverFilter, backdropFilter, hoverBackdropFilter, transition, noise, duotone, overlay, filterId, zoom, blendMode, bgColor]);

  const duotoneMatrix = React.useMemo(() => {
    if (!duotone) return null;
    const l = hexToRgbValues(duotone.light);
    const d = hexToRgbValues(duotone.dark);

    // grayscale values mapped to d -> l
    // R: d.r + v * (l.r - d.r)
    // G: d.g + v * (l.g - d.g)
    // B: d.b + v * (l.b - d.b)
    // Using luminance calculation: 0.2126*R + 0.7152*G + 0.0722*B
    return `
      ${l.r - d.r} 0 0 0 ${d.r}
      ${l.g - d.g} 0 0 0 ${d.g}
      ${l.b - d.b} 0 0 0 ${d.b}
      0 0 0 1 0
    `;
  }, [duotone]);

  // width と height が両方とも長さ（数か px）なら、その縦横の比で場所を取る（T446）。読み込み前は img が無く、
  // 高さ 0 から読み込み後に伸びて下の要素が動いた。高さは固定せず、幅が狭ければ比のまま縮む
  const aspectRatio = toAspectRatio(width, height);

  const imageStyles: React.CSSProperties = {
    width: "100%",
    height: aspectRatio ? "100%" : height || "auto",
    objectFit: fit,
    ...style,
  };

  // 18:51:30 - CamelCase mapping for radius
  const radiusClass = radius !== "none" ? styles[`radius${radius.charAt(0).toUpperCase() + radius.slice(1)}`] : null;

  return (
    <figure
      ref={containerRef}
      className={classNames("wim-image", styles.root, className)}
      data-testid="image-root"
      style={{
        maxWidth: width || "100%",
        width: "100%",
        ...filterStyles,
        ...tiltStyle,
      } as React.CSSProperties}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
    >
      {duotone && (
        // フィルタの定義だけを持つ幅 0 の svg。名前の無い「画像」として読み上げの木に残っていた（T351）
        <svg style={{ position: "absolute", width: 0, height: 0 }} aria-hidden="true">
          <filter id={filterId} colorInterpolationFilters="sRGB">
            <feColorMatrix type="matrix" values={duotoneMatrix || ""} />
          </filter>
        </svg>
      )}
      <div
        className={classNames(
          styles.inner,
          radiusClass,
          shadow && styles.shadow,
          border && styles.border,
          (backdropFilter || hoverBackdropFilter) && styles.hasBackdrop,
          noise && noise !== "none" && styles.hasNoise,
          overlay && styles.hasOverlay,
          zoom && styles.zoomable,
          fadeIn && styles.fadeIn,
          fadeIn && isLoaded && styles.isLoaded,
          shouldShowSkeleton && fadeIn && styles.loading,
        )}
        // 遅延読み込みで img 未描画でも高さを確保し、レイアウトシフトや
        // 高さがコンテンツ依存の親（Carousel 等）の崩壊を防ぐ
        style={aspectRatio ? { aspectRatio } : height !== undefined ? { height } : undefined}
        data-testid="image-inner"
      >
        {isIntersecting && !hasError && (
          <img
            src={src}
            alt={alt}
            className={classNames(
              styles.image,
              (filter || hoverFilter || duotone) && styles.hasFilter,
            )}
            style={imageStyles}
            loading={loading}
            fetchPriority={priority ? "high" : undefined}
            data-testid="image-element"
            {...props}
            onLoad={composeEventHandlers(props.onLoad, notifyLoaded)}
            onError={composeEventHandlers(props.onError, () => setFailedSrc(src))}
          />
        )}
        {hasError && (
          <div className={styles.fallback} data-testid="image-fallback">
            {fallback || (
              <div className={styles.defaultFallback}>
                <Icon component={ImageIcon} size="lg" color="text-tertiary" />
                {alt && <span className={styles.fallbackText}>{alt}</span>}
              </div>
            )}
          </div>
        )}
      </div>
      {caption && (
        <figcaption className={styles.caption} data-testid="image-caption">
          {caption}
        </figcaption>
      )}
    </figure>
  );
};
