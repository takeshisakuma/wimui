import React, { useState, useRef, useEffect, useId, useMemo, forwardRef } from "react";
import classNames from "classnames";
import { Slot, Slottable } from "@radix-ui/react-slot";
import { TreeView, TreeViewNode } from "../../data-display/TreeView/TreeView";
import { InputBase } from "../InputBase";
import { FocusTrap } from "../../overlay/FocusTrap/FocusTrap";
import { useInlineFloating } from "../../_internal/useInlineFloating";
import { observeMove } from "../../_internal/observeMove";
import { InlinePortal } from "../../_internal/InlinePortal";
import styles from "./tree-select.module.scss";
import { FieldTemplate } from "../FieldTemplate";
import { useWrappingLabel } from "../../_internal/wrappingLabel";
import { HiddenFormValue } from "../../_internal/HiddenFormValue";
import { isComposingKey } from "../../_internal/composingKey";
import { FieldWidth } from "../../../types/tokens";
import { useMergedRef } from "../../../hooks/useMergedRef";
import { joinIds } from "../../_internal/joinIds";

/** treeData の label をそのまま使ってツリーを再構築する */
function resolveLabels(
  nodes: TreeSelectNode[],
): TreeViewNode[] {
  return nodes.map((node) => ({
    value: node.value,
    label: node.label,
    disabled: node.disabled,
    icon: node.icon,
    children: node.children ? resolveLabels(node.children) : undefined,
  }));
}

export type TreeSelectNode = {
  label: React.ReactNode;
  value: string;
  children?: TreeSelectNode[];
  disabled?: boolean;
  icon?: React.ReactNode;
};

export type TreeSelectProps = {
  /** Tree nodes to select from */
  treeData: TreeSelectNode[];
  /** Selected value(s) (controlled) */
  value?: string | string[];
  /** Callback when the selection changes */
  onChange?: (value: string | string[]) => void;
  /** Placeholder shown when nothing is selected */
  placeholder?: React.ReactNode;
  /** Field label */
  label?: React.ReactNode;
  /** Error message */
  error?: string;
  /** Whether to show the required indicator */
  required?: boolean;
  /**
   * Name submitted with a native `<form>`. The selected value (each value when `multiple`) is sent as a hidden input, and a form reset clears the selection when uncontrolled.
   */
  name?: string;
  /** Layout direction of label and field */
  layout?: "vertical" | "horizontal";
  /** Additional class names */
  className?: string;
  /** Whether the field is disabled */
  disabled?: boolean;
  /** Whether multiple nodes can be selected */
  multiple?: boolean;
  /** Whether to show a search input for filtering nodes */
  searchable?: boolean;
  /** Keys of the nodes expanded initially */
  defaultExpandedKeys?: string[];
  /** Whether to show a clear button when a value is selected */
  allowClear?: boolean;
  /**
   * Check selection behavior (effective when multiple).
   * - cascade: checking a parent selects all children; partially checked children make the parent indeterminate (default)
   * - exclusive: parent and children are mutually exclusive (selecting a parent deselects children and vice versa)
   */
  checkStrategy?: "cascade" | "exclusive";
  /** ID of the trigger, the element that takes focus */
  id?: string;
  /**
   * If true, merge root props onto the child element.
   */
  asChild?: boolean;
  /** Optional children used when asChild is true */
  children?: React.ReactNode;
  /** Accessible label for the trigger when no visible label is provided */
  "aria-label"?: string;
  /** ID of the element that labels the field */
  "aria-labelledby"?: string;
  /** ID of the element that describes the field */
  "aria-describedby"?: string;
  /** Fixed width of the field (width token, CSS value, or number in px) */
  width?: FieldWidth | string | number;
  /** Whether to take full width of parent */
  fullWidth?: boolean;
};

/**
 * Component for selecting one or more options from a tree structure.
 */
