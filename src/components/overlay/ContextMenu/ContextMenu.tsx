import React, {
  useState,
  useRef,
  ReactNode,
  useContext,
} from "react";
import classNames from "classnames";
import { Slot, Slottable } from "@radix-ui/react-slot";
import {
  useFloating,
  autoUpdate,
  flip,
  shift,
  useDismiss,
  useRole,
  useInteractions,
  FloatingPortal,
  FloatingFocusManager,
  useListNavigation,
  useListItem,
  FloatingList,
} from "@floating-ui/react";
import { Transition } from "../../layout/Transition/Transition";
import { BaseListItem } from "../../_internal/BaseListItem";
import { findTypeaheadIndex, isTypeaheadKey, useTypeahead } from "../../_internal/typeahead";
import { useEscapeLayer } from "../../_internal/escapeStack";
import { useMergedRef } from "../../../hooks/useMergedRef";
import { useWimTranslation } from "@/i18n/useWimTranslation";
import { overlayNs } from "@/i18n/generated/overlay";
import styles from "./context-menu.module.scss";

export type ContextMenuProps = {
  /**
   * Element that opens the context menu on right-click.
   */
  children: ReactNode;
  /** Menu items to display in the context menu */
  menu: ReactNode;
  /**
   * Additional CSS class name for the container.
   */
  className?: string;
  /** Disable the context menu */
  disabled?: boolean;
  /**
   * If true, merge trigger props onto the child element.
   */
  asChild?: boolean;
};

// Context to share state between components
const ContextMenuContext = React.createContext<{
  activeIndex: number | null;
  getItemProps: (userProps?: React.HTMLProps<HTMLElement> & { index?: number }) => Record<string, unknown>;
  /** 先回りの文字をためているか（ためている間の空白は、項目を選ぶキーではなく文字） */
  typing: () => boolean;
  /** メニューを閉じる（キーで項目を選んだとき。クリックはメニューの onClick が閉じる） */
  close: () => void;
} | null>(null);

