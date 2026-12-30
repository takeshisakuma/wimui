import React, {
  createContext,
  useContext,
  useState,
  useEffect,
  useCallback,
  useRef,
  ReactNode,
} from "react";
import { useWimTranslation } from "@/i18n/useWimTranslation";
import { componentsNs } from "@/i18n/generated/components";
import classNames from "classnames";
import { Portal } from "../../overlay/Portal/Portal";
import { Transition } from "../../layout/Transition/Transition";
import { Icon } from "../../media/Icon/Icon";
import { FocusTrap } from "../../overlay/FocusTrap/FocusTrap";
import { BaseListItem } from "../../_internal/BaseListItem";
import { useEscapeLayer } from "../../_internal/escapeStack";
import { isComposingKey } from "../../_internal/composingKey";
import styles from "./command-palette.module.scss";
import { SearchIcon } from "@/icon";

// --- Context ---
type CommandPaletteContextType = {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  search: string;
  setSearch: (search: string) => void;
  activeIndex: number;
  setActiveIndex: React.Dispatch<React.SetStateAction<number>>;
  registerItem: () => number;
  unregisterItem: () => void;
  isKeyboardNavigating: boolean;
  setIsKeyboardNavigating: (is: boolean) => void;
};

const CommandPaletteContext = createContext<
  CommandPaletteContextType | undefined
>(undefined);

const useCommandPalette = () => {
  const context = useContext(CommandPaletteContext);
  if (!context) {
    throw new Error(
      "CommandPalette sub-components must be used within a CommandPalette",
    );
  }
  return context;
};

// --- CommandPalette Root (Provider) ---
export interface CommandPaletteProps {
  /**
   * Palette parts (CommandPaletteTrigger, CommandPaletteContent, etc.).
   */
  children: ReactNode;
  /**
   * Controlled open state. Use together with onOpenChange.
   */
  open?: boolean;
  /**
   * Called with the next state when the palette is opened or closed.
   */
  onOpenChange?: (open: boolean) => void;
}

export const CommandPalette = ({
  children,
  open: controlledOpen,
  onOpenChange,
}: CommandPaletteProps) => {
  const [uncontrolledOpen, setUncontrolledOpen] = useState(false);
  const [search, setSearch] = useState("");
  const [activeIndex, setActiveIndex] = useState(0);
  const [isKeyboardNavigating, setIsKeyboardNavigating] = useState(false);
  const itemCountRef = useRef(0);

  const isControlled = controlledOpen !== undefined;
  const open = isControlled ? controlledOpen : uncontrolledOpen;

  const handleOpenChange = useCallback(
    (newOpen: boolean) => {
      if (!isControlled) {
        setUncontrolledOpen(newOpen);
      }
      onOpenChange?.(newOpen);
      if (!newOpen) {
        setSearch("");
        setActiveIndex(0);
      }
    },
    [isControlled, onOpenChange],
  );

  const registerItem = useCallback(() => {
    const index = itemCountRef.current;
    itemCountRef.current += 1;
    return index;
  }, []);

  const unregisterItem = useCallback(() => {
    itemCountRef.current -= 1;
  }, []);

  // Reset item count on each render to handle dynamic lists
  // eslint-disable-next-line react-hooks/refs
  itemCountRef.current = 0;

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === "k") {
        e.preventDefault();
        setIsKeyboardNavigating(true);
        handleOpenChange(!open);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [open, handleOpenChange]);

  // 重なった面のうち、一番上だけが Escape を受ける
  useEscapeLayer(open, () => handleOpenChange(false));

  const contextValue = React.useMemo(
    () => ({
      open,
      onOpenChange: handleOpenChange,
      search,
      setSearch,
      activeIndex,
      setActiveIndex,
      registerItem,
      unregisterItem,
      isKeyboardNavigating,
      setIsKeyboardNavigating,
    }),
    [open, handleOpenChange, search, activeIndex, registerItem, unregisterItem, isKeyboardNavigating],
  );

  return (
    <CommandPaletteContext.Provider value={contextValue}>
      {children}
    </CommandPaletteContext.Provider>
  );
};

// --- CommandPalette Trigger ---
export interface CommandPaletteTriggerProps {
  children: ReactNode;
  asChild?: boolean;
  className?: string;
}

export const CommandPaletteTrigger = ({
  children,
  asChild,
  className,
}: CommandPaletteTriggerProps) => {
  const { onOpenChange, setIsKeyboardNavigating } = useCommandPalette();

  const handleClick = (e: React.MouseEvent) => {
    // e.detail is 0 when triggered via keyboard (Enter/Space)
    setIsKeyboardNavigating(e.detail === 0);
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
          handleClick(e);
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
      className={classNames(styles.trigger, className)}
      onClick={handleClick}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") {
          setIsKeyboardNavigating(true);
        }
      }}
    >
      {children}
    </button>
  );
};

