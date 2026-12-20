import React from "react";
import classNames from "classnames";
import styles from "./appshell.module.scss";
import { warnDiscardedSidebarProp } from "./warn-discarded-sidebar";
import { SkipLink } from "../../navigation/SkipLink/SkipLink";
import { useMergedRef } from "../../../hooks/useMergedRef";
import { useScrollTabStop } from "../../_internal/useScrollTabStop";

// 本文へ飛ぶリンクの飛び先（T418）。Props API の内蔵 `<main>` と `AppShell.Main` が同じ id を付ける。
const AppShellMainIdContext = React.createContext<string | undefined>(undefined);

// ─────────────────────────────────────────────
// AppShell Root
// ─────────────────────────────────────────────

export interface AppShellProps extends Omit<
  React.ComponentPropsWithoutRef<"div">,
  "size"
> {
  /** Header component */
  header?: React.ReactNode;
  /** Sidebar component */
  sidebar?: React.ReactNode;
  /** Footer component */
  footer?: React.ReactNode;
  /** Navbar component (mobile bottom navigation) */
  navbar?: React.ReactNode;
  /** Add padding to main content */
  padding?: boolean;
  /** Center main content horizontally */
  centered?: boolean;
  /** Maximum width for centered content */
  maxWidth?: number | string;
  /**
   * Render a "Skip to main content" link as the first focusable element. It stays hidden until it receives focus and moves focus to the main region (WCAG 2.4.1). Set to `false` only when the page already renders its own skip link.
   * @default true
   */
  skipLink?: boolean;
}

/**
 * アプリケーション全体のレイアウトを構成するルートコンポーネント。
 *
 * ## 使い方
 * ### 1. Composition API（推奨）
 * サブコンポーネント（`AppShell.Header`, `AppShell.Sidebar` など）を
 * `children` として渡す方法。柔軟なカスタマイズが可能。
 *
 * ```tsx
 * <AppShell>
 *   <AppShell.Header>...</AppShell.Header>
 *   <AppShell.Sidebar>...</AppShell.Sidebar>
 *   <AppShell.Main>...</AppShell.Main>
 * </AppShell>
 * ```
 *
 * ### 2. Props API（シンプルなケース向け）
 * `header`, `sidebar`, `footer`, `navbar` を props として渡す方法。
 * ただし、サイドバーを使う場合は Composition API を推奨。
 *
 * ```tsx
 * <AppShell header={<Header />} sidebar={<Sidebar />}>
 *   <main>...</main>
 * </AppShell>
 * ```
 *
 * @note サイドバーの幅は渡した `Sidebar` 自身が持つ（`width` prop、既定 260）。
 *       以前ここには「`--with-sidebar` クラスが自動付与される」と書いてあったが、
 *       そのクラスは SCSS に存在せず、付いても何も起きなかった（T58）。
 *       Composition API では**暗黙のラップをしない** — children に
 *       `AppShell.Body` / `.Main` / `.Sidebar` / `.Header` / `.Footer` / `.Navbar`
 *       のいずれかがあれば、そのまま出す。以前はここでも `<div class=body><main>`
 *       で包んでいたため、**推奨として上に載せている書き方が `<main>` を 2 つ作り**、
 *       Header も Sidebar も Main も暗黙の `<main>` の中に入っていた（T57）。
 *       props API（children が素の内容）のときは従来どおり包む。
 * @note **`sidebar` prop と Composition API を混ぜないこと**（T98）。
 *       `header` / `footer` / `navbar` は composed でも分岐の外で描かれるが、
 *       `sidebar` だけは非 composed 側にしか描画が無いので**黙って捨てられる**。
 *       混ぜた場合は開発時に警告を出す。サイドバーが要るなら
 *       `<AppShell.Sidebar>` を `<AppShell.Body>` 内に置く。
 */
/**
 * children が**構造サブコンポーネント**（`AppShell.Body` / `.Main` / `.Sidebar` /
 * `.Header` / `.Footer` / `.Navbar`）を含むか。
 *
 * 含む場合、暗黙の `<div class=body><main>` で包んではいけない。包むと
 * **JSDoc が「推奨」として最初に載せている書き方が壊れる** — 実測（対策前、
 * `Audit/LayoutFamily`）で `<main>` が 2 つになり、外側の暗黙の `<main>` の中へ
 * Header も Sidebar も Main も丸ごと入っていた（`wim-app-shell > div > main > div > main`）。
 * JSDoc 末尾には「Composition API では `AppShell.Body` で手動構成せよ」という
 * 推奨と矛盾する注記まで付いていた（T57）。
 */
