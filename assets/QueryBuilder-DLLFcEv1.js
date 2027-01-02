"use client";
import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{An as f}from"./iframe-D8bTw1uu.js";import{L as e,R as a,h,i,m,n as s,u}from"./blocks-DauLqfvo.js";import{n as l,t as c}from"./T-BXLsDS-i.js";import{n as d,t}from"./Docgen-BTjC-PyZ.js";import{i as p,n as o,r,t as g}from"./QueryBuilder.stories-BxLg4kT2.js";function _(n){let f={code:`code`,h2:`h2`,pre:`pre`,...a(),...n.components};return y.jsxs(y.Fragment,{children:[y.jsx(u,{of:r}),`
`,y.jsx(m,{}),`
`,y.jsx(`p`,{style:{margin:`0 0 16px 0`,fontSize:`var(--wim-font-size-lg)`,lineHeight:`var(--wim-line-height-loose)`,color:`var(--wim-color-text-secondary)`},children:y.jsx(c,{k:`doc.queryBuilder_desc`})}),`
`,y.jsx(f.h2,{id:``,children:y.jsx(c,{k:`doc.design_intent_title`})}),`
`,y.jsx(`p`,{children:y.jsx(c,{k:`doc.querybuilder_design_intent`})}),`
`,y.jsx(f.h2,{id:`-1`,children:y.jsx(c,{k:`doc.choice_matrix_title`})}),`
`,y.jsx(`p`,{children:y.jsx(c,{k:`doc.querybuilder_choice_matrix_desc`})}),`
`,y.jsxs(`table`,{children:[y.jsx(`thead`,{children:y.jsxs(`tr`,{children:[y.jsx(`th`,{children:y.jsx(c,{k:`doc.component`})}),y.jsx(`th`,{children:y.jsx(c,{k:`doc.usage_scenario`})})]})}),y.jsxs(`tbody`,{children:[y.jsxs(`tr`,{children:[y.jsx(`td`,{children:y.jsx(`b`,{children:`QueryBuilder`})}),y.jsx(`td`,{children:y.jsx(c,{k:`doc.querybuilder_choice_self_when`})})]}),y.jsxs(`tr`,{children:[y.jsx(`td`,{children:y.jsx(`b`,{children:`SearchInput / MultiSelect`})}),y.jsx(`td`,{children:y.jsx(c,{k:`doc.querybuilder_choice_filterbar_when`})})]})]})]}),`
`,y.jsx(f.h2,{id:`-2`,children:y.jsx(c,{k:`doc.querybuilder_operators_title`})}),`
`,y.jsx(`p`,{children:y.jsx(c,{k:`doc.querybuilder_operators_desc`})}),`
`,y.jsxs(`table`,{children:[y.jsx(`thead`,{children:y.jsxs(`tr`,{children:[y.jsx(`th`,{children:y.jsx(c,{k:`doc.querybuilder_operators_type`})}),y.jsx(`th`,{children:y.jsx(c,{k:`doc.querybuilder_operators_values`})})]})}),y.jsxs(`tbody`,{children:[y.jsxs(`tr`,{children:[y.jsx(`td`,{children:y.jsx(`code`,{children:`string`})}),y.jsxs(`td`,{children:[y.jsx(`code`,{children:`=`}),` `,y.jsx(`code`,{children:`!=`}),` `,y.jsx(`code`,{children:`contains`}),` `,y.jsx(`code`,{children:`starts_with`}),` `,y.jsx(`code`,{children:`ends_with`}),` `,y.jsx(`code`,{children:`is_null`}),` `,y.jsx(`code`,{children:`is_not_null`})]})]}),y.jsxs(`tr`,{children:[y.jsxs(`td`,{children:[y.jsx(`code`,{children:`number`}),` / `,y.jsx(`code`,{children:`date`})]}),y.jsxs(`td`,{children:[y.jsx(`code`,{children:`=`}),` `,y.jsx(`code`,{children:`!=`}),` `,y.jsx(`code`,{children:`>`}),` `,y.jsx(`code`,{children:`<`}),` `,y.jsx(`code`,{children:`>=`}),` `,y.jsx(`code`,{children:`<=`}),` `,y.jsx(`code`,{children:`is_null`}),` `,y.jsx(`code`,{children:`is_not_null`})]})]}),y.jsxs(`tr`,{children:[y.jsx(`td`,{children:y.jsx(`code`,{children:`boolean`})}),y.jsxs(`td`,{children:[y.jsx(`code`,{children:`=`}),` `,y.jsx(`code`,{children:`!=`}),` `,y.jsx(`code`,{children:`is_null`}),` `,y.jsx(`code`,{children:`is_not_null`})]})]})]})]}),`
`,y.jsx(`p`,{children:y.jsx(c,{k:`doc.querybuilder_operators_note`})}),`
`,y.jsx(`p`,{children:y.jsx(c,{k:`doc.querybuilder_date_value_note`})}),`
`,y.jsx(t,{componentName:`QueryBuilder`,section:`anatomy`}),`
`,y.jsx(f.h2,{id:`-3`,children:y.jsx(c,{k:`doc.a11y_spec_title`})}),`
`,y.jsx(`p`,{children:y.jsx(c,{k:`doc.querybuilder_a11y_desc`})}),`
`,y.jsx(f.h2,{id:`-4`,children:y.jsx(c,{k:`doc.real_world_scenarios_title`})}),`
`,y.jsxs(`table`,{children:[y.jsx(`thead`,{children:y.jsxs(`tr`,{children:[y.jsx(`th`,{children:y.jsx(c,{k:`doc.usage_scenario`})}),y.jsx(`th`,{children:y.jsx(c,{k:`doc.table_header_description`})})]})}),y.jsxs(`tbody`,{children:[y.jsxs(`tr`,{children:[y.jsx(`td`,{children:y.jsx(`strong`,{children:y.jsx(c,{k:`doc.scenario_admin_title`})})}),y.jsx(`td`,{children:y.jsx(c,{k:`doc.querybuilder_scenario_1`})})]}),y.jsxs(`tr`,{children:[y.jsx(`td`,{children:y.jsx(`strong`,{children:y.jsx(c,{k:`doc.scenario_dashboard_title`})})}),y.jsx(`td`,{children:y.jsx(c,{k:`doc.querybuilder_scenario_2`})})]})]})]}),`
`,y.jsx(f.h2,{id:`-5`,children:y.jsx(c,{k:`doc.best_practices_title`})}),`
`,y.jsxs(`ul`,{children:[y.jsx(`li`,{children:y.jsx(c,{k:`doc.querybuilder_best_practice_1`})}),y.jsx(`li`,{children:y.jsx(c,{k:`doc.querybuilder_best_practice_2`})})]}),`
`,y.jsx(f.h2,{id:`-6`,children:y.jsx(c,{k:`doc.querybuilder_logic_title`})}),`
`,y.jsx(`p`,{children:y.jsx(c,{k:`doc.querybuilder_logic_desc`})}),`
`,y.jsxs(`table`,{children:[y.jsx(`thead`,{children:y.jsxs(`tr`,{children:[y.jsx(`th`,{children:y.jsx(c,{k:`table.header_item`})}),y.jsx(`th`,{children:y.jsx(c,{k:`table.header_role`})}),y.jsx(`th`,{children:y.jsx(c,{k:`table.header_reason`})})]})}),y.jsxs(`tbody`,{children:[y.jsxs(`tr`,{children:[y.jsxs(`td`,{children:[y.jsx(`code`,{children:`AND`}),` / `,y.jsx(`code`,{children:`OR`})]}),y.jsx(`td`,{children:y.jsx(c,{k:`doc.querybuilder_logic_andor_title`})}),y.jsx(`td`,{children:y.jsx(c,{k:`doc.querybuilder_logic_andor_desc`})})]}),y.jsxs(`tr`,{children:[y.jsx(`td`,{children:y.jsx(`code`,{children:`NOT`})}),y.jsx(`td`,{children:y.jsx(c,{k:`doc.querybuilder_logic_not_title`})}),y.jsx(`td`,{children:y.jsx(c,{k:`doc.querybuilder_logic_not_desc`})})]})]})]}),`
`,y.jsx(f.h2,{id:`-7`,children:y.jsx(c,{k:`doc.basic_usage`})}),`
`,y.jsx(f.pre,{children:y.jsx(f.code,{className:`language-tsx`,children:`import { useState } from "react";
import { QueryBuilder, type QueryField, type QueryGroup } from "wimui";

const fields: QueryField[] = [
  { name: "firstName", label: "First Name", type: "string" },
  { name: "age", label: "Age", type: "number" },
];

const MyComponent = () => {
  const [query, setQuery] = useState<QueryGroup>();
  return <QueryBuilder fields={fields} query={query} onChange={setQuery} />;
}
`})}),`
`,y.jsx(s,{of:g}),`
`,y.jsx(s,{of:o}),`
`,y.jsx(t,{componentName:`QueryBuilder`,section:`tokens`}),`
`,y.jsx(f.h2,{id:`-8`,children:y.jsx(c,{k:`doc.keyboard_nav_title`})}),`
`,y.jsx(`p`,{children:y.jsx(c,{k:`doc.querybuilder_keyboard_desc`})}),`
`,y.jsx(t,{componentName:`QueryBuilder`,section:`i18n`}),`
`,y.jsx(t,{componentName:`QueryBuilder`,section:`test`}),`
`,y.jsx(t,{componentName:`QueryBuilder`,section:`props`}),`
`,y.jsx(i,{})]})}function v(n={}){let{wrapper:f}={...a(),...n.components};return f?y.jsx(f,{...n,children:y.jsx(_,{...n})}):_(n)}var y;function b(){return(b=n((()=>{y=f(),e(),h(),p(),l(),d()})))()}b();export{v as default};