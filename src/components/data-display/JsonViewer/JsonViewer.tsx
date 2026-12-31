import React, { useState, useCallback, useId } from "react";
import classNames from "classnames";
import localStyles from "./json-viewer.module.scss";
import { Icon } from "../../media/Icon/Icon";
import { IconButton } from "../../form/IconButton/IconButton";
import { useWimTranslation } from "@/i18n/useWimTranslation";
import { VisuallyHidden } from "../../layout/VisuallyHidden/VisuallyHidden";
import { commonNs } from "@/i18n/generated/common";
import { dataDisplayNs } from "@/i18n/generated/data-display";
import { PlusIcon, TrashIcon, ChevronDownIcon, ChevronRightIcon } from "@/icon";
import { VisualUppercase } from "../../_internal/VisualUppercase";
import { isComposingKey } from "../../_internal/composingKey";
import { useCopyFeedback } from "../../_internal/useCopyFeedback";

export interface JsonViewerProps extends React.HTMLAttributes<HTMLDivElement> {
  /** The JSON data to display */
  data: unknown;
  /** Initial depth to expand */
  expandDepth?: number;
  /** If true, show copy button */
  showCopy?: boolean;
  /** If true, show toolbar */
  showToolbar?: boolean;
  /** If true, the data can be edited inline */
  editable?: boolean;
  /** Callback when data changes */
  onChange?: (data: unknown) => void;
}

/**
 * Deeply updates a value in a JSON object given a path
 */
const updateAtPath = (obj: unknown, path: (string | number)[], value: unknown): unknown => {
  if (path.length === 0) return value;
  const [head, ...tail] = path;
  if (Array.isArray(obj)) {
    const newArr = [...obj];
    newArr[head as number] = updateAtPath(obj[head as number], tail, value);
    return newArr;
  } else if (obj !== null && typeof obj === "object") {
    return {
      ...(obj as Record<string, unknown>),
      [head]: updateAtPath((obj as Record<string, unknown>)[head], tail, value),
    };
  }
  return obj;
};

/**
 * Deeply deletes a key/index in a JSON object given a path
 */
const deleteAtPath = (obj: unknown, path: (string | number)[]): unknown => {
  if (path.length === 0) return obj;
  const [head, ...tail] = path;
  if (path.length === 1) {
    if (Array.isArray(obj)) {
      return obj.filter((_, i) => i !== head);
    } else if (obj !== null && typeof obj === "object") {
      const rest = { ...(obj as Record<string, unknown>) };
      delete rest[head];
      return rest;
    }
    return obj;
  }
  if (Array.isArray(obj)) {
    const newArr = [...obj];
    newArr[head as number] = deleteAtPath(obj[head as number], tail);
    return newArr;
  } else if (obj !== null && typeof obj === "object") {
    return {
      ...(obj as Record<string, unknown>),
      [head]: deleteAtPath((obj as Record<string, unknown>)[head], tail),
    };
  }
  return obj;
};

/**
 * Deeply adds a value to an object/array at a path
 */
const addAtPath = (obj: unknown, path: (string | number)[], key?: string): unknown => {
  if (path.length === 0) {
    if (Array.isArray(obj)) return [...obj, ""];
    if (obj !== null && typeof obj === "object") {
      // 既にある名前に足すと、その値を消してしまう
      const base = key || "new_key";
      let name = base;
      for (let n = 2; name in obj; n++) name = `${base}_${n}`;
      return { ...(obj as Record<string, unknown>), [name]: "" };
    }
    return obj;
  }
  const [head, ...tail] = path;
  if (Array.isArray(obj)) {
    const newArr = [...obj];
    newArr[head as number] = addAtPath(obj[head as number], tail, key);
    return newArr;
  } else if (obj !== null && typeof obj === "object") {
    return {
      ...(obj as Record<string, unknown>),
      [head]: addAtPath((obj as Record<string, unknown>)[head], tail, key),
    };
  }
  return obj;
};

