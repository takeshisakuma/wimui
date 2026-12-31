import React, { useState, useRef, useEffect, useCallback, ReactNode, useId, forwardRef } from "react";
import classNames from "classnames";
import { Slot, Slottable } from "@radix-ui/react-slot";
import { useFloating, autoUpdate, offset, flip, shift, FloatingPortal } from "@floating-ui/react";
import { BaseListItem, type BaseListItemProps } from "../../_internal/BaseListItem";
import { mergeRefs } from "../../_internal/mergeRefs";
import { findTypeaheadIndex, isTypeaheadKey, useTypeahead } from "../../_internal/typeahead";
import { Transition } from "../../layout/Transition/Transition";
import { composeEventHandlers } from "../../_internal/composeEventHandlers";
import { useEscapeLayer } from "../../_internal/escapeStack";
import { useCloseWhenReferenceGone } from "../../_internal/useCloseWhenReferenceGone";
import styles from "./dropdown.module.scss";

// Context to share state between components
const DropdownContext = React.createContext<{
  isOpen: boolean;
  toggle: () => void;
  close: () => void;
  menuId: string;
  triggerId: string;
  /** 利用者が引き金・メニューに渡した id を、対応の相手へ伝える（T346）。 */
  setTriggerIdOverride: (id: string | undefined) => void;
  setMenuIdOverride: (id: string | undefined) => void;
  onItemFocus: (item: HTMLElement) => void;
  containerRef: React.RefObject<HTMLDivElement | null>;
  setReference: (node: HTMLElement | null) => void;
  setFloating: (node: HTMLElement | null) => void;
  floatingStyles: React.CSSProperties;
  floatingRef: React.RefObject<HTMLElement | null>;
  setAlign: (align: "left" | "right") => void;
}>({
  isOpen: false,
  toggle: () => { },
  close: () => { },
  menuId: "",
  triggerId: "",
  setTriggerIdOverride: () => { },
  setMenuIdOverride: () => { },
  onItemFocus: () => { },
  containerRef: { current: null },
  setReference: () => { },
  setFloating: () => { },
  floatingStyles: {},
  floatingRef: { current: null },
  setAlign: () => { },
});

export interface DropdownProps extends React.ComponentPropsWithoutRef<"div"> {
  /**
   * Dropdown parts (Dropdown.Trigger and Dropdown.Menu).
   */
  children: ReactNode;
  /**
   * If true, the dropdown will be rendered as its child, merging its props onto that child.
   */
  asChild?: boolean;
  /**
   * Whether the menu starts open. Use it for a screenshot, a test, or a menu that should
   * already be showing. Ignored once `open` is provided.
   */
  defaultOpen?: boolean;
  /**
   * Controls the open state from the outside. Pass it together with `onOpenChange`.
   */
  open?: boolean;
  /**
   * Called with the next open state, both when the trigger is used and when the menu is
   * dismissed by an outside click or Escape.
   */
  onOpenChange?: (open: boolean) => void;
}

