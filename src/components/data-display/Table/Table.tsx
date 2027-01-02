import React from "react";
import classNames from "classnames";
import { Slot, Slottable } from "@radix-ui/react-slot";
import styles from "./table.module.scss";
import { Icon } from "../../media/Icon/Icon";
import { composeEventHandlers } from "../../_internal/composeEventHandlers";
import { ChevronDownIcon } from "@/icon";
import { useWimTranslation } from "@/i18n/useWimTranslation";
import { dataDisplayNs } from "@/i18n/generated/data-display";

export { useTableSort, getNextSortDirection } from "./useTableSort";
export type { SortDirection, SortConfig, UseTableSortOptions, UseTableSortReturn } from "./useTableSort";

export interface TableProps extends React.TableHTMLAttributes<HTMLTableElement> {
  /** Whether to render as a child element. */
  asChild?: boolean;
  /** Whether to show striped (zebra) rows */
  striped?: boolean;
  /** Whether to show borders between cells */
  bordered?: boolean;
  /** Whether rows highlight on hover */
  hoverable?: boolean;
  /** Whether to take full width of parent */
  fullWidth?: boolean;
  /** Whether the header sticks to the top while scrolling */
  stickyHeader?: boolean;
  /** Scrollbar style of the container */
  scrollbar?: "default" | "subtle" | "hidden";
  /**
   * Mobile view: switch to a card layout below a container width.
   * `true` / `"sm"` switches under 576px, `"md"` under 768px (the old default).
   */
  mobileCard?: boolean | "sm" | "md";
  /** Height of the container (enables vertical scrolling) */
  height?: string | number;
  /** Maximum height of the container (enables vertical scrolling) */
  maxHeight?: string | number;
  /** Additional class name for the scroll container */
  containerClassName?: string;
  /**
   * Add outer border and border-radius to the container (DataGrid look)
   */
  card?: boolean;
}

const Table = React.forwardRef<HTMLTableElement, TableProps>(
  (
    {
      asChild = false,
      striped = false,
      bordered = false,
      hoverable = false,
      fullWidth = false,
      stickyHeader = false,
      scrollbar = "default",
      mobileCard = false,
      height,
      maxHeight,
      containerClassName,
      card = false,
      className,
      children,
      ...props
    },
    ref,
  ) => {
    const { t } = useWimTranslation(dataDisplayNs);
    const scrolls = Boolean(height || maxHeight);
    const containerStyle: React.CSSProperties = {
      height,
      maxHeight,
      overflow: scrolls ? "auto" : undefined,
    };

    const Component = asChild ? Slot : "table";

    return (
      // `container-type` は外枠（.container）とは別要素に置く。同じ要素だと
      // コンテナクエリで自分の border を外せない（DataGrid と同じ理由）。
      <div className={styles.scope}>
        <div
          className={classNames(
            styles.container,
            stickyHeader && styles.sticky,
            scrollbar === "subtle" && styles.subtleScrollbar,
            scrollbar === "hidden" && styles.noScrollbar,
            card && styles.cardContainer,
            containerClassName,
          )}
          style={containerStyle}
          // スクロールする枠は Tab で止まるので、表と同じ名前を付ける（T498）。ランドマークは増やさない
          tabIndex={scrolls ? 0 : undefined}
          role={scrolls ? "group" : "none"}
          aria-label={scrolls ? (props["aria-label"] ?? t("table.scroll_area")) : undefined}
          aria-labelledby={scrolls ? props["aria-labelledby"] : undefined}
          data-testid="table-container"
        >
          <Component
            className={classNames(
              styles.root,
              striped && styles.striped,
              bordered && styles.bordered,
              hoverable && styles.hoverable,
              fullWidth && styles.fullWidth,
              stickyHeader && styles.stickyHeader,
              mobileCard === "md" ? styles.mobileCardMd : mobileCard && styles.mobileCard,
              "wim-table",
              className,
            )}
            ref={ref}
            data-testid="table-root"
            {...(props as React.TableHTMLAttributes<HTMLTableElement>)}
          >
            <Slottable>{children}</Slottable>
          </Component>
        </div>
      </div>
    );
  },
);

