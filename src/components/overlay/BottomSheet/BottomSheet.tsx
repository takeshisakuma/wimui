import React, {
  createContext,
  useContext,
  useId,
  useState,
  useCallback,
} from "react";
import classNames from "classnames";
import { OverlayBase } from "../../_internal/OverlayBase";
import styles from "./bottom-sheet.module.scss";

// --- BottomSheet Context ---
type BottomSheetContextType = {
  titleId: string;
  descriptionId: string;
  open: boolean;
  onOpenChange: (open: boolean) => void;
};

const BottomSheetContext = createContext<BottomSheetContextType | undefined>(
  undefined,
);

const useBottomSheet = () => {
  const context = useContext(BottomSheetContext);
  if (!context) {
    throw new Error(
      "useBottomSheet must be used within a BottomSheet provider",
    );
  }
  return context;
};

// --- BottomSheet Root ---
export interface BottomSheetProps {
  /**
   * Bottom sheet parts (BottomSheetTrigger, BottomSheetContent, etc.).
   */
  children: React.ReactNode;
  /**
   * Controlled open state. Use together with onOpenChange.
   */
  open?: boolean;
  /**
   * Initial open state for uncontrolled usage.
   * @default false
   */
  defaultOpen?: boolean;
  /**
   * Called with the next state when the sheet is opened or closed.
   */
  onOpenChange?: (open: boolean) => void;
}

const BottomSheetInner = ({
  children,
  open: controlledOpen,
  defaultOpen = false,
  onOpenChange,
}: BottomSheetProps) => {
  const [uncontrolledOpen, setUncontrolledOpen] = useState(defaultOpen);
  const isControlled = controlledOpen !== undefined;
  const open = isControlled ? controlledOpen : uncontrolledOpen;

  const handleOpenChange = useCallback(
    (newOpen: boolean) => {
      if (!isControlled) {
        setUncontrolledOpen(newOpen);
      }
      onOpenChange?.(newOpen);
    },
    [isControlled, onOpenChange],
  );

  // 開いた面（role="dialog"）の名前と説明。Dialog / Drawer と同じ形で、見出しと説明文を id で指す。
  // 以前は名前が無く、支援技術には「ダイアログ」としか伝わらなかった（axe: aria-dialog-name・serious。
  // 開いた姿のストーリーが無く、CI に写っていなかった）。
  const generatedId = useId();
  const titleId = `wim-bottom-sheet-${generatedId}-title`;
  const descriptionId = `wim-bottom-sheet-${generatedId}-description`;

  return (
    <BottomSheetContext.Provider
      value={{ titleId, descriptionId, open, onOpenChange: handleOpenChange }}
    >
      {children}
    </BottomSheetContext.Provider>
  );
};

// --- BottomSheet Trigger ---
export interface BottomSheetTriggerProps {
  children: React.ReactNode;
  asChild?: boolean;
  className?: string;
}

export const BottomSheetTrigger = ({
  children,
  asChild,
  className,
}: BottomSheetTriggerProps) => {
  const { onOpenChange } = useBottomSheet();

  const handleClick = () => {
    onOpenChange(true);
  };

  if (asChild && React.isValidElement(children)) {
    return React.cloneElement(
      children as React.ReactElement<{
        onClick?: React.MouseEventHandler;
        className?: string;
      }>,
      {
        onClick: (e: React.MouseEvent) => {
          const child = children as React.ReactElement<{
            onClick?: React.MouseEventHandler;
          }>;
          child.props.onClick?.(e);
          handleClick();
        },
        className: classNames(
          className,
          (children as React.ReactElement<{ className?: string }>).props
            .className,
        ),
      },
    );
  }

  return (
    <button
      type="button"
      // トリガーは意図的に無スタイル（T58）。
      className={className}
      onClick={handleClick}
    >
      {children}
    </button>
  );
};

// --- BottomSheet Close ---
export interface BottomSheetCloseProps {
  children: React.ReactNode;
  asChild?: boolean;
  className?: string;
}

export const BottomSheetClose = ({
  children,
  className,
  asChild,
}: BottomSheetCloseProps) => {
  const { onOpenChange } = useBottomSheet();

  const handleClick = () => {
    onOpenChange(false);
  };

  if (asChild && React.isValidElement(children)) {
    return React.cloneElement(
      children as React.ReactElement<{
        onClick?: React.MouseEventHandler;
        className?: string;
      }>,
      {
        onClick: (e: React.MouseEvent) => {
          const child = children as React.ReactElement<{
            onClick?: React.MouseEventHandler;
          }>;
          child.props.onClick?.(e);
          handleClick();
        },
        className: classNames(
          className,
          (children as React.ReactElement<{ className?: string }>).props
            .className,
        ),
      },
    );
  }

  return (
    <button
      type="button"
      // 同上（T58）。
      className={className}
      onClick={handleClick}
    >
      {children}
    </button>
  );
};

