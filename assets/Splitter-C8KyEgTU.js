"use client";
import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{On as t}from"./iframe-CvmJBRe3.js";import{L as n,R as r,d as i,h as a,m as o,n as s,u as c}from"./blocks-DFWf2lBb.js";import{n as l,t as u}from"./T-C7G-Yh5N.js";import{a as d,i as f,n as p,o as m,r as h,s as g,t as _}from"./Splitter.stories-jRe3wGM4.js";import{n as v,t as y}from"./Docgen-p3t3bncE.js";function b(e){let t={blockquote:`blockquote`,code:`code`,h2:`h2`,h3:`h3`,pre:`pre`,...r(),...e.components};return S.jsxs(S.Fragment,{children:[S.jsx(c,{of:d}),`
`,S.jsx(o,{}),`
`,S.jsx(`p`,{children:S.jsx(u,{k:`doc.splitter_long_desc`})}),`
`,S.jsxs(t.blockquote,{children:[`
`,S.jsx(u,{k:`doc.splitter_pc_only`}),`
`]}),`
`,S.jsx(t.h2,{id:``,children:S.jsx(u,{k:`doc.design_intent_title`})}),`
`,S.jsx(`p`,{children:S.jsx(u,{k:`doc.splitter_design_intent`})}),`
`,S.jsx(t.h2,{id:`-1`,children:S.jsx(u,{k:`doc.choice_matrix_title`})}),`
`,S.jsxs(`table`,{children:[S.jsx(`thead`,{children:S.jsxs(`tr`,{children:[S.jsx(`th`,{children:S.jsx(u,{k:`doc.component`})}),S.jsx(`th`,{children:S.jsx(u,{k:`doc.usage_scenario`})})]})}),S.jsxs(`tbody`,{children:[S.jsxs(`tr`,{children:[S.jsx(`td`,{children:S.jsx(`b`,{children:`Splitter`})}),S.jsx(`td`,{children:S.jsx(u,{k:`doc.splitter_choice_self_when`})})]}),S.jsxs(`tr`,{children:[S.jsx(`td`,{children:S.jsx(`b`,{children:`Grid`})}),S.jsx(`td`,{children:S.jsx(u,{k:`doc.splitter_choice_alt_when`})})]})]})]}),`
`,S.jsx(y,{componentName:`Splitter`,section:`anatomy`}),`
`,S.jsx(t.h2,{id:`-2`,children:S.jsx(u,{k:`doc.a11y_spec_title`})}),`
`,S.jsx(`p`,{children:S.jsx(u,{k:`doc.splitter_a11y_desc`})}),`
`,S.jsx(t.h2,{id:`-3`,children:S.jsx(u,{k:`doc.real_world_scenarios_title`})}),`
`,S.jsxs(`table`,{children:[S.jsx(`thead`,{children:S.jsxs(`tr`,{children:[S.jsx(`th`,{children:S.jsx(u,{k:`doc.usage_scenario`})}),S.jsx(`th`,{children:S.jsx(u,{k:`doc.table_header_description`})})]})}),S.jsxs(`tbody`,{children:[S.jsxs(`tr`,{children:[S.jsx(`td`,{children:S.jsx(`strong`,{children:S.jsx(u,{k:`doc.scenario_dashboard_title`})})}),S.jsx(`td`,{children:S.jsx(u,{k:`doc.splitter_scenario_1`})})]}),S.jsxs(`tr`,{children:[S.jsx(`td`,{children:S.jsx(`strong`,{children:S.jsx(u,{k:`doc.scenario_admin_title`})})}),S.jsx(`td`,{children:S.jsx(u,{k:`doc.splitter_scenario_2`})})]})]})]}),`
`,S.jsx(t.h2,{id:`-4`,children:S.jsx(u,{k:`doc.best_practices_title`})}),`
`,S.jsxs(`ul`,{children:[S.jsx(`li`,{children:S.jsx(u,{k:`doc.splitter_best_practice_1`})}),S.jsx(`li`,{children:S.jsx(u,{k:`doc.splitter_best_practice_2`})})]}),`
`,S.jsx(t.h2,{id:`-5`,children:S.jsx(u,{k:`doc.usage`})}),`
`,S.jsx(t.pre,{children:S.jsx(t.code,{className:`language-tsx`,children:`import { Splitter } from "wimui";

<Splitter orientation="horizontal">
  <Splitter.Panel defaultSize={30}>Left Content</Splitter.Panel>
  <Splitter.Handle />
  <Splitter.Panel defaultSize={70}>Right Content</Splitter.Panel>
</Splitter>;
`})}),`
`,S.jsx(i,{}),`
`,S.jsx(t.h2,{id:`-6`,children:S.jsx(u,{k:`doc.example`})}),`
`,S.jsx(t.h3,{id:`-7`,children:S.jsx(u,{k:`doc.horizontal`})}),`
`,S.jsx(s,{of:p}),`
`,S.jsx(t.h3,{id:`-8`,children:S.jsx(u,{k:`doc.vertical`})}),`
`,S.jsx(s,{of:m}),`
`,S.jsx(t.h3,{id:`-9`,children:S.jsx(u,{k:`doc.splitter_multi`})}),`
`,S.jsx(s,{of:h}),`
`,S.jsx(t.h3,{id:`-10`,children:S.jsx(u,{k:`doc.splitter_nested`})}),`
`,S.jsx(s,{of:f}),`
`,S.jsx(t.h3,{id:`-11`,children:S.jsx(u,{k:`doc.splitter_constraints`})}),`
`,S.jsx(`p`,{children:S.jsx(u,{k:`doc.splitter_constraints_desc`})}),`
`,S.jsx(s,{of:_}),`
`,S.jsx(y,{componentName:`Splitter`,section:`props`}),`
`,S.jsx(t.h3,{id:`-12`,children:S.jsx(u,{k:`doc.splitter_panel_props`})}),`
`,S.jsx(y,{componentName:`Splitter.Panel`,section:`props`}),`
`,S.jsx(t.h3,{id:`-13`,children:S.jsx(u,{k:`doc.splitter_handle_props`})}),`
`,S.jsx(y,{componentName:`Splitter.Handle`,section:`props`}),`
`,S.jsx(y,{componentName:`Splitter`,section:`tokens`}),`
`,S.jsx(t.h2,{id:`-14`,children:S.jsx(u,{k:`doc.keyboard_nav_title`})}),`
`,S.jsx(`p`,{children:S.jsx(u,{k:`doc.splitter_keyboard_desc`})}),`
`,S.jsx(y,{componentName:`Splitter`,section:`i18n`}),`
`,S.jsx(y,{componentName:`Splitter`,section:`test`})]})}function x(e={}){let{wrapper:t}={...r(),...e.components};return t?S.jsx(t,{...e,children:S.jsx(b,{...e})}):b(e)}var S;function C(){return(C=e((()=>{S=t(),n(),a(),g(),l(),v()})))()}C();export{x as default};