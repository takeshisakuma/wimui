"use client";
import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{On as t}from"./iframe-BH5xGdKt.js";import{L as n,R as r,h as i,m as a,n as o,u as s}from"./blocks-NurQNuxa.js";import{n as c,t as l}from"./T-ClJBVhwR.js";import{n as u,t as d}from"./Docgen-Dn93mCiO.js";import{i as f,n as p,r as m,t as h}from"./ErrorBoundary.stories-7QNtj9Xj.js";function g(e){let t={code:`code`,h2:`h2`,h3:`h3`,pre:`pre`,...r(),...e.components};return v.jsxs(v.Fragment,{children:[v.jsx(s,{of:m}),`
`,v.jsx(a,{}),`
`,v.jsx(`p`,{children:v.jsx(l,{k:`doc.errorboundary_long_desc`})}),`
`,v.jsx(t.h2,{id:``,children:v.jsx(l,{k:`doc.features`})}),`
`,v.jsxs(`table`,{children:[v.jsx(`thead`,{children:v.jsxs(`tr`,{children:[v.jsx(`th`,{children:v.jsx(l,{k:`doc.features`})}),v.jsx(`th`,{children:v.jsx(l,{k:`doc.description`})})]})}),v.jsxs(`tbody`,{children:[v.jsxs(`tr`,{children:[v.jsx(`td`,{children:v.jsx(`strong`,{children:v.jsx(l,{k:`doc.errorboundary_feat_1`})})}),v.jsx(`td`,{children:v.jsx(l,{k:`doc.errorboundary_feat_1_desc`})})]}),v.jsxs(`tr`,{children:[v.jsx(`td`,{children:v.jsx(`strong`,{children:v.jsx(l,{k:`doc.errorboundary_feat_2`})})}),v.jsx(`td`,{children:v.jsx(l,{k:`doc.errorboundary_feat_2_desc`})})]}),v.jsxs(`tr`,{children:[v.jsx(`td`,{children:v.jsx(`strong`,{children:v.jsx(l,{k:`doc.errorboundary_feat_3`})})}),v.jsx(`td`,{children:v.jsx(l,{k:`doc.errorboundary_feat_3_desc`})})]}),v.jsxs(`tr`,{children:[v.jsx(`td`,{children:v.jsx(`strong`,{children:v.jsx(l,{k:`doc.errorboundary_feat_4`})})}),v.jsx(`td`,{children:v.jsx(l,{k:`doc.errorboundary_feat_4_desc`})})]})]})]}),`
`,v.jsx(t.h2,{id:`-1`,children:v.jsx(l,{k:`doc.design_intent_title`})}),`
`,v.jsx(`p`,{children:v.jsx(l,{k:`doc.errorboundary_design_intent`})}),`
`,v.jsx(t.h2,{id:`-2`,children:v.jsx(l,{k:`doc.choice_matrix_title`})}),`
`,v.jsx(`p`,{children:v.jsx(l,{k:`doc.errorboundary_choice_matrix_desc`})}),`
`,v.jsxs(`table`,{children:[v.jsx(`thead`,{children:v.jsxs(`tr`,{children:[v.jsx(`th`,{children:v.jsx(l,{k:`doc.component`})}),v.jsx(`th`,{children:v.jsx(l,{k:`doc.usage_scenario`})})]})}),v.jsxs(`tbody`,{children:[v.jsxs(`tr`,{children:[v.jsx(`td`,{children:v.jsx(`b`,{children:`ErrorBoundary`})}),v.jsx(`td`,{children:v.jsx(l,{k:`doc.errorboundary_choice_self_when`})})]}),v.jsxs(`tr`,{children:[v.jsx(`td`,{children:v.jsx(`b`,{children:`Result`})}),v.jsx(`td`,{children:v.jsx(l,{k:`doc.errorboundary_choice_alt_when`})})]})]})]}),`
`,v.jsx(d,{componentName:`ErrorBoundary`,section:`anatomy`}),`
`,v.jsx(t.h2,{id:`-3`,children:v.jsx(l,{k:`doc.a11y_spec_title`})}),`
`,v.jsx(`p`,{children:v.jsx(l,{k:`doc.errorboundary_a11y_desc`})}),`
`,v.jsx(t.h2,{id:`-4`,children:v.jsx(l,{k:`doc.real_world_scenarios_title`})}),`
`,v.jsxs(`table`,{children:[v.jsx(`thead`,{children:v.jsxs(`tr`,{children:[v.jsx(`th`,{children:v.jsx(l,{k:`doc.usage_scenario`})}),v.jsx(`th`,{children:v.jsx(l,{k:`doc.table_header_description`})})]})}),v.jsxs(`tbody`,{children:[v.jsxs(`tr`,{children:[v.jsx(`td`,{children:v.jsx(`strong`,{children:v.jsx(l,{k:`doc.scenario_form_title`})})}),v.jsx(`td`,{children:v.jsx(l,{k:`doc.errorboundary_scenario_1`})})]}),v.jsxs(`tr`,{children:[v.jsx(`td`,{children:v.jsx(`strong`,{children:v.jsx(l,{k:`doc.scenario_dashboard_title`})})}),v.jsx(`td`,{children:v.jsx(l,{k:`doc.errorboundary_scenario_2`})})]})]})]}),`
`,v.jsx(t.h2,{id:`-5`,children:v.jsx(l,{k:`doc.best_practices_title`})}),`
`,v.jsxs(`ul`,{children:[v.jsx(`li`,{children:v.jsx(l,{k:`doc.errorboundary_best_practice_1`})}),v.jsx(`li`,{children:v.jsx(l,{k:`doc.errorboundary_best_practice_2`})})]}),`
`,v.jsx(t.h2,{id:`-6`,children:v.jsx(l,{k:`doc.usage`})}),`
`,v.jsx(t.pre,{children:v.jsx(t.code,{className:`language-tsx`,children:`import { ErrorBoundary } from "wimui";
import { MyBuggyComponent } from "./MyBuggyComponent";

<ErrorBoundary
  fallback={<div>Something went wrong</div>}
  onError={(error) => console.log(error)}
>
  <MyBuggyComponent />
</ErrorBoundary>
`})}),`
`,v.jsx(t.h2,{id:`-7`,children:v.jsx(l,{k:`doc.example`})}),`
`,v.jsx(t.h3,{id:`-8`,children:v.jsx(l,{k:`doc.errorboundary_def_title`})}),`
`,v.jsx(`p`,{children:v.jsx(l,{k:`doc.errorboundary_def_desc`})}),`
`,v.jsx(o,{of:p}),`
`,v.jsx(t.h3,{id:`-9`,children:v.jsx(l,{k:`doc.errorboundary_custom_title`})}),`
`,v.jsx(`p`,{children:v.jsx(l,{k:`doc.errorboundary_custom_desc`})}),`
`,v.jsx(o,{of:h}),`
`,v.jsx(d,{componentName:`ErrorBoundary`,section:`props`}),`
`,v.jsx(d,{componentName:`ErrorBoundary`,section:`tokens`}),`
`,v.jsx(t.h2,{id:`-10`,children:v.jsx(l,{k:`doc.keyboard_nav_title`})}),`
`,v.jsx(`p`,{children:v.jsx(l,{k:`doc.errorboundary_keyboard_desc`})}),`
`,v.jsx(d,{componentName:`ErrorBoundary`,section:`i18n`}),`
`,v.jsx(d,{componentName:`ErrorBoundary`,section:`test`})]})}function _(e={}){let{wrapper:t}={...r(),...e.components};return t?v.jsx(t,{...e,children:v.jsx(g,{...e})}):g(e)}var v;function y(){return(y=e((()=>{v=t(),n(),i(),f(),c(),u()})))()}y();export{_ as default};