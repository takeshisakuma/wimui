"use client";
import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{An as d}from"./iframe-D8bTw1uu.js";import{L as e,R as a,h,m,n as o,u}from"./blocks-DauLqfvo.js";import{n as c,t as l}from"./T-BXLsDS-i.js";import{n as s,t}from"./Docgen-BTjC-PyZ.js";import{i,n as p,r,t as f}from"./ErrorBoundary.stories-aLxD1S6x.js";function g(n){let d={code:`code`,h2:`h2`,h3:`h3`,pre:`pre`,...a(),...n.components};return v.jsxs(v.Fragment,{children:[v.jsx(u,{of:r}),`
`,v.jsx(m,{}),`
`,v.jsx(`p`,{children:v.jsx(l,{k:`doc.errorboundary_long_desc`})}),`
`,v.jsx(d.h2,{id:``,children:v.jsx(l,{k:`doc.features`})}),`
`,v.jsxs(`table`,{children:[v.jsx(`thead`,{children:v.jsxs(`tr`,{children:[v.jsx(`th`,{children:v.jsx(l,{k:`doc.features`})}),v.jsx(`th`,{children:v.jsx(l,{k:`doc.description`})})]})}),v.jsxs(`tbody`,{children:[v.jsxs(`tr`,{children:[v.jsx(`td`,{children:v.jsx(`strong`,{children:v.jsx(l,{k:`doc.errorboundary_feat_1`})})}),v.jsx(`td`,{children:v.jsx(l,{k:`doc.errorboundary_feat_1_desc`})})]}),v.jsxs(`tr`,{children:[v.jsx(`td`,{children:v.jsx(`strong`,{children:v.jsx(l,{k:`doc.errorboundary_feat_2`})})}),v.jsx(`td`,{children:v.jsx(l,{k:`doc.errorboundary_feat_2_desc`})})]}),v.jsxs(`tr`,{children:[v.jsx(`td`,{children:v.jsx(`strong`,{children:v.jsx(l,{k:`doc.errorboundary_feat_3`})})}),v.jsx(`td`,{children:v.jsx(l,{k:`doc.errorboundary_feat_3_desc`})})]}),v.jsxs(`tr`,{children:[v.jsx(`td`,{children:v.jsx(`strong`,{children:v.jsx(l,{k:`doc.errorboundary_feat_4`})})}),v.jsx(`td`,{children:v.jsx(l,{k:`doc.errorboundary_feat_4_desc`})})]})]})]}),`
`,v.jsx(d.h2,{id:`-1`,children:v.jsx(l,{k:`doc.design_intent_title`})}),`
`,v.jsx(`p`,{children:v.jsx(l,{k:`doc.errorboundary_design_intent`})}),`
`,v.jsx(d.h2,{id:`-2`,children:v.jsx(l,{k:`doc.choice_matrix_title`})}),`
`,v.jsx(`p`,{children:v.jsx(l,{k:`doc.errorboundary_choice_matrix_desc`})}),`
`,v.jsxs(`table`,{children:[v.jsx(`thead`,{children:v.jsxs(`tr`,{children:[v.jsx(`th`,{children:v.jsx(l,{k:`doc.component`})}),v.jsx(`th`,{children:v.jsx(l,{k:`doc.usage_scenario`})})]})}),v.jsxs(`tbody`,{children:[v.jsxs(`tr`,{children:[v.jsx(`td`,{children:v.jsx(`b`,{children:`ErrorBoundary`})}),v.jsx(`td`,{children:v.jsx(l,{k:`doc.errorboundary_choice_self_when`})})]}),v.jsxs(`tr`,{children:[v.jsx(`td`,{children:v.jsx(`b`,{children:`Result`})}),v.jsx(`td`,{children:v.jsx(l,{k:`doc.errorboundary_choice_alt_when`})})]})]})]}),`
`,v.jsx(t,{componentName:`ErrorBoundary`,section:`anatomy`}),`
`,v.jsx(d.h2,{id:`-3`,children:v.jsx(l,{k:`doc.a11y_spec_title`})}),`
`,v.jsx(`p`,{children:v.jsx(l,{k:`doc.errorboundary_a11y_desc`})}),`
`,v.jsx(d.h2,{id:`-4`,children:v.jsx(l,{k:`doc.real_world_scenarios_title`})}),`
`,v.jsxs(`table`,{children:[v.jsx(`thead`,{children:v.jsxs(`tr`,{children:[v.jsx(`th`,{children:v.jsx(l,{k:`doc.usage_scenario`})}),v.jsx(`th`,{children:v.jsx(l,{k:`doc.table_header_description`})})]})}),v.jsxs(`tbody`,{children:[v.jsxs(`tr`,{children:[v.jsx(`td`,{children:v.jsx(`strong`,{children:v.jsx(l,{k:`doc.scenario_form_title`})})}),v.jsx(`td`,{children:v.jsx(l,{k:`doc.errorboundary_scenario_1`})})]}),v.jsxs(`tr`,{children:[v.jsx(`td`,{children:v.jsx(`strong`,{children:v.jsx(l,{k:`doc.scenario_dashboard_title`})})}),v.jsx(`td`,{children:v.jsx(l,{k:`doc.errorboundary_scenario_2`})})]})]})]}),`
`,v.jsx(d.h2,{id:`-5`,children:v.jsx(l,{k:`doc.best_practices_title`})}),`
`,v.jsxs(`ul`,{children:[v.jsx(`li`,{children:v.jsx(l,{k:`doc.errorboundary_best_practice_1`})}),v.jsx(`li`,{children:v.jsx(l,{k:`doc.errorboundary_best_practice_2`})})]}),`
`,v.jsx(d.h2,{id:`-6`,children:v.jsx(l,{k:`doc.usage`})}),`
`,v.jsx(d.pre,{children:v.jsx(d.code,{className:`language-tsx`,children:`import { ErrorBoundary } from "wimui";
import { MyBuggyComponent } from "./MyBuggyComponent";

<ErrorBoundary
  fallback={<div>Something went wrong</div>}
  onError={(error) => console.log(error)}
>
  <MyBuggyComponent />
</ErrorBoundary>
`})}),`
`,v.jsx(d.h2,{id:`-7`,children:v.jsx(l,{k:`doc.example`})}),`
`,v.jsx(d.h3,{id:`-8`,children:v.jsx(l,{k:`doc.errorboundary_def_title`})}),`
`,v.jsx(`p`,{children:v.jsx(l,{k:`doc.errorboundary_def_desc`})}),`
`,v.jsx(o,{of:p}),`
`,v.jsx(d.h3,{id:`-9`,children:v.jsx(l,{k:`doc.errorboundary_custom_title`})}),`
`,v.jsx(`p`,{children:v.jsx(l,{k:`doc.errorboundary_custom_desc`})}),`
`,v.jsx(o,{of:f}),`
`,v.jsx(t,{componentName:`ErrorBoundary`,section:`props`}),`
`,v.jsx(t,{componentName:`ErrorBoundary`,section:`tokens`}),`
`,v.jsx(d.h2,{id:`-10`,children:v.jsx(l,{k:`doc.keyboard_nav_title`})}),`
`,v.jsx(`p`,{children:v.jsx(l,{k:`doc.errorboundary_keyboard_desc`})}),`
`,v.jsx(t,{componentName:`ErrorBoundary`,section:`i18n`}),`
`,v.jsx(t,{componentName:`ErrorBoundary`,section:`test`})]})}function _(n={}){let{wrapper:d}={...a(),...n.components};return d?v.jsx(d,{...n,children:v.jsx(g,{...n})}):g(n)}var v;function y(){return(y=n((()=>{v=d(),e(),h(),i(),c(),s()})))()}y();export{_ as default};