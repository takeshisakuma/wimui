import React, { useState, useMemo, useId, useEffect, useRef } from "react";
import { useWimTranslation } from "@/i18n/useWimTranslation";
import { formNs } from "@/i18n/generated/form";
import classNames from "classnames";
import { Checkbox } from "../../form/Checkbox/Checkbox";
import { Button } from "../../form/Button/Button";
import { BaseListItem } from "../../_internal/BaseListItem";
import { FieldTemplate } from "../FieldTemplate";
import { useAnnounce } from "../../_internal/useAnnounce";
import { getRovingIndex, isRovingKey } from "../../_internal/rovingIndex";
import { findTypeaheadIndex, isTypeaheadKey, useTypeahead } from "../../_internal/typeahead";
import { VirtualList } from "../../data-display/VirtualList/VirtualList";
import styles from "./transfer.module.scss";
import { useRequiredHint } from "../../_internal/useRequiredHint";

export type TransferLabels = {
  noData?: React.ReactNode;
  moveToTarget?: string;
  moveToSource?: string;
  statusMovedToTarget?: (count: number) => string;
  statusMovedToSource?: (count: number) => string;
};

export type TransferItem = {
  key: string;
  title: React.ReactNode;
  description?: string;
  disabled?: boolean;
};

export type TransferProps = {
  /** All items shown across the two lists */
  dataSource: TransferItem[];
  /** Keys of the items in the target (right) list */
  targetKeys?: string[];
  /** Callback when items are moved between the lists */
  onChange?: (
    targetKeys: string[],
    direction: "toLeft" | "toRight",
    moveKeys: string[],
  ) => void;
  /** Titles of the source and target lists */
  titles?: [React.ReactNode, React.ReactNode];
  /** Additional class names */
  className?: string;
  /** Inline styles */
  style?: React.CSSProperties;
  /** Whether the component is disabled */
  disabled?: boolean;
  /** Field label */
  label?: React.ReactNode;
  /** Error message */
  error?: string;
  /** Whether to show the required indicator */
  required?: boolean;
  /** Layout direction of label and field */
  layout?: "vertical" | "horizontal";
  /** Labels for internationalization */
  labels?: TransferLabels;
  /** ID of the group of the two lists */
  id?: string;
  /** Accessible name for the group of the two lists when no visible `label` is provided. */
  "aria-label"?: string;
  /** ID of the element that labels the group of the two lists when no visible `label` is provided. */
  "aria-labelledby"?: string;
  /** ID of the element that describes the group. Announced together with the error message. */
  "aria-describedby"?: string;
};

/** アイテム1件の固定高さ（px）。BaseListItem の padding + line-height から算出。 */
const ITEM_HEIGHT = 36;

/** この件数以上の場合に仮想化リストを使用する。 */
const VIRTUAL_THRESHOLD = 50;

// ─── TransferList ────────────────────────────────────────────────────────────

type TransferListProps = {
  data: TransferItem[];
  title: React.ReactNode;
  listType: "source" | "target";
  id: string;
  disabled: boolean;
  selectedKeys: string[];
  focusedKey: string | null;
  setFocusedKey: (key: string | null) => void;
  onSelect: (key: string) => void;
  onSelectAll: (keys: string[], listType: "source" | "target") => void;
  onKeyDown: (
    e: React.KeyboardEvent,
    listType: "source" | "target",
    data: TransferItem[],
  ) => void;
  labels?: TransferLabels;
  className?: string;
};

