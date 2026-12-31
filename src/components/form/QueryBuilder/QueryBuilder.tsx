import React, { useState, useId, useCallback, useRef } from "react";
import { useWimTranslation } from "@/i18n/useWimTranslation";
import { componentsNs } from "@/i18n/generated/components";
import { commonNs } from "@/i18n/generated/common";
import classNames from "classnames";
import { IconButton } from "../IconButton/IconButton";
import { Button } from "../../form/Button/Button";
import { Select } from "../../form/Select/Select";
import { Input } from "../../form/Input/Input";
import { NumberInput } from "../../form/NumberInput/NumberInput";
import { DatePicker } from "../../form/DatePicker/DatePicker";
import { Switch } from "../../form/Switch/Switch";
import { SegmentedControl } from "../../form/SegmentedControl/SegmentedControl";
import styles from "./querybuilder.module.scss";
import { warnUnknownOperator } from "./warn-unknown-operator";

export type QueryFieldType = "string" | "number" | "date" | "boolean";

export interface QueryField {
  name: string;
  label: React.ReactNode;
  type: QueryFieldType;
}

export interface QueryRule {
  id: string;
  field: string;
  operator: QueryOperator;
  /** For a `date` field, a calendar date as `YYYY-MM-DD`, with no time or time zone. */
  value: string | number | boolean | null;
}

export interface QueryGroup {
  id: string;
  combinator: "and" | "or";
  not: boolean;
  rules: (QueryRule | QueryGroup)[];
}

// 日付の値は、時刻もタイムゾーンも持たない `YYYY-MM-DD`（T480）。以前は `toISOString()` で、日本で
// 12 月 30 日を選ぶと `2026-12-29T15:00:00.000Z` になっていた
const toDateValue = (date: Date): string =>
  [String(date.getFullYear()).padStart(4, "0"), date.getMonth() + 1, date.getDate()]
    .map((part) => String(part).padStart(2, "0"))
    .join("-");

/** 日付だけの文字列は、時刻を足して現地の日付として読む（足さないと UTC の 0 時になる）。以前の ISO の値も読む */
const toDate = (value: QueryRule["value"]): Date | null => {
  if (typeof value !== "string" && typeof value !== "number") return null;
  const date = new Date(/^\d{4}-\d{2}-\d{2}$/.test(String(value)) ? `${value}T00:00` : value);
  return Number.isNaN(date.getTime()) ? null : date;
};

export interface QueryBuilderLabels {
  ruleAdded?: string;
  groupAdded?: string;
  removed?: string;
  /** Accessible label for a rule row. Its position is appended ("Rule 2", "Rule 3.1"). */
  ruleAriaLabel?: string;
  fieldAriaLabel?: string;
  operatorAriaLabel?: string;
  valueAriaLabel?: string;
  trueLabel?: string;
  falseLabel?: string;
  /** Accessible label for every rule's remove button. By default each button names its field ("Delete {field}"). */
  removeRuleAriaLabel?: string;
  /** Accessible label for a nested group's remove button. The group's position is appended ("Remove group 3"). */
  removeGroupAriaLabel?: string;
  addRuleLabel?: string;
  addGroupLabel?: string;
  regionAriaLabel?: string;
  combinatorAriaLabel?: string;
  /** Text of the AND option. Also names the group ("AND group"). */
  andLabel?: string;
  /** Text of the OR option. Also names the group ("OR group"). */
  orLabel?: string;
  /** Text of the NOT switch. */
  notLabel?: string;
  operators?: Record<string, string>;
}

export interface QueryBuilderProps {
  /**
   * Field definitions
   */
  fields: QueryField[];
  /**
   * Current query state (controlled)
   */
  query?: QueryGroup;
  /**
   * Default query state (uncontrolled)
   */
  defaultQuery?: QueryGroup;
  /**
   * Callback when query changes
   */
  onChange?: (query: QueryGroup) => void;
  /**
   * Maximum nesting depth
   */
  maxDepth?: number;
  /**
   * Additional class name
   */
  className?: string;
  /**
   * Unique ID for the component
   */
  id?: string;
  /**
   * Labels for internationalization
   */
  labels?: QueryBuilderLabels;
  /** Accessible name for the query builder region. Takes precedence over `labels.regionAriaLabel`. */
  "aria-label"?: string;
  /** ID of the element that labels the query builder region. Takes precedence over `aria-label`. */
  "aria-labelledby"?: string;
  /** ID of the element that describes the query builder region. */
  "aria-describedby"?: string;
}

