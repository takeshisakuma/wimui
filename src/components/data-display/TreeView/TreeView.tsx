import React, {
  createContext,
  useContext,
  useState,
  useCallback,
  useEffect,
  useMemo,
} from "react";
import { useWimTranslation } from "@/i18n/useWimTranslation";
import { componentsNs } from "@/i18n/generated/components";
import classNames from "classnames";
import localStyles from "./tree-view.module.scss";
import { Icon } from "../../media/Icon/Icon";
import { BaseListItem } from "../../_internal/BaseListItem";
import { ownsArrowKeys } from "../../_internal/ownsArrowKeys";
import { useTreeViewItemExpansion } from "./useTreeViewItemExpansion";
import { VirtualList } from "../../data-display/VirtualList/VirtualList";
import { ChevronRightIcon } from "@/icon";

// ─── Types ────────────────────────────────────────────────────────────────────

type TreeViewContextType = {
  expandedValues: string[];
  selectedValues: string[];
  checkedValues: string[];
  indeterminateValues: string[];
  focusedValue: string | null;
  toggleExpand: (value: string) => void;
  select: (value: string) => void;
  toggleCheck: (value: string) => void;
  setFocusedValue: (value: string | null) => void;
  containerRef: React.RefObject<HTMLDivElement | null>;
  multiSelect?: boolean;
  checkable?: boolean;
  checkStrategy: "cascade" | "exclusive";
  searchQuery?: string;
  expandButtonLabels: Required<Pick<TreeViewLabels, "expandLabel" | "collapseLabel">>;
};

const TreeViewContext = createContext<TreeViewContextType | null>(null);

const useTreeView = () => {
  const context = useContext(TreeViewContext);
  if (!context) {
    throw new Error("TreeView components must be used within a TreeView");
  }
  return context;
};

/**
 * データ駆動モードで使用するノード型。
 */
export type TreeViewNode = {
  value: string;
  label: React.ReactNode;
  children?: TreeViewNode[];
  disabled?: boolean;
  icon?: React.ReactNode;
};

/** データ駆動モードの内部フラットノード型 */
type FlatNode = TreeViewNode & {
  depth: number;
  hasChildren: boolean;
  /** 子が見えているか。絞り込みで開いた枝も含む。 */
  expanded: boolean;
  /** 同じ階層で見えている項目の数と、その中での位置（1 始まり）。`aria-setsize` / `aria-posinset` に使う。 */
  setSize: number;
  posInSet: number;
};

/** データ駆動モードのデフォルトアイテム高さ（px） */
const NODE_ITEM_HEIGHT = 40;

/** 仮想化を有効にするデフォルトのノード数しきい値 */
const DEFAULT_VIRTUAL_THRESHOLD = 100;

// ─── Helpers ──────────────────────────────────────────────────────────────────

function getLabelText(label: React.ReactNode): string {
  if (typeof label === "string") return label;
  if (typeof label === "number") return String(label);
  return "";
}

/**
 * ツリーデータを展開状態・検索クエリに基づいてフラット配列に変換する。
 */
function flattenVisible(
  nodes: TreeViewNode[],
  expandedValues: string[],
  searchQuery: string,
  depth = 0,
): FlatNode[] {
  const result: FlatNode[] = [];
  // 検索で隠れる項目は、数にも位置にも入れない
  const siblings = searchQuery ? nodes.filter((node) => hasMatchingChild([node], searchQuery)) : nodes;

  siblings.forEach((node, index) => {
    const isExpanded =
      expandedValues.includes(node.value) ||
      (!!searchQuery && !!node.children && hasMatchingChild(node.children, searchQuery));

    result.push({
      ...node,
      depth,
      hasChildren: !!(node.children && node.children.length > 0),
      expanded: isExpanded,
      setSize: siblings.length,
      posInSet: index + 1,
    });

    if (node.children && node.children.length > 0 && isExpanded) {
      result.push(
        ...flattenVisible(node.children, expandedValues, searchQuery, depth + 1),
      );
    }
  });

  return result;
}

function hasMatchingChild(nodes: TreeViewNode[], query: string): boolean {
  return nodes.some(
    (node) =>
      getLabelText(node.label).toLowerCase().includes(query.toLowerCase()) ||
      (node.children ? hasMatchingChild(node.children, query) : false),
  );
}