const DropdownInner = forwardRef<HTMLDivElement, DropdownProps>(
  (
    {
      children,
      className,
      asChild = false,
      defaultOpen = false,
      open: controlledOpen,
      onOpenChange,
      ...props
    },
    ref,
  ) => {
    // 開閉の契約は `Popover`（`useFloatingElement`）/ `HoverCard` に合わせる ──
    // `open` が来ていれば外が持ち主、来ていなければ自分で持つ。T264 まで内部状態しか
    // 無かったので、**メニューが開いた姿を VRT が一度も撮れていなかった**（撮れないものは
    // 壊れても差分にならない）し、使う側も行の操作から開くことができなかった。
    const [uncontrolledOpen, setUncontrolledOpen] = useState(defaultOpen);
    const isOpen = controlledOpen ?? uncontrolledOpen;
    // `close` は外側クリックと Escape の effect から呼ぶので、**識別子が毎描画で変わると
    // リスナーを張り直し続ける**。開閉が内部 state だけだったころは `setIsOpen` が
    // useState の setter（安定）だったため素の関数で済んでいた。
    const setIsOpen = useCallback(
      (nextOpen: boolean) => {
        if (controlledOpen === undefined) {
          setUncontrolledOpen(nextOpen);
        }
        onOpenChange?.(nextOpen);
      },
      [controlledOpen, onOpenChange],
    );
    const [focusedIndex, setFocusedIndex] = useState(-1);
    const containerRef = useRef<HTMLDivElement>(null);
    const [align, setAlign] = useState<"left" | "right">("left");

    // メニューはポータルで body 直下に出す。トリガーの近くに絶対配置していると、
    // スクロールコンテナ（DataGrid の overflow: auto）や overflow: hidden の内側に
    // 閉じ込められ、開いた瞬間にスクロール領域が伸びる・見えなくなる、が起きる。
    // Popover / Tooltip と同じ floating-ui の土台に揃える。
    const { refs, floatingStyles, elements } = useFloating({
      open: isOpen,
      placement: align === "right" ? "bottom-end" : "bottom-start",
      whileElementsMounted: autoUpdate,
      middleware: [offset(4), flip(), shift({ padding: 8 })],
    });

    // Combine refs
    const combinedRef = mergeRefs(containerRef, ref);

    const generatedId = useId();
    // 利用者が引き金・メニューに id を渡したら、内部の id の代わりにそれを使う（T346）。以前は、
    // 渡した id を黙って内部の値で上書きしていた。対応（aria-controls / aria-labelledby）も、同じ値で張る。
    const [triggerIdOverride, setTriggerIdOverride] = useState<string | undefined>(undefined);
    const [menuIdOverride, setMenuIdOverride] = useState<string | undefined>(undefined);
    const menuId = menuIdOverride ?? `wim-dropdown-menu-${generatedId}`;
    const triggerId = triggerIdOverride ?? `wim-dropdown-trigger-${generatedId}`;

    const toggle = () => {
      const nextOpen = !isOpen;
      setIsOpen(nextOpen);
      if (nextOpen) {
        setFocusedIndex(0);
      } else {
        setFocusedIndex(-1);
      }
    };
    const close = useCallback(() => {
      // メニューの中にフォーカスがあるまま閉じると、面ごと消えてフォーカスの置き場が無くなる（body へ落ちる）。
      // 閉じる前に引き金へ戻す。Escape・項目を選んだとき・Tab のどれでも同じ ── Tab は、ここで引き金へ
      // 戻したあとに既定の動作が走るので、「引き金の次」へ進む（メニューは body 直下のポータルにあるので、
      // 戻さないと文書の末尾へ飛ぶ）。メニューの外にフォーカスがあるとき（外側のクリックなど）は動かさない。
      const menu = refs.floating.current;
      const hadFocus = !!menu && menu.contains(document.activeElement);
      setIsOpen(false);
      setFocusedIndex(-1);
      if (hadFocus) {
        (refs.reference.current as HTMLElement | null)?.focus?.({ preventScroll: true });
      }
    }, [setIsOpen, refs.floating, refs.reference]);

    useEffect(() => {
      const handleClickOutside = (event: MouseEvent) => {
        const target = event.target as Node;
        // メニューはポータル先（body 直下）にあるので、コンテナの外＝外側クリックでは
        // なくなった。フローティング要素の内側も「内」として扱う。
        const insideMenu = refs.floating.current?.contains(target) ?? false;
        if (
          containerRef.current &&
          !containerRef.current.contains(target) &&
          !insideMenu
        ) {
          close();
        }
      };

      if (isOpen) {
        document.addEventListener("mousedown", handleClickOutside);
      }

      return () => {
        document.removeEventListener("mousedown", handleClickOutside);
      };
    }, [isOpen, refs.floating, close]);

    // Dialog の中で開いても、Escape で閉じるのはメニューだけ（T408）
    useEscapeLayer(isOpen, close);
    // 引き金が見えなくなったら閉じる（メニューが画面の左上に残らないように。T412）
    useCloseWhenReferenceGone(isOpen, elements.reference, close);

    // 無効の項目は、並びから最初に外す（矢印キーでも先頭一致でも止まらない）
    const getItems = useCallback(
      () =>
        Array.from(
          (refs.floating.current ?? containerRef.current)?.querySelectorAll<HTMLElement>(
            '[role="menuitem"]:not([aria-disabled="true"])',
          ) ?? [],
        ),
      [refs.floating],
    );
    // 番号はここで DOM から数える。項目が自分で番号を取る形では、無効の項目も数えるので矢印キーの番号と
    // 食い違い、項目を飛ばした（描画を 2 回する StrictMode でも同じ）
    const onItemFocus = (item: HTMLElement) => setFocusedIndex(getItems().indexOf(item));

    const typeahead = useTypeahead();

    const handleKeyDown = (e: React.KeyboardEvent) => {
      if (!isOpen) return;

      const items = getItems();

      // 文字を打つと、文字の先頭が一致する項目へ移る（T370）
      if (isTypeaheadKey(e, typeahead.typing())) {
        const next = findTypeaheadIndex({
          query: typeahead.push(e.key),
          current: focusedIndex,
          count: items.length,
          getText: (i) => items[i].textContent ?? "",
        });
        if (next >= 0) {
          e.preventDefault();
          setFocusedIndex(next);
        }
        return;
      }

      switch (e.key) {
        case "ArrowDown":
          e.preventDefault();
          setFocusedIndex((prev) => (prev < items.length - 1 ? prev + 1 : 0));
          break;
        case "ArrowUp":
          e.preventDefault();
          setFocusedIndex((prev) => (prev > 0 ? prev - 1 : items.length - 1));
          break;
        case "Home":
          e.preventDefault();
          setFocusedIndex(0);
          break;
        case "End":
          e.preventDefault();
          setFocusedIndex(items.length - 1);
          break;
        case "Tab":
          close();
          break;
      }
    };

    useEffect(() => {
      if (isOpen && focusedIndex >= 0) {
        const items = getItems();
        // preventScroll は必須。メニューはポータル先に生まれ、floating-ui が位置を
        // 決めるまで文書の先頭付近にいる。そこへ focus するとブラウザがその位置まで
        // スクロールし、ページ最上部へ飛ぶ（実測: 390px で scrollY 2503 → 0）。
        items[focusedIndex]?.focus({ preventScroll: true });
      }
    }, [focusedIndex, isOpen, getItems]);

    const Component = asChild ? Slot : "div";

    return (
      <DropdownContext.Provider
        value={{
          isOpen, toggle, close, menuId, triggerId, setTriggerIdOverride, setMenuIdOverride, onItemFocus, containerRef,
          setReference: refs.setReference,
          setFloating: refs.setFloating,
          floatingStyles,
          floatingRef: refs.floating,
          setAlign,
        }}
      >
        <Component
          {...props}
          role="none"
          className={classNames("wim-dropdown", styles.root, className)}
          ref={combinedRef}
          onKeyDown={composeEventHandlers(props.onKeyDown, handleKeyDown)}
        >
          <Slottable>{children}</Slottable>
        </Component>
      </DropdownContext.Provider>
    );
  }
);
DropdownInner.displayName = "Dropdown";

