import React, { createContext, useContext, useState, useCallback, useEffect } from "react";
import classNames from "classnames";
import { useWimTranslation } from "@/i18n/useWimTranslation";
import { componentsNs } from "@/i18n/generated/components";
import { Slot, Slottable } from "@radix-ui/react-slot";
import { OverlayBase } from "../../_internal/OverlayBase";
import { Icon } from "../Icon/Icon";
import { useAnnounce } from "../../_internal/useAnnounce";
import { ChevronLeftIcon, ChevronRightIcon, CloseIcon, PlusIcon, MinusIcon } from "@/icon";
import styles from "./lightbox.module.scss";

// --- Types ---

export interface LightboxItem {
  src: string;
  alt?: string;
  caption?: string;
  title?: string;
}

interface LightboxContextType {
  open: boolean;
  setOpen: (open: boolean) => void;
  currentIndex: number;
  setCurrentIndex: (index: number | ((prev: number) => number)) => void;
  items: LightboxItem[];
  /** Open on the item with this `src`, adding it when it is not registered yet. */
  openItem: (item: LightboxItem) => void;
  setItems: React.Dispatch<React.SetStateAction<LightboxItem[]>>;
  registerItem: (item: LightboxItem) => number;
  unregisterItem: (index: number) => void;
}

// --- Context ---

const LightboxContext = createContext<LightboxContextType | undefined>(undefined);

const useLightbox = () => {
  const context = useContext(LightboxContext);
  if (!context) {
    throw new Error("Lightbox components must be used within Lightbox");
  }
  return context;
};

// --- Lightbox Root ---

export interface LightboxProps {
  /** Lightbox parts (Lightbox.Trigger, Lightbox.Content, etc.) */
  children: React.ReactNode;
  /** Controlled open state */
  open?: boolean;
  /** Callback when the open state changes */
  onOpenChange?: (open: boolean) => void;
  /** Initial open state for uncontrolled usage */
  defaultOpen?: boolean;
  /** Index of the item shown first */
  defaultIndex?: number;
}

const LightboxBase = ({
  children,
  open: controlledOpen,
  onOpenChange,
  defaultOpen = false,
  defaultIndex = 0,
}: LightboxProps) => {
  const [uncontrolledOpen, setUncontrolledOpen] = useState(defaultOpen);
  const [currentIndex, setCurrentIndex] = useState(defaultIndex);
  const [items, setItems] = useState<LightboxItem[]>([]);
  // `src` で開くときは、「どの画像を開くか」を src のまま持っておき、items が決まった描画で
  // 位置に直す。引き金の側で `items` を見て位置を決めると、古い `items` を見ることがある ──
  // 表示の直後に押すと、LightboxGallery の登録がまだ描画に届いておらず、同じ画像が 2 回登録
  // された（1 枚しか無いのに、前へ・次へが出る）。
  const [pendingSrc, setPendingSrc] = useState<string | null>(null);
  if (pendingSrc !== null) {
    const index = items.findIndex((item) => item.src === pendingSrc);
    if (index !== -1) {
      setPendingSrc(null);
      if (index !== currentIndex) setCurrentIndex(index);
    }
  }

  const isControlled = controlledOpen !== undefined;
  const open = isControlled ? controlledOpen : uncontrolledOpen;

  const handleOpenChange = useCallback(
    (newOpen: boolean) => {
      if (!isControlled) {
        setUncontrolledOpen(newOpen);
      }
      onOpenChange?.(newOpen);
    },
    [isControlled, onOpenChange]
  );

  const registerItem = useCallback((item: LightboxItem) => {
    let index = -1;
    setItems((prev) => {
      index = prev.length;
      return [...prev, item];
    });
    return index; // Note: This doesn't work perfectly for dynamic registration, but for static it's fine.
  }, []);

  const openItem = useCallback(
    (item: LightboxItem) => {
      // 登録済みかどうかは、その時点の最新の一覧（prev）で見る。
      setItems((prev) => (prev.some((existing) => existing.src === item.src) ? prev : [...prev, item]));
      setPendingSrc(item.src);
      handleOpenChange(true);
    },
    [handleOpenChange],
  );

  const unregisterItem = useCallback((_index: number) => {
    // Basic implementation
  }, []);

  return (
    <LightboxContext.Provider
      value={{
        open,
        setOpen: handleOpenChange,
        currentIndex,
        setCurrentIndex,
        items,
        openItem,
        setItems,
        registerItem,
        unregisterItem,
      }}
    >
      {children}
    </LightboxContext.Provider>
  );
};

