import React, { ReactNode, useLayoutEffect, useState } from "react";
import classNames from "classnames";
import { Slot, Slottable } from "@radix-ui/react-slot";
import { BaseListItem } from "../../_internal/BaseListItem";
import { Transition } from "../../layout/Transition/Transition";
import { Icon } from "../../media/Icon/Icon";
import styles from "./menu.module.scss";
import { ChevronRightIcon } from "@/icon";
import { composeEventHandlers } from "../../_internal/composeEventHandlers";
import { findTypeaheadIndex, isTypeaheadKey, useTypeahead } from "../../_internal/typeahead";

// Context to share state between components
const MenuContext = React.createContext<{
  expandedItems: Set<string>;
  toggleItem: (key: string) => void;
  containerRef: React.RefObject<HTMLUListElement | null>;
  mode: "vertical" | "horizontal" | "inline";
  focusedIndex: number;
  setFocusedIndex: (index: number) => void;
  registerItem: () => number;
}>({
  expandedItems: new Set(),
  toggleItem: () => { },
  containerRef: { current: null },
  mode: "vertical",
  focusedIndex: 0,
  setFocusedIndex: () => { },
  registerItem: () => 0,
});

const useMenu = () => {
  const context = React.useContext(MenuContext);
  if (!context) {
    throw new Error("Menu sub-components must be used within a Menu");
  }
  return context;
};

export type MenuProps = {
  /**
   * Menu items (MenuItem, MenuItemGroup, SubMenu, MenuDivider).
   */
  children: ReactNode;
  /**
   * Additional CSS class name for the container.
   */
  className?: string;
  /**
   * If true, the menu root will be rendered as its child, merging its props onto that child.
   */
  asChild?: boolean;
  /** Mode of the menu */
  mode?: "vertical" | "horizontal" | "inline";
  /** Default opened submenu keys */
  defaultOpenKeys?: string[];
  /** Accessible name for the menu. */
  "aria-label"?: string;
  /** ID of the element that labels the menu. Takes precedence over `aria-label`. */
  "aria-labelledby"?: string;
};

