import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useId,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from "react";
import classNames from "classnames";
import { Slot, Slottable } from "@radix-ui/react-slot";
import { BaseListItem, type BaseListItemProps } from "../../_internal/BaseListItem";
import { Transition } from "../../layout/Transition/Transition";
import { useInlineFloating } from "../../_internal/useInlineFloating";
import { observeMove } from "../../_internal/observeMove";
import { InlinePortal } from "../../_internal/InlinePortal";
import { composeEventHandlers } from "../../_internal/composeEventHandlers";
import { useEscapeLayer } from "../../_internal/escapeStack";
import { findTypeaheadIndex, isTypeaheadKey, useTypeahead } from "../../_internal/typeahead";
import localStyles from "./menubar.module.scss";

type MenubarContextValue = {
  openMenuId: string | null;
  setOpenMenuId: (id: string | null) => void;
  registerTrigger: (id: string, el: HTMLElement | null) => void;
  getTriggerIds: () => string[];
  focusTrigger: (id: string) => void;
  /** 各メニューの面を置く body の影の箱（T432）。外側の押下の判定で内側に数える。 */
  registerPortal: (el: HTMLElement | null, prev: HTMLElement | null) => void;
};

const MenubarContext = createContext<MenubarContextValue | null>(null);

type MenubarMenuContextValue = {
  menuId: string;
  triggerId: string;
  contentId: string;
  /** 利用者が引き金・面に渡した id を、対応の相手へ伝える（T346）。 */
  setTriggerIdOverride: (id: string | undefined) => void;
  setContentIdOverride: (id: string | undefined) => void;
  isOpen: boolean;
  open: () => void;
  close: () => void;
  toggle: () => void;
  /** このメニューの箱（Menubar.Menu の要素）。面の位置の基準（面は body の影の箱にあるので、親からは辿れない）。 */
  menuEl: HTMLDivElement | null;
};

const MenubarMenuContext = createContext<MenubarMenuContextValue | null>(null);

const useMenubar = () => {
  const ctx = useContext(MenubarContext);
  if (!ctx) throw new Error("Menubar compound parts must be used within <Menubar>");
  return ctx;
};

const useMenubarMenu = () => {
  const ctx = useContext(MenubarMenuContext);
  if (!ctx) throw new Error("Menubar.Trigger/Content/Item must be used within <Menubar.Menu>");
  return ctx;
};

export type MenubarProps = React.ComponentPropsWithoutRef<"div"> & {
  /**
   * If true, the component will be rendered as its child, merging its props onto that child.
   */
  asChild?: boolean;
};

/**
 * Menubar is a desktop-style application menu strip (`role="menubar"`) with
 * floating submenu panels. Open at most one top-level menu at a time; hovering
 * another trigger while a menu is open switches menus (classic menubar UX).
 *
 * Composition Contract:
 * - Managed by: App consumption
 * - Scroll lock: No (floating panels only; no OverlayBase / FocusTrap)
 * - Portal: No — panels position absolutely under each Menu (like Dropdown)
 * - Items: reuse BaseListItem via Menubar.Item
 */