/** 指定ノードの全子孫 value を返す。見つからなければ null。 */
function getAllDescendantValues(
  nodes: TreeViewNode[],
  targetValue: string,
): string[] | null {
  for (const node of nodes) {
    if (node.value === targetValue) {
      const values: string[] = [];
      const collect = (ns: TreeViewNode[]) => {
        for (const n of ns) {
          values.push(n.value);
          if (n.children) collect(n.children);
        }
      };
      if (node.children) collect(node.children);
      return values;
    }
    if (node.children) {
      const found = getAllDescendantValues(node.children, targetValue);
      if (found !== null) return found;
    }
  }
  return null;
}

/** 指定ノードの全祖先 value を返す。見つからなければ null。 */
function getAllAncestorValues(
  nodes: TreeViewNode[],
  targetValue: string,
  ancestors: string[] = [],
): string[] | null {
  for (const node of nodes) {
    if (node.value === targetValue) return ancestors;
    if (node.children) {
      const found = getAllAncestorValues(node.children, targetValue, [
        ...ancestors,
        node.value,
      ]);
      if (found !== null) return found;
    }
  }
  return null;
}

type CascadeState = {
  indeterminateValues: string[];
  effectiveCheckedSet: Set<string>;
};

/**
 * cascade モード用: indeterminate なノードと、
 * 子孫から導出された親を含む「実効チェック済み」セットを計算する。
 */
function computeCascadeState(
  nodes: TreeViewNode[],
  checkedSet: Set<string>,
): CascadeState {
  const indet: string[] = [];
  const effective = new Set(checkedSet);

  function getState(
    node: TreeViewNode,
  ): "checked" | "indeterminate" | "unchecked" {
    if (!node.children?.length) {
      return effective.has(node.value) ? "checked" : "unchecked";
    }
    const childStates = node.children.map(getState);
    const allChecked = childStates.every((s) => s === "checked");
    const someActive = childStates.some((s) => s !== "unchecked");

    if (allChecked) {
      effective.add(node.value);
      return "checked";
    }
    if (someActive) {
      indet.push(node.value);
      return "indeterminate";
    }
    return "unchecked";
  }

  for (const node of nodes) getState(node);
  return { indeterminateValues: indet, effectiveCheckedSet: effective };
}

// ─── TreeView (主コンポーネント) ───────────────────────────────────────────────

export type TreeViewLabels = {
  searchPlaceholder?: string;
  searchAriaLabel?: string;
  expandLabel?: (label: string) => string;
  collapseLabel?: (label: string) => string;
  treeAriaLabel?: string;
};

export type TreeViewProps = {
  /** JSX-based items (children API). Use this when not using `nodes`. */
  children?: React.ReactNode;
  /** Node array for data-driven mode. */
  nodes?: TreeViewNode[];
  /** Additional class names */
  className?: string;
  /** Whether multiple nodes can be selected */
  multiSelect?: boolean;
  /** Whether nodes show checkboxes */
  checkable?: boolean;
  /**
   * Check selection behavior.
   * - cascade: checking a parent selects all children; partially checked children make the parent indeterminate
   * - exclusive: parent and children are mutually exclusive
   */
  checkStrategy?: "cascade" | "exclusive";
  /** Whether to show a search input for filtering nodes */
  searchable?: boolean;
  /** Values of the nodes expanded initially */
  defaultExpandedValues?: string[];
  /** Values of the nodes selected initially */
  defaultSelectedValues?: string[];
  /** Values of the nodes checked initially */
  defaultCheckedValues?: string[];
  /** Callback when the checked values change */
  onCheckedChange?: (checked: string[]) => void;
  /** Callback when the selected values change */
  onSelectedChange?: (selected: string[]) => void;
  /** Width of the tree (CSS value or number in px) */
  width?: string | number;
  /** Node count threshold at which virtualization kicks in. */
  virtualThreshold?: number;
  /** Labels for internationalization */
  labels?: TreeViewLabels;
  /** Accessibility label ID */
  labelId?: string;
  /** Accessible name for the tree. Takes precedence over `labels.treeAriaLabel`. */
  "aria-label"?: string;
  /** ID of the element that labels the tree. Takes precedence over `aria-label`. */
  "aria-labelledby"?: string;
  /** Custom styles for internal parts */
  styles?: {
    root?: string;
    item?: string;
    search?: string;
    searchInput?: string;
    labelContainer?: string;
    iconWrapper?: string;
    expandBtn?: string;
    checkbox?: string;
    icon?: string;
  };
};