const MenuInner = ({
  children,
  className,
  asChild = false,
  mode = "vertical",
  defaultOpenKeys = [],
  // 標準の属性でも名前を付けられる（T341）。以前は受ける口が無く、渡しても黙って捨てられていた。
  "aria-label": ariaLabelAttr,
  "aria-labelledby": ariaLabelledBy,
}: MenuProps) => {
  const [expandedItems, setExpandedItems] = useState<Set<string>>(
    new Set(defaultOpenKeys),
  );
  const [focusedIndex, setFocusedIndex] = useState(0);
  const itemCountRef = React.useRef(0);

  // 番号は使い回さない。描画のたびに 0 へ戻していたときは、あとから増えた項目（開いたサブメニューの中など）が
  // 先頭と同じ番号になり、Tab で止まる項目が 2 つになった
  const registerItem = () => {
    const index = itemCountRef.current;
    itemCountRef.current += 1;
    return index;
  };

  const toggleItem = (key: string) => {
    setExpandedItems((prev) => {
      const newSet = new Set(prev);
      if (newSet.has(key)) {
        newSet.delete(key);
      } else {
        newSet.add(key);
      }
      return newSet;
    });
  };

  const containerRef = React.useRef<HTMLUListElement>(null);
  const typeahead = useTypeahead();

  // いまの項目が減ったり無効になったりすると、Tab で止まる項目が無くなる。先頭の有効な項目へ戻す
  useLayoutEffect(() => {
    const items = Array.from(
      containerRef.current?.querySelectorAll<HTMLElement>('[role="menuitem"]:not([aria-disabled="true"])') ?? [],
    );
    if (items.length === 0 || items.some((item) => item.tabIndex === 0)) return;
    const first = items[0].dataset.menuIndex;
    if (first !== undefined) setFocusedIndex(Number(first));
  }, [children, expandedItems, focusedIndex]);

  const handleKeyDown = (e: React.KeyboardEvent) => {
    // 無効の項目は、並びから最初に外す（矢印キーでも先頭一致でも止まらない）
    const items = Array.from(
      containerRef.current?.querySelectorAll('[role="menuitem"]:not([aria-disabled="true"])') || [],
    ) as HTMLElement[];
    const index = items.indexOf(document.activeElement as HTMLElement);

    if (index === -1) return;

    // 文字を打つと、文字の先頭が一致する項目へ移る（T370）
    if (isTypeaheadKey(e, typeahead.typing())) {
      const next = findTypeaheadIndex({
        query: typeahead.push(e.key),
        current: index,
        count: items.length,
        getText: (i) => items[i].textContent ?? "",
      });
      if (next >= 0) {
        e.preventDefault();
        items[next].focus();
      }
      return;
    }

    // Escape（と縦の並びの ←）は、開いているサブメニューを閉じて見出しへ戻る（T441）。見出しにいれば
    // その見出しを、中の項目にいれば囲んでいるサブメニューを閉じる。以前は見出しの ← だけが効き、
    // Escape では閉じなかった。何も開いていなければ、外側（Drawer など）の Escape に任せる
    if (e.key === "Escape" || (e.key === "ArrowLeft" && mode !== "horizontal")) {
      const current = items[index];
      const title =
        current.getAttribute("aria-expanded") === "true"
          ? current
          : document.getElementById(current.closest("ul[aria-labelledby]")?.getAttribute("aria-labelledby") ?? "");
      if (title?.getAttribute("aria-expanded") === "true") {
        e.preventDefault();
        e.stopPropagation();
        title.click();
        title.focus();
      }
      return;
    }

    if (mode === "vertical" || mode === "inline") {
      if (e.key === "ArrowDown") {
        e.preventDefault();
        items[(index + 1) % items.length]?.focus();
      } else if (e.key === "ArrowUp") {
        e.preventDefault();
        items[(index - 1 + items.length) % items.length]?.focus();
      } else if (e.key === "ArrowRight") {
        const currentItem = items[index];
        if (currentItem.getAttribute("aria-haspopup") === "true" && currentItem.getAttribute("aria-expanded") === "false") {
          e.preventDefault();
          currentItem.click();
        }
      }
    } else if (mode === "horizontal") {
      if (e.key === "ArrowRight") {
        e.preventDefault();
        items[(index + 1) % items.length]?.focus();
      } else if (e.key === "ArrowLeft") {
        e.preventDefault();
        items[(index - 1 + items.length) % items.length]?.focus();
      } else if (e.key === "ArrowDown") {
        const currentItem = items[index];
        if (currentItem.getAttribute("aria-haspopup") === "true" && currentItem.getAttribute("aria-expanded") === "false") {
          e.preventDefault();
          currentItem.click();
        }
      }
    }

    if (e.key === "Home") {
      e.preventDefault();
      items[0]?.focus();
    } else if (e.key === "End") {
      e.preventDefault();
      items[items.length - 1]?.focus();
    }
  };

  const Root = asChild ? Slot : "ul";

  return (
    <MenuContext.Provider
      value={{
        expandedItems,
        toggleItem,
        containerRef,
        mode,
        focusedIndex,
        setFocusedIndex,
        registerItem,
      }}
    >
      <Root
        ref={containerRef}
        className={classNames("wim-menu", styles.root, styles[mode], className)}
        role="menu"
        aria-label={ariaLabelledBy ? undefined : ariaLabelAttr}
        aria-labelledby={ariaLabelledBy}
        onKeyDown={handleKeyDown}
      >
        <Slottable>{children}</Slottable>
      </Root>
    </MenuContext.Provider>
  );
};

export type MenuItemProps = {
  children: ReactNode;
  onClick?: () => void;
  disabled?: boolean;
  danger?: boolean;
  className?: string;
  icon?: ReactNode;
  /**
   * If true, merge item props onto the child (keep a wrapping `<li role="none">` for valid menu markup).
   */
  asChild?: boolean;
} & React.ComponentPropsWithoutRef<"div">;