const MenubarRoot = React.forwardRef<HTMLDivElement, MenubarProps>(
  ({ asChild = false, className, children, onKeyDown, ...props }, ref) => {
    const [openMenuId, setOpenMenuId] = useState<string | null>(null);
    const triggersRef = useRef<Map<string, HTMLElement>>(new Map());
    const rootRef = useRef<HTMLDivElement | null>(null);
    const portalsRef = useRef<Set<HTMLElement>>(new Set());
    const registerPortal = useCallback((el: HTMLElement | null, prev: HTMLElement | null) => {
      if (prev) portalsRef.current.delete(prev);
      if (el) portalsRef.current.add(el);
    }, []);

    const setRefs = useCallback(
      (node: HTMLDivElement | null) => {
        rootRef.current = node;
        if (typeof ref === "function") ref(node);
        else if (ref) ref.current = node;
      },
      [ref],
    );

    const registerTrigger = useCallback((id: string, el: HTMLElement | null) => {
      if (el) triggersRef.current.set(id, el);
      else triggersRef.current.delete(id);
    }, []);

    // 並びは DOM の順（登録の順だと、途中に足したメニューが最後になる）。無効のメニューへは移らない
    const getTriggerIds = useCallback(
      () =>
        Array.from(triggersRef.current)
          .filter(([, el]) => !(el as HTMLButtonElement).disabled)
          .sort(([, a], [, b]) => (a.compareDocumentPosition(b) & Node.DOCUMENT_POSITION_FOLLOWING ? -1 : 1))
          .map(([id]) => id),
      [],
    );

    const focusTrigger = useCallback((id: string) => {
      triggersRef.current.get(id)?.focus();
    }, []);

    useEffect(() => {
      if (!openMenuId) return;
      const handlePointerDown = (event: MouseEvent) => {
        const target = event.target as Node;
        // 面は body の影の箱にある（T432）。どのメニューの影の箱も内側に数える
        const inPortal = Array.from(portalsRef.current).some((el) => el.contains(target));
        if (rootRef.current && !rootRef.current.contains(target) && !inPortal) {
          setOpenMenuId(null);
        }
      };
      document.addEventListener("mousedown", handlePointerDown);
      return () => document.removeEventListener("mousedown", handlePointerDown);
    }, [openMenuId]);

    useEscapeLayer(openMenuId !== null, () => {
      setOpenMenuId(null);
      if (openMenuId) focusTrigger(openMenuId);
    });

    const handleKeyDown = (event: React.KeyboardEvent<HTMLDivElement>) => {
      onKeyDown?.(event);
      if (event.defaultPrevented) return;

      const ids = getTriggerIds();
      if (ids.length === 0) return;

      const activeId =
        openMenuId ??
        ids.find((id) => triggersRef.current.get(id) === document.activeElement) ??
        null;
      if (!activeId) return;

      const index = ids.indexOf(activeId);
      if (index < 0) return;

      if (event.key === "ArrowRight") {
        event.preventDefault();
        const next = ids[(index + 1) % ids.length];
        if (openMenuId) setOpenMenuId(next);
        focusTrigger(next);
      } else if (event.key === "ArrowLeft") {
        event.preventDefault();
        const prev = ids[(index - 1 + ids.length) % ids.length];
        if (openMenuId) setOpenMenuId(prev);
        focusTrigger(prev);
      } else if (event.key === "Home") {
        event.preventDefault();
        const first = ids[0];
        if (openMenuId) setOpenMenuId(first);
        focusTrigger(first);
      } else if (event.key === "End") {
        event.preventDefault();
        const last = ids[ids.length - 1];
        if (openMenuId) setOpenMenuId(last);
        focusTrigger(last);
      }
    };

    const value = useMemo(
      () => ({
        openMenuId,
        setOpenMenuId,
        registerTrigger,
        getTriggerIds,
        focusTrigger,
        registerPortal,
      }),
      [openMenuId, registerTrigger, getTriggerIds, focusTrigger, registerPortal],
    );

    const Root = asChild ? Slot : "div";

    return (
      <MenubarContext.Provider value={value}>
        <Root
          ref={setRefs}
          role="menubar"
          className={classNames("wim-menubar", localStyles.root, className)}
          onKeyDown={handleKeyDown}
          {...props}
        >
          <Slottable>{children}</Slottable>
        </Root>
      </MenubarContext.Provider>
    );
  },
);

MenubarRoot.displayName = "Menubar";

export type MenubarMenuProps = React.ComponentPropsWithoutRef<"div"> & {
  /**
   * Stable id for this top-level menu. Used for open-state coordination.
   */
  value: string;
  /**
   * Disables the top-level trigger and prevents opening.
   */
  disabled?: boolean;
};