// --- BottomSheet Content ---
export interface BottomSheetContentProps {
  children: React.ReactNode;
  className?: string;
  /** Accessible name for the sheet when it has no `BottomSheetTitle`. */
  "aria-label"?: string;
  /** ID of the element that labels the sheet. Takes precedence over the built-in title reference. */
  "aria-labelledby"?: string;
  /** ID of the element that describes the sheet. Announced together with `BottomSheetDescription`. */
  "aria-describedby"?: string;
}

export const BottomSheetContent = ({
  children,
  className,
  // 利用者が渡した名前と説明を捨てない（Dialog / Drawer の T328 と同じ形）。以前は受ける口が無く、
  // BottomSheetTitle を置かないシートは、名前を付ける手段が無かった。
  "aria-label": ariaLabel,
  "aria-labelledby": ariaLabelledBy,
  "aria-describedby": ariaDescribedBy,
}: BottomSheetContentProps) => {
  const { open, onOpenChange, titleId, descriptionId } = useBottomSheet();

  // **実体の無いクラス名を渡していた**（`slide-bottom-enter` 等はどの CSS にも
  // 無い）。効いていたのは `OverlayBase` の既定 `preset="scale"` のほうで、
  // その `.scaleEnterTo { transform: scale(1) }` が `.content` の
  // `transform: translateX(-50%)`（≥sm の中央寄せ）を**丸ごと上書き**していた。
  // 実測（1280px・幅 448px のシート）: 滑り込みの最後の 1 フレームだけ
  // transform が `matrix(1,0,0,1,0,0)` になり、left が 416 → **640** ＝ 右へ
  // **224px**（幅の半分）飛んで、次のフレームで戻る。
  // **T58 で `Drawer` を直したときの取りこぼし** ── 同じ「繋がっていない
  // クラス名」を BottomSheet だけが持ち続けていた。
  const slideTransition = { preset: "slide-bottom" as const };

  return (
    <OverlayBase
      open={open}
      onOpenChange={onOpenChange}
      overlayClassName={styles.overlay}
      contentClassName={classNames("wim-bottom-sheet", styles.content, className)}
      transitionProps={slideTransition}
      aria-label={ariaLabel}
      aria-labelledby={ariaLabelledBy ?? titleId}
      aria-describedby={[ariaDescribedBy, descriptionId].filter(Boolean).join(" ") || undefined}
    >
      <div className={styles.handle} />
      {children}
    </OverlayBase>
  );
};


// --- BottomSheet Sections ---
export const BottomSheetHeader = ({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) => (
  <div className={classNames(styles.header, className)} data-testid="bottom-sheet-header">
    {children}
  </div>
);

export const BottomSheetFooter = ({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) => (
  <div className={classNames(styles.footer, className)} data-testid="bottom-sheet-footer">
    {children}
  </div>
);

export const BottomSheetTitle = ({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) => {
  const { titleId } = useBottomSheet();
  return (
    <h2 id={titleId} className={classNames(styles.title, className)} data-testid="bottom-sheet-title">
      {children}
    </h2>
  );
};

export const BottomSheetDescription = ({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) => {
  const { descriptionId } = useBottomSheet();
  return (
    <p id={descriptionId} className={classNames(styles.description, className)} data-testid="bottom-sheet-description">
      {children}
    </p>
  );
};

export const BottomSheetBody = ({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) => (
  <div className={classNames(styles.body, className)} data-testid="bottom-sheet-body">
    {children}
  </div>
);
export interface BottomSheetComponent extends React.FC<BottomSheetProps> {
  Trigger: typeof BottomSheetTrigger;
  Content: typeof BottomSheetContent;
  Header: typeof BottomSheetHeader;
  Footer: typeof BottomSheetFooter;
  Title: typeof BottomSheetTitle;
  Description: typeof BottomSheetDescription;
  Body: typeof BottomSheetBody;
  Close: typeof BottomSheetClose;
}

const BottomSheetCompound: BottomSheetComponent = (props) => <BottomSheetInner {...props} />;
BottomSheetCompound.displayName = "BottomSheet";
BottomSheetCompound.Trigger = BottomSheetTrigger;
BottomSheetCompound.Content = BottomSheetContent;
BottomSheetCompound.Header = BottomSheetHeader;
BottomSheetCompound.Footer = BottomSheetFooter;
BottomSheetCompound.Title = BottomSheetTitle;
BottomSheetCompound.Description = BottomSheetDescription;
BottomSheetCompound.Body = BottomSheetBody;
BottomSheetCompound.Close = BottomSheetClose;

export { BottomSheetCompound as BottomSheet };
export default BottomSheetCompound;
