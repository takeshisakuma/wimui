import React, { useState, useRef, createContext, useContext, useCallback, useEffect, useId } from "react";
import classNames from "classnames";
import { Slot, Slottable } from "@radix-ui/react-slot";
import { useWimTranslation } from "@/i18n/useWimTranslation";
import { dataDisplayNs } from "@/i18n/generated/data-display";
import { Icon } from "../../media/Icon/Icon";
import { mergeRefs } from "../../_internal/mergeRefs";
import styles from "./sortable-list.module.scss";
import { GripVerticalIcon, MoreHorizontalIcon } from "@/icon";
import { composeEventHandlers } from "../../_internal/composeEventHandlers";
import { useAnnounce } from "../../_internal/useAnnounce";
import { InlineDisclosure } from "../../_internal/InlineDisclosure";
import { MoveOptions } from "../../_internal/MoveOptions";

// 矢印キーで動かすと、並べ替えた項目へフォーカスが戻る読み上げが走る。重ならないよう待つ（Kanban と同じ値）
const ANNOUNCE_DELAY_MS = 700;

// --- Context ---
interface SortableListContextType {
  draggingIndex: number | null;
  overIndex: number | null;
  setDraggingIndex: (index: number | null) => void;
  setOverIndex: (index: number | null) => void;
  onMove: (from: number, to: number) => void;
  onIndexChange: (from: number, to: number) => void;
  instructionId: string;
  // 各項目の番号。「下へ」を、最後の項目で押せなくするために数える
  itemIndexes: Map<string, number>;
  disabled?: boolean;
}

const SortableListContext = createContext<SortableListContextType | null>(null);

const useSortableList = () => {
  const context = useContext(SortableListContext);
  if (!context) {
    throw new Error("SortableList compound components must be used within SortableList");
  }
  return context;
};

// --- Main Component ---
export interface SortableListProps extends Omit<React.ComponentPropsWithoutRef<"ul">, "onDragStart" | "onDragOver" | "onDrop"> {
  /**
   * If true, the component will be rendered as its child.
   */
  asChild?: boolean;
  /**
   * Callback called when reordering is completed.
   */
  onSortEnd?: (oldIndex: number, newIndex: number) => void;
  /**
   * Whether the entire list is disabled.
   */
  disabled?: boolean;
}

/**
 * SortableList component enables reordering of list items through drag and drop.
 */
const SortableListRoot = React.forwardRef<HTMLUListElement, SortableListProps>(
  ({ asChild = false, className, children, onSortEnd, disabled = false, ...props }, ref) => {
    const [draggingIndex, setDraggingIndex] = useState<number | null>(null);
    const [overIndex, setOverIndex] = useState<number | null>(null);

    const { t } = useWimTranslation(dataDisplayNs);
    const { announce, region } = useAnnounce();
    const instructionId = useId();
    const [itemIndexes] = useState<Map<string, number>>(() => new Map());
    // 頼んだ移動。告げるのは、項目の番号が実際にそう変わったときだけ（末尾での下矢印や、
    // 利用者が並べ替えを受け入れなかったときに、動いたと読ませない）
    const requestedMove = useRef<{ from: number; to: number } | null>(null);

    const handleIndexChange = (from: number, to: number) => {
      const move = requestedMove.current;
      if (move?.from !== from || move.to !== to) return;
      requestedMove.current = null;
      announce(t("sortable_list.moved", { position: to + 1 }), { delay: ANNOUNCE_DELAY_MS });
    };

    const handleMove = useCallback(
      (from: number, to: number) => {
        if (from === to) return;
        requestedMove.current = { from, to };
        onSortEnd?.(from, to);
      },
      [onSortEnd]
    );

    const Root = asChild ? Slot : "ul";

    return (
      <SortableListContext.Provider
        value={{
          draggingIndex,
          overIndex,
          setDraggingIndex,
          setOverIndex,
          onMove: handleMove,
          onIndexChange: handleIndexChange,
          instructionId,
          itemIndexes,
          disabled,
        }}
      >
        <Root
          ref={ref}
          className={classNames("wim-sortable-list", styles.root, className)}
          {...props}
        >
          <Slottable>{children}</Slottable>
        </Root>
        {/* ul の直下には li しか置けないので、隣に置く */}
        <span id={instructionId} hidden>
          {t("sortable_list.keyboard_instruction")}
        </span>
        {region}
      </SortableListContext.Provider>
    );
  }
);

SortableListRoot.displayName = "SortableList";

// --- Sortable Item ---
export interface SortableListItemProps extends React.ComponentPropsWithoutRef<"li"> {
  asChild?: boolean;
  /**
   * The index of the item in the list.
   */
  index: number;
  /**
   * Whether this specific item is disabled for dragging.
   */
  disabled?: boolean;
}