const MenubarMenu = React.forwardRef<HTMLDivElement, MenubarMenuProps>(
  ({ value, disabled = false, className, children, ...props }, ref) => {
    const { openMenuId, setOpenMenuId, focusTrigger } = useMenubar();
    const reactId = useId();
    // 利用者が引き金・面に id を渡したら、内部の id の代わりにそれを使う（T346）。以前は、渡した id を
    // 黙って内部の値で上書きしていた。対応（aria-controls / aria-labelledby）も、同じ値で張る。
    const [triggerIdOverride, setTriggerIdOverride] = useState<string | undefined>(undefined);
    const [contentIdOverride, setContentIdOverride] = useState<string | undefined>(undefined);
    // id の参照（aria-controls など）は空白で区切る。値に空白があると参照が切れる
    const idValue = value.replace(/\s/g, "%20");
    const triggerId = triggerIdOverride ?? `wim-menubar-trigger-${idValue}-${reactId}`;
    const contentId = contentIdOverride ?? `wim-menubar-content-${idValue}-${reactId}`;
    const isOpen = openMenuId === value;
    const [menuEl, setMenuEl] = useState<HTMLDivElement | null>(null);
    const setMenuRef = useCallback(
      (node: HTMLDivElement | null) => {
        setMenuEl(node);
        if (typeof ref === "function") ref(node);
        else if (ref) ref.current = node;
      },
      [ref],
    );

    const open = () => {
      if (!disabled) setOpenMenuId(value);
    };
    // 項目を選んだとき・Tab のときに呼ぶ。メニューの中にフォーカスがあるまま閉じると、面ごと消えて
    // フォーカスが body へ落ちる（T307。Escape のときだけ引き金へ戻していた）。先に引き金へ戻す。
    const close = () => {
      focusTrigger(value);
      setOpenMenuId(null);
    };
    const toggle = () => {
      if (disabled) return;
      setOpenMenuId(isOpen ? null : value);
    };

    const menuValue = useMemo(
      () => ({
        menuId: value,
        triggerId,
        contentId,
        setTriggerIdOverride,
        setContentIdOverride,
        isOpen,
        open,
        close,
        toggle,
        menuEl,
      }),
      // open/close/toggle close over latest isOpen/disabled
      // eslint-disable-next-line react-hooks/exhaustive-deps
      [value, triggerId, contentId, isOpen, disabled, menuEl],
    );

    return (
      <MenubarMenuContext.Provider value={menuValue}>
        <div
          ref={setMenuRef}
          role="none"
          data-disabled={disabled || undefined}
          className={classNames(localStyles.menu, className)}
          {...props}
        >
          {children}
        </div>
      </MenubarMenuContext.Provider>
    );
  },
);

MenubarMenu.displayName = "Menubar.Menu";

export type MenubarTriggerProps = React.ComponentPropsWithoutRef<"button"> & {
  asChild?: boolean;
};

const MenubarTrigger = React.forwardRef<HTMLButtonElement, MenubarTriggerProps>(
  ({ asChild = false, className, children, onKeyDown, onMouseEnter, id: idProp, ...props }, ref) => {
    const { openMenuId, registerTrigger } = useMenubar();
    const { triggerId, contentId, isOpen, open, toggle, menuId, setTriggerIdOverride } = useMenubarMenu();

    useEffect(() => {
      setTriggerIdOverride(idProp);
      return () => setTriggerIdOverride(undefined);
    }, [idProp, setTriggerIdOverride]);
    const disabled = Boolean(props.disabled);

    const setRefs = useCallback(
      (node: HTMLButtonElement | null) => {
        registerTrigger(menuId, node);
        if (typeof ref === "function") ref(node);
        else if (ref) ref.current = node;
      },
      [registerTrigger, menuId, ref],
    );

    const handleKeyDown = (event: React.KeyboardEvent<HTMLButtonElement>) => {
      onKeyDown?.(event);
      if (event.defaultPrevented || disabled) return;
      if (event.key === "ArrowDown" || event.key === "Enter" || event.key === " ") {
        event.preventDefault();
        open();
      }
    };

    const handleMouseEnter = (event: React.MouseEvent<HTMLButtonElement>) => {
      onMouseEnter?.(event);
      if (openMenuId && !disabled) open();
    };

    const Component = asChild ? Slot : "button";

    return (
      <Component
        {...props}
        ref={setRefs}
        type={asChild ? undefined : "button"}
        id={idProp ?? triggerId}
        role="menuitem"
        aria-haspopup="menu"
        aria-expanded={isOpen}
        aria-controls={isOpen ? contentId : undefined}
        disabled={disabled}
        className={classNames(localStyles.trigger, isOpen && localStyles.triggerOpen, className)}
        onClick={composeEventHandlers(props.onClick, toggle)}
        onKeyDown={handleKeyDown}
        onMouseEnter={handleMouseEnter}
      >
        <Slottable>{children}</Slottable>
      </Component>
    );
  },
);