export const MenuItem = ({
  children,
  onClick,
  disabled = false,
  danger = false,
  className,
  icon,
  asChild = false,
  ...props
}: MenuItemProps) => {
  const { focusedIndex, setFocusedIndex, registerItem } = useMenu();
  const [index] = useState(() => registerItem());
  const isFocused = focusedIndex === index;

  const handleClick = (e: React.SyntheticEvent) => {
    e.stopPropagation();
    if (disabled) return;
    // 引き金の部品（Popover など）が差し込む onClick は event を読むので、渡さないと例外で落ちる
    // （Dropdown.Item と同じ）。公開の型は引数なしのまま（型に足すと、props.onClick() と呼ぶ包み側が
    // コンパイルできなくなる）
    if (onClick) (onClick as (event: React.SyntheticEvent) => void)(e);
  };

  const itemProps = {
    className: classNames(styles.item, className),
    onClick: handleClick,
    disabled,
    danger,
    icon,
    role: "menuitem" as const,
    "data-menu-index": index,
    tabIndex: isFocused ? 0 : -1,
    ...props,
    // スプレッドのあとに置く。前に置くと、利用者が渡した時点で、選ぶ処理と Tab の停止点が消える
    onFocus: composeEventHandlers(props.onFocus, () => setFocusedIndex(index)),
    onKeyDown: composeEventHandlers(props.onKeyDown, (e: React.KeyboardEvent<HTMLElement>) => {
      if (!disabled && (e.key === "Enter" || e.key === " ")) {
        e.preventDefault();
        handleClick(e);
      }
    }),
  };

  if (asChild) {
    return (
      <li role="none">
        <BaseListItem asChild {...itemProps}>
          {children}
        </BaseListItem>
      </li>
    );
  }

  return (
    <BaseListItem asChild {...itemProps}>
      <li>{children}</li>
    </BaseListItem>
  );
};

export type MenuItemGroupProps = {
  children: ReactNode;
  title?: string;
  className?: string;
};

export const MenuItemGroup = ({
  children,
  title,
  className,
}: MenuItemGroupProps) => {
  // 見出しは `aria-hidden` にして二重読みを防ぐ。名前は元の文字から `aria-label` で付ける。以前は `aria-labelledby` で見出しを指していたが、見出しは
  // `text-transform: uppercase` なので、Chrome は大文字に変えた文字（「EDIT ACTIONS」）を名前として渡していた（2026-10-31 に実測）。
  return (
    <li className={classNames(styles.itemGroup, className)} role="none">
      {title && (
        <div className={styles.itemGroupTitle} aria-hidden="true">
          {title}
        </div>
      )}
      <ul
        className={styles.itemGroupList}
        role="group"
        aria-label={title || undefined}
      >
        {children}
      </ul>
    </li>
  );
};

export type SubMenuProps = {
  children: ReactNode;
  title: ReactNode;
  className?: string;
  icon?: ReactNode;
  /** Unique key for this submenu */
  itemKey: string;
};

export const SubMenu = ({
  children,
  title,
  className,
  icon,
  itemKey,
}: SubMenuProps) => {
  const { expandedItems, toggleItem, registerItem, focusedIndex, setFocusedIndex } = useMenu();
  const isOpen = expandedItems.has(itemKey);
  const [index] = useState(() => registerItem());
  const isFocused = focusedIndex === index;
  const titleId = React.useId();

  const handleToggle = (e: React.SyntheticEvent) => {
    e.stopPropagation();
    toggleItem(itemKey);
  };

  return (
    <li
      className={classNames(
        styles.submenu,
        isOpen && styles.open,
        className,
      )}
      role="none"
    >
      <BaseListItem
        id={titleId}
        className={styles.submenuTitle}
        onClick={handleToggle}
        onFocus={() => setFocusedIndex(index)}
        icon={icon}
        rightSection={
          <span
            className={classNames(
              styles.submenuArrow,
              isOpen && styles.open,
            )}
          >
            <Icon component={ChevronRightIcon} size="sm" />
          </span>
        }
        role="menuitem"
        aria-haspopup="true"
        aria-expanded={isOpen}
        data-menu-index={index}
        tabIndex={isFocused ? 0 : -1}
        onKeyDown={(e: React.KeyboardEvent<HTMLDivElement>) => {
          if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            handleToggle(e);
          }
        }}
      >
        {title}
      </BaseListItem>

      <Transition
        show={isOpen}
        preset="fade"
        className={styles.submenuList}
      >
        <ul
          className={styles.submenuList}
          role="menu"
          aria-labelledby={titleId}
        >
          {children}
        </ul>
      </Transition>
    </li>
  );
};

export type MenuDividerProps = {
  className?: string;
};

export const MenuDivider = ({ className }: MenuDividerProps) => {
  return (
    <li
      className={classNames(styles.divider, className)}
      role="separator"
    />
  );
};

// --- Compound Components ---
export interface MenuComponent extends React.FC<MenuProps> {
  Item: typeof MenuItem;
  Group: typeof MenuItemGroup;
  SubMenu: typeof SubMenu;
  Divider: typeof MenuDivider;
}

export const Menu: MenuComponent = Object.assign(MenuInner, {
  Item: MenuItem,
  Group: MenuItemGroup,
  SubMenu: SubMenu,
  Divider: MenuDivider,
});

export default Menu;