// --- Lightbox Trigger ---

export interface LightboxTriggerProps extends React.ComponentPropsWithoutRef<"button"> {
  asChild?: boolean;
  index?: number;
  src?: string;
  /**
   * Description of the image this opens. Also becomes the button's accessible
   * name when no `aria-label` is given.
   */
  alt?: string;
  caption?: string;
}

export const LightboxTrigger = ({
  children,
  className,
  onClick,
  asChild = false,
  index,
  src,
  alt,
  caption,
  ...props
}: LightboxTriggerProps) => {
  const { setOpen, setCurrentIndex, items, openItem } = useLightbox();
  const { t } = useWimTranslation(componentsNs);

  const handleClick = (e: React.MouseEvent<HTMLButtonElement>) => {
    onClick?.(e);
    
    if (src && index === undefined) {
      // src で開く。登録済みならその画像へ、無ければ足して開く（位置は Lightbox が決める）。
      openItem({ src, alt, caption });
      return;
    }
    if (index !== undefined) setCurrentIndex(index);
    setOpen(true);
  };

  const Component = asChild ? Slot : "button";

  /*
   * この button の名前は、これまで**入れ子の `alt` だけ**が供給源だった。
   * ところが中身の `Image` は IntersectionObserver が発火するまで `<img>` を
   * 描画しない（`Image.tsx` の `isIntersecting` 初期値 false）ので、**観測前は
   * 名前の無いボタン**になる。スクリーンリーダーで先に到達した人には、そのまま
   * 名前が無い。
   *
   * これは a11y の欠陥であると同時に、**run ごとに結果が変わる機構**でもある。
   * `waitForStoryReady` は `document.images` をその場でスナップショットするため、
   * img が 1 枚も無ければ何も待たずに素通りし、axe が名前の無い状態を見て
   * `button-name` で落ちる ── T68 で「同一コミットなのに 1 回目だけ
   * `Media/Lightbox` が赤」と記録されている、その赤がこれ。
   *
   * そこで名前を **DOM ではなくデータから** 決める。解決順:
   *   1. 呼び出し側の `aria-label` / `aria-labelledby`（触らない）
   *   2. `alt` prop
   *   3. `index` があれば context の `items[index].alt`（`Gallery` 経路。
   *      1 枚ごとに違う名前になる）
   *   4. 汎用の "Open image"
   * どれも読み込みに依存しないので、名前が空になる瞬間が無くなる。
   *
   * **注意**: `aria-label` は子の文言に勝つ。テキストを子に入れて使う場合は
   * 呼び出し側で `aria-label` を明示すること（2 の経路で上書きされる）。
   */
  const itemAlt = index !== undefined ? items[index]?.alt : undefined;
  const hasOwnLabel =
    props["aria-label"] !== undefined || props["aria-labelledby"] !== undefined;
  const name = alt ?? itemAlt;
  const fallbackLabel = hasOwnLabel
    ? undefined
    : name
      ? t("lightbox.open_named", { name })
      : t("lightbox.open");

  return (
    <Component
      type="button"
      className={classNames(styles.trigger, className)}
      onClick={handleClick}
      aria-label={fallbackLabel}
      {...props}
    >
      <Slottable>{children}</Slottable>
    </Component>
  );
};

// --- Lightbox Content ---