// VRT 環境（vrt.spec.ts が window.__VRT__ を注入）ではスクリーンショットに
// 写る Generated JSON を安定させるため決定的な連番 ID を使う
let vrtIdCounter = 0;
const generateId = () => {
  if (typeof window !== "undefined" && (window as { __VRT__?: boolean }).__VRT__) {
    vrtIdCounter += 1;
    return `vrt-id-${vrtIdCounter}`;
  }
  return Math.random().toString(36).substring(2, 11);
};

/**
 * 演算子の語彙。**利用者が `QueryRule.operator` に渡すのは `value`（記号）**で、
 * `key` は翻訳の引き当てにしか使わない（文言は `components:query.builder.operators.<key>`。en / ja / pt）。以前は `operator: string` だったため
 * `"greater_equal"` のような語を渡すと**空の Select が黙って描画された**（T124）。
 * 型はこの表から導くので、値を足せば型も追随する（T38 と同じ形）。
 */
const DEFAULT_OPERATORS = {
  string: [
    { value: "=", key: "equal" },
    { value: "!=", key: "not_equal" },
    { value: "contains", key: "contains" },
    { value: "starts_with", key: "starts_with" },
    { value: "ends_with", key: "ends_with" },
    { value: "is_null", key: "is_null" },
    { value: "is_not_null", key: "is_not_null" },
  ],
  number: [
    { value: "=", key: "equal" },
    { value: "!=", key: "not_equal" },
    { value: ">", key: "greater_than" },
    { value: "<", key: "less_than" },
    { value: ">=", key: "greater_than_or_equal" },
    { value: "<=", key: "less_than_or_equal" },
    { value: "is_null", key: "is_null" },
    { value: "is_not_null", key: "is_not_null" },
  ],
  date: [
    { value: "=", key: "equal" },
    { value: "!=", key: "not_equal" },
    { value: ">", key: "after" },
    { value: "<", key: "before" },
    { value: ">=", key: "after_or_on" },
    { value: "<=", key: "before_or_on" },
    { value: "is_null", key: "is_null" },
    { value: "is_not_null", key: "is_not_null" },
  ],
  boolean: [
    { value: "=", key: "equal" },
    { value: "!=", key: "not_equal" },
    { value: "is_null", key: "is_null" },
    { value: "is_not_null", key: "is_not_null" },
  ],
} as const satisfies Record<
  QueryFieldType,
  readonly { value: string; key: string }[]
>;

/** `QueryRule.operator` に渡せる値（`DEFAULT_OPERATORS` の `value`）。 */
export type QueryOperator =
  (typeof DEFAULT_OPERATORS)[QueryFieldType][number]["value"];

/**
 * 複雑な検索条件をネスト状に組み立てるためのクエリビルダーコンポーネント。
 */
