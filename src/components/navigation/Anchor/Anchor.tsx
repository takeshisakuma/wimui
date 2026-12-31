import React, { useState, useCallback, useEffect, useLayoutEffect, useRef } from "react";
import classNames from "classnames";
import { scrollBehavior } from "../../_internal/scrollBehavior";
import styles from "./anchor.module.scss";
import { observeMove } from "../../_internal/observeMove";

export interface AnchorLinkItem {
  /** Unique key for the link */
  key: string;
  /** Target anchor href (e.g. #section1) */
  href: string;
  /** Title of the anchor link */
  title: React.ReactNode;
  /** Children of the anchor link */
  children?: AnchorLinkItem[];
}

export interface AnchorProps {
  /** Array of anchor link configurations */
  items: AnchorLinkItem[];
  /** Bounding distance (in pixels) for triggering active state */
  bounds?: number;
  /** Offset (in pixels) from top when clicking to scroll */
  offset?: number;
  /** Orientation of the anchor links */
  direction?: "vertical" | "horizontal";
  /** Additional class names */
  className?: string;
  /** Style attribute */
  style?: React.CSSProperties;
  /** Accessible name. When set, the anchor is exposed as a navigation landmark with this name. */
  "aria-label"?: string;
  /** ID of the element that labels the anchor. Takes precedence over `aria-label`. */
  "aria-labelledby"?: string;
}

/** リンクが指す節。日本語などの id は、href では `%E3%81%82` の形で書かれることがある */
const findSection = (href: string): HTMLElement | null => {
  const id = href.replace("#", "");
  const element = document.getElementById(id);
  if (element) return element;
  try {
    return document.getElementById(decodeURIComponent(id));
  } catch {
    return null;
  }
};