MenubarTrigger.displayName = "Menubar.Trigger";

export type MenubarContentProps = React.ComponentPropsWithoutRef<"div"> & {
  /**
   * Horizontal alignment of the floating panel relative to the trigger.
   * @default "start"
   */
  align?: "start" | "end";
};

const MenubarContent = React.forwardRef<HTMLDivElement, MenubarContentProps>(
  ({ align = "start", className, children, id: idProp, "aria-labelledby": ariaLabelledBy, ...props }, ref) => {
    const { contentId, triggerId, isOpen, close, setContentIdOverride, menuEl } = useMenubarMenu();
    const { registerPortal } = useMenubar();

    useEffect(() => {
      setContentIdOverride(idProp);
      return () => setContentIdOverride(undefined);
    }, [idProp, setContentIdOverride]);
    const [focusedIndex, setFocusedIndex] = useState(-1);
    const [wasOpen, setWasOpen] = useState(isOpen);
    const contentRef = useRef<HTMLDivElement | null>(null);

    if (isOpen !== wasOpen) {
      setWasOpen(isOpen);
      setFocusedIndex(isOpen ? 0 : -1);
    }

    // 下に余地が無ければ上へ開き、画面の端からはみ出す分は内側へ寄せる（T342）。位置の基準は、
    // この面を包む Menubar.Menu。面は body の影の箱にあるので（T432）、面の親ではなく context から受ける。
    const { setReference, setFloating, setAnchor, floatingProps } = useInlineFloating({ open: isOpen, watchMove: observeMove });
    useEffect(() => {
      setReference(menuEl);
    }, [menuEl, setReference]);
    const anchorElRef = useRef<HTMLElement | null>(null);
    const setAnchorRef = useCallback(
      (node: HTMLDivElement | null) => {
        registerPortal(node, anchorElRef.current);
        anchorElRef.current = node;
        setAnchor(node);
      },
      [registerPortal, setAnchor],
    );

    const setRefs = useCallback(
      (node: HTMLDivElement | null) => {
        contentRef.current = node;
        setFloating(node);
        if (typeof ref === "function") ref(node);
        else if (ref) ref.current = node;
      },
      [ref, setFloating],
    );

    useEffect(() => {
      if (!isOpen || focusedIndex < 0) return;
      const items = Array.from(
        contentRef.current?.querySelectorAll<HTMLElement>(
          '[role="menuitem"]:not([aria-disabled="true"])',
        ) ?? [],
      );
      items[focusedIndex]?.focus();
    }, [focusedIndex, isOpen]);

    const typeahead = useTypeahead();

    const handleKeyDown = (event: React.KeyboardEvent<HTMLDivElement>) => {
      // 無効の項目は、並びから最初に外す（矢印キーでも先頭一致でも止まらない）
      const items = Array.from(
        contentRef.current?.querySelectorAll<HTMLElement>(
          '[role="menuitem"]:not([aria-disabled="true"])',
        ) ?? [],
      );
      if (items.length === 0) return;

      // 文字を打つと、文字の先頭が一致する項目へ移る（T370）
      if (isTypeaheadKey(event, typeahead.typing())) {
        const next = findTypeaheadIndex({
          query: typeahead.push(event.key),
          current: focusedIndex,
          count: items.length,
          getText: (i) => items[i].textContent ?? "",
        });
        if (next >= 0) {
          event.preventDefault();
          setFocusedIndex(next);
        }
        return;
      }

      switch (event.key) {
        case "ArrowDown":
          event.preventDefault();
          setFocusedIndex((prev) => (prev < items.length - 1 ? prev + 1 : 0));
          break;
        case "ArrowUp":
          event.preventDefault();
          setFocusedIndex((prev) => (prev > 0 ? prev - 1 : items.length - 1));
          break;
        case "Home":
          event.preventDefault();
          setFocusedIndex(0);
          break;
        case "End":
          event.preventDefault();
          setFocusedIndex(items.length - 1);
          break;
        case "Tab":
          // 以前は分岐が無く、メニューが開いたまま、フォーカスだけ隣の項目へ移っていた（T302 / T307）。
          // 閉じて、既定の動作に任せる（close がフォーカスを引き金へ戻すので、引き金の次へ進む）。
          close();
          break;
        default:
          break;
      }
    };

    return (
      // 面は body へ出す（T432）。開閉のアニメーションは面自身の Transition が持つので、影の箱は置いたままにする
      <InlinePortal open={isOpen} persistent anchorRef={setAnchorRef}>
      <Transition
        {...props}
        ref={setRefs}
        show={isOpen}
        preset="fade"
        id={idProp ?? contentId}
        role="menu"
        // 渡した名前の参照を優先する。無ければ、引き金が名前になる（これまでどおり）。
        aria-labelledby={ariaLabelledBy ?? triggerId}
        className={classNames(
          localStyles.content,
          align === "end" ? localStyles.alignEnd : localStyles.alignStart,
          className,
        )}
        onKeyDown={(event) => composeEventHandlers(props.onKeyDown, handleKeyDown)(event)}
        data-side={floatingProps["data-side"]}
        style={{ ...props.style, ...floatingProps.style }}
      >
        {children}
      </Transition>
      </InlinePortal>
    );
  },
);

