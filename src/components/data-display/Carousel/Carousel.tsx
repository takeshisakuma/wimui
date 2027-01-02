import React, {
  useState,
  useEffect,
  useLayoutEffect,
  useCallback,
  useRef,
  useMemo,
  useSyncExternalStore,
  forwardRef,
} from "react";
import { Slot, Slottable } from "@radix-ui/react-slot";
import classNames from "classnames";
import { Icon } from "../../media/Icon/Icon";
import { useMergedRef } from "../../../hooks/useMergedRef";
import { ownsArrowKeys } from "../../_internal/ownsArrowKeys";
import { useAnnounce } from "../../_internal/useAnnounce";
import styles from "./carousel.module.scss";
import { useWimTranslation } from "@/i18n/useWimTranslation";
import { componentsNs } from "@/i18n/generated/components";
import { ChevronLeftIcon, ChevronRightIcon } from "@/icon";

export type Breakpoints = {
  base?: number;
  sm?: number;
  md?: number;
  lg?: number;
  xl?: number;
};

export type CarouselLabels = {
  slideLabel?: (number: number) => string;
  prevSlide?: string;
  nextSlide?: string;
  goToSlide?: (number: number) => string;
  /** Announced to screen readers when the user changes the slide. Receives the slide number and the slide count. */
  slideStatus?: (current: number, total: number) => string;
};

export type CarouselProps = {
  /** Content of the carousel */
  children?: React.ReactNode;
  /** Whether to auto-play */
  autoPlay?: boolean;
  /** Auto-play interval (in milliseconds) */
  interval?: number;
  /** Whether to show the indicators */
  showIndicators?: boolean;
  /** Whether to show the previous/next buttons */
  showControls?: boolean;
  /**
   * Where the arrows and indicators sit. `overlay` (default) places them on top of the
   * slide, which suits full-bleed images. `outside` moves the arrows beside the viewport
   * and the indicators below it, so they never cover a slide made of text.
   */
  controlsPlacement?: "overlay" | "outside";
  /** Whether to loop infinitely (seamless transitions) */
  loop?: boolean;
  /** Number of slides to show at once. A number or an object per breakpoint. */
  slidesToShow?: number | Breakpoints;
  /** Aspect ratio (e.g. '16/9', '4/3', '1/1'). */
  aspectRatio?: string;
  /** How the image fits. Effective when aspectRatio is set. (default: 'cover') */
  objectFit?: "fill" | "contain" | "cover" | "none" | "scale-down";
  /** Labels for manual translation. */
  labels?: CarouselLabels;
  /** Additional class names */
  className?: string;
  /**
   * Whether to use the Radix Slot pattern
   */
  asChild?: boolean;
};

const getSlidesToShow = (
  setting: number | Breakpoints | undefined,
  width: number,
): number => {
  if (typeof setting === "number") return setting;
  if (!setting) return 1;

  if (width >= 1280 && setting.xl) return setting.xl;
  if (width >= 1024 && setting.lg) return setting.lg;
  if (width >= 768 && setting.md) return setting.md;
  if (width >= 640 && setting.sm) return setting.sm;
  return setting.base || 1;
};

const subscribeResize = (onChange: () => void) => {
  window.addEventListener("resize", onChange);
  return () => window.removeEventListener("resize", onChange);
};

/**
 * `Carousel` は複数のコンテンツをスライドさせて表示するコンポーネントです。
 */