export interface TableHeaderProps extends React.HTMLAttributes<HTMLTableSectionElement> {
  /** Whether to render as a child element. */
  asChild?: boolean;
}
export const TableHeader = React.forwardRef<HTMLTableSectionElement, TableHeaderProps>(
  ({ asChild = false, className, children, ...props }, ref) => {
    const Component = asChild ? Slot : "thead";
    return (
      <Component
        // thead 自身のクラスは持たない（T242）。地色は `.row` の白に隠れて一度も
        // 見えていなかったので消した。区切りは `.head` の帯（T241）が描く。
        className={className}
        ref={ref}
        data-testid="table-header"
        {...(props as React.HTMLAttributes<HTMLTableSectionElement>)}
      >
        <Slottable>{children}</Slottable>
      </Component>
    );
  },
);

export interface TableBodyProps extends React.HTMLAttributes<HTMLTableSectionElement> {
  /** Whether to render as a child element. */
  asChild?: boolean;
}
export const TableBody = React.forwardRef<HTMLTableSectionElement, TableBodyProps>(
  ({ asChild = false, className, children, ...props }, ref) => {
    const Component = asChild ? Slot : "tbody";
    return (
      <Component
        className={classNames(styles.body, className)}
        ref={ref}
        data-testid="table-body"
        {...(props as React.HTMLAttributes<HTMLTableSectionElement>)}
      >
        <Slottable>{children}</Slottable>
      </Component>
    );
  },
);

export interface TableFooterProps extends React.HTMLAttributes<HTMLTableSectionElement> {
  /** Whether to render as a child element. */
  asChild?: boolean;
}
export const TableFooter = React.forwardRef<HTMLTableSectionElement, TableFooterProps>(
  ({ asChild = false, className, children, ...props }, ref) => {
    const Component = asChild ? Slot : "tfoot";
    return (
      <Component
        // `thead` / `tbody` と同じく要素セレクタで書く流儀に揃えた（T58）。
        className={className}
        ref={ref}
        data-testid="table-footer"
        {...(props as React.HTMLAttributes<HTMLTableSectionElement>)}
      >
        <Slottable>{children}</Slottable>
      </Component>
    );
  },
);

export interface TableRowProps extends React.HTMLAttributes<HTMLTableRowElement> {
  /** Whether to render as a child element. */
  asChild?: boolean;
  /** Whether the row is in the selected state */
  selected?: boolean;
}

export const TableRow = React.forwardRef<HTMLTableRowElement, TableRowProps>(
  ({ asChild = false, selected = false, className, children, ...props }, ref) => {
    const Component = asChild ? Slot : "tr";
    return (
      <Component
        className={classNames(styles.row, selected && styles.selected, className)}
        ref={ref}
        data-testid="table-row"
        {...(props as React.HTMLAttributes<HTMLTableRowElement>)}
      >
        <Slottable>{children}</Slottable>
      </Component>
    );
  },
);

export interface TableHeadProps extends React.ThHTMLAttributes<HTMLTableCellElement> {
  /** Whether to render as a child element. */
  asChild?: boolean;
  /** Whether the column is sortable */
  sortable?: boolean;
  /** Current sort direction of the column */
  sortDirection?: "asc" | "desc" | "none";
  /** Callback when the sortable header is activated */
  onSort?: (e: React.SyntheticEvent) => void;
  /** Whether this is a selection (checkbox) column */
  selection?: boolean;
  /** Whether the cell sticks to the left edge while scrolling */
  stickyLeft?: boolean;
  /** Whether the cell sticks to the right edge while scrolling */
  stickyRight?: boolean;
  /** Offset from the left edge when stickyLeft is set */
  leftOffset?: string | number;
  /** Offset from the right edge when stickyRight is set */
  rightOffset?: string | number;
  /** z-index applied to the sticky cell */
  stickyZIndex?: number;
}

