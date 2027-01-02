import { default as React } from '../../../../node_modules/react';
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
/**
 * 演算子の語彙。**利用者が `QueryRule.operator` に渡すのは `value`（記号）**で、
 * `key` は翻訳の引き当てにしか使わない（文言は `components:query.builder.operators.<key>`。en / ja / pt）。以前は `operator: string` だったため
 * `"greater_equal"` のような語を渡すと**空の Select が黙って描画された**（T124）。
 * 型はこの表から導くので、値を足せば型も追随する（T38 と同じ形）。
 */
declare const DEFAULT_OPERATORS: {
    readonly string: readonly [{
        readonly value: "=";
        readonly key: "equal";
    }, {
        readonly value: "!=";
        readonly key: "not_equal";
    }, {
        readonly value: "contains";
        readonly key: "contains";
    }, {
        readonly value: "starts_with";
        readonly key: "starts_with";
    }, {
        readonly value: "ends_with";
        readonly key: "ends_with";
    }, {
        readonly value: "is_null";
        readonly key: "is_null";
    }, {
        readonly value: "is_not_null";
        readonly key: "is_not_null";
    }];
    readonly number: readonly [{
        readonly value: "=";
        readonly key: "equal";
    }, {
        readonly value: "!=";
        readonly key: "not_equal";
    }, {
        readonly value: ">";
        readonly key: "greater_than";
    }, {
        readonly value: "<";
        readonly key: "less_than";
    }, {
        readonly value: ">=";
        readonly key: "greater_than_or_equal";
    }, {
        readonly value: "<=";
        readonly key: "less_than_or_equal";
    }, {
        readonly value: "is_null";
        readonly key: "is_null";
    }, {
        readonly value: "is_not_null";
        readonly key: "is_not_null";
    }];
    readonly date: readonly [{
        readonly value: "=";
        readonly key: "equal";
    }, {
        readonly value: "!=";
        readonly key: "not_equal";
    }, {
        readonly value: ">";
        readonly key: "after";
    }, {
        readonly value: "<";
        readonly key: "before";
    }, {
        readonly value: ">=";
        readonly key: "after_or_on";
    }, {
        readonly value: "<=";
        readonly key: "before_or_on";
    }, {
        readonly value: "is_null";
        readonly key: "is_null";
    }, {
        readonly value: "is_not_null";
        readonly key: "is_not_null";
    }];
    readonly boolean: readonly [{
        readonly value: "=";
        readonly key: "equal";
    }, {
        readonly value: "!=";
        readonly key: "not_equal";
    }, {
        readonly value: "is_null";
        readonly key: "is_null";
    }, {
        readonly value: "is_not_null";
        readonly key: "is_not_null";
    }];
};
/** `QueryRule.operator` に渡せる値（`DEFAULT_OPERATORS` の `value`）。 */
export type QueryOperator = (typeof DEFAULT_OPERATORS)[QueryFieldType][number]["value"];
/**
 * 複雑な検索条件をネスト状に組み立てるためのクエリビルダーコンポーネント。
 */
export declare const QueryBuilder: ({ fields, query, defaultQuery, onChange, maxDepth, className, id: customId, labels, "aria-label": ariaLabel, "aria-labelledby": ariaLabelledBy, "aria-describedby": ariaDescribedBy, }: QueryBuilderProps) => React.JSX.Element;
export {};