const TreeView = ({
  children,
  nodes,
  className,
  multiSelect = false,
  checkable = false,
  checkStrategy = "cascade",
  searchable = false,
  defaultExpandedValues = [],
  defaultSelectedValues = [],
  defaultCheckedValues = [],
  onCheckedChange,
  onSelectedChange,
  width,
  virtualThreshold = DEFAULT_VIRTUAL_THRESHOLD,
  labels = {},
  labelId,
  styles: stylesProp,
  // 標準の属性でも名前を付けられる（T341）。以前は受ける口が無く、渡しても黙って捨てられていた。
  "aria-label": ariaLabelAttr,
  "aria-labelledby": ariaLabelledBy,
}: TreeViewProps) => {
  const { t } = useWimTranslation(componentsNs);
  const {
    searchPlaceholder,
    searchAriaLabel = t("treeview.search_aria"),
    expandLabel = (l: string) => t("treeview.expand", { label: l }),
    collapseLabel = (l: string) => t("treeview.collapse", { label: l }),
  } = labels;

  const [expandedValues, setExpandedValues] = useState<string[]>(
    defaultExpandedValues,
  );
  const [selectedValues, setSelectedValues] = useState<string[]>(
    defaultSelectedValues,
  );
  const [checkedValues, setCheckedValues] =
    useState<string[]>(defaultCheckedValues);
  const [searchQuery, setSearchQuery] = useState("");
  const [focusedValue, setFocusedValue] = useState<string | null>(
    defaultSelectedValues[0] || null,
  );
  const containerRef = React.useRef<HTMLDivElement>(null);

  // ─── cascade 状態の導出 ────────────────────────────────────────────────────

  const { indeterminateValues, effectiveCheckedSet } = useMemo<
    CascadeState & { effectiveCheckedSet: Set<string> }
  >(() => {
    if (!nodes || checkStrategy !== "cascade") {
      return {
        indeterminateValues: [],
        effectiveCheckedSet: new Set(checkedValues),
      };
    }
    return computeCascadeState(nodes, new Set(checkedValues));
  }, [nodes, checkStrategy, checkedValues]);

  // ─── イベントハンドラ ──────────────────────────────────────────────────────

  const toggleExpand = useCallback((value: string) => {
    setExpandedValues((prev) =>
      prev.includes(value) ? prev.filter((v) => v !== value) : [...prev, value],
    );
  }, []);

  // 利用者への通知は、state の更新関数の中では呼ばない。StrictMode が更新関数を 2 回呼ぶので、
  // 通知も 2 回届く
  const select = useCallback(
    (value: string) => {
      const newSelected = !multiSelect
        ? [value]
        : selectedValues.includes(value)
          ? selectedValues.filter((v) => v !== value)
          : [...selectedValues, value];
      setSelectedValues(newSelected);
      onSelectedChange?.(newSelected);
    },
    [multiSelect, selectedValues, onSelectedChange],
  );

  const toggleCheck = useCallback(
    (value: string) => {
      const prev = checkedValues;
      let newChecked: string[];
      // 利用者に渡す値。cascade のときだけ、中間の状態を除いた実際のチェックになる
      let reported: string[] | undefined;

      if (!nodes) {
        newChecked = prev.includes(value)
          ? prev.filter((v) => v !== value)
          : [...prev, value];
      } else if (checkStrategy === "cascade") {
        const { indeterminateValues: currentIndet } = computeCascadeState(
          nodes,
          new Set(prev),
        );
        const isEffectivelyChecked =
          prev.includes(value) && !currentIndet.includes(value);
        const descendants = getAllDescendantValues(nodes, value) ?? [];
        const related = [value, ...descendants];

        newChecked = isEffectivelyChecked
          ? prev.filter((v) => !related.includes(v))
          : [...prev, ...related.filter((v) => !prev.includes(v))];

        const { indeterminateValues: newIndet, effectiveCheckedSet: newEff } =
          computeCascadeState(nodes, new Set(newChecked));
        reported = [...newEff].filter((v) => !newIndet.includes(v));
      } else if (prev.includes(value)) {
        newChecked = prev.filter((v) => v !== value);
      } else {
        const ancestors = getAllAncestorValues(nodes, value) ?? [];
        const descendants = getAllDescendantValues(nodes, value) ?? [];
        const toRemove = new Set([...ancestors, ...descendants]);
        newChecked = [...prev.filter((v) => !toRemove.has(v)), value];
      }

      setCheckedValues(newChecked);
      onCheckedChange?.(reported ?? newChecked);
    },
    [checkStrategy, checkedValues, nodes, onCheckedChange],
  );

  // ─── Context ───────────────────────────────────────────────────────────────

  const contextValue = useMemo<TreeViewContextType>(
    () => ({
      expandedValues,
      selectedValues,
      checkedValues,
      indeterminateValues,
      focusedValue,
      toggleExpand,
      select,
      toggleCheck,
      setFocusedValue,
      containerRef,
      multiSelect,
      checkable,
      checkStrategy,
      searchQuery,
      expandButtonLabels: {
        expandLabel,
        collapseLabel,
      },
    }),
    [
      expandedValues,
      selectedValues,
      checkedValues,
      indeterminateValues,
      focusedValue,
      toggleExpand,
      select,
      toggleCheck,
      multiSelect,
      checkable,
      checkStrategy,
      searchQuery,
      expandLabel,
      collapseLabel,
    ],
  );

  // ─── データ駆動モード ──────────────────────────────────────────────────────

  const flatNodes = useMemo<FlatNode[]>(() => {
    if (!nodes) return [];
    return flattenVisible(nodes, expandedValues, searchQuery);
  }, [nodes, expandedValues, searchQuery]);

  const flatNodesRef = React.useRef(flatNodes);
  useEffect(() => {
    flatNodesRef.current = flatNodes;
  }, [flatNodes]);

  const useVirtual = !!nodes && flatNodes.length >= virtualThreshold;

  // データ駆動（`nodes`）では、矢印キーは `focusedValue` を動かすだけで、DOM のフォーカスは動かして
  // いなかった。tabIndex=0 の項目だけが次へ移り、実際のフォーカスは元の項目に残る ── 次の ↓ は
  // 「元の項目の次」をもう一度計算するので、2 つ目より先へ進めない（T309。TreeSelect の中で実測）。
  // フォーカスがツリーの中にあるときだけ、値の変化に DOM のフォーカスを追従させる（検索欄で打って
  // いるあいだは奪わない）。
  const focusItem = useCallback((value: string | null) => {
    const root = containerRef.current;
    if (!root || !value) return;
    const item = Array.from(root.querySelectorAll<HTMLElement>('[role="treeitem"]')).find(
      (el) => el.getAttribute("data-value") === value,
    );
    if (item && item !== document.activeElement) item.focus();
    return !!item;
  }, []);

  useEffect(() => {
    if (!nodes || !focusedValue) return;
    const root = containerRef.current;
    const active = document.activeElement;
    if (!root || !active || !root.contains(active)) return;
    if (active instanceof HTMLInputElement) return;
    if (focusItem(focusedValue)) return;
    // 仮想化した木では、離れた項目（Home / End の行き先）はまだ描かれていない。そこまで送ってから移す
    const scroller = root.querySelector<HTMLElement>(".wim-virtual-list");
    const index = flatNodesRef.current.findIndex((node) => node.value === focusedValue);
    if (!scroller || index < 0) return;
    scroller.scrollTop = index * NODE_ITEM_HEIGHT;
    let frame = 0;
    const retry = (left: number) => {
      frame = requestAnimationFrame(() => {
        if (!focusItem(focusedValue) && left > 0) retry(left - 1);
      });
    };
    retry(5);
    return () => cancelAnimationFrame(frame);
  }, [nodes, focusedValue, focusItem]);

  const handleNodeKeyDown = useCallback(
    (e: React.KeyboardEvent, node: FlatNode, flatIndex: number) => {
      // label に置いた入力欄（名前の変更など）や、矢印を自分で使った部品から来たキーでは動かさない
      if (e.defaultPrevented || ownsArrowKeys(e.target as HTMLElement)) return;
      switch (e.key) {
        case "Enter":
        case " ":
          // 項目の中のボタンや入力欄（label に置いたもの）の Enter / 空白は、その要素に任せる。ここで
          // preventDefault すると、その要素が押せず、項目のほうが選ばれていた（2026-11-24 の 7-4 で見つけた）
          if (e.target !== e.currentTarget) break;
          e.preventDefault();
          if (node.disabled) break;
          select(node.value);
          if (checkable) toggleCheck(node.value);
          break;
        case "ArrowDown":
          e.preventDefault();
          if (flatIndex < flatNodes.length - 1) {
            setFocusedValue(flatNodes[flatIndex + 1].value);
          }
          break;
        case "ArrowUp":
          e.preventDefault();
          if (flatIndex > 0) {
            setFocusedValue(flatNodes[flatIndex - 1].value);
          }
          break;
        case "Home":
          e.preventDefault();
          if (flatNodes.length > 0) setFocusedValue(flatNodes[0].value);
          break;
        case "End":
          e.preventDefault();
          if (flatNodes.length > 0)
            setFocusedValue(flatNodes[flatNodes.length - 1].value);
          break;
        case "ArrowRight":
          e.preventDefault();
          if (node.hasChildren && !node.expanded) {
            if (node.disabled) break;
            toggleExpand(node.value);
          } else if (node.hasChildren && flatIndex < flatNodes.length - 1) {
            setFocusedValue(flatNodes[flatIndex + 1].value);
          }
          break;
        case "ArrowLeft":
          e.preventDefault();
          if (node.hasChildren && !node.disabled && expandedValues.includes(node.value)) {
            toggleExpand(node.value);
          } else {
            for (let i = flatIndex - 1; i >= 0; i--) {
              if (flatNodes[i].depth < node.depth) {
                setFocusedValue(flatNodes[i].value);
                break;
              }
            }
          }
          break;
      }
    },
    [
      flatNodes,
      expandedValues,
      select,
      checkable,
      toggleCheck,
      toggleExpand,
    ],
  );

  // 絞り込み・折りたたみ・差し替えで、いまの項目が無くなることがある。覚えたままだと、木の入れ物も
  // Tab で止まらないので、木に入れなくなる。無い間は入れ物で受けて、先頭の項目へ渡す（値は消さない ──
  // あとから読み込んだ項目や、開き直した枝で、元の項目に戻れるように）
  const [itemGone, setItemGone] = useState(false);
  useEffect(() => {
    const root = containerRef.current;
    if (nodes || !root) return;
    const check = () =>
      setItemGone(
        !Array.from(root.querySelectorAll('[role="treeitem"]')).some(
          (el) => el.getAttribute("data-value") === focusedValue,
        ),
      );
    check();
    // 折りたたみの中身は、動きが終わってから項目の側だけで消える（木は描き直されない）
    const observer = new MutationObserver(check);
    observer.observe(root, { childList: true, subtree: true });
    return () => observer.disconnect();
  }, [nodes, focusedValue]);
  const focusedItem = (nodes ? flatNodes.some((node) => node.value === focusedValue) : !itemGone) ? focusedValue : null;

  const renderFlatNode = useCallback(
    (node: FlatNode, index: number) => {
      const isSelected = selectedValues.includes(node.value);
      const isChecked = effectiveCheckedSet.has(node.value);
      const isIndeterminate = indeterminateValues.includes(node.value);
      const isExpanded = node.expanded;
      const isFocused = focusedValue === node.value;

      const labelStr = getLabelText(node.label);

      return (
        <div
          className={classNames(
            localStyles.item,
            isSelected && localStyles.selected,
            node.disabled && localStyles.disabled,
            stylesProp?.item,
          )}
          role="treeitem"
          aria-expanded={node.hasChildren ? isExpanded : undefined}
          aria-selected={isSelected}
          aria-disabled={node.disabled}
          aria-setsize={node.setSize}
          aria-posinset={node.posInSet}
          aria-level={node.depth + 1}
          data-value={node.value}
          tabIndex={isFocused ? 0 : -1}
          key={node.value}
          onClick={(e) => {
            e.stopPropagation();
            setFocusedValue(node.value);
            if (!node.disabled) {
              if (multiSelect && checkable) {
                toggleCheck(node.value);
              } else {
                select(node.value);
              }
            }
          }}
          onKeyDown={(e) => {
            // Tab はツリーが扱うキーではない。止めると、外側の FocusTrap（document で Tab を聞く）に届かず、
            // モーダルの面の中にツリーを置いたときにフォーカスが外へ出る（TreeSelect で実測）。
            // Escape も同じ: ツリーは使わないキーで、止めると外側の面（TreeSelect のパネル・Modal）が閉じられない（T309）。
            if (e.key !== "Tab" && e.key !== "Escape") e.stopPropagation();
            handleNodeKeyDown(e, node, index);
          }}
          onFocus={(e) => {
            e.stopPropagation();
            setFocusedValue(node.value);
          }}
          style={{ paddingLeft: node.depth * 20 }}
        >
          <BaseListItem
            className={classNames(localStyles.labelContainer, stylesProp?.labelContainer)}
            active={isSelected}
            disabled={node.disabled}
            icon={
              <div className={classNames(localStyles.iconWrapper, stylesProp?.iconWrapper)}>
                {node.hasChildren ? (
                  <button
                    type="button"
                    className={classNames(
                      localStyles.expandBtn,
                      isExpanded && localStyles.expanded,
                      stylesProp?.expandBtn,
                    )}
                    onClick={(e) => {
                      e.stopPropagation();
                      if (!node.disabled) toggleExpand(node.value);
                    }}
                    disabled={node.disabled}
                    aria-label={
                      isExpanded
                        ? collapseLabel(labelStr)
                        : expandLabel(labelStr)
                    }
                    tabIndex={-1}
                  >
                    <Icon component={ChevronRightIcon} size="sm" />
                  </button>
                ) : (
                  <span className={localStyles.spacer} />
                )}

                {checkable && (
                  <input
                    type="checkbox"
                    className={classNames(localStyles.checkbox, stylesProp?.checkbox)}
                    checked={isChecked && !isIndeterminate}
                    ref={(el) => {
                      if (el) el.indeterminate = isIndeterminate;
                    }}
                    onChange={(e) => {
                      e.stopPropagation();
                      if (!node.disabled) toggleCheck(node.value);
                    }}
                    disabled={node.disabled}
                    onClick={(e) => e.stopPropagation()}
                    aria-label={labelStr}
                    tabIndex={-1}
                  />
                )}

                {node.icon && (
                  <span className={classNames(localStyles.icon, stylesProp?.icon)}>{node.icon}</span>
                )}
              </div>
            }
          >
            {node.label}
          </BaseListItem>
        </div>
      );
    },
    [
      selectedValues,
      effectiveCheckedSet,
      indeterminateValues,
      focusedValue,
      multiSelect,
      checkable,
      select,
      toggleCheck,
      toggleExpand,
      handleNodeKeyDown,
      expandLabel,
      collapseLabel,
      stylesProp,
    ],
  );

  return (
    <TreeViewContext.Provider value={contextValue}>
      <div
        ref={containerRef}
        data-testid="tree-view-root"
        className={classNames("wim-tree-view", localStyles.root, !!nodes && localStyles.dataDriven, className, stylesProp?.root)}
        role="tree"
        aria-label={ariaLabelledBy ? undefined : (ariaLabelAttr ?? labels.treeAriaLabel)}
        aria-labelledby={ariaLabelledBy ?? (!ariaLabelAttr && !labels.treeAriaLabel ? labelId : undefined)}
        style={{ width, maxWidth: "100%" }}
        tabIndex={focusedItem ? -1 : 0}
        onFocus={(e) => {
          if (e.target === containerRef.current) {
            if (nodes) {
              // 入れ物にフォーカスが来たら、フォーカスのある項目（無ければ先頭）へ渡す。値が変わらない
              // ときは上の effect が走らないので、ここで直接移す。
              if (focusedItem) {
                focusItem(focusedItem);
              } else if (flatNodes.length > 0) {
                setFocusedValue(flatNodes[0].value);
                focusItem(flatNodes[0].value);
              }
            } else {
              if (focusedItem) {
                focusItem(focusedItem);
              } else {
                const firstItem = containerRef.current?.querySelector(
                  '[role="treeitem"]',
                ) as HTMLElement;
                firstItem?.focus();
              }
            }
          }
        }}
      >
        {searchable && (
          <div className={classNames(localStyles.search, stylesProp?.search)}>
            <input
              type="text"
              data-testid="tree-view-search-input"
              className={classNames(localStyles.searchInput, stylesProp?.searchInput)}
              placeholder={searchPlaceholder}
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              aria-label={searchAriaLabel}
            />
          </div>
        )}

        {nodes ? (
          useVirtual ? (
            <VirtualList
              items={flatNodes}
              itemHeight={NODE_ITEM_HEIGHT}
              height={400}
              renderItem={renderFlatNode}
              itemRole="none"
              role="presentation"
            />
          ) : (
            flatNodes.map((node, index) => renderFlatNode(node, index))
          )
        ) : (
          children
        )}
      </div>
    </TreeViewContext.Provider>
  );
};