const EditableValue = ({ 
  value, 
  onSave, 
  className 
}: { 
  value: unknown; 
  onSave: (val: unknown) => void;
  className?: string;
}) => {
  const [editing, setEditing] = useState(false);
  const [tempValue, setTempValue] = useState(String(value));
  const inputRef = React.useRef<HTMLInputElement>(null);
  const valueRef = React.useRef<HTMLSpanElement>(null);
  // キーで編集を終えたとき、消える入力欄から値へフォーカスを戻す
  const returnFocus = React.useRef(false);

  React.useEffect(() => {
    if (editing) {
      inputRef.current?.focus();
    } else if (returnFocus.current) {
      returnFocus.current = false;
      valueRef.current?.focus();
    }
  }, [editing]);

  // 値は外から変わる（項目の削除・data の差し替え）ので、編集を始めるたびに今の値から始める
  const startEditing = () => {
    setTempValue(String(value));
    setEditing(true);
  };

  const commit = () => {
    setEditing(false);
    if (tempValue === String(value)) return;
    if (tempValue === "null") return onSave(null);
    if (typeof value === "number") {
      const next = Number(tempValue);
      // 数として読めない入力は捨てる（NaN や 0 で上書きしない）
      if (tempValue.trim() && Number.isFinite(next)) onSave(next);
      return;
    }
    if (typeof value === "boolean") {
      if (tempValue === "true" || tempValue === "false") onSave(tempValue === "true");
      return;
    }
    onSave(tempValue);
  };

  if (!editing) {
    return (
      <span 
        ref={valueRef}
        role="button"
        tabIndex={0}
        className={classNames(localStyles.value, className, localStyles.editable)}
        onClick={startEditing}
        onKeyDown={(e) => {
          if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            startEditing();
          }
        }}
      >
        {typeof value === "string" ? `"${value}"` : String(value)}
      </span>
    );
  }

  return (
    <input
      ref={inputRef}
      className={localStyles.input}
      value={tempValue}
      onChange={(e) => setTempValue(e.target.value)}
      onBlur={commit}
      onKeyDown={(e) => {
        if (isComposingKey(e)) return;
        if (e.key === "Enter") {
          e.preventDefault();
          returnFocus.current = true;
          commit();
        }
        if (e.key === "Escape") {
          // 止めないと、外側の Dialog まで同じ Escape で閉じる
          e.preventDefault();
          returnFocus.current = true;
          setEditing(false);
        }
      }}
    />
  );
};

/** 削除ボタンの名前に使う、読み上げ向けのパス（`items[0].id`）。 */
const formatPath = (path: (string | number)[]): string =>
  path.reduce<string>(
    (acc, seg) => (typeof seg === "number" ? `${acc}[${seg}]` : acc ? `${acc}.${seg}` : seg),
    "",
  );