const STRUCTURAL_PARTS = new Set<unknown>([]);

const hasStructuralChild = (children: React.ReactNode): boolean =>
  React.Children.toArray(children).some(
    (child) => React.isValidElement(child) && STRUCTURAL_PARTS.has(child.type),
  );

export const AppShellRoot = React.forwardRef<HTMLDivElement, AppShellProps>(
  (
    {
      className,
      children,
      header,
      sidebar,
      footer,
      navbar,
      padding = true,
      centered,
      maxWidth,
      skipLink = true,
      ...props
    },
    ref,
  ) => {
    const composed = hasStructuralChild(children);
    const mainId = `${React.useId()}main`;
    const rootRef = React.useRef<HTMLDivElement>(null);
    const setRootRef = useMergedRef(rootRef, ref);
    const mainRef = React.useRef<HTMLElement>(null);
    const mainTabStop = useScrollTabStop(mainRef, { watchChildren: true });

    // 利用者が `AppShell.Main` に自分の id を付けると、上の id は付かない。そのときは
    // この AppShell の中の `<main>` へ飛ぶ。
    const handleSkipLinkClick = (event: React.MouseEvent<HTMLAnchorElement>) => {
      if (document.getElementById(mainId)) return;
      const main = rootRef.current?.querySelector("main");
      if (!main) return;
      event.preventDefault();
      main.focus();
    };

    // T98: composed かつ `sidebar` がある = 確実に捨てられる。描画では救えない。
    if (composed && sidebar) {
      warnDiscardedSidebarProp();
    }

    const style = maxWidth
      ? ({
        "--wim-appshell-max-width":
          typeof maxWidth === "number" ? `${maxWidth}px` : maxWidth,
      } as React.CSSProperties)
      : undefined;

    return (
      <AppShellMainIdContext.Provider value={mainId}>
        <div
          ref={setRootRef}
          className={classNames("wim-app-shell",
            styles.root,
            // `withSidebar` は SCSS に存在せず、付いても何も起きなかった（T58）。
            // サイドバーの幅は渡した `Sidebar` 自身が持つ。
            !!navbar && styles.withNavbar,
            className,
          )}
          {...props}
          // style は、props を広げたあとに置く。先に置くと、利用者が渡した style が、幅の変数を消す。
          style={{ ...style, ...props.style }}
        >
          {/* ヘッダーと横の帯より前に置く。キーボードの人が、毎ページそれを Tab で通り抜けずに本文へ着けるように（T418） */}
          {skipLink && <SkipLink href={`#${mainId}`} onClick={handleSkipLinkClick} />}
          {header && <div className={styles.header}>{header}</div>}

          {composed ? (
            // Composition API: 利用者が構造を組んでいるので、そのまま出す。
            children
          ) : (
            <div className={styles.body}>
              {sidebar && <div className={styles.sidebar}>{sidebar}</div>}

              <main
                ref={mainRef}
                id={mainId}
                className={classNames(
                  styles.main,
                  padding && styles.padded,
                  centered && styles.centered,
                )}
                // 収まっているあいだは Tab で止まらない（T461）。-1 は、本文へ飛ぶリンクが着くため
                tabIndex={mainTabStop ?? -1}
              >
                {centered ? (
                  <div className={styles.content}>{children}</div>
                ) : (
                  children
                )}
              </main>
            </div>
          )}

          {navbar && <div className={styles.navbar}>{navbar}</div>}
          {footer && <div className={styles.footer}>{footer}</div>}
        </div>
      </AppShellMainIdContext.Provider>
    );
  },
);

AppShellRoot.displayName = "AppShell";

// ─────────────────────────────────────────────
// AppShell.Main
// ─────────────────────────────────────────────

export interface AppShellMainProps extends Omit<
  React.ComponentPropsWithoutRef<"main">,
  "size"
> {
  /** Add padding to content */
  padding?: boolean;
  /** Center content horizontally */
  centered?: boolean;
}

/**
 * Composition API でメインコンテンツ領域を定義するサブコンポーネント。
 * Props API の `AppShellRoot` 内蔵 `<main>` と同等の機能を提供します。
 */
