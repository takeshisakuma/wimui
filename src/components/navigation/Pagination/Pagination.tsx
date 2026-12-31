import React, { useEffect, useMemo, useRef, useState } from "react";
import { useWimTranslation } from "@/i18n/useWimTranslation";
import { commonNs } from "@/i18n/generated/common";
import classNames from "classnames";
import { Slot, Slottable } from "@radix-ui/react-slot";
import { Icon } from "../../media/Icon/Icon";
import { Select } from "../../form/Select/Select";
import { Input } from "../../form/Input/Input";
import { Button } from "../../form/Button/Button";
import { useAnnounce } from "../../_internal/useAnnounce";
import { isComposingKey } from "../../_internal/composingKey";
import styles from "./pagination.module.scss";
import { ChevronLeftIcon, ChevronRightIcon } from "@/icon";

export type PaginationPageProps = React.ComponentPropsWithoutRef<"button"> & {
  /**
   * If true, merge page button props onto the child.
   */
  asChild?: boolean;
  /** Page number this control represents */
  /**
   * @deprecated Has no effect: the page number shown is the child text. Will be removed in a future
   * version. (`renderPage` still receives `page` in its props to build links.)
   */
  page?: number;
  /** Whether this page is the current page */
  isActive?: boolean;
};

/**
 * Page number control used by Pagination. Supports asChild for URL-based links.
 */
export const PaginationPage = React.forwardRef<HTMLButtonElement, PaginationPageProps>(
  ({ asChild = false, className, children, page: _page, isActive, ...props }, ref) => {
    const Comp = asChild ? Slot : "button";
    return (
      <Comp
        ref={ref}
        type={asChild ? undefined : "button"}
        className={classNames(styles.button, className)}
        aria-current={isActive ? "page" : undefined}
        {...props}
      >
        {asChild ? <Slottable>{children}</Slottable> : children}
      </Comp>
    );
  },
);

PaginationPage.displayName = "PaginationPage";

export type PaginationPageRenderProps = React.ComponentPropsWithoutRef<"button"> & {
  page: number;
  isActive: boolean;
};

export interface PaginationProps {
  /** Total number of items */
  total: number;
  /** Number of items per page */
  pageSize?: number;
  /** Current page number (1-indexed) */
  current?: number;
  /** Callback function when page changes */
  onChange?: (page: number, pageSize: number) => void;
  /** Callback function when page size changes */
  onPageSizeChange?: (pageSize: number) => void;
  /** Number of sibling pages to show around the current page */
  siblingCount?: number;
  /** Additional class names */
  className?: string;
  /**
   * If true, merge nav props onto the child element.
   */
  asChild?: boolean;
  /** Optional child used when asChild is true */
  children?: React.ReactNode;
  /**
   * Custom renderer for page number controls. Defaults to PaginationPage.
   * Useful for URL-based pagination (e.g. wrap with a Link via PaginationPage asChild).
   */
  renderPage?: (page: number, props: PaginationPageRenderProps) => React.ReactNode;
  /** Whether to show a simplified version */
  simple?: boolean;
  /** Whether to hide the pagination if there is only one page */
  hideOnSinglePage?: boolean;
  /** Whether to show the page size changer */
  showSizeChanger?: boolean;
  /** Page size options for the page size changer */
  pageSizeOptions?: number[];
  /** Function to display the total count */
  showTotal?: (total: number, range: [number, number]) => React.ReactNode;
  /** Whether to show quick jumper */
  showQuickJumper?: boolean;
  /** Labels for internationalization */
  labels?: {
    prevPage?: string;
    nextPage?: string;
    pageAriaLabel?: (page: number) => string;
    itemsPerPage?: string;
    goTo?: string;
    go?: string;
    pageSizeAriaLabel?: string;
    jumpToPageAriaLabel?: string;
    navAriaLabel?: string;
    totalLabel?: string;
    /** Announced to screen readers when the page changes. Receives the current page and the page count. */
    pageStatus?: (current: number, totalPages: number) => string;
  };
  /** Accessible name for the navigation landmark. Takes precedence over `labels.navAriaLabel`. */
  "aria-label"?: string;
  /** ID of the element that labels the navigation landmark. Takes precedence over `aria-label`. */
  "aria-labelledby"?: string;
}

const ELLIPSIS = "...";