export const QueryBuilder = ({
  fields,
  query,
  defaultQuery,
  onChange,
  maxDepth = 3,
  className,
  id: customId,
  labels = {},
  // 標準の属性でも、領域（role="region"）に名前と説明を付けられる（T340）。以前は受ける口が無く、
  // 渡しても黙って捨てられていた。名前は、標準の属性が labels.regionAriaLabel に勝つ。
  "aria-label": ariaLabel,
  "aria-labelledby": ariaLabelledBy,
  "aria-describedby": ariaDescribedBy,
}: QueryBuilderProps) => {
  const { t } = useWimTranslation(componentsNs);
  const { t: tCommon } = useWimTranslation(commonNs);
  const {
    ruleAdded = t("query.builder.rule_added"),
    groupAdded = t("query.builder.group_added"),
    removed = t("query.builder.removed"),
    ruleAriaLabel = t("query.builder.rule"),
    fieldAriaLabel = t("query.builder.field"),
    operatorAriaLabel = t("query.builder.operator"),
    valueAriaLabel = t("query.builder.value"),
    trueLabel = t("query.builder.true"),
    falseLabel = t("query.builder.false"),
    removeRuleAriaLabel,
    removeGroupAriaLabel = t("query.builder.remove_group"),
    addRuleLabel = t("query.builder.add_rule"),
    addGroupLabel = t("query.builder.add_group"),
    regionAriaLabel = t("query.builder.region_label"),
    combinatorAriaLabel = t("query.builder.combinator"),
    andLabel = t("query.builder.and"),
    orLabel = t("query.builder.or"),
    notLabel = t("query.builder.not"),
    operators: operatorOverrides = {},
  } = labels;

  const generatedId = useId();
  const id = customId || `wim-qb-${generatedId}`;
  const statusRef = useRef<HTMLDivElement>(null);

  const [internalQuery, setInternalQuery] = useState<QueryGroup>(
    defaultQuery || {
      id: generateId(),
      combinator: "and",
      not: false,
      rules: [],
    },
  );

  const currentQuery = query !== undefined ? query : internalQuery;

  const announce = useCallback((message: string) => {
    if (statusRef.current) {
      statusRef.current.textContent = "";
      // Brief timeout ensures the DOM change fires a new announcement
      setTimeout(() => {
        if (statusRef.current) statusRef.current.textContent = message;
      }, 50);
    }
  }, []);

  const updateQuery = useCallback(
    (newQuery: QueryGroup) => {
      if (query === undefined) {
        setInternalQuery(newQuery);
      }
      onChange?.(newQuery);
    },
    [query, onChange],
  );

  // Helper to deep update a group or rule
  const handleUpdate = (targetId: string, updatedItem: Partial<QueryRule | QueryGroup>) => {
    const deepClone = (item: QueryGroup): QueryGroup => {
      if (item.id === targetId) {
        return { ...item, ...updatedItem } as QueryGroup;
      }
      return {
        ...item,
        rules: item.rules.map((rule) => {
          if (rule.id === targetId) {
            return { ...rule, ...updatedItem } as QueryRule;
          }
          if ("rules" in rule) {
            return deepClone(rule);
          }
          return rule;
        }),
      };
    };
    updateQuery(deepClone(currentQuery));
  };

  const handleAddRule = (parentId: string) => {
    const firstField = fields[0];
    const newRule: QueryRule = {
      id: generateId(),
      field: firstField?.name || "",
      operator: "=",
      value: firstField?.type === "boolean" ? false : "",
    };

    const deepAdd = (item: QueryGroup): QueryGroup => {
      if (item.id === parentId) {
        return { ...item, rules: [...item.rules, newRule] };
      }
      return {
        ...item,
        rules: item.rules.map((rule) => {
          if ("rules" in rule) return deepAdd(rule);
          return rule;
        }),
      };
    };
    updateQuery(deepAdd(currentQuery));
    announce(ruleAdded);
  };

  const handleAddGroup = (parentId: string) => {
    const newGroup: QueryGroup = {
      id: generateId(),
      combinator: "and",
      not: false,
      rules: [],
    };

    const deepAdd = (item: QueryGroup): QueryGroup => {
      if (item.id === parentId) {
        return { ...item, rules: [...item.rules, newGroup] };
      }
      return {
        ...item,
        rules: item.rules.map((rule) => {
          if ("rules" in rule) return deepAdd(rule);
          return rule;
        }),
      };
    };
    updateQuery(deepAdd(currentQuery));
    announce(groupAdded);
  };

  // 削除ボタンは、押すと自分の行（グループ）ごと消える。フォーカスを置いたまま消えると、フォーカスは
  // 文書（body）へ落ちる（T392）。消える前に、隣の行の削除ボタンへ移す（続けて消せる）。
  // 隣が無ければ、そのグループの「ルールを追加」へ。
  const handleRemove = (targetId: string, item: Element | null) => {
    const sibling = item?.nextElementSibling ?? item?.previousElementSibling;
    (
      sibling?.querySelector<HTMLElement>(`.${styles.removeRule}, .${styles.removeGroup}`) ??
      item?.parentElement?.parentElement?.querySelector<HTMLElement>(`:scope > .${styles.groupActions} button`)
    )?.focus();
    const deepRemove = (item: QueryGroup): QueryGroup => {
      return {
        ...item,
        rules: item.rules
          .filter((rule) => rule.id !== targetId)
          .map((rule) => {
            if ("rules" in rule) return deepRemove(rule);
            return rule;
          }),
      };
    };
    updateQuery(deepRemove(currentQuery));
    announce(removed);
  };

  // `number` は上から順の番号（入れ子は「3.1」）。どの行も同じ名前だと、読み上げで区別できない（T460）
  const renderGroup = (group: QueryGroup, depth: number, isExcluded: boolean, number = "") => {
    const combinator = group.combinator === "or" ? orLabel : andLabel;
    const groupLabel = number
      ? t("query.builder.group_numbered", { number, combinator })
      : t("query.builder.group_root", { combinator });
    return (
      <div
        key={group.id}
        role="group"
        aria-label={groupLabel}
        className={classNames(
          styles.group,
          depth > 0 && styles.nested,
          isExcluded && styles.excluded,
        )}
      >
        <div className={styles.groupHeader}>
          <div className={styles.groupHeaderLeft}>
            <SegmentedControl
              size="md"
              options={[
                { label: andLabel, value: "and" },
                { label: orLabel, value: "or" },
              ]}
              value={group.combinator}
              onChange={(val) => handleUpdate(group.id, { combinator: val as "and" | "or" })}
              aria-label={combinatorAriaLabel}
              styles={{
                root: styles.segmentedControl,
                item: styles.segmentedControlItem,
                slider: styles.segmentedControlSlider,
              }}
            />
            <Switch
              size="md"
              checked={group.not}
              onChange={(e) => handleUpdate(group.id, { not: e.target.checked })}
            >{notLabel}</Switch>
          </div>
          {depth > 0 && (
            <IconButton
              iconName="TrashIcon"
              aria-label={`${removeGroupAriaLabel} ${number}`}
              variant="ghost"
              size="md"
              intent="danger"
              onClick={(e) => handleRemove(group.id, e.currentTarget.closest(`.${styles.group}`))}
              className={styles.removeGroup}
            />
          )}
        </div>
        <div className={styles.ruleList}>
          {group.rules.map((item, index) => {
            const itemNumber = number ? `${number}.${index + 1}` : `${index + 1}`;
            return "rules" in item
              ? renderGroup(item, depth + 1, isExcluded, itemNumber)
              : renderRule(item, itemNumber);
          })}
        </div>
        <div className={styles.groupActions}>
          <Button
            size="md"
            variant="ghost"
            icon="PlusIcon"
            onClick={() => handleAddRule(group.id)}
          >
            {addRuleLabel}
          </Button>
          {depth < maxDepth && (
            <Button
              size="md"
              variant="ghost"
              icon="PlusIcon"
              onClick={() => handleAddGroup(group.id)}
            >
              {addGroupLabel}
            </Button>
          )}
        </div>
      </div>
    );
  };

  const renderRule = (rule: QueryRule, number: string) => {
    const fieldDef = fields.find((f) => f.name === rule.field);
    const type = fieldDef?.type || "string";
    const operators = DEFAULT_OPERATORS[type].map(op => ({
      ...op,
      label: operatorOverrides[op.key] || t(`query.builder.operators.${op.key}`),
    }));

    const handleFieldChange = (val: string) => {
      const newFieldDef = fields.find((f) => f.name === val);
      handleUpdate(rule.id, {
        field: val,
        operator: "=",
        value: newFieldDef?.type === "boolean" ? false : "",
      });
    };

    // 語彙の外の値は Select に選択肢が無く、空のまま描画される。型で塞いでいるが
    // 型を通らない経路（JS / `as` / 保存済みクエリ）のために開発時に知らせる。
    if (!operators.some((op) => op.value === rule.operator)) {
      warnUnknownOperator(
        rule.operator,
        type,
        operators.map((op) => op.value),
      );
    }

    const isUnaryOperator = rule.operator === "is_null" || rule.operator === "is_not_null";

    return (
      <div key={rule.id} className={styles.rule} role="group" aria-label={`${ruleAriaLabel} ${number}`}>
        <div className={styles.ruleFields}>
          <Select
            className={styles.field}
            options={fields.map((f) => ({ label: f.label, value: f.name }))}
            value={rule.field}
            onChange={handleFieldChange}
            aria-label={fieldAriaLabel}
            fullWidth
            styles={{
              root: styles.select,
              trigger: styles.selectTrigger,
              inputBase: {
                root: styles.inputBase,
              }
            }}
          />
          <Select
            className={styles.operator}
            options={operators.map((op) => ({ label: op.label, value: op.value }))}
            value={rule.operator}
            /* Select は素の string を返す。選択肢はこの表から作っているので、
               戻ってくるのは必ず語彙の中の値。 */
            onChange={(val) =>
              handleUpdate(rule.id, { operator: val as QueryOperator })
            }
            aria-label={operatorAriaLabel}
            fullWidth
            styles={{
              root: styles.select,
              trigger: styles.selectTrigger,
              inputBase: {
                root: styles.inputBase,
              }
            }}
          />
          {!isUnaryOperator && (
            <div className={styles.value}>
              {type === "number" ? (
                <NumberInput
                  value={typeof rule.value === "boolean" ? undefined : (rule.value ?? undefined)}
                  onChange={(e) => handleUpdate(rule.id, { value: e.target.value })}
                  aria-label={valueAriaLabel}
                />
              ) : type === "date" ? (
                <DatePicker
                  value={toDate(rule.value)}
                  onChange={(date) => handleUpdate(rule.id, { value: date ? toDateValue(date) : "" })}
                  aria-label={valueAriaLabel}
                />
              ) : type === "boolean" ? (
                <Select
                  options={[
                    { label: trueLabel, value: "true" },
                    { label: falseLabel, value: "false" },
                  ]}
                  value={String(rule.value)}
                  onChange={(val) => handleUpdate(rule.id, { value: val === "true" })}
                  aria-label={valueAriaLabel}
                  fullWidth
                  styles={{
                    root: styles.select,
                    trigger: styles.selectTrigger,
                    inputBase: {
                      root: styles.inputBase,
                    }
                  }}
                />
              ) : (
                <Input
                  value={typeof rule.value === "boolean" ? undefined : (rule.value ?? undefined)}
                  onChange={(e) => handleUpdate(rule.id, { value: e.target.value })}
                  aria-label={valueAriaLabel}
                  styles={{
                    root: styles.inputBase,
                  }}
                />
              )}
            </div>
          )}
          <IconButton
            iconName="TrashIcon"
            // 何を消すかを名前に入れる。以前はどのルールでも「Remove」で、読み上げでは区別できなかった（T453）。
            // フィールドの表示名が文字でないとき（要素を渡したとき）は「Delete」だけ（Tag・Chip と同じ）
            aria-label={
              removeRuleAriaLabel ??
              (fieldDef?.label && typeof fieldDef.label != "object"
                ? tCommon("a11y.delete_named", { name: fieldDef.label })
                : tCommon("a11y.delete"))
            }
            variant="ghost"
            size="md"
            intent="danger"
            onClick={(e) => handleRemove(rule.id, e.currentTarget.closest(`.${styles.rule}`))}
            className={styles.removeRule}
          />
        </div>
      </div>
    );
  };

  return (
    <div
      id={id}
      role="region"
      aria-label={ariaLabelledBy ? undefined : (ariaLabel ?? regionAriaLabel)}
      aria-labelledby={ariaLabelledBy}
      aria-describedby={ariaDescribedBy}
      className={classNames("wim-query-builder", styles.root, className)}
    >
      <div
        ref={statusRef}
        aria-live="polite"
        aria-atomic="true"
        className={styles.srOnly}
      />
      {renderGroup(currentQuery, 0, false)}
    </div>
  );
};