export const AppShellMain = React.forwardRef<HTMLElement, AppShellMainProps>(
  ({ className, children, padding = true, centered, ...props }, ref) => {
    const mainId = React.useContext(AppShellMainIdContext);
    const mainRef = React.useRef<HTMLElement>(null);
    const mergedRef = useMergedRef(ref, mainRef);
    const tabStop = useScrollTabStop(mainRef, { watchChildren: true });
    return (
      <main
        // 本文へ飛ぶリンクの飛び先。利用者の id があれば、下の props が上書きする
        id={mainId}
        ref={mergedRef}
        className={classNames(
          styles.main,
          padding && styles.padded,
          centered && styles.centered,
          className,
        )}
        // 収まっているあいだは Tab で止まらない（T461）。-1 は、本文へ飛ぶリンクが着くため
        tabIndex={tabStop ?? -1}
        {...props}
      >
        {centered ? (
          <div className={styles.content}>{children}</div>
        ) : (
          children
        )}
      </main>
    );
  },
);

AppShellMain.displayName = "AppShell.Main";

// ─────────────────────────────────────────────
// AppShell.Body
// ─────────────────────────────────────────────

export type AppShellBodyProps = React.ComponentPropsWithoutRef<"div">;

/**
 * サイドバーとメインコンテンツを横並びにするラッパー。
 * Composition API でサイドバーを使う場合に使用します。
 */
export const AppShellBody = React.forwardRef<HTMLDivElement, AppShellBodyProps>(
  ({ className, children, ...props }, ref) => (
    <div
      ref={ref}
      className={classNames(styles.body, className)}
      {...props}
    >
      {children}
    </div>
  ),
);
AppShellBody.displayName = "AppShell.Body";

// ─────────────────────────────────────────────
// AppShell.Header / Sidebar / Footer / Navbar
// ─────────────────────────────────────────────

export type AppShellHeaderProps = React.ComponentPropsWithoutRef<"div">;
export const AppShellHeader = React.forwardRef<
  HTMLDivElement,
  AppShellHeaderProps
>(({ className, children, ...props }, ref) => (
  <div
    ref={ref}
    className={classNames(styles.header, className)}
    {...props}
  >
    {children}
  </div>
));
AppShellHeader.displayName = "AppShell.Header";

export type AppShellSidebarProps = React.ComponentPropsWithoutRef<"div">;
export const AppShellSidebar = React.forwardRef<
  HTMLDivElement,
  AppShellSidebarProps
>(({ className, children, ...props }, ref) => (
  <div
    ref={ref}
    className={classNames(styles.sidebar, className)}
    {...props}
  >
    {children}
  </div>
));
AppShellSidebar.displayName = "AppShell.Sidebar";

export type AppShellFooterProps = React.ComponentPropsWithoutRef<"div">;
export const AppShellFooter = React.forwardRef<
  HTMLDivElement,
  AppShellFooterProps
>(({ className, children, ...props }, ref) => (
  <div
    ref={ref}
    className={classNames(styles.footer, className)}
    {...props}
  >
    {children}
  </div>
));
AppShellFooter.displayName = "AppShell.Footer";

export type AppShellNavbarProps = React.ComponentPropsWithoutRef<"div">;
export const AppShellNavbar = React.forwardRef<
  HTMLDivElement,
  AppShellNavbarProps
>(({ className, children, ...props }, ref) => (
  <div
    ref={ref}
    className={classNames(styles.navbar, className)}
    {...props}
  >
    {children}
  </div>
));
AppShellNavbar.displayName = "AppShell.Navbar";

// ─────────────────────────────────────────────
// Compound Component
// ─────────────────────────────────────────────

const AppShellComponent = AppShellRoot as typeof AppShellRoot & {
  Main: typeof AppShellMain;
  Body: typeof AppShellBody;
  Header: typeof AppShellHeader;
  Sidebar: typeof AppShellSidebar;
  Footer: typeof AppShellFooter;
  Navbar: typeof AppShellNavbar;
};

// 判定用の集合はここで埋める（サブコンポーネントの定義がルートより後ろにあるため）。
// 参照は render 時に引かれるので、モジュール初期化のこの時点で足りる。
for (const part of [
  AppShellBody,
  AppShellMain,
  AppShellHeader,
  AppShellSidebar,
  AppShellFooter,
  AppShellNavbar,
]) {
  STRUCTURAL_PARTS.add(part);
}

AppShellComponent.Main = AppShellMain;
AppShellComponent.Body = AppShellBody;
AppShellComponent.Header = AppShellHeader;
AppShellComponent.Sidebar = AppShellSidebar;
AppShellComponent.Footer = AppShellFooter;
AppShellComponent.Navbar = AppShellNavbar;

export { AppShellComponent as AppShell };
export default AppShellComponent;