export interface LightboxContentProps extends Partial<React.ComponentPropsWithoutRef<typeof OverlayBase>> {
  showCloseButton?: boolean;
  showNavigation?: boolean;
  showCounter?: boolean;
  closeOnOverlayClick?: boolean;
}

export const LightboxContent = ({
  className,
  showCloseButton = true,
  showNavigation = true,
  showCounter = true,
  closeOnOverlayClick = true,
  ...props
}: LightboxContentProps) => {
  const { open, setOpen, currentIndex, setCurrentIndex, items } = useLightbox();
  const { t } = useWimTranslation(componentsNs);
  const [zoom, setZoom] = useState(1);

  // 画像を送ったことを、読み上げで告げる。「次へ」を押してもフォーカスは同じボタンに残り、
  // ダイアログの名前が差し替わるだけなので、告げないと何も読まれない（ナレーター + Chrome の
  // 実機で無音だった）。開いたときは告げない（ダイアログの名前が読まれる）。
  const { announce, clear: clearAnnouncement, region: announcementRegion } = useAnnounce();
  // 閉じたら空に戻す（次に開いたとき、前の画像の文が残っていないように）
  useEffect(() => {
    if (!open) clearAnnouncement();
  }, [open, clearAnnouncement]);
  // 次に開いた画像が、前の拡大のまま出ないようにする
  const [prevOpen, setPrevOpen] = useState(open);
  if (open !== prevOpen) {
    setPrevOpen(open);
    setZoom(1);
  }

  const goTo = useCallback(
    (index: number) => {
      const item = items[index];
      const name = item?.title || item?.alt;
      const status = t("lightbox.image_status", { current: index + 1, total: items.length });
      announce(name ? `${status}: ${name}` : status);
      setCurrentIndex(index);
      setZoom(1);
    },
    [items, setCurrentIndex, t, announce],
  );

  const handlePrev = useCallback(() => {
    goTo((currentIndex - 1 + items.length) % items.length);
  }, [currentIndex, items.length, goTo]);

  const handleNext = useCallback(() => {
    goTo((currentIndex + 1) % items.length);
  }, [currentIndex, items.length, goTo]);

  const toggleZoom = () => {
    setZoom((prev) => (prev === 1 ? 2 : 1));
  };

  // Keyboard Navigation
  useEffect(() => {
    // Escape は OverlayBase が受ける（ここでも受けると、閉じる通知が 2 回届き、closeOnEscape も効かない）
    if (!open || items.length < 2) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "ArrowLeft") handlePrev();
      if (e.key === "ArrowRight") handleNext();
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [open, items.length, handlePrev, handleNext]);

  const currentItem = items[currentIndex];

  if (!currentItem) return null;

  return (
    <OverlayBase
      {...props}
      open={open}
      onOpenChange={setOpen}
      closeOnOverlayClick={closeOnOverlayClick}
      overlayClassName={styles.overlay}
      className={classNames("wim-lightbox", styles.contentRoot, className)}
      // 開いた面（role="dialog"）の名前。いまの画像の title、無ければ alt、どちらも無ければ既定の名前。
      // 以前は名前が無かった（axe: aria-dialog-name・serious。開いた姿のストーリーが無く、CI に写っていなかった）。
      aria-label={
        props["aria-labelledby"]
          ? undefined
          : (props["aria-label"] ?? (currentItem.title || currentItem.alt || t("lightbox.dialog")))
      }
      transitionProps={{
        preset: "fade", // Override default "scale" to avoid conflict
        enter: styles.contentEnter,
        enterFrom: styles.contentEnterFrom,
        enterTo: styles.contentEnterTo,
      }}
    >
      <div className={styles.container}>
        {announcementRegion}
        {/* Header/Controls */}
        <div className={styles.header}>
          {showCounter && items.length > 1 && (
            <div className={styles.counter}>
              {t("lightbox.counter", { current: currentIndex + 1, total: items.length })}
            </div>
          )}
          <div className={styles.controls}>
            <button type="button" className={styles.iconButton} onClick={toggleZoom} aria-label={zoom > 1 ? t("lightbox.zoom_out") : t("lightbox.zoom_in")}>
              {zoom > 1 ? <Icon component={MinusIcon} /> : <Icon component={PlusIcon} />}
            </button>
            {showCloseButton && (
              <button type="button" className={styles.iconButton} onClick={() => setOpen(false)} aria-label={t("lightbox.close")}>
                <Icon component={CloseIcon} />
              </button>
            )}
          </div>
        </div>

        {/* Main View */}
        <div className={styles.viewport}>
          {showNavigation && items.length > 1 && (
            <button
              type="button"
              className={classNames(styles.navButton, styles.prev)}
              onClick={handlePrev}
              aria-label={t("lightbox.previous")}
            >
              <Icon component={ChevronLeftIcon} />
            </button>
          )}

          <div className={styles.mediaWrapper} style={{ transform: `scale(${zoom})` }}>
            <img
              src={currentItem.src}
              alt={currentItem.alt || ""}
              className={styles.image}
            />
          </div>

          {showNavigation && items.length > 1 && (
            <button
              type="button"
              className={classNames(styles.navButton, styles.next)}
              onClick={handleNext}
              aria-label={t("lightbox.next")}
            >
              <Icon component={ChevronRightIcon} />
            </button>
          )}
        </div>

        {/* Caption */}
        {(currentItem.title || currentItem.caption) && (
          <div className={styles.footer}>
            {currentItem.title && <h3 className={styles.title}>{currentItem.title}</h3>}
            {currentItem.caption && <p className={styles.caption}>{currentItem.caption}</p>}
          </div>
        )}
      </div>
    </OverlayBase>
  );
};