export const TreeSelect = forwardRef<HTMLDivElement, TreeSelectProps>(({
  treeData = [],
  value,
  onChange,
  placeholder,
  label,
  error,
  required,
  name,
  layout,
  className,
  disabled = false,
  multiple = false,
  searchable = false,
  defaultExpandedKeys = [],
  allowClear = false,
  checkStrategy = "cascade",
  id: customId,
  width,
  fullWidth = false,
  asChild = false,
  children,
  ...props
}, ref) => {
  const generatedId = useId();
  const id = customId || `wim-tree-select-${generatedId}`;
  const labelId = label ? `${id}-label` : undefined;
  const errorId = error ? `${id}-error` : undefined;
  const triggerId = customId || `${id}-trigger`;
  const dropdownId = `${id}-dropdown`;

  const [isOpen, setIsOpen] = useState(false);
  const [internalValue, setInternalValue] = useState<string | string[]>(
    multiple ? [] : "",
  );
  const containerRef = useRef<HTMLDivElement>(null);
  const portalRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLDivElement>(null);

  const isControlled = value !== undefined;
  const currentValue = isControlled ? value : internalValue;

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      const target = event.target as Node;
      if (
        containerRef.current &&
        !containerRef.current.contains(target) &&
        // 一覧は body の影の箱にある（T432）。ここも内側に数える
        !portalRef.current?.contains(target)
      ) {
        setIsOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  useEffect(() => {
    if (isOpen) {
      // Move focus to the search input if searchable, otherwise to the tree
      const timer = setTimeout(() => {
        const searchInput = portalRef.current?.querySelector('[data-testid="tree-view-search-input"]') as HTMLElement;
        if (searchInput) {
          searchInput.focus();
        } else {
          const tree = portalRef.current?.querySelector('[data-testid="tree-view-root"]') as HTMLElement;
          tree?.focus();
        }
      }, 100);
      return () => clearTimeout(timer);
    }
  }, [isOpen]);

  const handleToggle = () => {
    if (!disabled) {
      const nextOpen = !isOpen;
      setIsOpen(nextOpen);
      if (!nextOpen) {
        triggerRef.current?.focus();
      }
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (disabled) return;

    if (!isOpen) {
      if (e.key === "Enter" || e.key === " " || e.key === "ArrowDown") {
        e.preventDefault();
        setIsOpen(true);
      }
      return;
    }

    if (e.key === "Escape") {
      e.preventDefault();
      setIsOpen(false);
      triggerRef.current?.focus();
    }
  };

  const flatNodes = useMemo(() => {
    const flat: Record<string, TreeSelectNode> = {};
    const traverse = (nodes: TreeSelectNode[]) => {
      nodes.forEach((node) => {
        flat[node.value] = node;
        if (node.children) traverse(node.children);
      });
    };
    traverse(treeData);
    return flat;
  }, [treeData]);

  const getDisplayValue = () => {
    if (multiple) {
      const vals = Array.isArray(currentValue) ? currentValue : [];
      if (vals.length === 0) return null;
      // Note: ReactNode might be joined poorly if they are complex JSX.
      // Usually users will pass strings or translated strings here.
      return vals.map((v) => (flatNodes[v] ? flatNodes[v].label : v)).reduce((prev, curr) => [prev, ", ", curr]);
    } else {
      const val = currentValue as string;
      if (!val) return null;
      return flatNodes[val] ? flatNodes[val].label : val;
    }
  };

  const handleSelect = (selectedKeys: string[]) => {
    let newValue: string | string[];

    if (multiple) {
      newValue = selectedKeys;
    } else {
      newValue = selectedKeys[0] || "";
      setIsOpen(false);
      triggerRef.current?.focus();
    }

    if (!isControlled) {
      setInternalValue(newValue);
    }
    if (onChange) {
      onChange(newValue);
    }
  };

  const handleClear = () => {
    if (disabled) return;

    const newValue = multiple ? [] : "";
    if (!isControlled) {
      setInternalValue(newValue);
    }
    if (onChange) {
      onChange(newValue);
    }
  };

  // treeData を TreeViewNode 形式に変換
  const resolvedNodes = useMemo(
    () => resolveLabels(treeData),
    [treeData],
  );

  const selectedKeys = useMemo(() => {
    if (multiple) return Array.isArray(currentValue) ? currentValue : [];
    return currentValue ? [currentValue as string] : [];
  }, [currentValue, multiple]);

  const displayValue = getDisplayValue();

  const {
    "aria-label": ariaLabel,
    "aria-labelledby": givenLabelledBy,
    "aria-describedby": ariaDescribedBy,
    ...wrapperProps
  } = props;
  const ariaLabelledBy = useWrappingLabel(givenLabelledBy, label || ariaLabel);

  const placeholderStr = typeof placeholder === "string" ? placeholder : "Select";
  const RootComponent = asChild ? Slot : "div";
  // 下に余地が無ければ上へ開き、画面の端からはみ出す分は内側へ寄せる（T342）。面は引き金の隣に
  // 描いたままで、向きと横のずれだけを受け取る。
  const { setReference: setFloatingReference, setFloating, setAnchor, floatingProps } = useInlineFloating({ open: isOpen && !disabled, watchMove: observeMove });
  const setAnchorRef = useMergedRef(portalRef, setAnchor);
  const setContainerRef = useMergedRef(containerRef, ref, setFloatingReference);

  return (
    <FieldTemplate
      label={label}
      error={error}
      required={required}
      layout={layout}
      labelId={labelId}
      errorId={errorId}
      className={classNames(styles.container, className)}
    >
      <RootComponent
        className={classNames("wim-tree-select", styles.root, fullWidth && styles.fullWidth)}
        ref={setContainerRef}
        {...wrapperProps}
      >
        <Slottable>{children}</Slottable>
        <InputBase
          disabled={disabled}
          allowClear={allowClear}
          hasValue={!!displayValue}
          onClear={handleClear}
          intent={error ? "danger" : "default"}
          width={width}
          fullWidth={fullWidth}
          rightIcons={[{ name: "ChevronDownIcon", rotated: isOpen, onClick: handleToggle, decorative: true }]}
          className={classNames(
            isOpen && styles.open,
          )}
        >
          <div
            id={triggerId}
            className={classNames(
              styles.trigger,
              disabled && styles.disabled,
            )}
            onClick={handleToggle}
            onKeyDown={handleKeyDown}
            tabIndex={disabled ? -1 : 0}
            role="combobox"
            aria-expanded={isOpen}
            // 開くのは、ツリーの入った dialog（T462）
            aria-haspopup="dialog"
            aria-controls={isOpen ? dropdownId : undefined}
            aria-disabled={disabled}
            aria-labelledby={labelId || ariaLabelledBy}
            aria-label={label ? undefined : (ariaLabel || placeholderStr)}
            aria-describedby={joinIds(ariaDescribedBy, errorId)}
            aria-required={required}
            aria-invalid={!!error}
            ref={triggerRef}
          >
            <div
              className={classNames(
                styles.value,
                !displayValue && styles.placeholder,
              )}
            >
              {displayValue || placeholder}
            </div>
          </div>
        </InputBase>

        {/* 一覧は body へ出す（T432）。外側の overflow の箱で切れないように。フォーカスは FocusTrap で
            一覧の中に閉じ込めるので、DOM の位置が変わっても Tab の順は壊れない */}
        <InlinePortal open={isOpen && !disabled} transition="fade" anchorRef={setAnchorRef}>
        <div
          className={styles.dropdown}
          ref={setFloating}
          {...floatingProps}
        >
          <div id={dropdownId}>
            <FocusTrap active={isOpen} initialFocus={false}>
              {/* パネルにも引き金と同じ名前を付ける。label が無いと aria-labelledby が空になり、名前の無い
                  dialog になっていた（axe の aria-dialog-name・serious）。 */}
              {/* Escape はパネルの中でも受ける。引き金の onKeyDown しか見ていなかったので、フォーカスが
                  パネルの中にあると閉じられなかった（T309）。dialog は操作を受ける入れ物で、jsx-a11y が
                  非インタラクティブと見なすのは誤検出（CommandPalette と同じ扱い）。 */}
              {/* eslint-disable-next-line jsx-a11y/no-noninteractive-element-interactions */}
              <div
                role="dialog"
                aria-modal="true"
                aria-labelledby={labelId || ariaLabelledBy}
                aria-label={label ? undefined : (ariaLabel || placeholderStr)}
                onKeyDown={(e) => {
                  if (e.key !== "Escape" || isComposingKey(e)) return;
                  e.preventDefault();
                  e.stopPropagation();
                  setIsOpen(false);
                  triggerRef.current?.focus();
                }}
              >
                <TreeView
                  multiSelect={multiple}
                  defaultSelectedValues={selectedKeys}
                  defaultCheckedValues={multiple ? selectedKeys : []}
                  nodes={resolvedNodes}
                  onCheckedChange={handleSelect}
                  onSelectedChange={handleSelect}
                  checkable={multiple}
                  checkStrategy={checkStrategy}
                  searchable={searchable}
                  defaultExpandedValues={defaultExpandedKeys}
                  styles={{
                    root: styles.treeView,
                    item: styles.treeViewItem,
                    search: styles.treeViewSearch,
                  }}
                />
              </div>
            </FocusTrap>
          </div>
        </div>
        </InlinePortal>
      </RootComponent>
      <HiddenFormValue name={name} value={currentValue} disabled={disabled} onReset={() => { if (!isControlled) setInternalValue(multiple ? [] : ""); }} />
    </FieldTemplate>
  );
});

TreeSelect.displayName = "TreeSelect";