const JsonNode = ({
  label,
  value,
  depth,
  currentDepth,
  path,
  editable,
  onUpdate,
  onDelete,
  onAdd,
}: {
  label?: string;
  value: unknown;
  depth: number;
  currentDepth: number;
  path: (string | number)[];
  editable?: boolean;
  onUpdate: (path: (string | number)[], val: unknown) => void;
  onDelete: (path: (string | number)[]) => void;
  onAdd: (path: (string | number)[]) => void;
}) => {
  const { t } = useWimTranslation([commonNs, dataDisplayNs]);
  const [expanded, setExpanded] = useState(currentDepth < depth);
  const isObject = value !== null && typeof value === "object";
  const isArray = Array.isArray(value);

  const toggle = () => setExpanded(!expanded);

  const renderActions = () => {
    if (!editable) return null;
    return (
      <div className={localStyles.actions}>
        {isObject && (
          <button 
            type="button"
            className={localStyles.nodeAction} 
            onClick={(e) => { e.stopPropagation(); onAdd(path); }} 
            title={t("jsonViewer.addItem")}
            // どこに足すかを名前に入れる（T460。削除ボタンと同じ呼び方）。根にはパスが無いので「Add item」だけ
            aria-label={path.length ? t("json_viewer.add_item_to", { name: formatPath(path) }) : t("jsonViewer.addItem")}
          >
            <Icon component={PlusIcon} size="xs" />
          </button>
        )}
        {currentDepth > 0 && (
          <button 
            type="button"
            className={classNames(localStyles.nodeAction, localStyles.delete)} 
            onClick={(e) => {
              e.stopPropagation();
              // 削除ボタンは、押すと自分の行ごと消える。フォーカスを置いたまま消えると、フォーカスは
              // 文書（body）へ落ちる（T392）。消えたあと、同じ位置に来た行（無ければ手前の行）の
              // 削除ボタンへ移す。兄弟が無くなったら、親の「追加」へ。
              // 位置で覚える ── 配列の子は key が添字なので、消える前の隣の要素は、消えたあと別の値を映す。
              const node = e.currentTarget.closest(`.${localStyles.node}`);
              const siblings = node?.parentElement;
              const index = siblings && node ? Array.from(siblings.children).indexOf(node) : -1;
              const parent = siblings?.closest(`.${localStyles.node}`);
              onDelete(path);
              requestAnimationFrame(() => {
                const next = siblings?.isConnected ? siblings.children[Math.min(index, siblings.children.length - 1)] : undefined;
                (
                  next?.querySelector<HTMLElement>(`.${localStyles.delete}`) ??
                  parent?.querySelector<HTMLElement>(`.${localStyles.nodeAction}`)
                )?.focus();
              });
            }}
            title={t("jsonViewer.deleteItem")}
            // 何を消すかを名前に入れる。以前はどの行でも「Delete item」で、読み上げでは区別できなかった（T453）。
            // キー名だけでは足りない ── 配列の要素はキーを持たず、同じキー（id など）が要素ごとに繰り返されるので、パスで呼ぶ
            aria-label={t("a11y.delete_named", { name: formatPath(path) })}
          >
            <Icon component={TrashIcon} size="xs" />
          </button>
        )}
      </div>
    );
  };

  if (!isObject) {
    return (
      <div className={localStyles.node}>
        {label && <span className={localStyles.key}>{label}:</span>}
        {editable ? (
          <EditableValue 
            value={value} 
            onSave={(val) => onUpdate(path, val)} 
            className={localStyles[value === null ? "null" : typeof value]}
          />
        ) : (
          <span className={classNames(localStyles.value, localStyles[value === null ? "null" : typeof value])}>
            {typeof value === "string" ? `"${value}"` : String(value)}
          </span>
        )}
        {renderActions()}
      </div>
    );
  }

  const size = isArray ? (value as unknown[]).length : Object.keys(value as object).length;
  const isEmpty = size === 0;
  const [openBracket, closeBracket] = isArray ? ["[", "]"] : ["{", "}"];
  const count = isArray ? t("json_viewer.items", { count: size }) : t("json_viewer.keys", { count: size });
  // 配列の要素はキーを持たず、同じキーも要素ごとに繰り返されるので、パスで呼ぶ（T464）。
  // 見えている文字は、音声操作のために名前の後ろへそのまま残す
  const visibleText = expanded
    ? `${openBracket} ${count}`
    : [openBracket, !isEmpty && "...", closeBracket].filter(Boolean).join(" ");

  return (
    <div className={localStyles.node}>
      {/* 編集アクション（button）を role="button" の内側に置くと
          nested-interactive 違反になるため、トグルとアクションは兄弟にする */}
      <div className={localStyles.headerRow}>
      <div
        role="button"
        tabIndex={isEmpty ? -1 : 0}
        aria-expanded={isEmpty ? undefined : expanded}
        aria-label={label ? `${formatPath(path)}: ${visibleText}` : undefined}
        className={classNames(localStyles.header, !isEmpty && localStyles.collapsible)}
        onClick={!isEmpty ? toggle : undefined}
        onKeyDown={(e) => {
          if (!isEmpty && (e.key === "Enter" || e.key === " ")) {
            e.preventDefault();
            toggle();
          }
        }}
      >
        {!isEmpty && (
          <Icon
            component={expanded ? ChevronDownIcon : ChevronRightIcon}
            size="sm"
            className={localStyles.toggle}
          />
        )}
        {/* 配列の要素は、畳むと見えている文字が記号だけになり、aria-label では axe が照合できない。
            場所を見えない文字で中身に入れる */}
        {!label && path.length > 0 && <VisuallyHidden>{formatPath(path)}:</VisuallyHidden>}
        {/* 間の空白は見た目には出ない。axe は子要素の文字を空白なしでつなぐので、無いと名前と食い違う */}
        {label && <span className={localStyles.key}>{label}:</span>}{" "}
        <span className={localStyles.bracket}>{openBracket}</span>{" "}
        {!expanded && !isEmpty && <span className={localStyles.ellipsis}>...</span>}{" "}
        {!expanded && <span className={localStyles.bracket}>{closeBracket}</span>}
        {expanded && (
          <span className={localStyles.count}>
            {count}
          </span>
        )}
      </div>
      {renderActions()}
      </div>
      {expanded && !isEmpty && (
        <div className={localStyles.children}>
          {isArray
            ? (value as unknown[]).map((item, i) => (
                <JsonNode 
                  key={i} 
                  value={item} 
                  depth={depth} 
                  currentDepth={currentDepth + 1} 
                  path={[...path, i]}
                  editable={editable}
                  onUpdate={onUpdate}
                  onDelete={onDelete}
                  onAdd={onAdd}
                />
              ))
            : Object.entries(value as object).map(([k, v]) => (
                <JsonNode 
                  key={k} 
                  label={k} 
                  value={v} 
                  depth={depth} 
                  currentDepth={currentDepth + 1} 
                  path={[...path, k]}
                  editable={editable}
                  onUpdate={onUpdate}
                  onDelete={onDelete}
                  onAdd={onAdd}
                />
              ))}
        </div>
      )}
      {expanded && (
        <div className={localStyles.footer}>
          <span className={localStyles.bracket}>{isArray ? "]" : "}"}</span>
        </div>
      )}
    </div>
  );
};