const ContextMenuInner = ({
  children,
  menu,
  className,
  disabled = false,
  asChild = false,
}: ContextMenuProps) => {
  const [isOpen, setIsOpen] = useState(false);
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const [isKeyboardOpen, setIsKeyboardOpen] = useState(false);
  const { t } = useWimTranslation(overlayNs);
  // 直前の操作が、メニューを開くキー（Shift+F10・メニューキー）だったか（T499）
  const menuKeyRef = useRef(false);

  const elementsRef = useRef<(HTMLElement | null)[]>([]);
  const containerRef = useRef<HTMLDivElement>(null);
  const setContainerRef = useMergedRef(containerRef);

  const { refs, floatingStyles, context } = useFloating({
    open: isOpen,
    onOpenChange: (open) => {
      setIsOpen(open);
      if (!open) {
        setActiveIndex(null);
        setIsKeyboardOpen(false);
      }
    },
    strategy: "fixed",
    middleware: [
      flip(),
      shift({ padding: 10 }),
    ],
    whileElementsMounted: autoUpdate,
  });

  // Escape は重なりで受ける。右クリックで開くとフォーカスは面に入らず、useDismiss の document のリスナーは
  // 先に開いていた Dialog の後に呼ばれるので、外側まで閉じる
  const dismiss = useDismiss(context, { escapeKey: false });
  useEscapeLayer(isOpen, () => setIsOpen(false));
  const role = useRole(context, { role: "menu" });
  const listNavigation = useListNavigation(context, {
    listRef: elementsRef,
    activeIndex,
    onNavigate: setActiveIndex,
    loop: true,
  });

  const { getFloatingProps, getItemProps } = useInteractions([
    dismiss,
    role,
    listNavigation,
  ]);

  // 文字を打つと、文字の先頭が一致する項目へ移る（T425。Menu・Dropdown・Menubar と同じ道具）
  const typeahead = useTypeahead();
  const handleTypeahead = (e: React.KeyboardEvent<HTMLElement>) => {
    // 並びは面の DOM から引く（FloatingList の index も DOM の順）
    const items = Array.from(e.currentTarget.querySelectorAll<HTMLElement>('[role="menuitem"]'));
    const next = findTypeaheadIndex({
      query: typeahead.push(e.key),
      current: activeIndex ?? -1,
      count: items.length,
      getText: (i) => items[i]?.textContent ?? "",
      isDisabled: (i) => !items[i] || items[i]?.getAttribute("aria-disabled") === "true",
    });
    if (next >= 0) {
      e.preventDefault();
      setActiveIndex(next);
      items[next]?.focus();
    }
  };

  const openMenu = (x: number, y: number, isKeyboard: boolean) => {
    refs.setReference({
      getBoundingClientRect() {
        return {
          width: 0,
          height: 0,
          x,
          y,
          top: y,
          left: x,
          right: x,
          bottom: y,
        };
      },
    });

    setIsKeyboardOpen(isKeyboard);
    setIsOpen(true);
    setActiveIndex(0);
  };

  const handleContextMenu = (e: React.MouseEvent) => {
    // 無効のときは、ブラウザのメニューをそのまま出す（止めると、右クリックで何も起きない）
    if (disabled) return;
    e.preventDefault();
    // Shift+F10 とメニューキーは、Chrome では要素の中央の座標で届く。座標だけで見分けるとマウスと
    // 取り違え、フォーカスがメニューに入らず項目を選べない（T499）。button が -1 なのは、キーや支援技術から開いたとき
    const isKeyboard =
      menuKeyRef.current || e.button === -1 || (e.clientX === 0 && e.clientY === 0);
    menuKeyRef.current = false;
    openMenu(e.clientX, e.clientY, isKeyboard);
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (disabled) return;
    // 領域の中のボタンなどから開いたときも数えるので、下の target の判定より先に見る
    menuKeyRef.current = e.key === "ContextMenu" || (e.key === "F10" && e.shiftKey);
    // 領域そのものにフォーカスがあるときだけ開く。メニューは Portal の中でも、React のイベントは
    // この引き金まで伝わるので、項目の上の Enter / 空白で開き直して先頭へ戻ってしまう（T425）。
    // 領域の中のボタンや入力欄のキーも、ここで止めると、その要素が押せず文字も打てない（7-4）
    if (e.target !== e.currentTarget) return;

    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      const rect = containerRef.current?.getBoundingClientRect();
      if (rect) {
        openMenu(rect.left + rect.width / 2, rect.top + rect.height / 2, true);
      }
    }
  };

  const handleClose = () => {
    setIsOpen(false);
  };

  const Comp = asChild ? Slot : "div";

  return (
    <Comp
      ref={setContainerRef}
      className={classNames(
        "wim-context-menu",
        // asChild は利用者の要素にマージされるので、こちらの display を
        // 持ち込まない（`<tr>` に inline-block が乗ると表が崩れる）
        !asChild && styles.container,
        disabled && styles.disabled,
        className,
      )}
      onContextMenu={handleContextMenu}
      onKeyDown={handleKeyDown}
      onPointerDown={() => {
        menuKeyRef.current = false;
      }}
      // 見た目にも役割にも「メニューがある」手がかりが無いので、開き方を説明として読ませる（T499）。
      // Enter は案内しない ── ナレーターは Enter を自分の操作に使い、ここまで届かない（2027-01-02 に実機で確認）。
      // asChild で `<tr>` などに載ることがあり、隠した文字の要素は足せないので、属性で渡す
      aria-description={disabled ? undefined : t("context_menu.how_to_open")}
      // role="button" を付けると内包する任意の children（Button 等）で
      // nested-interactive 違反になるため、フォーカス可能な汎用領域に留める
      // （aria-haspopup はロール無しでは不許可属性なので付けない）
      tabIndex={disabled ? -1 : 0}
      data-testid="context-menu-trigger"
    >
      <Slottable>{children}</Slottable>
      {/* preserveTabOrder を切る: 非モーダルのとき Portal が前後に置くガード（aria-hidden かつ tabindex=0）も同じ規則に当たる。Tab は下で閉じる。 */}
      <FloatingPortal preserveTabOrder={false}>
        <Transition
          show={isOpen}
          preset="fade"
        >
          {/* メニューはモーダルにしない。モーダルのフォーカス管理は背後を aria-hidden にするが、背後には
              フォーカスできる要素（この引き金自身も）が残り、axe の aria-hidden-focus（serious）になる。
              ガード（aria-hidden かつ tabindex=0 の span）も同じ規則に当たるので置かない。代わりに
              Tab はメニューを閉じて、開く前の場所へフォーカスを戻す（下の onKeyDown）。
              開いた姿のストーリーが無く、CI に写っていなかった（T293）。 */}
          <FloatingFocusManager
            context={context}
            modal={false}
            guards={false}
            initialFocus={isKeyboardOpen ? (activeIndex ?? 0) : -1}
          >
            <div
              ref={refs.setFloating} // eslint-disable-line react-hooks/refs
              className={styles.menu}
              style={floatingStyles}
              {...(getFloatingProps({
                // 無効の項目と区切りのクリックでは閉じない（何も選んでいない）
                onClick: (e: React.MouseEvent<HTMLElement>) => {
                  if (!(e.target as Element).closest('[aria-disabled="true"], [role="separator"]')) handleClose();
                },
                onKeyDown(e: React.KeyboardEvent<HTMLElement>) {
                  if (isTypeaheadKey(e, typeahead.typing())) {
                    handleTypeahead(e);
                    return;
                  }
                  // ガードを置かないので、Tab をそのまま通すとフォーカスが body の末尾（Portal の外）へ抜ける。
                  if (e.key === "Tab") {
                    e.preventDefault();
                    handleClose();
                  }
                },
              }) as React.HTMLAttributes<HTMLDivElement>)}
              // useRole は「引き金の id」を aria-labelledby に入れるが、ここの引き金は座標だけの仮想要素で、
              // その id を持つ要素は DOM に無い（壊れた参照。axe: aria-valid-attr-value）。外す。
              aria-labelledby={undefined}
            >
              <ContextMenuContext.Provider value={{ activeIndex, getItemProps, typing: typeahead.typing, close: handleClose }}>
                <FloatingList elementsRef={elementsRef}>
                  {menu}
                </FloatingList>
              </ContextMenuContext.Provider>
            </div>
          </FloatingFocusManager>
        </Transition>
      </FloatingPortal>
    </Comp>
  );
};

