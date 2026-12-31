import React from "react";
import classNames from "classnames";
import { useWimTranslation } from "@/i18n/useWimTranslation";
import { formNs } from "@/i18n/generated/form";
import { Icon } from "../../media/Icon/Icon";
import { ExternalLinkIcon } from "@/icon";
import styles from "./source-citation.module.scss";

export interface SourceCitationProps {
  /** Title of the source */
  title: string;
  /** Source URL. When provided, renders as a clickable link. */
  url?: string;
  /** Brief excerpt or description of the source */
  description?: string;
  /** Numeric citation index shown as a badge (e.g. 1, 2, 3) */
  index?: number;
  /** Domain label shown below the title (auto-derived from url when omitted) */
  domain?: string;
  /** Additional CSS class */
  className?: string;
  /** Accessible name for the citation. */
  "aria-label"?: string;
  /** ID of the element that labels the citation. Takes precedence over `aria-label`. */
  "aria-labelledby"?: string;
}

function extractDomain(url: string): string {
  try {
    return new URL(url).hostname.replace(/^www\./, "");
  } catch {
    return url;
  }
}

/**
 * SourceCitation displays a single cited source with optional link, index badge, and description.
 * Use SourceCitationList to render multiple sources in a row.
 *
 * Composition Contract:
 * - Managed by: App consumption
 * - Scroll lock: No
 */
export const SourceCitation = ({
  title,
  url,
  description,
  index,
  domain: domainProp,
  className,
  // 標準の属性でも名前を付けられる（T341）。以前は受ける口が無く、渡しても黙って捨てられていた。
  "aria-label": ariaLabelAttr,
  "aria-labelledby": ariaLabelledBy,
}: SourceCitationProps) => {
  const { t } = useWimTranslation(formNs);
  const displayDomain = domainProp ?? (url ? extractDomain(url) : undefined);
  const builtInName = index != null ? t("source_citation.source_label", { index }) : title;
  const ariaLabel = ariaLabelledBy ? undefined : (ariaLabelAttr ?? builtInName);

  const content = (
    <>
      <div className={styles.header}>
        {index != null && (
          <span className={styles.index} aria-hidden="true">
            {index}
          </span>
        )}
        <span className={styles.title}>{title}</span>
        {url && (
          <Icon
            component={ExternalLinkIcon}
            size="xs"
            className={styles.externalIcon}
            aria-hidden="true"
          />
        )}
      </div>
      {displayDomain && <div className={styles.domain}>{displayDomain}</div>}
      {description && <p className={styles.description}>{description}</p>}
    </>
  );

  if (url) {
    return (
      <a
        href={url}
        target="_blank"
        rel="noopener noreferrer"
        className={classNames("wim-source-citation", styles.root, styles.link, className)}
        // リンクは中身の文字で名前が付くので、内蔵の名前（「ソース 1」）は付けない。付けると、見えている題名・
        // ドメインが名前から消え、見えている文字で音声操作できない（WCAG 2.5.3 / axe: label-content-name-mismatch）。
        aria-label={ariaLabelledBy ? undefined : ariaLabelAttr}
        aria-labelledby={ariaLabelledBy}
      >
        {content}
      </a>
    );
  }

  return (
    /* T205: リンクのとき（`<a href>`）と違い、素の `div` は generic ＝ 名前を
       付けられないロールなので `aria-label` が読み上げられない可能性がある
       （axe `aria-prohibited-attr`）。出典 1 件は「まとまり」なので `group`。 */
    <div className={classNames("wim-source-citation", styles.root, className)} role="group" aria-label={ariaLabel} aria-labelledby={ariaLabelledBy}>
      {content}
    </div>
  );
};

export interface SourceCitationListProps extends React.ComponentPropsWithoutRef<"div"> {
  /** Array of sources to display */
  sources: SourceCitationProps[];
  /** Additional CSS class */
  className?: string;
}

/**
 * SourceCitationList renders a horizontal scrollable list of SourceCitation items,
 * automatically assigning sequential index values.
 */
export const SourceCitationList = React.forwardRef<HTMLDivElement, SourceCitationListProps>(
  ({ sources, className, ...props }, ref) => {
    return (
      <div ref={ref} className={classNames(styles.list, className)} {...props}>
        {sources.map((source, i) => (
          // 同じ資料を 2 回引くことがあるので、番号も key に入れる
          <SourceCitation key={`${source.url ?? source.title}-${i}`} index={i + 1} {...source} />
        ))}
      </div>
    );
  }
);

SourceCitationList.displayName = "SourceCitationList";