export const Carousel = forwardRef<HTMLDivElement, CarouselProps>(({
  children,
  autoPlay = false,
  interval = 5000,
  showIndicators = true,
  showControls = true,
  // 既定は overlay のまま。写真のカルーセルは全面で見せるのが普通で、そこを動かすと
  // 使っている画面すべての見え方が変わる。文字だけのスライドは高さが操作の径（42px）に
  // 満たないことがあり、そのとき矢印とドットが文字の上に乗る（T263）。
  controlsPlacement = "overlay",
  loop = true,
  slidesToShow = 1,
  aspectRatio,
  objectFit = "cover",
  labels,
  className,
  asChild,
  ...props
}, ref) => {
  const Component = asChild ? Slot : "div";
  // 既定の文言は翻訳キー（components:carousel.*。en / ja / pt）。`labels` で渡した分が優先。
  const { t } = useWimTranslation(componentsNs);
  const mergedLabels: Required<CarouselLabels> = {
    slideLabel: (number) => t("carousel.slide", { number }),
    prevSlide: t("carousel.prev_slide"),
    nextSlide: t("carousel.next_slide"),
    goToSlide: (number) => t("carousel.go_to_slide", { number }),
    slideStatus: (current, total) => t("carousel.slide_status", { current, total }),
    ...labels,
  };

  // asChild のときは、利用者の要素が根になるので、スライドはその子から取る（T337）。
  const slideSource =
    asChild && React.isValidElement<{ children?: React.ReactNode }>(children) ? children.props.children : children;
  const items = useMemo(() => React.Children.toArray(slideSource), [slideSource]);
  const originalItemCount = items.length;

  const [currentIndex, setCurrentIndex] = useState(
    loop ? originalItemCount : 0,
  );
  const [isTransitioning, setIsTransitioning] = useState(false);
  const [isPaused, setIsPaused] = useState(false);
  // T478: サーバーは画面幅を知らないので `base` の枚数で描き、ハイドレーションの直後に実際の枚数へ直す
  const displaySlides = useSyncExternalStore(
    subscribeResize,
    () => getSlidesToShow(slidesToShow, window.innerWidth),
    () => getSlidesToShow(slidesToShow, 0),
  );

  // 枚数・`loop`・一度に見せる枚数が変わったら、位置を数え直す（同じ番号のスライドのまま。無ければ最後）。
  // `loop` では真ん中の複製から数えるので、そのままだと別のスライドや、何も無い所が出る
  const [shape, setShape] = useState({ loop, count: originalItemCount, displaySlides });
  if (shape.loop !== loop || shape.count !== originalItemCount || shape.displaySlides !== displaySlides) {
    setShape({ loop, count: originalItemCount, displaySlides });
    const index = shape.loop && shape.count > 0 ? currentIndex % shape.count : currentIndex;
    const last = Math.max(originalItemCount - (loop ? 1 : displaySlides), 0);
    setCurrentIndex(Math.min(index, last) + (loop ? originalItemCount : 0));
    setIsTransitioning(false);
  }

  const timerRef = useRef<number | null>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const touchStartX = useRef<number | null>(null);
  const touchEndX = useRef<number | null>(null);
  const prevButtonRef = useRef<HTMLButtonElement>(null);
  const nextButtonRef = useRef<HTMLButtonElement>(null);
  const rootRef = useRef<HTMLDivElement>(null);
  const mergedRootRef = useMergedRef(ref, rootRef);

  // 無限ループ用のデータ作成
  const extendedItems = useMemo(() => {
    if (!loop || originalItemCount === 0) return items;
    return [...items, ...items, ...items];
  }, [items, loop, originalItemCount]);

  const nextSlide = useCallback(() => {
    if (isTransitioning) return;

    if (!loop) {
      setCurrentIndex((prev) =>
        Math.min(prev + 1, Math.max(originalItemCount - displaySlides, 0)),
      );
      return;
    }

    setIsTransitioning(true);
    setCurrentIndex((prev) => prev + 1);
  }, [isTransitioning, loop, originalItemCount, displaySlides]);

  const prevSlide = useCallback(() => {
    if (isTransitioning) return;

    if (!loop) {
      setCurrentIndex((prev) => Math.max(prev - 1, 0));
      return;
    }

    setIsTransitioning(true);
    setCurrentIndex((prev) => prev - 1);
  }, [isTransitioning, loop]);

  const goToSlide = (index: number) => {
    if (isTransitioning) return;
    if (loop) {
      setIsTransitioning(true);
      setCurrentIndex(index + originalItemCount);
    } else {
      setCurrentIndex(index);
    }
  };

  // 無限ループのジャンプ処理
  const handleTransitionEnd = (e: React.TransitionEvent) => {
    // スライドの中の要素（ボタンの色など）の transitionend も泡立って来る
    if (!loop || e.target !== e.currentTarget) return;

    setIsTransitioning(false);

    if (currentIndex >= originalItemCount * 2) {
      setCurrentIndex(currentIndex - originalItemCount);
    } else if (currentIndex < originalItemCount) {
      setCurrentIndex(currentIndex + originalItemCount);
    }
  };

  // 枠の外へ出たスライドは inert になる。中にフォーカスがあると文書（body）へ落ちるので、領域へ移す
  useLayoutEffect(() => {
    const active = document.activeElement;
    if (active?.closest("[inert]") && trackRef.current?.contains(active)) rootRef.current?.focus();
  }, [currentIndex, displaySlides]);

  // 自動再生
  useEffect(() => {
    if (autoPlay && !isPaused && originalItemCount > displaySlides) {
      timerRef.current = window.setInterval(nextSlide, interval);
    }
    return () => {
      if (timerRef.current) window.clearInterval(timerRef.current);
    };
  }, [
    autoPlay,
    interval,
    nextSlide,
    originalItemCount,
    displaySlides,
    isPaused,
  ]);

  // 利用者がスライドを送ったことを、読み上げで告げる。押してもフォーカスは同じボタンに残り、
  // スライドは最初から全部描いてあって位置が動くだけなので、告げないと何も読まれない
  // （ナレーター + Chrome の実機で、インジケーターで送っても無音だった）。自動再生では告げない。
  const { announce: announceText, region: announcementRegion } = useAnnounce();
  const logicalIndex = loop ? currentIndex % originalItemCount : currentIndex;
  const lastIndex = loop ? originalItemCount - 1 : Math.max(originalItemCount - displaySlides, 0);
  const announce = (index: number) => {
    if (isTransitioning || index === logicalIndex) return;
    announceText(mergedLabels.slideStatus(index + 1, originalItemCount));
  };
  const userGoTo = (requested: number) => {
    // 一度に複数を見せるとき、最後のほうの番号へそのまま動くと、右に空きが出る
    const index = Math.min(requested, lastIndex);
    // 同じ位置だと動きが起きず transitionend も来ない。動きの途中のまま止まり、以後の操作が効かなくなる
    if (index === logicalIndex) return;
    announce(index);
    goToSlide(index);
  };
  // 端に着くと、押したボタンは無効になって消える。フォーカスを持ったまま消えると body へ落ちるので、
  // 先にスライドの領域（根）へ移す（ループしないときだけ起きる）。反対側のボタンへは移さない ──
  // 押し続けると、端で向きが変わって戻っていくため（2026-10-12・ユーザー判断）。領域では ← → が効く。
  const userPrev = () => {
    const target = loop ? (logicalIndex - 1 + originalItemCount) % originalItemCount : Math.max(logicalIndex - 1, 0);
    announce(target);
    if (!loop && target === 0 && document.activeElement === prevButtonRef.current) rootRef.current?.focus();
    prevSlide();
  };
  const userNext = () => {
    const target = loop ? (logicalIndex + 1) % originalItemCount : Math.min(logicalIndex + 1, lastIndex);
    announce(target);
    if (!loop && target === lastIndex && document.activeElement === nextButtonRef.current) rootRef.current?.focus();
    nextSlide();
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    // スライドの中の入力欄や、矢印を自分で使った部品（Tabs など）から来たキーでは送らない
    if (e.defaultPrevented || ownsArrowKeys(e.target as HTMLElement)) return;
    if (e.key === "ArrowLeft") {
      userPrev();
    } else if (e.key === "ArrowRight") {
      userNext();
    }
  };

  // 取り消された操作（touchcancel）の位置を残すと、次のタップだけで 1 枚送られる
  const resetTouch = () => {
    touchStartX.current = null;
    touchEndX.current = null;
  };

  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartX.current = e.targetTouches[0].clientX;
    touchEndX.current = null;
  };

  const handleTouchMove = (e: React.TouchEvent) => {
    touchEndX.current = e.targetTouches[0].clientX;
  };

  const handleTouchEnd = () => {
    if (touchStartX.current === null || touchEndX.current === null) return;
    const distance = touchStartX.current - touchEndX.current;
    const minSwipeDistance = 50;

    if (distance > minSwipeDistance) {
      nextSlide();
    } else if (distance < -minSwipeDistance) {
      prevSlide();
    }

    resetTouch();
  };

  if (originalItemCount === 0) return null;

  const slideWidth = 100 / displaySlides;
  const offsetX = -currentIndex * slideWidth;

  // 根の中身（スライドの枠・前後のボタン・インジケーター）。
  const body = (
    <>
      {announcementRegion}
      <div className={styles.viewport}>
        <div
          ref={trackRef}
          className={classNames(
            styles.track,
            isTransitioning && styles.transition,
          )}
          style={{
            transform: `translateX(${offsetX}%)`,
          }}
          onTransitionEnd={handleTransitionEnd}
          onTouchStart={handleTouchStart}
          onTouchMove={handleTouchMove}
          onTouchEnd={handleTouchEnd}
          onTouchCancel={resetTouch}
        >
          {extendedItems.map((child, index) => (
            <div
              key={index}
              className={classNames(
                styles.item,
                aspectRatio && styles.hasAspectRatio,
              )}
              style={
                {
                  flex: `0 0 ${slideWidth}%`,
                  width: `${slideWidth}%`,
                  ...(aspectRatio
                    ? { aspectRatio, "--wim-carousel-object-fit": objectFit }
                    : {}),
                } as React.CSSProperties
              }
              role="group"
              // ループ用の複製と枠の外のスライドを、読み上げと Tab から外す（T460）
              inert={index < currentIndex || index >= currentIndex + displaySlides || undefined}
              aria-roledescription={t("carousel.slide_roledescription")}
              aria-label={mergedLabels.slideLabel((index % originalItemCount) + 1)}
            >
              {child}
            </div>
          ))}
        </div>
      </div>

      {showControls && originalItemCount > displaySlides && (
        <>
          {/* 前へ・次へも Tab で届く（2026-10-12・ユーザー判断。それまでは tabIndex=-1 で、スライドの
              領域で ← → を押す形だけだった。スクリーンリーダーで使うと、ボタンに届かないのが分かりにくい）。 */}
          <button
            type="button"
            ref={prevButtonRef}
            className={classNames(styles.control, styles.prev)}
            onClick={userPrev}
            aria-label={mergedLabels.prevSlide}
            disabled={!loop && currentIndex === 0}
          >
            <Icon component={ChevronLeftIcon} size="md" />
          </button>
          <button
            type="button"
            ref={nextButtonRef}
            className={classNames(styles.control, styles.next)}
            onClick={userNext}
            aria-label={mergedLabels.nextSlide}
            disabled={
              !loop && currentIndex >= originalItemCount - displaySlides
            }
          >
            <Icon component={ChevronRightIcon} size="md" />
          </button>
        </>
      )}

      {showIndicators && originalItemCount > 1 && (
        <div className={styles.indicators}>
          {items.map((_, index) => {
            const isActive = loop
              ? currentIndex % originalItemCount === index
              : currentIndex === index;

            return (
              <button
                type="button"
                key={index}
                className={classNames(
                  styles.indicator,
                  isActive && styles.active,
                )}
                onClick={() => userGoTo(index)}
                aria-label={mergedLabels.goToSlide(index + 1)}
                aria-current={isActive ? "true" : "false"}
              />
            );
          })}
        </div>
      )}
    </>
  );

  return (
    <Component
      ref={mergedRootRef}
      className={classNames(
        "wim-carousel",
        styles.root,
        controlsPlacement === "outside" && styles.controlsOutside,
        className,
      )}
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      onFocus={() => setIsPaused(true)}
      onBlur={() => setIsPaused(false)}
      onKeyDown={handleKeyDown}
      tabIndex={0}
      role="region"
      aria-roledescription={t("carousel.roledescription")}
      aria-label={t("carousel.label")}
      {...props}
    >
      {/* asChild のときは、利用者の要素を根にして、その子をスライドとして扱う（T337）。以前は、Slot の子が
          部品の中身（複数の要素）で、「子が 1 つの要素ではない」と例外になっていた。 */}
      {asChild ? <Slottable child={children}>{() => body}</Slottable> : body}
    </Component>
  );
});

Carousel.displayName = "Carousel";