export const Pagination = ({
  total,
  pageSize = 10,
  current = 1,
  onChange,
  onPageSizeChange,
  siblingCount = 1,
  className,
  asChild = false,
  children,
  renderPage,
  hideOnSinglePage = false,
  simple = false,
  showSizeChanger = false,
  pageSizeOptions = [10, 20, 50, 100],
  showTotal,
  showQuickJumper = false,
  labels = {},
  // 標準の属性でも名前を付けられる（T341）。以前は受ける口が無く、渡しても黙って捨てられていた。
  "aria-label": ariaLabelAttr,
  "aria-labelledby": ariaLabelledBy,
}: PaginationProps) => {
  const { t } = useWimTranslation(commonNs);
  const {
    prevPage = t("a11y.go_to_prev_page"),
    nextPage = t("a11y.go_to_next_page"),
    pageAriaLabel = (page: number) => t("a11y.go_to_page", { page: String(page) }),
    itemsPerPage = t("pagination.items_per_page"),
    goTo = t("pagination.go_to"),
    go = t("pagination.go"),
    pageSizeAriaLabel = t("a11y.items_per_page"),
    jumpToPageAriaLabel = t("a11y.jump_to_page"),
    navAriaLabel = t("a11y.pagination_nav"),
    pageStatus = (page: number, pages: number) =>
      t("pagination.page_status", { current: String(page), total: String(pages) }),
  } = labels;

  const [internalPageSize, setInternalPageSize] = useState(pageSize);
  // 一覧で選んだ件数は残し、prop が変わったときだけ、その値に合わせる
  const [prevPageSize, setPrevPageSize] = useState(pageSize);
  if (pageSize !== prevPageSize) {
    setPrevPageSize(pageSize);
    setInternalPageSize(pageSize);
  }
  const [jumpValue, setJumpValue] = useState("");

  const currentPageSize = internalPageSize;
  const totalPages = Math.ceil(total / currentPageSize);

  // ページが変わったことを、読み上げで告げる。「次へ」を押してもフォーカスは同じボタンに残り、
  // 変わるのは利用者が置いた中身（表の行など）なので、告げないと、押して何が起きたかが分からない
  // （ナレーター + Chrome の実機で、DataGrid のページ送りが無音だった）。最初の描画では告げない。
  // 告げるのはページが変わったときだけ（総ページ数が変わっただけでは告げない）
  const { announce, region: status } = useAnnounce();
  const announcedPage = useRef(current);
  useEffect(() => {
    if (announcedPage.current === current) return;
    announcedPage.current = current;
    announce(pageStatus(current, totalPages));
    // eslint-disable-next-line react-hooks/exhaustive-deps -- ページが変わったときだけ告げる
  }, [current]);

  const paginationRange = useMemo(() => {
    // 現在のページ + 両側の siblingCount + 最初 + 最後 + 省略記号 2 つ
    const totalNumbers = 2 * siblingCount + 5;

    // Case 1: If the number of pages is less than the page numbers we want to show
    if (totalNumbers >= totalPages) {
      return Array.from({ length: totalPages }, (_, i) => i + 1);
    }

    const leftSiblingIndex = Math.max(current - siblingCount, 1);
    const rightSiblingIndex = Math.min(current + siblingCount, totalPages);

    const shouldShowLeftDots = leftSiblingIndex > 2;
    const shouldShowRightDots = rightSiblingIndex < totalPages - 2;

    const firstPageIndex = 1;
    const lastPageIndex = totalPages;

    if (!shouldShowLeftDots && shouldShowRightDots) {
      let leftItemCount = 3 + 2 * siblingCount;
      let leftRange = Array.from({ length: leftItemCount }, (_, i) => i + 1);
      return [...leftRange, ELLIPSIS, totalPages];
    }

    if (shouldShowLeftDots && !shouldShowRightDots) {
      let rightItemCount = 3 + 2 * siblingCount;
      let rightRange = Array.from(
        { length: rightItemCount },
        (_, i) => totalPages - rightItemCount + i + 1,
      );
      return [firstPageIndex, ELLIPSIS, ...rightRange];
    }

    if (shouldShowLeftDots && shouldShowRightDots) {
      let middleRange = Array.from(
        { length: rightSiblingIndex - leftSiblingIndex + 1 },
        (_, i) => leftSiblingIndex + i,
      );
      return [
        firstPageIndex,
        ELLIPSIS,
        ...middleRange,
        ELLIPSIS,
        lastPageIndex,
      ];
    }

    return [];
  }, [totalPages, siblingCount, current]);

  if (hideOnSinglePage && totalPages <= 1) return null;

  const handlePageChange = (page: number) => {
    if (page < 1 || page > totalPages || page === current) return;
    onChange?.(page, currentPageSize);
  };

  const handlePageSizeChange = (newSize: number) => {
    setInternalPageSize(newSize);
    onPageSizeChange?.(newSize);
    // Reset to page 1 when changing page size
    onChange?.(1, newSize);
  };

  const executeJump = () => {
    const page = parseInt(jumpValue);
    if (!isNaN(page) && page >= 1 && page <= totalPages) {
      handlePageChange(page);
      setJumpValue("");
    }
  };

  const handleQuickJump = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (isComposingKey(e)) return;
    if (e.key === "Enter") {
      executeJump();
    }
  };

  const startItem = Math.min((current - 1) * currentPageSize + 1, total);
  const endItem = Math.min(current * currentPageSize, total);

  const Nav = asChild ? Slot : "nav";

  const renderPageNumber = (page: number) => {
    const isActive = page === current;
    const pageProps: PaginationPageRenderProps = {
      page,
      isActive,
      onClick: () => handlePageChange(page),
      "aria-label": pageAriaLabel(page),
    };

    if (renderPage) {
      return renderPage(page, pageProps);
    }

    return <PaginationPage {...pageProps}>{page}</PaginationPage>;
  };

  // Simple mode rendering
  if (simple) {
    return (
      <Nav
        className={classNames("wim-pagination", 
          styles.root,
          styles.simple,
          className,
        )}
        aria-label={ariaLabelledBy ? undefined : (ariaLabelAttr ?? navAriaLabel)}
        aria-labelledby={ariaLabelledBy}
      >
        <Slottable>{children}</Slottable>
        {status}
        <ul className={styles.root}>
          <li
            className={classNames(
              styles.item,
              current === 1 && styles.disabled,
            )}
          >
            <button
              type="button"
              className={styles.button}
              onClick={() => handlePageChange(current - 1)}
              aria-disabled={current === 1 || undefined}
              aria-label={prevPage}
            >
              <Icon component={ChevronLeftIcon} size="sm" />
            </button>
          </li>
          <li className={classNames(styles.item, styles.simplePager)}>
            <span>
              {current} / {Math.max(totalPages, 1)}
            </span>
          </li>
          <li
            className={classNames(
              styles.item,
              current >= totalPages && styles.disabled,
            )}
          >
            <button
              type="button"
              className={styles.button}
              onClick={() => handlePageChange(current + 1)}
              aria-disabled={current >= totalPages || undefined}
              aria-label={nextPage}
            >
              <Icon component={ChevronRightIcon} size="sm" />
            </button>
          </li>
        </ul>
      </Nav>
    );
  }

  return (
    <div className={classNames("wim-pagination", styles.container, className)}>
      <div className={styles.wrapper}>
        {showTotal && (
          <div className={styles.total}>
            {showTotal(total, [startItem, endItem])}
          </div>
        )}
        <Nav className={styles.root} aria-label={ariaLabelledBy ? undefined : (ariaLabelAttr ?? navAriaLabel)} aria-labelledby={ariaLabelledBy}>
          <Slottable>{children}</Slottable>
        {status}
          <ul className={styles.root}>
            {/* Previous Button */}
            <li
              className={classNames(
                styles.item,
                current === 1 && styles.disabled,
              )}
            >
              <button
                type="button"
                className={styles.button}
                onClick={() => handlePageChange(current - 1)}
                aria-disabled={current === 1 || undefined}
                aria-label={prevPage}
              >
                <Icon component={ChevronLeftIcon} size="sm" />
              </button>
            </li>

            {/* Mobile Page Indicator */}
            <li className={classNames(styles.item, styles.mobileIndicator)}>
              <span>
                {current} / {Math.max(totalPages, 1)}
              </span>
            </li>

            {/* Page Numbers */}
            {paginationRange.map((pageNumber, index) => {
              if (pageNumber === ELLIPSIS) {
                return (
                  <li
                    key={`ellipsis-${index}`}
                    className={classNames(styles.item, styles.ellipsis)}
                    aria-hidden="true"
                  >
                    {ELLIPSIS}
                  </li>
                );
              }

              return (
                <li
                  key={pageNumber}
                  className={classNames(
                    styles.item,
                    styles.number,
                    pageNumber === current && styles.active,
                  )}
                >
                  {renderPageNumber(pageNumber as number)}
                </li>
              );
            })}

            {/* Next Button。端のページでは disabled 属性ではなく aria-disabled にする（前へ・ジャンプの Go も同じ）。
                disabled にすると、最後のページへ押して進んだ直後にフォーカスが body へ落ちる（T454）。押下は handlePageChange が止める */}
            <li
              className={classNames(
                styles.item,
                current >= totalPages && styles.disabled,
              )}
            >
              <button
                type="button"
                className={styles.button}
                onClick={() => handlePageChange(current + 1)}
                aria-disabled={current >= totalPages || undefined}
                aria-label={nextPage}
              >
                <Icon component={ChevronRightIcon} size="sm" />
              </button>
            </li>
          </ul>
        </Nav>

        {/* Page Size Changer */}
        {showSizeChanger && (
          <div className={styles.sizeChanger}>
            <Select
              value={String(currentPageSize)}
              onChange={(val) => handlePageSizeChange(Number(val))}
              options={pageSizeOptions.map((size) => ({
                label: `${size} ${itemsPerPage}`,
                value: String(size),
              }))}
              width="auto"
              aria-label={pageSizeAriaLabel}
            />
          </div>
        )}

        {/* Quick Jumper */}
        {showQuickJumper && (
          <div className={styles.quickJumper}>
            <span>{goTo}</span>
            <Input
              type="number"
              min={1}
              max={totalPages}
              value={jumpValue}
              onChange={(e) => setJumpValue(e.target.value)}
              onKeyDown={handleQuickJump}
              width="60px"
              aria-label={jumpToPageAriaLabel}
            />
            <Button
              size="sm"
              variant="outline"
              onClick={executeJump}
              aria-disabled={!jumpValue || undefined}
            >
              {go}
            </Button>
          </div>
        )}
      </div>
    </div>
  );
};

export default Pagination;