/**
 * JsonViewer component displays JSON data in a recursive, interactive tree format.
 * Supports inline editing when `editable` is true.
 */
export const JsonViewer = React.forwardRef<HTMLDivElement, JsonViewerProps>(
  ({ data: initialData, expandDepth = 1, showCopy = true, showToolbar = true, editable = false, onChange, className, ...props }, ref) => {
    const { t } = useWimTranslation(commonNs);
    const [data, setData] = useState(initialData);
    const [prevInitialData, setPrevInitialData] = useState(initialData);
    const titleId = useId();
    const { copied, copy, region } = useCopyFeedback(t("copied"));

    // Sync state with props using the "Derived State" pattern
    if (initialData !== prevInitialData) {
      setData(initialData);
      setPrevInitialData(initialData);
    }

    // onChange は、state の更新関数の中では呼ばない。StrictMode が更新関数を 2 回呼ぶので、通知も 2 回届く
    const commit = useCallback((newData: unknown) => {
      setData(newData);
      onChange?.(newData);
    }, [onChange]);

    const handleUpdate = useCallback((path: (string | number)[], value: unknown) => {
      commit(updateAtPath(data, path, value));
    }, [data, commit]);

    const handleDelete = useCallback((path: (string | number)[]) => {
      commit(deleteAtPath(data, path));
    }, [data, commit]);

    const handleAdd = useCallback((path: (string | number)[]) => {
      commit(addAtPath(data, path));
    }, [data, commit]);

    const copyToClipboard = () => {
      void copy(JSON.stringify(data, null, 2));
    };

    return (
      <div
        ref={ref}
        className={classNames("wim-json-viewer", localStyles.root, className)}
        /* T205: 名前を付けるならロールが要る（素の `div` は generic ＝ 命名禁止）。
           ツールバーの見出しで名前を付けているときだけ `group` にする。 */
        role={showToolbar ? "group" : undefined}
        aria-labelledby={showToolbar ? titleId : undefined}
        {...props}
      >
        {showToolbar && (
          <div className={localStyles.toolbar}>
            <span id={titleId} className={localStyles.title}><VisualUppercase>{editable ? t("jsonViewer.edit") : t("jsonViewer.title")}</VisualUppercase></span>
            {showCopy && region}
            {showCopy && (
              <IconButton
                iconName={copied ? "CheckIcon" : "CopyIcon"}
                variant="ghost"
                intent={copied ? "success" : "default"}
                size="sm"
                onClick={copyToClipboard}
                aria-label={t("jsonViewer.copy")}
              />
            )}
          </div>
        )}
        <div className={localStyles.tree}>
          <JsonNode 
            value={data} 
            depth={expandDepth} 
            currentDepth={0} 
            path={[]} 
            editable={editable}
            onUpdate={handleUpdate}
            onDelete={handleDelete}
            onAdd={handleAdd}
          />
        </div>
      </div>
    );
  }
);

JsonViewer.displayName = "JsonViewer";