// --- CommandPalette Content (Modal) ---
export interface CommandPaletteContentProps {
  children: ReactNode;
  className?: string;
  /**
   * Accessible name for the dialog. Defaults to the built-in translation —
   * `role="dialog"` without a name is an axe `aria-dialog-name` violation
   * (serious), and the palette has no heading to borrow one from.
   */
  "aria-label"?: string;
  /** ID of the element that labels the dialog. Takes precedence over `aria-label` and the built-in name. */
  "aria-labelledby"?: string;
  /** ID of the element that describes the dialog. */
  "aria-describedby"?: string;
}

export const CommandPaletteContent = ({
  children,
  className,
  "aria-label": ariaLabel,
  // 参照で付ける名前と説明も受ける（T340 / T341 の測り残し）。以前は型にも口が無く、渡しても捨てていた。
  "aria-labelledby": ariaLabelledBy,
  "aria-describedby": ariaDescribedBy,
}: CommandPaletteContentProps) => {
  const { t } = useWimTranslation(componentsNs);
  const { open, onOpenChange, activeIndex, setActiveIndex, isKeyboardNavigating, setIsKeyboardNavigating } = useCommandPalette();
    const mousePosRef = useRef<{ x: number; y: number } | null>(null);

    const handleMouseMove = (e: React.MouseEvent) => {
      if (!mousePosRef.current) {
        mousePosRef.current = { x: e.clientX, y: e.clientY };
        return;
      }

      // Avoid accidental reset if the mouse hasn't really moved (prevent noise/auto-events)
      const dist = Math.sqrt(
        Math.pow(e.clientX - mousePosRef.current.x, 2) +
          Math.pow(e.clientY - mousePosRef.current.y, 2),
      );
      if (dist > 10) {
        setIsKeyboardNavigating(false);
      }
      mousePosRef.current = { x: e.clientX, y: e.clientY };
    };

    return (
      <Portal>
        <Transition
          show={open}
          preset="fade"
        >
          <div
            role="presentation"
            className={styles.overlay}
            onClick={(e) => {
              if (e.target === e.currentTarget) {
                onOpenChange(false);
              }
            }}
          >
            <Transition
              show={open}
              preset="scale"
            >
              <FocusTrap active={open}>
                {/* role="dialog" legitimately receives keyboard/mouse handlers for focus trapping
                  and click-stop-propagation; jsx-a11y incorrectly treats dialog as non-interactive. */}
              {/* eslint-disable-next-line jsx-a11y/no-noninteractive-element-interactions */}
                <div
                  role="dialog"
                  aria-modal="true"
                  aria-label={ariaLabelledBy ? undefined : (ariaLabel ?? t("command_palette.label"))}
                  aria-labelledby={ariaLabelledBy}
                  aria-describedby={ariaDescribedBy}
                  className={classNames("wim-command-palette", styles.content, className)}
                  onClick={(e) => e.stopPropagation()}
                  onMouseMove={handleMouseMove}
                  data-keyboard-nav={isKeyboardNavigating}
                  onKeyDown={(e) => {
                    if (isComposingKey(e)) return;
                    setIsKeyboardNavigating(true);
                    
                    // Query items in the DOM to get the most accurate count
                    const items = e.currentTarget.querySelectorAll(`.${styles.item}:not([aria-disabled="true"])`);

                    const itemCount = items.length;
                    
                    if (itemCount === 0) return;

                    if (e.key === "ArrowDown") {
                      e.preventDefault();
                      setActiveIndex((prev) => (prev + 1) % itemCount);
                    } else if (e.key === "ArrowUp") {
                      e.preventDefault();
                      setActiveIndex(
                        (prev) => (prev - 1 + itemCount) % itemCount,
                      );
                    } else if (e.key === "Home") {
                      e.preventDefault();
                      setActiveIndex(0);
                    } else if (e.key === "End") {
                      e.preventDefault();
                      setActiveIndex(itemCount - 1);
                    } else if (e.key === "Enter") {
                      e.preventDefault();
                      const activeElement = document.getElementById(`wim-command-palette-item-${activeIndex}`) as HTMLElement;
                      activeElement?.click();
                    }
                  }}
                >
                  {children}
                </div>
              </FocusTrap>
            </Transition>
          </div>
        </Transition>
      </Portal>
    );
  };

// --- Input ---
export interface CommandPaletteInputProps {
  placeholder?: string;
  value?: string;
  onChange?: (value: string) => void;
  rightSection?: ReactNode;
}

export const CommandPaletteInput = ({
  placeholder,
  value,
  onChange,
  rightSection,
}: CommandPaletteInputProps) => {
  const { search, setSearch, setActiveIndex, activeIndex } =
    useCommandPalette();
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    inputRef.current?.focus();
  }, []);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = e.target.value;
    setSearch(val);
    setActiveIndex(0); // Reset selection on search
    onChange?.(val);
  };

  return (
    <div className={styles.inputWrapper}>
      <Icon component={SearchIcon} size="sm" />
      <input
        ref={inputRef}
        className={styles.input}
        placeholder={placeholder}
        value={value ?? search}
        onChange={handleChange}
        role="combobox"
        aria-autocomplete="list"
        aria-expanded={true}
        aria-controls="wim-command-palette-listbox"
        aria-activedescendant={`wim-command-palette-item-${activeIndex}`}
      />
      {rightSection && (
        <div className={styles.inputRight}>
          {rightSection}
        </div>
      )}
    </div>
  );
};