// ─── TreeViewItem (children モード用) ─────────────────────────────────────────

type TreeViewItemProps = {
  /** Unique value identifying the node */
  value: string;
  /** Label content of the node */
  label: React.ReactNode;
  /** Icon displayed next to the label */
  icon?: React.ReactNode;
  /** Child nodes */
  children?: React.ReactNode;
  /** Additional class names */
  className?: string;
  /** Whether the node is disabled */
  disabled?: boolean;
};

export const TreeViewItem = ({
  value,
  label,
  icon,
  children,
  className,
  disabled = false,
}: TreeViewItemProps) => {
  const {
    expandedValues,
    selectedValues,
    checkedValues,
    indeterminateValues,
    focusedValue,
    toggleExpand,
    select,
    toggleCheck,
    setFocusedValue,
    containerRef,
    multiSelect,
    checkable,
    searchQuery,
    expandButtonLabels,
  } = useTreeView();

  const generatedId = React.useId();
  const checkboxId = `wim-tree-view-item-checkbox-${generatedId}`;
  const labelId = `wim-tree-view-item-label-${generatedId}`;

  const labelText = getLabelText(label);
  const matchesSearch =
    !searchQuery || labelText.toLowerCase().includes(searchQuery.toLowerCase());

  const hasMatchingChildren = React.useMemo(() => {
    if (!searchQuery || !children) return false;

    const checkChildren = (childNodes: React.ReactNode): boolean => {
      return React.Children.toArray(childNodes).some((child) => {
        if (!React.isValidElement(child)) return false;
        if (child.type !== TreeViewItem) return false;

        const childProps = child.props as TreeViewItemProps;
        const childLabel = childProps.label;
        const childLabelText = getLabelText(childLabel);
        if (childLabelText.toLowerCase().includes(searchQuery.toLowerCase())) {
          return true;
        }

        return childProps.children ? checkChildren(childProps.children) : false;
      });
    };

    return checkChildren(children);
  }, [children, searchQuery]);

  const isExpandedBySearch = !!searchQuery && hasMatchingChildren;
  const isExpanded = expandedValues.includes(value) || isExpandedBySearch;
  const isSelected = selectedValues.includes(value);
  const isChecked = checkedValues.includes(value);
  const isIndeterminate = indeterminateValues.includes(value);
  const hasChildren = !!React.Children.count(children);

  const { shouldRender, isVisualExpanded, handleTransitionEnd } =
    useTreeViewItemExpansion(isExpanded);

  if (searchQuery && !matchesSearch && !hasMatchingChildren) {
    return null;
  }

  const handleClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    setFocusedValue(value);
    if (!disabled) {
      if (multiSelect && checkable) {
        toggleCheck(value);
      } else {
        select(value);
      }
    }
  };

  const handleToggleExpand = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (!disabled && hasChildren) {
      toggleExpand(value);
    }
  };

  const handleCheckboxChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    e.stopPropagation();
    if (!disabled) {
      toggleCheck(value);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (disabled) return;
    // Tab は止めない（上の data 駆動の項目と同じ理由。外側の FocusTrap に届かなくなる）。
    if (e.key !== "Tab" && e.key !== "Escape") e.stopPropagation();
    // label に置いた入力欄（名前の変更など）や、矢印を自分で使った部品から来たキーでは動かさない
    if (e.defaultPrevented || ownsArrowKeys(e.target as HTMLElement)) return;

    const items = Array.from(
      containerRef.current?.querySelectorAll(
        '[role="treeitem"]:not([aria-disabled="true"])',
      ) || [],
    ) as HTMLElement[];
    const currentIndex = items.indexOf(e.currentTarget as HTMLElement);

    switch (e.key) {
      case "Enter":
      case " ":
        // 項目の中のボタンや入力欄（label に置いたもの）の Enter / 空白は、その要素に任せる。ここで
        // preventDefault すると、その要素が押せず、項目のほうが選ばれていた（2026-11-24 の 7-4 で見つけた）
        if (e.target !== e.currentTarget) break;
        e.preventDefault();
        select(value);
        if (checkable) toggleCheck(value);
        break;
      case "ArrowDown":
        e.preventDefault();
        if (currentIndex < items.length - 1) {
          items[currentIndex + 1].focus();
        }
        break;
      case "ArrowUp":
        e.preventDefault();
        if (currentIndex > 0) {
          items[currentIndex - 1].focus();
        }
        break;
      case "Home":
        e.preventDefault();
        if (items.length > 0) {
          items[0].focus();
        }
        break;
      case "End":
        e.preventDefault();
        if (items.length > 0) {
          items[items.length - 1].focus();
        }
        break;
      case "ArrowRight":
        if (hasChildren) {
          if (!isExpanded) {
            e.preventDefault();
            toggleExpand(value);
          } else {
            e.preventDefault();
            if (currentIndex < items.length - 1) {
              items[currentIndex + 1].focus();
            }
          }
        }
        break;
      case "ArrowLeft":
        if (hasChildren && isExpanded) {
          e.preventDefault();
          toggleExpand(value);
        } else {
          e.preventDefault();
          const parentItem = (e.currentTarget as HTMLElement).parentElement
            ?.closest('[role="treeitem"]') as HTMLElement;
          if (parentItem) {
            parentItem.focus();
          }
        }
        break;
    }
  };

  const handleFocus = (e: React.FocusEvent) => {
    e.stopPropagation();
    setFocusedValue(value);
  };

  return (
    <div
      className={classNames(
        localStyles.item,
        isSelected && localStyles.selected,
        disabled && localStyles.disabled,
        className,
      )}
      role="treeitem"
      aria-expanded={hasChildren ? isExpanded : undefined}
      aria-selected={isSelected}
      aria-disabled={disabled}
      data-value={value}
      onClick={handleClick}
      onKeyDown={handleKeyDown}
      onFocus={handleFocus}
      tabIndex={focusedValue === value ? 0 : -1}
    >
      <BaseListItem
        id={labelId}
        className={localStyles.labelContainer}
        active={isSelected}
        disabled={disabled}
        icon={
          <div className={localStyles.iconWrapper}>
            {hasChildren && (
              <button
                type="button"
                className={classNames(
                  localStyles.expandBtn,
                  isExpanded && localStyles.expanded,
                )}
                onClick={handleToggleExpand}
                disabled={disabled}
                aria-label={(isExpanded ? expandButtonLabels.collapseLabel : expandButtonLabels.expandLabel)(labelText)}
                tabIndex={-1}
              >
                <Icon component={ChevronRightIcon} size="sm" />
              </button>
            )}
            {!hasChildren && <span className={localStyles.spacer} />}

            {checkable && (
              <input
                id={checkboxId}
                type="checkbox"
                className={localStyles.checkbox}
                checked={isChecked && !isIndeterminate}
                ref={(el) => {
                  if (el) el.indeterminate = isIndeterminate;
                }}
                onChange={handleCheckboxChange}
                disabled={disabled}
                onClick={(e) => e.stopPropagation()}
                aria-labelledby={labelId}
                tabIndex={-1}
              />
            )}

            {icon && <span className={localStyles.icon}>{icon}</span>}
          </div>
        }
      >
        {label}
      </BaseListItem>

      {hasChildren && shouldRender && (
        <div
          className={classNames(
            localStyles.children,
            isVisualExpanded && localStyles.expanded,
          )}
          onTransitionEnd={handleTransitionEnd}
          style={{
            gridTemplateRows: isVisualExpanded ? "1fr" : "0fr",
          }}
        >
          <div className={localStyles.childrenInner} role="group">{children}</div>
        </div>
      )}
    </div>
  );
};

TreeView.displayName = "TreeView";
TreeViewItem.displayName = "TreeView.Item";

const TreeViewComponent = TreeView as typeof TreeView & {
  Item: typeof TreeViewItem;
};

TreeViewComponent.Item = TreeViewItem;

export { TreeViewComponent as TreeView };
export default TreeViewComponent;
