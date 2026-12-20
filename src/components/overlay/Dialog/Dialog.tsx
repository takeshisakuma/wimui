import React, { createContext, useContext, useId, useState } from "react";
import classNames from "classnames";
import { Slot, Slottable } from "@radix-ui/react-slot";
import { OverlayBase } from "../../_internal/OverlayBase";
import styles from "./dialog.module.scss";

/** The ARIA role the dialog content announces itself with. */
export type DialogRole = "dialog" | "alertdialog";

// --- Dialog Context ---
type DialogContextType = {
  titleId: string;
  descriptionId: string;
  open: boolean;
  onOpenChange: (open: boolean) => void;
  closeOnOverlayClick: boolean;
  role: DialogRole;
};

const DialogContext = createContext<DialogContextType | undefined>(undefined);

const useDialog = () => {
  const context = useContext(DialogContext);
  if (!context) {
    throw new Error("Dialog sub-components must be used within Dialog");
  }
  return context;
};

// --- Dialog Root ---
export interface DialogProps {
  /**
   * Dialog parts (Dialog.Trigger, Dialog.Content, etc.).
   */
  children: React.ReactNode;
  /**
   * Controlled open state. Use together with onOpenChange.
   */
  open?: boolean;
  /**
   * Called with the next state when the dialog is opened or closed.
   */
  onOpenChange?: (open: boolean) => void;
  /**
   * Initial open state for uncontrolled usage.
   * @default false
   */
  defaultOpen?: boolean;
  /**
   * Has no effect: Dialog itself renders no element. Pass className to Dialog.Content.
   * @deprecated Use className on Dialog.Content.
   */
  className?: string;
  /**
   * Whether clicking the overlay closes the dialog. Defaults to true, except
   * when role is "alertdialog", where it defaults to false.
   */
  closeOnOverlayClick?: boolean;
  /**
   * ARIA role of the dialog content. Use "alertdialog" for a dialog that
   * interrupts the user and needs a response before they can continue, such as
   * confirming a destructive action. An alert dialog does not close when the
   * overlay is clicked unless closeOnOverlayClick is set; Escape still closes it.
   * @default "dialog"
   */
  role?: DialogRole;
}

const DialogInner = ({
  children,
  open: controlledOpen,
  onOpenChange,
  defaultOpen = false,
  role = "dialog",
  // 応答が必須のダイアログは、外側を押しただけで消えてはいけない（答えずに先へ進める）。
  // 明示した値はそのまま通す。
  closeOnOverlayClick = role !== "alertdialog",
}: DialogProps) => {
  const [uncontrolledOpen, setUncontrolledOpen] = useState(defaultOpen);
  const isControlled = controlledOpen !== undefined;
  const open = isControlled ? controlledOpen : uncontrolledOpen;

  const handleOpenChange = (newOpen: boolean) => {
    if (!isControlled) {
      setUncontrolledOpen(newOpen);
    }
    onOpenChange?.(newOpen);
  };

  const generatedId = useId();
  const id = `wim-dialog-${generatedId}`;
  const titleId = `${id}-title`;
  const descriptionId = `${id}-description`;

  return (
    <DialogContext.Provider value={{ titleId, descriptionId, open, onOpenChange: handleOpenChange, closeOnOverlayClick, role }}>
      {children}
    </DialogContext.Provider>
  );
};

DialogInner.displayName = "Dialog";

// --- Dialog Trigger ---
export interface DialogTriggerProps extends React.ComponentPropsWithoutRef<"button"> {
  asChild?: boolean;
}

export const DialogTrigger = ({
  children,
  className,
  onClick,
  asChild = false,
  ...props
}: DialogTriggerProps) => {
  const { onOpenChange } = useDialog();

  const handleClick = (e: React.MouseEvent<HTMLButtonElement>) => {
    onClick?.(e);
    onOpenChange(true);
  };

  const Component = asChild ? Slot : "button";

  return (
    <Component
      type="button"
      // トリガーは意図的に無スタイル（中身は利用者が差し込む）。`Drawer` 側は
      // SCSS に空の `.trigger` を置いているが、空の規則は死んだ重さなので参照を外す（T58）。
      className={className}
      onClick={handleClick}
      {...props}
    >
      <Slottable>{children}</Slottable>
    </Component>
  );
};

DialogTrigger.displayName = "Dialog.Trigger";

// --- Dialog Close ---
export interface DialogCloseProps extends React.ComponentPropsWithoutRef<"button"> {
  asChild?: boolean;
}