export interface DropdownTriggerProps extends React.ComponentPropsWithoutRef<"div"> {
  children: ReactNode;
  asChild?: boolean;
}

export const DropdownTrigger = forwardRef<HTMLDivElement, DropdownTriggerProps>(
  ({ children, className, asChild = false, id: idProp, ...props }, ref) => {
    const { toggle, isOpen, menuId, triggerId, setTriggerIdOverride, setReference } = React.useContext(DropdownContext);

    useEffect(() => {
      setTriggerIdOverride(idProp);
      return () => setTriggerIdOverride(undefined);
    }, [idProp, setTriggerIdOverride]);

    const Component = asChild ? Slot : "div";
    // トリガーは floating-ui の基準要素でもある（メニューはここを基準に配置される）。
    const combinedRef = mergeRefs(setReference as React.Ref<HTMLDivElement>, ref);

    return (
      <Component
        {...props}
        ref={combinedRef}
        id={idProp ?? triggerId}
        className={classNames(styles.trigger, className)}
        // 引き金が aria-disabled のあいだは開かない（T462。disabled と違い、フォーカスは残る）
        onClick={composeEventHandlers(props.onClick, (e: React.MouseEvent<HTMLDivElement>) => {
          if (e.currentTarget.getAttribute("aria-disabled") !== "true") toggle();
        })}
        aria-haspopup="menu"
        aria-expanded={isOpen}
        aria-controls={isOpen ? menuId : undefined}
        role="button"
        tabIndex={0}
        onKeyDown={composeEventHandlers(props.onKeyDown, (e: React.KeyboardEvent<HTMLDivElement>) => {
          if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            // toggle() を直に呼ぶとクリックが起きず、ほかのボタンと違って押せる面の onClick に
            // 届かなかった（T449）。クリックを起こし、開閉は onClick に任せる。
            e.currentTarget.click();
          } else if (e.key === "ArrowDown" && !isOpen) {
            // ↓ でも開く（最初の項目へフォーカス）。Menubar・選択系・DatePicker は ↓ で開くのに、
            // ここだけ Enter / Space しか見ていなかった（T303）。
            e.preventDefault();
            if (e.currentTarget.getAttribute("aria-disabled") !== "true") toggle();
          }
        })}
      >
        <Slottable>{children}</Slottable>
      </Component>
    );
  }
);
DropdownTrigger.displayName = "Dropdown.Trigger";

// We Omit 'show' because it's managed via context
export interface DropdownMenuProps extends Omit<React.ComponentPropsWithoutRef<typeof Transition>, "show"> {
  children: ReactNode;
  align?: "left" | "right";
  show?: boolean; // Re-add optional show just in case someone wants to force it
}

