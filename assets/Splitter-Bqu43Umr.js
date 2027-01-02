"use client";
import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{An as _}from"./iframe-D8bTw1uu.js";import{L as e,R as f,d,h,m,n as g,u}from"./blocks-DauLqfvo.js";import{n as l,t as c}from"./T-BXLsDS-i.js";import{a,i,n as p,o,r,s,t}from"./Splitter.stories-KFGClxEO.js";import{n as v,t as y}from"./Docgen-BTjC-PyZ.js";function b(n){let _={blockquote:`blockquote`,code:`code`,h2:`h2`,h3:`h3`,pre:`pre`,...f(),...n.components};return S.jsxs(S.Fragment,{children:[S.jsx(u,{of:a}),`
`,S.jsx(m,{}),`
`,S.jsx(`p`,{children:S.jsx(c,{k:`doc.splitter_long_desc`})}),`
`,S.jsxs(_.blockquote,{children:[`
`,S.jsx(c,{k:`doc.splitter_pc_only`}),`
`]}),`
`,S.jsx(_.h2,{id:``,children:S.jsx(c,{k:`doc.design_intent_title`})}),`
`,S.jsx(`p`,{children:S.jsx(c,{k:`doc.splitter_design_intent`})}),`
`,S.jsx(_.h2,{id:`-1`,children:S.jsx(c,{k:`doc.choice_matrix_title`})}),`
`,S.jsxs(`table`,{children:[S.jsx(`thead`,{children:S.jsxs(`tr`,{children:[S.jsx(`th`,{children:S.jsx(c,{k:`doc.component`})}),S.jsx(`th`,{children:S.jsx(c,{k:`doc.usage_scenario`})})]})}),S.jsxs(`tbody`,{children:[S.jsxs(`tr`,{children:[S.jsx(`td`,{children:S.jsx(`b`,{children:`Splitter`})}),S.jsx(`td`,{children:S.jsx(c,{k:`doc.splitter_choice_self_when`})})]}),S.jsxs(`tr`,{children:[S.jsx(`td`,{children:S.jsx(`b`,{children:`Grid`})}),S.jsx(`td`,{children:S.jsx(c,{k:`doc.splitter_choice_alt_when`})})]})]})]}),`
`,S.jsx(y,{componentName:`Splitter`,section:`anatomy`}),`
`,S.jsx(_.h2,{id:`-2`,children:S.jsx(c,{k:`doc.a11y_spec_title`})}),`
`,S.jsx(`p`,{children:S.jsx(c,{k:`doc.splitter_a11y_desc`})}),`
`,S.jsx(_.h2,{id:`-3`,children:S.jsx(c,{k:`doc.real_world_scenarios_title`})}),`
`,S.jsxs(`table`,{children:[S.jsx(`thead`,{children:S.jsxs(`tr`,{children:[S.jsx(`th`,{children:S.jsx(c,{k:`doc.usage_scenario`})}),S.jsx(`th`,{children:S.jsx(c,{k:`doc.table_header_description`})})]})}),S.jsxs(`tbody`,{children:[S.jsxs(`tr`,{children:[S.jsx(`td`,{children:S.jsx(`strong`,{children:S.jsx(c,{k:`doc.scenario_dashboard_title`})})}),S.jsx(`td`,{children:S.jsx(c,{k:`doc.splitter_scenario_1`})})]}),S.jsxs(`tr`,{children:[S.jsx(`td`,{children:S.jsx(`strong`,{children:S.jsx(c,{k:`doc.scenario_admin_title`})})}),S.jsx(`td`,{children:S.jsx(c,{k:`doc.splitter_scenario_2`})})]})]})]}),`
`,S.jsx(_.h2,{id:`-4`,children:S.jsx(c,{k:`doc.best_practices_title`})}),`
`,S.jsxs(`ul`,{children:[S.jsx(`li`,{children:S.jsx(c,{k:`doc.splitter_best_practice_1`})}),S.jsx(`li`,{children:S.jsx(c,{k:`doc.splitter_best_practice_2`})})]}),`
`,S.jsx(_.h2,{id:`-5`,children:S.jsx(c,{k:`doc.usage`})}),`
`,S.jsx(_.pre,{children:S.jsx(_.code,{className:`language-tsx`,children:`import { Splitter } from "wimui";

<Splitter orientation="horizontal">
  <Splitter.Panel defaultSize={30}>Left Content</Splitter.Panel>
  <Splitter.Handle />
  <Splitter.Panel defaultSize={70}>Right Content</Splitter.Panel>
</Splitter>;
`})}),`
`,S.jsx(d,{}),`
`,S.jsx(_.h2,{id:`-6`,children:S.jsx(c,{k:`doc.example`})}),`
`,S.jsx(_.h3,{id:`-7`,children:S.jsx(c,{k:`doc.horizontal`})}),`
`,S.jsx(g,{of:p}),`
`,S.jsx(_.h3,{id:`-8`,children:S.jsx(c,{k:`doc.vertical`})}),`
`,S.jsx(g,{of:o}),`
`,S.jsx(_.h3,{id:`-9`,children:S.jsx(c,{k:`doc.splitter_multi`})}),`
`,S.jsx(g,{of:r}),`
`,S.jsx(_.h3,{id:`-10`,children:S.jsx(c,{k:`doc.splitter_nested`})}),`
`,S.jsx(g,{of:i}),`
`,S.jsx(_.h3,{id:`-11`,children:S.jsx(c,{k:`doc.splitter_constraints`})}),`
`,S.jsx(`p`,{children:S.jsx(c,{k:`doc.splitter_constraints_desc`})}),`
`,S.jsx(g,{of:t}),`
`,S.jsx(y,{componentName:`Splitter`,section:`props`}),`
`,S.jsx(_.h3,{id:`-12`,children:S.jsx(c,{k:`doc.splitter_panel_props`})}),`
`,S.jsx(y,{componentName:`Splitter.Panel`,section:`props`,heading:!1}),`
`,S.jsx(_.h3,{id:`-13`,children:S.jsx(c,{k:`doc.splitter_handle_props`})}),`
`,S.jsx(y,{componentName:`Splitter.Handle`,section:`props`,heading:!1}),`
`,S.jsx(y,{componentName:`Splitter`,section:`tokens`}),`
`,S.jsx(_.h2,{id:`-14`,children:S.jsx(c,{k:`doc.keyboard_nav_title`})}),`
`,S.jsx(`p`,{children:S.jsx(c,{k:`doc.splitter_keyboard_desc`})}),`
`,S.jsx(y,{componentName:`Splitter`,section:`i18n`}),`
`,S.jsx(y,{componentName:`Splitter`,section:`test`})]})}function x(n={}){let{wrapper:_}={...f(),...n.components};return _?S.jsx(_,{...n,children:S.jsx(b,{...n})}):b(n)}var S;function C(){return(C=n((()=>{S=_(),e(),h(),s(),l(),v()})))()}C();export{x as default};