export const DialogClose = ({
  children,
  className,
  onClick,
  asChild = false,
  ...props
}: DialogCloseProps) => {
  const { onOpenChange } = useDialog();

  const handleClick = (e: React.MouseEvent<HTMLButtonElement>) => {
    onClick?.(e);
    onOpenChange(false);
  };

  const Component = asChild ? Slot : "button";

  return (
    <Component
      type="button"
      // 同上（T58）。
      className={className}
      onClick={handleClick}
      {...props}
    >
      <Slottable>{children}</Slottable>
    </Component>
  );
};

DialogClose.displayName = "Dialog.Close";

// --- Dialog Content ---
// We make open and onOpenChange optional here because they are typically provided by Dialog context
export interface DialogContentProps extends Partial<React.ComponentPropsWithoutRef<typeof OverlayBase>> {
  asChild?: boolean;
}

export const DialogContent = ({
  children,
  className,
  asChild = false,
  open: propsOpen,
  onOpenChange: propsOnOpenChange,
  role: propsRole,
  ...props
}: DialogContentProps) => {
  const { open: contextOpen, onOpenChange: contextOnOpenChange, titleId, descriptionId, closeOnOverlayClick, role: contextRole } = useDialog();

  const open = propsOpen !== undefined ? propsOpen : contextOpen;
  const onOpenChange = propsOnOpenChange !== undefined ? propsOnOpenChange : contextOnOpenChange;

  const Component = asChild ? Slot : "div";

  return (
    <OverlayBase
      {...props}
      open={open}
      onOpenChange={onOpenChange}
      closeOnOverlayClick={closeOnOverlayClick}
      overlayClassName={styles.overlay}
      // ここへ直に渡した role も捨てない（型は受けるのに、これまで黙って "dialog" に上書きしていた）。
      role={propsRole ?? contextRole}
      // 利用者が渡した参照を、自分のタイトルと説明の id で上書きしない（T328）
      aria-labelledby={props["aria-labelledby"] ?? titleId}
      aria-describedby={[props["aria-describedby"], descriptionId].filter(Boolean).join(" ")}
    >
      <Component className={classNames("wim-dialog", styles.content, className)}>
        <Slottable>{children}</Slottable>
      </Component>
    </OverlayBase>
  );
};

DialogContent.displayName = "Dialog.Content";

// --- Dialog Sections ---
export const DialogHeader = ({
  children,
  className,
  ...props
}: React.ComponentPropsWithoutRef<"div">) => (
  <div className={classNames(styles.header, className)} data-testid="dialog-header" {...props}>
    {children}
  </div>
);

DialogHeader.displayName = "Dialog.Header";

export interface DialogFooterProps extends React.ComponentPropsWithoutRef<"div"> {
  /**
   * The layout of the footer.
   * - "row" (default): Buttons are side-by-side.
   * - "column": Buttons are stacked (standard mobile behavior).
   */
  layout?: "row" | "column";
}

export const DialogFooter = ({
  children,
  className,
  layout,
  ...props
}: DialogFooterProps) => (
  <div
    className={classNames(styles.footer, className)}
    data-layout={layout}
    data-testid="dialog-footer"
    {...props}
  >
    {children}
  </div>
);

DialogFooter.displayName = "Dialog.Footer";

export const DialogTitle = ({
  children,
  className,
  ...props
}: React.ComponentPropsWithoutRef<"h2">) => {
  const { titleId } = useDialog();
  return (
    <h2 id={titleId} className={classNames(styles.title, className)} data-testid="dialog-title" {...props}>
      {children}
    </h2>
  );
};

DialogTitle.displayName = "Dialog.Title";

export const DialogDescription = ({
  children,
  className,
  ...props
}: React.ComponentPropsWithoutRef<"p">) => {
  const { descriptionId } = useDialog();
  return (
    <p
      id={descriptionId}
      className={classNames(styles.description, className)}
      data-testid="dialog-description"
      {...props}
    >
      {children}
    </p>
  );
};

DialogDescription.displayName = "Dialog.Description";

export interface DialogComponent extends React.FC<DialogProps> {
  Trigger: typeof DialogTrigger;
  Content: typeof DialogContent;
  Close: typeof DialogClose;
  Header: typeof DialogHeader;
  Footer: typeof DialogFooter;
  Title: typeof DialogTitle;
  Description: typeof DialogDescription;
}

const DialogCompound: DialogComponent = (props) => <DialogInner {...props} />;
DialogCompound.displayName = "Dialog";
DialogCompound.Trigger = DialogTrigger;
DialogCompound.Content = DialogContent;
DialogCompound.Close = DialogClose;
DialogCompound.Header = DialogHeader;
DialogCompound.Footer = DialogFooter;
DialogCompound.Title = DialogTitle;
DialogCompound.Description = DialogDescription;

export { DialogCompound as Dialog };
export default DialogCompound;