// --- List ---
export const CommandPaletteList = ({
  children,
  "aria-label": ariaLabelAttr,
  "aria-labelledby": ariaLabelledBy,
}: {
  children: ReactNode;
  /** Accessible name for the list of results. Defaults to the built-in command palette label. */
  "aria-label"?: string;
  /** ID of the element that labels the list of results. Takes precedence over `aria-label`. */
  "aria-labelledby"?: string;
}) => {
  // listbox は名前が要るロール。以前は名前なしで出ていた（T341）。何も渡さなければ、パレットと同じ
  // 内蔵の名前を付ける。
  const { t } = useWimTranslation(componentsNs);
  return (
    <div
      className={styles.list}
      role="listbox"
      id="wim-command-palette-listbox"
      aria-label={ariaLabelledBy ? undefined : (ariaLabelAttr ?? t("command_palette.label"))}
      aria-labelledby={ariaLabelledBy}
    >
      {children}
    </div>
  );
};

// --- Group ---
export const CommandPaletteGroup = ({
  children,
  heading,
}: {
  children: ReactNode;
  heading?: string;
}) => {
  // 見出しに見えるが素の `div` で、**グループそのものが無かった**ので、支援技術からは
  // 区切りが分からず候補が一続きに読まれていた（T211）。
  // **見出しにはしない** ── ここは `role="listbox"` の中で、ARIA 的に正しいのは
  // `listbox > group > option`。同じ形が `Menu` の `MenuItemGroup` に既にある。
  // タイトルは `aria-hidden` にして二重読みを防ぐ。名前は元の文字から `aria-label` で付ける。以前は `aria-labelledby` で見出しを指していたが、見出しは
  // `text-transform: uppercase` なので、Chrome は大文字に変えた文字（「EDIT ACTIONS」）を名前として渡していた（2026-10-31 に実測）。
  return (
    <div
      className={styles.group}
      role="group"
      aria-label={heading || undefined}
    >
      {heading && (
        <div className={styles.groupHeading} aria-hidden="true">
          {heading}
        </div>
      )}
      {children}
    </div>
  );
};

// --- Item ---
export interface CommandPaletteItemProps {
  children: ReactNode;
  onSelect?: () => void;
  icon?: ReactNode;
  shortcut?: string[];
  disabled?: boolean;
}

export const CommandPaletteItem = ({
  children,
  onSelect,
  icon,
  shortcut,
  disabled,
}: CommandPaletteItemProps) => {
  const { activeIndex, setActiveIndex, registerItem, onOpenChange } =
    useCommandPalette();
  const [index] = useState(() => registerItem());

  const isActive = activeIndex === index;

  useEffect(() => {
    if (isActive && !disabled) {
      // Ensure active item is scrolled into view
      const element = document.getElementById(`wim-command-palette-item-${index}`);
      element?.scrollIntoView({ block: "nearest" });
    }
  }, [isActive, disabled, index]);

  return (
    <BaseListItem
      role="option"
      id={`wim-command-palette-item-${index}`}
      aria-selected={isActive}
      className={styles.item}
      active={isActive}
      disabled={disabled}
      icon={icon}
      rightSection={
        shortcut && (
          <div className={styles.shortcut}>
            {shortcut.map((s) => (
              <kbd key={s} className={styles.kbd}>
                {s}
              </kbd>
            ))}
          </div>
        )

      }
      onMouseEnter={() => !disabled && setActiveIndex(index)}
      onClick={() => {
        if (!disabled) {
          onSelect?.();
          onOpenChange(false);
        }
      }}
    >
      {children}
    </BaseListItem>
  );
};

// --- Empty ---
export const CommandPaletteEmpty = ({
  children,
}: {
  children?: ReactNode;
}) => {
  const { t } = useWimTranslation(componentsNs);
  const resolvedChildren = children ?? t("command_palette.no_results");
  const { open, search } = useCommandPalette();
  const [isEmpty, setIsEmpty] = useState(false);

  useEffect(() => {
    if (open) {
      // Small delay to allow items to register/render
      const timer = setTimeout(() => {
        const items = document.querySelectorAll(`.${styles.item}`);
        setIsEmpty(items.length === 0);
      }, 0);
      return () => clearTimeout(timer);
    }
  }, [open, search]);

  if (!open || !isEmpty) return null;
  return <div className={styles.empty}>{resolvedChildren}</div>;
};

// --- Footer ---
export const CommandPaletteFooter = ({ children }: { children: ReactNode }) => {
  return <div className={styles.footer}>{children}</div>;
};