export const DropdownMenu = forwardRef<HTMLDivElement, DropdownMenuProps>(
  ({ children, className, align = "left", show: forceShow, style, id: idProp, "aria-labelledby": ariaLabelledBy, ...props }, ref) => {
    const { isOpen, menuId, triggerId, setMenuIdOverride, setFloating, floatingStyles, setAlign } =
      React.useContext(DropdownContext);

    useEffect(() => {
      setMenuIdOverride(idProp);
      return () => setMenuIdOverride(undefined);
    }, [idProp, setMenuIdOverride]);

    // align は配置の指定なので、位置計算を持つルートへ伝える。
    useEffect(() => {
      setAlign(align);
    }, [align, setAlign]);

    const combinedRef = mergeRefs(setFloating as React.Ref<HTMLDivElement>, ref);

    return (
      // body 直下へ出す。トリガーの隣に絶対配置していると、スクロールコンテナ
      // （DataGrid の overflow: auto）の中に閉じ込められてスクロール領域を伸ばし、
      // overflow: hidden の中（カード表示の行）では丸ごと見えなくなる。
      <FloatingPortal>
        <Transition
          {...props}
          ref={combinedRef}
          show={forceShow !== undefined ? forceShow : isOpen}
          preset="fade"
          id={idProp ?? menuId}
          style={{ ...floatingStyles, ...style }}
          className={classNames(styles.menu, className)}
          role="menu"
          // 渡した名前の参照を優先する。無ければ、引き金が名前になる（これまでどおり）。
          aria-labelledby={ariaLabelledBy ?? triggerId}
        >
          {children}
        </Transition>
      </FloatingPortal>
    );
  }
);
DropdownMenu.displayName = "Dropdown.Menu";

export interface DropdownItemProps extends BaseListItemProps {
  children: ReactNode;
  /**
   * Called when the item is chosen with a click, Enter or Space. The menu closes afterwards,
   * so open a confirmation from state outside the menu (for example a `Dialog`).
   */
  onClick?: () => void;
}

export const DropdownItem = forwardRef<HTMLDivElement, DropdownItemProps>(
  ({ children, onClick, disabled = false, className, ...props }, ref) => {
    const { close, onItemFocus } = React.useContext(DropdownContext);
    const [isFocused, setIsFocused] = useState(false);

    const handleClick = (e: React.SyntheticEvent<HTMLDivElement>) => {
      if (disabled) return;

      // Prevent event bubbling to trigger
      e.stopPropagation();

      if (onClick) {
        // 引き金の部品（Popover など）が差し込む onClick は event を読むので、渡さないと例外で落ちる。
        // 公開の型は引数なしのまま（型に足すと、props.onClick() と呼ぶ包み側がコンパイルできなくなる）
        (onClick as (event: React.SyntheticEvent<HTMLDivElement>) => void)(e);
      }
      close();
    };

    return (
      <BaseListItem
        {...props}
        ref={ref}
        className={classNames(styles.item, className)}
        onClick={handleClick}
        onFocus={composeEventHandlers(props.onFocus, (e: React.FocusEvent<HTMLDivElement>) => {
          setIsFocused(true);
          onItemFocus(e.currentTarget);
        })}
        onBlur={composeEventHandlers(props.onBlur, () => setIsFocused(false))}
        disabled={disabled}
        role="menuitem"
        tabIndex={isFocused ? 0 : -1}
        onKeyDown={composeEventHandlers(props.onKeyDown, (e: React.KeyboardEvent<HTMLDivElement>) => {
          if (!disabled && (e.key === "Enter" || e.key === " ")) {
            e.preventDefault();
            handleClick(e);
          }
        })}
      >
        {children}
      </BaseListItem>
    );
  }
);
DropdownItem.displayName = "Dropdown.Item";

export interface DropdownComponent extends React.ForwardRefExoticComponent<DropdownProps & React.RefAttributes<HTMLDivElement>> {
  Trigger: typeof DropdownTrigger;
  Menu: typeof DropdownMenu;
  Item: typeof DropdownItem;
}

const DropdownCompound = forwardRef<HTMLDivElement, DropdownProps>((props, ref) => (
  <DropdownInner {...props} ref={ref} />
)) as DropdownComponent;

DropdownCompound.displayName = "Dropdown";
DropdownCompound.Trigger = DropdownTrigger;
DropdownCompound.Menu = DropdownMenu;
DropdownCompound.Item = DropdownItem;

export { DropdownCompound as Dropdown };
export default DropdownCompound;