export const TableHead = React.forwardRef<HTMLTableCellElement, TableHeadProps>(
  (
    {
      asChild = false,
      sortable = false,
      sortDirection = "none",
      onSort,
      selection = false,
      stickyLeft = false,
      stickyRight = false,
      leftOffset,
      rightOffset,
      stickyZIndex,
      className,
      style,
      children,
      ...props
    },
    ref,
  ) => {
    const Component = asChild ? Slot : "th";
    return (
      <Component
        className={classNames(
          styles.head,
          sortable && styles.sortable,
          selection && styles.selection,
          stickyLeft && styles.stickyLeft,
          stickyRight && styles.stickyRight,
          className,
        )}
        style={{
          ...style,
          left: stickyLeft ? (leftOffset !== undefined ? leftOffset : 0) : undefined,
          right: stickyRight ? (rightOffset !== undefined ? rightOffset : 0) : undefined,
          zIndex: stickyZIndex !== undefined ? stickyZIndex : undefined,
        }}
        ref={ref}
        data-testid="table-head"
        {...(props as React.ThHTMLAttributes<HTMLTableCellElement>)}
        onClick={composeEventHandlers(props.onClick, sortable ? onSort : undefined)}
        tabIndex={props.tabIndex !== undefined ? props.tabIndex : sortable ? 0 : undefined}
        aria-sort={
          sortable ? (sortDirection === "asc" ? "ascending" : sortDirection === "desc" ? "descending" : "none") : undefined
        }
        onKeyDown={(e: React.KeyboardEvent<HTMLTableCellElement>) => {
          // 中のボタンや入力欄で押したキーは、その要素のもの。見出しにフォーカスがあるときだけ並べ替える
          if (sortable && onSort && e.target === e.currentTarget && (e.key === "Enter" || e.key === " ")) {
            e.preventDefault();
            onSort(e);
          }
          props.onKeyDown?.(e);
        }}
      >
        <div className={styles.headContent}>
          <Slottable>{children}</Slottable>
          {sortable && (
            <span className={classNames(styles.sortIcon, styles[sortDirection])}>
              <Icon component={ChevronDownIcon} size="sm" />
            </span>
          )}
        </div>
      </Component>
    );
  },
);

export interface TableCellProps extends React.TdHTMLAttributes<HTMLTableCellElement> {
  /** Whether to render as a child element. */
  asChild?: boolean;
  /** Whether this is a selection (checkbox) cell */
  selection?: boolean;
  /** Header label shown in the mobile card layout */
  label?: string;
  /** Whether the cell sticks to the left edge while scrolling */
  stickyLeft?: boolean;
  /** Whether the cell sticks to the right edge while scrolling */
  stickyRight?: boolean;
  /** Offset from the left edge when stickyLeft is set */
  leftOffset?: string | number;
  /** Offset from the right edge when stickyRight is set */
  rightOffset?: string | number;
  /** z-index applied to the sticky cell */
  stickyZIndex?: number;
}

export const TableCell = React.forwardRef<HTMLTableCellElement, TableCellProps>(
  (
    {
      asChild = false,
      selection = false,
      label,
      stickyLeft = false,
      stickyRight = false,
      leftOffset,
      rightOffset,
      stickyZIndex,
      className,
      style,
      children,
      ...props
    },
    ref,
  ) => {
    const Component = asChild ? Slot : "td";
    return (
      <Component
        className={classNames(
          styles.cell,
          selection && styles.selection,
          stickyLeft && styles.stickyLeft,
          stickyRight && styles.stickyRight,
          className,
        )}
        style={{
          ...style,
          left: stickyLeft ? (leftOffset !== undefined ? leftOffset : 0) : undefined,
          right: stickyRight ? (rightOffset !== undefined ? rightOffset : 0) : undefined,
          zIndex: stickyZIndex !== undefined ? stickyZIndex : undefined,
        }}
        data-label={label}
        ref={ref}
        data-testid="table-cell"
        {...(props as React.TdHTMLAttributes<HTMLTableCellElement>)}
      >
        <Slottable>{children}</Slottable>
      </Component>
    );
  },
);

Table.displayName = "Table";
TableHeader.displayName = "Table.Header";
TableBody.displayName = "Table.Body";
TableFooter.displayName = "Table.Footer";
TableRow.displayName = "Table.Row";
TableHead.displayName = "Table.Head";
TableCell.displayName = "Table.Cell";

const TableComponent = Table as typeof Table & {
  Header: typeof TableHeader;
  Body: typeof TableBody;
  Footer: typeof TableFooter;
  Row: typeof TableRow;
  Head: typeof TableHead;
  Cell: typeof TableCell;
};

TableComponent.Header = TableHeader;
TableComponent.Body = TableBody;
TableComponent.Footer = TableFooter;
TableComponent.Row = TableRow;
TableComponent.Head = TableHead;
TableComponent.Cell = TableCell;

export { TableComponent as Table };
export default TableComponent;