export const Anchor = ({
  items = [],
  bounds = 5,
  offset = 0,
  direction = "vertical",
  className,
  style,
  // 名前を渡したときは、根を navigation のランドマークにして、そこへ付ける（T341 の測り残し）。以前は
  // 受ける口が無く、渡しても捨てられていた。名前を渡さなければ、これまでどおりロールを付けない
  // （名前の無い navigation を増やさない）。
  "aria-label": ariaLabel,
  "aria-labelledby": ariaLabelledBy,
}: AnchorProps) => {
  const [activeId, setActiveId] = useState<string>("");
  const [markerStyle, setMarkerStyle] = useState<React.CSSProperties>({});
  const containerRef = useRef<HTMLDivElement>(null);

  const handleClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    href: string,
  ) => {
    // 新しいタブで開く操作（Ctrl・⌘・Shift・Alt）と、ページの中に行き先が無いリンクは、ブラウザに任せる
    if (e.ctrlKey || e.metaKey || e.shiftKey || e.altKey) return;
    const element = findSection(href);
    if (element) {
      e.preventDefault();
      window.scrollTo({
        // offsetTop は、位置を指定した親からの距離なので、節がその中にあるとずれる
        top: element.getBoundingClientRect().top + window.scrollY - offset,
        behavior: scrollBehavior(),
      });
      // Immediately set active ID for smoother UI feedback
      setActiveId(href);
    }
  };

  /*
   * 現在地の判定と、印の位置の計測は、どちらも描画の前に済ませる（layout effect）。
   * 描画のあと（effect）でやると、「まだ現在地が無い」「リンクは現在地だが印が無い」という途中の
   * 姿がそれぞれ 1 フレームずつ画面に出る（実測: 80 回の表示のうち 66 回で、印の無いフレームが
   * 1〜3 枚描かれた）。
   */
  useLayoutEffect(() => {
    const handleScroll = () => {
      const getAllLinks = (
        links: AnchorLinkItem[],
        parentHref?: string,
      ): { href: string; parentHref?: string }[] => {
        let flat: { href: string; parentHref?: string }[] = [];
        links.forEach((link) => {
          flat.push({ href: link.href, parentHref });
          if (link.children) {
            flat = flat.concat(
              getAllLinks(link.children, parentHref || link.href),
            );
          }
        });
        return flat;
      };

      const flatLinks = getAllLinks(items);
      let currentActiveId = "";

      // Check if we are at the bottom of the page
      const scrollTop = window.scrollY || document.documentElement.scrollTop;
      const scrollHeight = document.documentElement.scrollHeight;
      const clientHeight = document.documentElement.clientHeight;
      // Use a small threshold for rounding differences and ensure we've actually scrolled
      const isAtBottom =
        scrollTop > 0 && Math.ceil(scrollTop + clientHeight) >= scrollHeight;

      if (isAtBottom && flatLinks.length > 0) {
        const lastLink = flatLinks[flatLinks.length - 1];
        if (direction === "horizontal" && lastLink.parentHref) {
          currentActiveId = lastLink.parentHref;
        } else {
          currentActiveId = lastLink.href;
        }
      } else {
        for (const link of flatLinks) {
          const element = findSection(link.href);
          if (element) {
            const rect = element.getBoundingClientRect();
            if (rect.top <= offset + bounds) {
              // In horizontal mode, if the item is nested, highlight the parent instead
              if (direction === "horizontal" && link.parentHref) {
                currentActiveId = link.parentHref;
              } else {
                currentActiveId = link.href;
              }
            } else {
              break;
            }
          }
        }
      }

      if (currentActiveId && currentActiveId !== activeId) {
        setActiveId(currentActiveId);
      }
    };

    window.addEventListener("scroll", handleScroll);
    // スクロールしなくても、節の位置は変わる ── 途中の中身の高さが変わったとき（開いたアコーディオン・
    // 遅れて読み込まれる画像）と、窓の大きさが変わって文が折り返したとき。以前は scroll しか聞いて
    // おらず、節が画面の下へ動いても、現在地は元の節のままだった（2026-10-12 に実測）。
    window.addEventListener("resize", handleScroll);
    const allHrefs = (links: AnchorLinkItem[]): string[] =>
      links.flatMap((link) => [link.href, ...(link.children ? allHrefs(link.children) : [])]);
    const stopObservingMoves = allHrefs(items)
      .map(findSection)
      .filter((element): element is HTMLElement => element !== null)
      .map((element) => observeMove(element, handleScroll));
    handleScroll(); // Initialize

    return () => {
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("resize", handleScroll);
      stopObservingMoves.forEach((stop) => stop());
    };
  }, [items, offset, bounds, activeId, direction]);

  const measureMarker = useCallback(() => {
    if (!activeId || !containerRef.current) return;
    const activeLink = containerRef.current.querySelector(
      `a[href="${activeId}"]`,
    ) as HTMLElement;

    if (activeLink) {
      const containerRect = containerRef.current.getBoundingClientRect();

      if (direction === "vertical") {
        const rect = activeLink.getBoundingClientRect();
        setMarkerStyle({
          top: rect.top - containerRect.top,
          height: rect.height,
          opacity: 1,
        });
      } else {
        const listScrollContainer = containerRef.current.querySelector(
          `.${styles.list}`,
        ) as HTMLElement;

        if (listScrollContainer) {
          const linkRect = activeLink.getBoundingClientRect();
          const listRect = listScrollContainer.getBoundingClientRect();

          const itemOffsetLeft =
            linkRect.left - listRect.left + listScrollContainer.scrollLeft;
          const scrollTarget =
            itemOffsetLeft - listRect.width / 2 + linkRect.width / 2;

          const maxScroll = listScrollContainer.scrollWidth - listRect.width;
          // Clamp the scroll target so it doesn't try to scroll past bounds
          const clampedScrollTarget = Math.max(
            0,
            Math.min(scrollTarget, maxScroll),
          );

          // We calculate where the item will visually end up after the scroll finishes
          const finalLeft =
            itemOffsetLeft -
            clampedScrollTarget +
            (listRect.left - containerRect.left);

          setMarkerStyle({
            left: finalLeft,
            width: linkRect.width,
            opacity: 1,
          });

          listScrollContainer.scrollTo({
            left: clampedScrollTarget,
            behavior: scrollBehavior(),
          });
        } else {
          const rect = activeLink.getBoundingClientRect();
          setMarkerStyle({
            left: rect.left - containerRef.current.getBoundingClientRect().left,
            width: rect.width,
            opacity: 1,
          });
        }
      }
    } else {
      setMarkerStyle({ opacity: 0 });
    }
  }, [activeId, direction]);

  useLayoutEffect(() => {
    measureMarker();
  }, [measureMarker]);

  // 印の位置と大きさは、以前は現在地が変わったときにしか測り直さなかった（T331）。リンクの大きさや
  // 位置は、現在地が同じままでも変わる ── フォントの読み込み・表示言語の切り替え・入れ物の幅。
  // そのたびに、印がリンクからずれたまま残っていた。根と各リンクの大きさを見て、変わったら測り直す。
  useEffect(() => {
    const root = containerRef.current;
    if (!root || typeof ResizeObserver === "undefined") return;
    const observer = new ResizeObserver(() => measureMarker());
    observer.observe(root);
    root.querySelectorAll("a").forEach((link) => observer.observe(link));
    return () => observer.disconnect();
  }, [measureMarker, items]);

  const renderLinks = (links: AnchorLinkItem[]) => {
    return (
      <ul
        className={classNames(
          styles.list,
          styles[direction],
        )}
      >
        {links.map((item) => (
          <li
            key={item.key}
            className={classNames(
              styles.item,
              activeId === item.href && styles.active,
            )}
          >
            <a
              href={item.href}
              className={styles.link}
              // 現在地は色と印でしか示していなかった。ページの中の位置なので `location`。
              aria-current={activeId === item.href ? "location" : undefined}
              onClick={(e) => handleClick(e, item.href)}
              title={typeof item.title === "string" ? item.title : undefined}
            >
              {item.title}
            </a>
            {item.children &&
              direction === "vertical" &&
              renderLinks(item.children)}
          </li>
        ))}
      </ul>
    );
  };

  return (
    <div
      className={classNames("wim-anchor", 
        styles.root,
        styles[direction],
        className,
      )}
      style={style}
      ref={containerRef}
      role={ariaLabel || ariaLabelledBy ? "navigation" : undefined}
      aria-label={ariaLabelledBy ? undefined : ariaLabel}
      aria-labelledby={ariaLabelledBy}
    >
      <div className={styles.ink}>
        <span className={styles.inkBall} style={markerStyle} />
      </div>
      {renderLinks(items)}
    </div>
  );
};

export default Anchor;