const TransferList = ({
  data,
  title,
  listType,
  id,
  disabled,
  selectedKeys,
  focusedKey,
  setFocusedKey,
  onSelect,
  onSelectAll,
  onKeyDown,
  labels = {},
  className,
}: TransferListProps) => {
  const { t } = useWimTranslation(formNs);
  const { noData = t("transfer.no_data") } = labels;
  const bodyRef = useRef<HTMLDivElement>(null);
  const vListRef = useRef<HTMLDivElement>(null);
  const [bodyHeight, setBodyHeight] = useState(0);

  // ResizeObserver で body の実際の高さを追跡（レスポンシブ対応）
  useEffect(() => {
    const el = bodyRef.current;
    if (!el) return;
    const ro = new ResizeObserver(([entry]) => {
      setBodyHeight(Math.floor(entry.contentRect.height));
    });
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  // キーボードナビゲーションでフォーカスキーが変わったとき、仮想リストをスクロールして表示する
  useEffect(() => {
    if (!focusedKey || !vListRef.current || bodyHeight === 0) return;
    const idx = data.findIndex((d) => d.key === focusedKey);
    if (idx === -1) return;
    const container = vListRef.current;
    const itemTop = idx * ITEM_HEIGHT;
    const itemBottom = itemTop + ITEM_HEIGHT;
    if (itemTop < container.scrollTop) {
      container.scrollTop = itemTop;
    } else if (itemBottom > container.scrollTop + bodyHeight) {
      container.scrollTop = itemBottom - bodyHeight;
    }
  }, [focusedKey, data, bodyHeight]);

  const listKeys = data.filter((d) => !d.disabled).map((d) => d.key);
  const listSelectedKeys = selectedKeys.filter((k) => listKeys.includes(k));
  const isAllSelected =
    listKeys.length > 0 && listSelectedKeys.length === listKeys.length;
  const isIndeterminate =
    listSelectedKeys.length > 0 && listSelectedKeys.length < listKeys.length;
  const activeDescendantId =
    focusedKey && data.some((d) => d.key === focusedKey)
      ? `${id}-${listType}-option-${focusedKey}`
      : undefined;

  const useVirtual = data.length >= VIRTUAL_THRESHOLD && bodyHeight > 0;

  const renderItem = (item: TransferItem, index: number) => (
    <BaseListItem
      id={`${id}-${listType}-option-${item.key}`}
      key={item.key}
      className={classNames(styles.item, focusedKey === item.key && styles.active)}
      disabled={disabled || item.disabled}
      active={focusedKey === item.key}
      onClick={() => {
        if (!item.disabled) {
          setFocusedKey(item.key);
          onSelect(item.key);
        }
      }}
      role="option"
      aria-selected={selectedKeys.includes(item.key)}
      aria-disabled={disabled || item.disabled}
      aria-setsize={useVirtual ? data.length : undefined}
      aria-posinset={useVirtual ? index + 1 : undefined}
      icon={
        <div
          className={classNames(
            styles.checkboxVisual,
            selectedKeys.includes(item.key) && styles.checked,
            (disabled || item.disabled) && styles.disabled,
          )}
          aria-hidden="true"
        />
      }
    >
      {item.title}
    </BaseListItem>
  );

  const titleStr = typeof title === "string" ? title : "";

  return (
    <div className={classNames(styles.list, className)}>
      <div className={styles.header}>
        <Checkbox
          checked={isAllSelected}
          indeterminate={isIndeterminate}
          onChange={() => onSelectAll(listKeys, listType)}
          disabled={disabled || listKeys.length === 0}
        >
          <span className={styles.headerTitle} title={titleStr}>
            {title}
          </span>
        </Checkbox>
        <span className={styles.headerCount}>
          {listSelectedKeys.length}/{data.length}
        </span>
      </div>
      <div
        ref={bodyRef}
        className={styles.body}
        /* 空のときに `listbox` を外すのは `aria-required-children` を避けるため。
           ただし**ロールを外しても `aria-label` は残っていた** ── generic に
           名前を付けている状態で、axe が `aria-prohibited-attr` で警告する
           （incomplete なので CI は黙っていた。T205）。空のパネルも「まとまり」
           としては名前を持てるので `group` に落とす。 */
        role={data.length > 0 ? "listbox" : "group"}
        aria-multiselectable={data.length > 0 ? "true" : undefined}
        aria-label={titleStr}
        aria-activedescendant={data.length > 0 ? activeDescendantId : undefined}
        aria-disabled={disabled || undefined}
        tabIndex={data.length === 0 ? -1 : 0}
        onKeyDown={(e) => onKeyDown(e, listType, data)}
        onFocus={() => {
          if (!focusedKey) {
            const first = data.find((item) => !item.disabled);
            if (first) setFocusedKey(first.key);
          }
        }}
        style={useVirtual ? { overflow: "hidden", padding: 0 } : undefined}
      >
        {/* 空の表示は差し込む表示なので領域にしない（T353。aria-live を付けても読まれなかった）。
            空になるのは移したときだけで、そのことは下の useAnnounce の告知が言う */}
        {data.length === 0 ? (
          <div className={styles.empty}>
            {noData}
          </div>
        ) : useVirtual ? (
          <VirtualList
            items={data}
            itemHeight={ITEM_HEIGHT}
            height={bodyHeight}
            renderItem={renderItem}
            itemRole="none"
            ref={vListRef}
            role="presentation"
          />
        ) : (
          data.map((item, index) => renderItem(item, index))
        )}
      </div>
    </div>
  );
};

// ─── Transfer ─────────────────────────────────────────────────────────────────

/**
 * 2つのカラム間でアイテムを移動させて選択を行うためのコンポーネント。
 */
export const Transfer = ({
  dataSource = [],
  targetKeys,
  onChange,
  titles: titlesProp,
  className,
  style,
  disabled = false,
  label,
  error,
  required,
  layout = "vertical",
  labels = {},
  id: customId,
  // 見えるラベルを置かないときに、まとまり（`role="group"`）へ名前と説明を付ける口（T329）。
  // 以前は受ける口が無く、渡しても黙って捨てられていた。
  "aria-label": ariaLabel,
  "aria-labelledby": ariaLabelledBy,
  "aria-describedby": ariaDescribedBy,
}: TransferProps) => {
  const { t } = useWimTranslation(formNs);
  const titles = titlesProp ?? [t("transfer.source"), t("transfer.target")];
  const {
    moveToTarget = t("transfer.move_to_target"),
    moveToSource = t("transfer.move_to_source"),
    statusMovedToTarget = (c: number) => t("transfer.status_moved_to_target", { count: c }),
    statusMovedToSource = (c: number) => t("transfer.status_moved_to_source", { count: c }),
  } = labels;

  const [selectedKeys, setSelectedKeys] = useState<string[]>([]);
  const [internalTargetKeys, setInternalTargetKeys] = useState<string[]>(
    targetKeys || [],
  );
  const generatedId = useId();
  const id = `wim-transfer-${generatedId}`;
  const labelId = label ? `${id}-label` : undefined;
  const errorId = error ? `${id}-error` : undefined;
  const [requiredId, requiredHint] = useRequiredHint(required, id);

  // Controlled vs Uncontrolled targetKeys
  const isControlled = typeof targetKeys !== "undefined" && !!onChange;
  const currentTargetKeys = isControlled
    ? (targetKeys as string[])
    : internalTargetKeys;

  const sourceData = useMemo(
    () => dataSource.filter((item) => !currentTargetKeys.includes(item.key)),
    [dataSource, currentTargetKeys],
  );
  const targetData = useMemo(
    () => dataSource.filter((item) => currentTargetKeys.includes(item.key)),
    [dataSource, currentTargetKeys],
  );

  // aria-activedescendant: track focused option key per list
  const [focusedSourceKey, setFocusedSourceKey] = useState<string | null>(null);
  const [focusedTargetKey, setFocusedTargetKey] = useState<string | null>(null);

  // 項目を移したことを、読み上げで告げる（先に在る領域の文字を書き換える。useAnnounce）
  const { announce, region: statusRegion } = useAnnounce();

  // Reset focused key if it's no longer in the list (e.g. after move)
  if (focusedSourceKey && !sourceData.some((d) => d.key === focusedSourceKey)) {
    setFocusedSourceKey(null);
  }
  if (focusedTargetKey && !targetData.some((d) => d.key === focusedTargetKey)) {
    setFocusedTargetKey(null);
  }

  const handleSelect = (key: string) => {
    if (disabled) return;
    setSelectedKeys((prev) =>
      prev.includes(key) ? prev.filter((k) => k !== key) : [...prev, key],
    );
  };

  const handleSelectAll = (keys: string[], _listType: "source" | "target") => {
    if (disabled) return;
    const listKeys = keys;
    const allSelectedInList = listKeys.every((k) => selectedKeys.includes(k));

    if (allSelectedInList) {
      setSelectedKeys((prev) => prev.filter((k) => !listKeys.includes(k)));
    } else {
      setSelectedKeys((prev) => [...new Set([...prev, ...listKeys])]);
    }
  };

  const moveItems = (direction: "toLeft" | "toRight") => {
    if (disabled) return;
    const currentListKeys =
      direction === "toRight"
        ? sourceData.map((d) => d.key)
        : targetData.map((d) => d.key);

    const moveKeys = selectedKeys.filter((k) => currentListKeys.includes(k));
    if (moveKeys.length === 0) return;

    const nextTargetKeys =
      direction === "toRight"
        ? [...currentTargetKeys, ...moveKeys]
        : currentTargetKeys.filter((k) => !moveKeys.includes(k));

    if (!isControlled) {
      setInternalTargetKeys(nextTargetKeys);
    }

    if (onChange) {
      onChange(nextTargetKeys, direction, moveKeys);
    }
    setSelectedKeys((prev) => prev.filter((k) => !moveKeys.includes(k)));

    // Announce the move to screen readers
    const msg = direction === "toRight"
      ? statusMovedToTarget(moveKeys.length)
      : statusMovedToSource(moveKeys.length);
    // 毎回いったん空にしてから入れる（以前の実装の 50 ms を引き継ぐ。続けて同じ件数を移しても読まれる）
    announce(msg, { delay: 50 });
  };

  // 矢印キー・Home / End の行き先は共通の計算で決める（T370）。無効の項目には止まらず、端で折り返す
  const typeahead = useTypeahead();
  // 項目の名前が文字でない（要素を渡された）ときは、key で照合する
  const itemText = (item: TransferItem) => (typeof item.title === "string" ? item.title : item.key);

  const handleListKeyDown = (
    e: React.KeyboardEvent,
    listType: "source" | "target",
    data: TransferItem[],
  ) => {
    if (disabled) return;
    const focusedKey = listType === "source" ? focusedSourceKey : focusedTargetKey;
    const setFocusedKey =
      listType === "source" ? setFocusedSourceKey : setFocusedTargetKey;
    const current = data.findIndex((item) => item.key === focusedKey);
    const isItemDisabled = (index: number) => !!data[index]?.disabled;

    // 文字を打つと、名前の先頭が一致する項目へ移る
    if (isTypeaheadKey(e, typeahead.typing())) {
      e.preventDefault();
      const index = findTypeaheadIndex({
        query: typeahead.push(e.key),
        current,
        count: data.length,
        getText: (i) => itemText(data[i]),
        isDisabled: isItemDisabled,
      });
      if (index >= 0) setFocusedKey(data[index].key);
      return;
    }

    if (isRovingKey(e.key, "vertical")) {
      e.preventDefault();
      const next = getRovingIndex({
        key: e.key,
        current,
        count: data.length,
        orientation: "vertical",
        isDisabled: isItemDisabled,
      });
      if (next !== null) setFocusedKey(data[next].key);
    } else if (e.key === " ") {
      e.preventDefault();
      const focusedItem = data.find((item) => item.key === focusedKey);
      if (focusedItem && !focusedItem.disabled) {
        handleSelect(focusedItem.key);
      }
    } else if (e.key === "Enter") {
      e.preventDefault();
      moveItems(listType === "source" ? "toRight" : "toLeft");
    }
  };

  const moveRightDisabled =
    selectedKeys.filter((k) => sourceData.some((d) => d.key === k)).length ===
    0;
  const moveLeftDisabled =
    selectedKeys.filter((k) => targetData.some((d) => d.key === k)).length ===
    0;

  return (
    <FieldTemplate
      label={label}
      error={error}
      required={required}
      layout={layout}
      labelId={labelId}
      errorId={errorId}
      className={className}
    >
      {requiredHint}
      <div className={classNames(styles.container, "wim-transfer")}>
        {statusRegion}
        <div
          className={classNames(
            styles.root,
            disabled && styles.disabled,
          )}
          id={customId}
          style={style}
          role="group"
          aria-labelledby={label ? labelId : ariaLabelledBy}
          aria-label={label || ariaLabelledBy ? undefined : ariaLabel}
          aria-describedby={[ariaDescribedBy, errorId, requiredId].filter(Boolean).join(" ") || undefined}
        >
          <TransferList
            className="wim-transfer__list"
            data={sourceData}
            title={titles[0]}
            listType="source"
            id={id}
            disabled={disabled}
            selectedKeys={selectedKeys}
            focusedKey={focusedSourceKey}
            setFocusedKey={setFocusedSourceKey}
            onSelect={handleSelect}
            onSelectAll={handleSelectAll}
            onKeyDown={handleListKeyDown}
            labels={labels}
          />

          <div className={classNames(styles.operation, "wim-transfer__operation")}>
            <Button
              variant="outline"
              size="sm"
              className={styles.button}
              onClick={() => moveItems("toRight")}
              // 選んだ項目が無いときは disabled 属性ではなく aria-disabled にする。disabled にすると、押して移した
              // 直後（選んだ項目が無くなる）にフォーカスが body へ落ちる（T454）。押下は moveItems が止める
              disabled={disabled}
              aria-disabled={(!disabled && moveRightDisabled) || undefined}
              icon="ChevronRightIcon"
              aria-label={moveToTarget}
            />
            <Button
              variant="outline"
              size="sm"
              className={styles.button}
              onClick={() => moveItems("toLeft")}
              disabled={disabled}
              aria-disabled={(!disabled && moveLeftDisabled) || undefined}
              icon="ChevronLeftIcon"
              aria-label={moveToSource}
            />
          </div>

          <TransferList
            className="wim-transfer__list"
            data={targetData}
            title={titles[1]}
            listType="target"
            id={id}
            disabled={disabled}
            selectedKeys={selectedKeys}
            focusedKey={focusedTargetKey}
            setFocusedKey={setFocusedTargetKey}
            onSelect={handleSelect}
            onSelectAll={handleSelectAll}
            onKeyDown={handleListKeyDown}
            labels={labels}
          />
        </div>
      </div>
    </FieldTemplate>
  );
};
