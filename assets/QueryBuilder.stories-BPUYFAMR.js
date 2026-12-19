"use client";
import{a as e,n as t,r as n}from"./rolldown-runtime-Dxh6kD9_.js";import{Fr as r,Ir as i,On as a,Pr as o,Vn as s,zn as c}from"./iframe-BH5xGdKt.js";import{n as l,t as u}from"./QueryBuilder-DgEaOhPY.js";var d=n({Default:()=>b,Predefined:()=>x,__namedExportsOrder:()=>S,default:()=>y}),f,p,m,h,g,_,v,y,b,x,S;function C(){return(C=t((()=>{r(),f=e(o(),1),l(),c(),p=a(),i(),{expect:m,userEvent:h,within:g,waitFor:_}=__STORYBOOK_MODULE_TEST__,v=[{name:`firstName`,label:`query.builder.field_first_name`,type:`string`},{name:`lastName`,label:`query.builder.field_last_name`,type:`string`},{name:`age`,label:`query.builder.field_age`,type:`number`},{name:`birthday`,label:`query.builder.field_birthday`,type:`date`},{name:`isActive`,label:`query.builder.field_is_active`,type:`boolean`}],y={title:`Components/Data Structures/QueryBuilder`,component:u,tags:[],args:{fields:v}},b={render:e=>{let{t}=s(`components`),n=e.fields.map(e=>({...e,label:typeof e.label==`string`?t(e.label):e.label})),r={ruleAdded:t(`query.builder.rule_added`),groupAdded:t(`query.builder.group_added`),removed:t(`query.builder.removed`),ruleAriaLabel:t(`query.builder.rule`),fieldAriaLabel:t(`query.builder.field`),operatorAriaLabel:t(`query.builder.operator`),valueAriaLabel:t(`query.builder.value`),trueLabel:t(`query.builder.true`),falseLabel:t(`query.builder.false`),removeGroupAriaLabel:t(`query.builder.remove_group`),addRuleLabel:t(`query.builder.add_rule`),addGroupLabel:t(`query.builder.add_group`),regionAriaLabel:t(`query.builder.region_label`),combinatorAriaLabel:t(`query.builder.combinator`),operators:{equal:t(`operators.equal`),not_equal:t(`operators.not_equal`),contains:t(`operators.contains`),starts_with:t(`operators.starts_with`),ends_with:t(`operators.ends_with`),greater_than:t(`operators.greater_than`),less_than:t(`operators.less_than`),greater_than_or_equal:t(`operators.greater_than_or_equal`),less_than_or_equal:t(`operators.less_than_or_equal`),is_null:t(`operators.is_null`),is_not_null:t(`operators.is_not_null`),after:t(`operators.after`),before:t(`operators.before`),after_or_on:t(`operators.after_or_on`),before_or_on:t(`operators.before_or_on`)}},[i,a]=f.useState(e.query);return p.jsxs(`div`,{style:{padding:`20px`},children:[p.jsx(u,{...e,fields:n,labels:r,query:i,onChange:a}),p.jsxs(`div`,{style:{marginTop:`20px`},children:[p.jsxs(`h4`,{children:[t(`query.builder.generated_json`),`:`]}),p.jsx(`pre`,{style:{backgroundColor:`var(--wim-color-surface-variant)`,padding:`10px`,borderRadius:`4px`,overflow:`auto`},children:JSON.stringify(i,null,2)})]})]})},play:async({canvasElement:e})=>{let t=g(e),n=t.getByRole(`button`,{name:/add rule/i});await h.click(n),await _(()=>m(t.getAllByRole(`combobox`)[0]).toBeVisible());let r=t.getByRole(`button`,{name:/add group/i});await h.click(r);let i=t.getAllByRole(`group`);await m(i.length).toBeGreaterThan(1)}},x={args:{fields:v,defaultQuery:{id:`root`,combinator:`and`,not:!1,rules:[{id:`rule1`,field:`firstName`,operator:`=`,value:`John`},{id:`group1`,combinator:`or`,not:!1,rules:[{id:`rule2`,field:`age`,operator:`>`,value:18},{id:`rule3`,field:`isActive`,operator:`=`,value:!0}]}]}},render:e=>{let{t}=s(`components`),n=e.fields.map(e=>({...e,label:typeof e.label==`string`?t(e.label):e.label})),r={ruleAdded:t(`query.builder.rule_added`),groupAdded:t(`query.builder.group_added`),removed:t(`query.builder.removed`),ruleAriaLabel:t(`query.builder.rule`),fieldAriaLabel:t(`query.builder.field`),operatorAriaLabel:t(`query.builder.operator`),valueAriaLabel:t(`query.builder.value`),trueLabel:t(`query.builder.true`),falseLabel:t(`query.builder.false`),removeGroupAriaLabel:t(`query.builder.remove_group`),addRuleLabel:t(`query.builder.add_rule`),addGroupLabel:t(`query.builder.add_group`),regionAriaLabel:t(`query.builder.region_label`),combinatorAriaLabel:t(`query.builder.combinator`),operators:{equal:t(`operators.equal`),not_equal:t(`operators.not_equal`),contains:t(`operators.contains`),starts_with:t(`operators.starts_with`),ends_with:t(`operators.ends_with`),greater_than:t(`operators.greater_than`),less_than:t(`operators.less_than`),greater_than_or_equal:t(`operators.greater_than_or_equal`),less_than_or_equal:t(`operators.less_than_or_equal`),is_null:t(`operators.is_null`),is_not_null:t(`operators.is_not_null`),after:t(`operators.after`),before:t(`operators.before`),after_or_on:t(`operators.after_or_on`),before_or_on:t(`operators.before_or_on`)}},[i,a]=f.useState(e.defaultQuery);return p.jsxs(`div`,{style:{padding:`20px`},children:[p.jsx(u,{...e,fields:n,labels:r,query:i,onChange:a}),p.jsxs(`div`,{style:{marginTop:`20px`},children:[p.jsxs(`h4`,{children:[t(`query.builder.generated_json`),`:`]}),p.jsx(`pre`,{style:{backgroundColor:`var(--wim-color-surface-variant)`,padding:`10px`,borderRadius:`4px`,overflow:`auto`},children:JSON.stringify(i,null,2)})]})]})}},S=[`Default`,`Predefined`],b.parameters={...b.parameters,docs:{...b.parameters?.docs,source:{originalSource:`{
  render: (args) => {
    const { t } = useTranslation("components");

    const translatedFields = args.fields.map((field) => ({
      ...field,
      label: typeof field.label === "string" ? t(field.label) : field.label,
    }));

    const labels = {
      ruleAdded: t("query.builder.rule_added"),
      groupAdded: t("query.builder.group_added"),
      removed: t("query.builder.removed"),
      ruleAriaLabel: t("query.builder.rule"),
      fieldAriaLabel: t("query.builder.field"),
      operatorAriaLabel: t("query.builder.operator"),
      valueAriaLabel: t("query.builder.value"),
      trueLabel: t("query.builder.true"),
      falseLabel: t("query.builder.false"),
      removeGroupAriaLabel: t("query.builder.remove_group"),
      addRuleLabel: t("query.builder.add_rule"),
      addGroupLabel: t("query.builder.add_group"),
      regionAriaLabel: t("query.builder.region_label"),
      combinatorAriaLabel: t("query.builder.combinator"),
      operators: {
        equal: t("operators.equal"),
        not_equal: t("operators.not_equal"),
        contains: t("operators.contains"),
        starts_with: t("operators.starts_with"),
        ends_with: t("operators.ends_with"),
        greater_than: t("operators.greater_than"),
        less_than: t("operators.less_than"),
        greater_than_or_equal: t("operators.greater_than_or_equal"),
        less_than_or_equal: t("operators.less_than_or_equal"),
        is_null: t("operators.is_null"),
        is_not_null: t("operators.is_not_null"),
        after: t("operators.after"),
        before: t("operators.before"),
        after_or_on: t("operators.after_or_on"),
        before_or_on: t("operators.before_or_on"),
      },
    };

    const [query, setQuery] = useState<QueryGroup | undefined>(args.query);
    return (
      <div style={{ padding: "20px" }}>
        <QueryBuilder
          {...args}
          fields={translatedFields}
          labels={labels}
          query={query}
          onChange={setQuery}
        />
        <div style={{ marginTop: "20px" }}>
          <h4>{t("query.builder.generated_json")}:</h4>
          <pre
            style={{
              backgroundColor: "var(--wim-color-surface-variant)",
              padding: "10px",
              borderRadius: "4px",
              overflow: "auto",
            }}
          >
            {JSON.stringify(query, null, 2)}
          </pre>
        </div>
      </div>
    );
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);

    // Click "Add Rule"
    const addRuleButton = canvas.getByRole("button", { name: /add rule/i });
    await userEvent.click(addRuleButton);

    // Check if a rule is added (field select is visible)
    // 1 行のルールは combobox を複数持つ（項目・演算子）。\`getByRole\` は複数あると例外になり、
    // ここで play が止まっていた（グループの追加まで進んでいなかった）。
    // 足した行は不透明度 0 から現れるので、見えるまで待つ（その場で見ると「見えない」で落ちる）。
    await waitFor(() => expect(canvas.getAllByRole("combobox")[0]).toBeVisible());

    // Click "Add Group"
    const addGroupButton = canvas.getByRole("button", { name: /add group/i });
    await userEvent.click(addGroupButton);

    // Check if a nested group is added
    const groups = canvas.getAllByRole("group");
    await expect(groups.length).toBeGreaterThan(1);
  },
}`,...b.parameters?.docs?.source}}},x.parameters={...x.parameters,docs:{...x.parameters?.docs,source:{originalSource:`{
  args: {
    fields,
    defaultQuery: {
      id: "root",
      combinator: "and",
      not: false,
      rules: [
        {
          id: "rule1",
          field: "firstName",
          operator: "=",
          value: "John",
        },
        {
          id: "group1",
          combinator: "or",
          not: false,
          rules: [
            {
              id: "rule2",
              field: "age",
              operator: ">",
              value: 18,
            },
            {
              id: "rule3",
              field: "isActive",
              operator: "=",
              value: true,
            },
          ],
        },
      ],
    },
  },
  render: (args) => {
    const { t } = useTranslation("components");

    const translatedFields = args.fields.map((field) => ({
      ...field,
      label: typeof field.label === "string" ? t(field.label) : field.label,
    }));

    const labels = {
      ruleAdded: t("query.builder.rule_added"),
      groupAdded: t("query.builder.group_added"),
      removed: t("query.builder.removed"),
      ruleAriaLabel: t("query.builder.rule"),
      fieldAriaLabel: t("query.builder.field"),
      operatorAriaLabel: t("query.builder.operator"),
      valueAriaLabel: t("query.builder.value"),
      trueLabel: t("query.builder.true"),
      falseLabel: t("query.builder.false"),
      removeGroupAriaLabel: t("query.builder.remove_group"),
      addRuleLabel: t("query.builder.add_rule"),
      addGroupLabel: t("query.builder.add_group"),
      regionAriaLabel: t("query.builder.region_label"),
      combinatorAriaLabel: t("query.builder.combinator"),
      operators: {
        equal: t("operators.equal"),
        not_equal: t("operators.not_equal"),
        contains: t("operators.contains"),
        starts_with: t("operators.starts_with"),
        ends_with: t("operators.ends_with"),
        greater_than: t("operators.greater_than"),
        less_than: t("operators.less_than"),
        greater_than_or_equal: t("operators.greater_than_or_equal"),
        less_than_or_equal: t("operators.less_than_or_equal"),
        is_null: t("operators.is_null"),
        is_not_null: t("operators.is_not_null"),
        after: t("operators.after"),
        before: t("operators.before"),
        after_or_on: t("operators.after_or_on"),
        before_or_on: t("operators.before_or_on"),
      },
    };

    const [query, setQuery] = useState<QueryGroup | undefined>(args.defaultQuery as QueryGroup);
    return (
      <div style={{ padding: "20px" }}>
        <QueryBuilder
          {...args}
          fields={translatedFields}
          labels={labels}
          query={query}
          onChange={setQuery}
        />
        <div style={{ marginTop: "20px" }}>
          <h4>{t("query.builder.generated_json")}:</h4>
          <pre
            style={{
              backgroundColor: "var(--wim-color-surface-variant)",
              padding: "10px",
              borderRadius: "4px",
              overflow: "auto",
            }}
          >
            {JSON.stringify(query, null, 2)}
          </pre>
        </div>
      </div>
    );
  },
}`,...x.parameters?.docs?.source}}}})))()}export{C as i,x as n,d as r,b as t};