export const SortableListItem = React.forwardRef<HTMLLIElement, SortableListItemProps>(
  ({ asChild = false, index, disabled: itemDisabled = false, className, children, ...props }, ref) => {
    const {
      draggingIndex,
      overIndex,
      setDraggingIndex,
      setOverIndex,
      onMove,
      onIndexChange,
      instructionId,
      itemIndexes,
      disabled: listDisabled,
    } = useSortableList();
    const itemRef = useRef<HTMLLIElement>(null);
    const generatedId = useId();
    const itemId = props.id ?? generatedId;
    const contentId = useId();
    const { t } = useWimTranslation(dataDisplayNs);

    useEffect(() => {
      itemIndexes.set(generatedId, index);
      return () => {
        itemIndexes.delete(generatedId);
      };
    }, [itemIndexes, generatedId, index]);

    const previousIndex = useRef(index);
    useEffect(() => {
      if (previousIndex.current === index) return;
      onIndexChange(previousIndex.current, index);
      previousIndex.current = index;
    });

    const disabled = listDisabled || itemDisabled;
    const isDragging = draggingIndex === index;
    const isOver = overIndex === index;

    const handleDragStart = (e: React.DragEvent) => {
      if (disabled) return;
      setDraggingIndex(index);
      e.dataTransfer.effectAllowed = "move";
      // Set a ghost image or just let browser handle it
      if (itemRef.current) {
        e.dataTransfer.setDragImage(itemRef.current, 20, 20);
      }
    };

    const handleDragOver = (e: React.DragEvent) => {
      e.preventDefault();
      if (disabled || draggingIndex === null || draggingIndex === index) return;
      setOverIndex(index);
    };

    const handleDragEnd = () => {
      setDraggingIndex(null);
      setOverIndex(null);
    };

    const handleDrop = (e: React.DragEvent) => {
      e.preventDefault();
      if (!disabled && draggingIndex !== null && draggingIndex !== index) {
        onMove(draggingIndex, index);
      }
      setDraggingIndex(null);
      setOverIndex(null);
    };

    const handleKeyDown = (e: React.KeyboardEvent) => {
      // 中の入力欄やボタンで押した矢印は、その部品のもの。項目自身にフォーカスがあるときだけ動かす
      if (disabled || e.target !== e.currentTarget) return;

      if (e.key === "ArrowUp") {
        e.preventDefault();
        if (index > 0) onMove(index, index - 1);
      } else if (e.key === "ArrowDown") {
        e.preventDefault();
        // 最後の項目では、下の番号が無い
        if (Array.from(itemIndexes.values()).includes(index + 1)) onMove(index, index + 1);
      }
    };

    const ItemRoot = asChild ? Slot : "li";

    // 項目の名前は、この箱の文字から作る（「移動」ボタンの文字を混ぜない）。`display: contents` なので配置は変わらない
    const wrapContent = (content: React.ReactNode) => (
      <span id={contentId} className={styles.content}>
        {content}
      </span>
    );
    // asChild では、渡された要素が項目そのものになる。包むのはその中身
    const child = asChild && React.isValidElement<React.PropsWithChildren>(children) ? children : null;

    return (
      <ItemRoot
        ref={mergeRefs(ref, itemRef)}
        className={classNames(
          styles.item,
          isDragging && styles.dragging,
          isOver && styles.over,
          disabled && styles.disabled,
          className
        )}
        draggable={!disabled}
        tabIndex={disabled ? -1 : 0}
        role="listitem"
        // listitem は中身から名前を作らない。中身を指して、その文字を名前にする
        aria-labelledby={props["aria-label"] ? undefined : contentId}
        {...props}
        id={itemId}
        aria-describedby={
          [props["aria-describedby"], !disabled && instructionId].filter(Boolean).join(" ") || undefined
        }
        onDragStart={(event) => composeEventHandlers(props.onDragStart, handleDragStart)(event)}
        onDragOver={composeEventHandlers(props.onDragOver, handleDragOver)}
        onDragEnd={composeEventHandlers(props.onDragEnd, handleDragEnd)}
        onDrop={composeEventHandlers(props.onDrop, handleDrop)}
        onKeyDown={composeEventHandlers(props.onKeyDown, handleKeyDown)}
      >
        <Slottable>
          {child ? React.cloneElement(child, undefined, wrapContent(child.props.children)) : wrapContent(children)}
        </Slottable>
        {/*
          矢印キーもドラッグも使えない人の入口。スクリーンリーダーがページを読み進める間（ナレーターの
          スキャンモードなど）は、矢印キーが部品に届かない。ボタンなら、そのまま押せる。
        */}
        {!disabled && (
          <div className={styles.move}>
            <InlineDisclosure
              trigger={<Icon component={MoreHorizontalIcon} size="sm" />}
              label={t("sortable_list.move")}
              // どの項目のボタンかが、ボタンの一覧でも分かるように、項目の名前を続ける
              labelSuffixId={props["aria-label"] ? itemId : contentId}
              triggerClassName={styles.moveTrigger}
              align="end"
              closeOnSelect
            >
              <MoveOptions
                index={index}
                itemIndexes={itemIndexes}
                onSelect={(to) => onMove(index, to)}
                className={styles.moveOption}
              />
            </InlineDisclosure>
          </div>
        )}
      </ItemRoot>
    );
  }
);

// --- Drag Handle ---
export interface SortableListDragHandleProps extends React.ComponentPropsWithoutRef<"div"> {
  asChild?: boolean;
}

export const SortableListDragHandle = React.forwardRef<HTMLDivElement, SortableListDragHandleProps>(
  ({ asChild = false, className, ...props }, ref) => {
    const Component = asChild ? Slot : "div";
    return (
      <Component
        ref={ref}
        className={classNames(styles.dragHandle, className)}
        {...props}
      >
        <Icon component={GripVerticalIcon} size="sm" />
      </Component>
    );
  }
);

export const SortableList = SortableListRoot as typeof SortableListRoot & {
  Item: typeof SortableListItem;
  DragHandle: typeof SortableListDragHandle;
};

SortableList.Item = SortableListItem;
SortableList.DragHandle = SortableListDragHandle;

SortableList.displayName = "SortableList";
SortableListItem.displayName = "SortableList.Item";
SortableListDragHandle.displayName = "SortableList.DragHandle";

export default SortableList;