MenubarContent.displayName = "Menubar.Content";

export type MenubarItemProps = BaseListItemProps & {
  children: ReactNode;
  onSelect?: () => void;
};

const MenubarItem = React.forwardRef<HTMLDivElement, MenubarItemProps>(
  ({ children, onSelect, onClick, disabled = false, className, ...props }, ref) => {
    const { close } = useMenubarMenu();

    const handleActivate = (event: React.SyntheticEvent) => {
      if (disabled) return;
      event.stopPropagation();
      onSelect?.();
      onClick?.(event as React.MouseEvent<HTMLDivElement>);
      close();
    };

    return (
      <BaseListItem
        {...props}
        ref={ref}
        className={classNames(localStyles.item, className)}
        disabled={disabled}
        role="menuitem"
        tabIndex={-1}
        onClick={handleActivate}
        onKeyDown={composeEventHandlers(props.onKeyDown, (event: React.KeyboardEvent<HTMLDivElement>) => {
          if (!disabled && (event.key === "Enter" || event.key === " ")) {
            event.preventDefault();
            handleActivate(event);
          }
        })}
      >
        {children}
      </BaseListItem>
    );
  },
);

MenubarItem.displayName = "Menubar.Item";

export type MenubarSeparatorProps = React.ComponentPropsWithoutRef<"div">;

const MenubarSeparator = React.forwardRef<HTMLDivElement, MenubarSeparatorProps>(
  ({ className, ...props }, ref) => (
    <div
      ref={ref}
      role="separator"
      className={classNames(localStyles.separator, className)}
      {...props}
    />
  ),
);

MenubarSeparator.displayName = "Menubar.Separator";

export interface MenubarComponent
  extends React.ForwardRefExoticComponent<
    MenubarProps & React.RefAttributes<HTMLDivElement>
  > {
  Menu: typeof MenubarMenu;
  Trigger: typeof MenubarTrigger;
  Content: typeof MenubarContent;
  Item: typeof MenubarItem;
  Separator: typeof MenubarSeparator;
}

export const Menubar = MenubarRoot as MenubarComponent;
Menubar.Menu = MenubarMenu;
Menubar.Trigger = MenubarTrigger;
Menubar.Content = MenubarContent;
Menubar.Item = MenubarItem;
Menubar.Separator = MenubarSeparator;

export default Menubar;