// --- Lightbox Gallery ---

export interface LightboxGalleryProps {
  /** Thumbnails for the strip (`Lightbox.Trigger`). Not a `Gallery` grid. */
  children: React.ReactNode;
  /** Items registered on the Lightbox for the overlay. */
  items: LightboxItem[];
}

/**
 * Thumbnail strip that registers `items` on the Lightbox context.
 *
 * Composition Contract:
 * - Registers `items` for `Lightbox.Content`; does not render the overlay
 * - Children are a centered wrapping flex row (column below `sm`)
 * - Intended children: `Lightbox.Trigger` (and similar thumbnails)
 * - Do not wrap `Gallery` here — the grid becomes one centered flex item and
 *   stacks on small widths. Register items with `null` children and render
 *   `Gallery` as a sibling
 */
export const LightboxGallery = ({ items, children }: LightboxGalleryProps) => {
  const { setItems } = useLightbox();

  useEffect(() => {
    setItems(items);
  }, [items, setItems]);

  return <div className={styles.gallery}>{children}</div>;
};

// --- Compound Export ---

export type { LightboxProps as LightboxRootProps };

export interface LightboxComponent extends React.FC<LightboxProps> {
  Trigger: typeof LightboxTrigger;
  Content: typeof LightboxContent;
  Gallery: typeof LightboxGallery;
}

// 子は実行時に付けていたが、export する `Lightbox` の型に無く、`<Lightbox.Trigger>` は tsc で落ちた
// （T377。AI 向けのファイルが Lightbox.Trigger と載せている）。`Lightbox` そのものを子付きの型にする
export const Lightbox = LightboxBase as unknown as LightboxComponent;
/** Same as `Lightbox`. Kept for existing imports. */
export const LightboxRoot = Lightbox;

Lightbox.Trigger = LightboxTrigger;
Lightbox.Content = LightboxContent;
Lightbox.Gallery = LightboxGallery;

// 本体に付ける（`Lightbox` と同じオブジェクト）。docgen はこの代入で props を「Lightbox」に結び付ける
LightboxBase.displayName = "Lightbox";
LightboxTrigger.displayName = "Lightbox.Trigger";
LightboxContent.displayName = "Lightbox.Content";
LightboxGallery.displayName = "Lightbox.Gallery";

export default LightboxRoot;