export type ContextMenuItemProps = {
  children: ReactNode;
  onClick?: () => void;
  disabled?: boolean;
  className?: string;
  icon?: ReactNode;
  danger?: boolean;
  /**
   * If true, merge item props onto the child (keep a wrapping `<li role="none">` for valid menu markup).
   */
  asChild?: boolean;
};


export const ContextMenuItem = ({
  children,
  onClick,
  disabled = false,
  className,
  icon,
  danger = false,
  asChild = false,
}: ContextMenuItemProps) => {
  const { ref, index } = useListItem();
  const context = useContext(ContextMenuContext);

  const handleClick = (e: React.SyntheticEvent) => {
    if (disabled) return;

    if (onClick) {
      // 引き金の部品（Popover など）が差し込む onClick は event を読むので、渡さないと例外で落ちる
      // （Dropdown.Item と同じ）。公開の型は引数なしのまま（型に足すと、props.onClick() と呼ぶ包み側が
      // コンパイルできなくなる）
      (onClick as (event: React.SyntheticEvent) => void)(e);
    }
  };

  const itemProps = context ? context.getItemProps({
    index,
    onClick: (e: React.MouseEvent) => handleClick(e),
    onKeyDown: (e: React.KeyboardEvent) => {
      // 文字をためている間の空白は先回りの文字（"select all"）。選ばずにメニューへ渡す
      if (e.key === " " && context.typing()) return;
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        if (disabled) return;
        handleClick(e);
        // クリックで選ぶと閉じるのに、キーで選ぶと開いたままだった。APG の menu は、選んだら閉じて
        // 引き金へフォーカスを戻す（戻すのは FloatingFocusManager）
        context.close();
      }
    },
  }) : {};

  const sharedProps = {
    ref,
    className: classNames(
      styles.item,
      className,
    ),
    disabled,
    danger,
    icon,
    role: "menuitem" as const,
    tabIndex: context?.activeIndex === index ? 0 : -1,
    ...itemProps,
  };

  if (asChild) {
    return (
      <li role="none">
        <BaseListItem asChild {...sharedProps}>
          {children}
        </BaseListItem>
      </li>
    );
  }

  return (
    <BaseListItem {...sharedProps}>
      {children}
    </BaseListItem>
  );
};

export type ContextMenuDividerProps = {
  className?: string;
};

export const ContextMenuDivider = ({ className }: ContextMenuDividerProps) => {
  return (
    <div
      className={classNames(styles.divider, className)}
      role="separator"
    />
  );
};

export type ContextMenuGroupProps = {
  children: ReactNode;
  title?: string;
  className?: string;
};

export const ContextMenuGroup = ({
  children,
  title,
  className,
}: ContextMenuGroupProps) => {
  // `role="group"` はあったが**名前が無かった**ので、支援技術からはグループの
  // 区切りが分からず、項目が一続きに読まれていた（T211）。
  // **見出しにはしない** ── メニューは文書の節ではないので、ARIA のパターンは
  // 「グループに名前を付ける」。同じ形が `Menu` の `MenuItemGroup` に既にある。
  // タイトルは `aria-hidden` にして二重読みを防ぐ。名前は元の文字から `aria-label` で付ける。以前は `aria-labelledby` で見出しを指していたが、見出しは
  // `text-transform: uppercase` なので、Chrome は大文字に変えた文字（「EDIT ACTIONS」）を名前として渡していた（2026-10-31 に実測）。
  return (
    <div
      role="group"
      aria-label={title || undefined}
      className={className}
      data-testid="context-menu-group"
    >
      {title && (
        <div
          className={styles.groupTitle}
          data-testid="context-menu-group-title"
          aria-hidden="true"
        >
          {title}
        </div>
      )}
      {children}
    </div>
  );
};
export interface ContextMenuComponent extends React.FC<ContextMenuProps> {
  Item: typeof ContextMenuItem;
  Divider: typeof ContextMenuDivider;
  Group: typeof ContextMenuGroup;
}

const ContextMenuCompound: ContextMenuComponent = (props) => <ContextMenuInner {...props} />;
ContextMenuCompound.displayName = "ContextMenu";
ContextMenuCompound.Item = ContextMenuItem;
ContextMenuCompound.Divider = ContextMenuDivider;
ContextMenuCompound.Group = ContextMenuGroup;

export { ContextMenuCompound as ContextMenu };
export default ContextMenuCompound;
