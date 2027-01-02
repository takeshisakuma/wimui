"use client";
import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{An as s}from"./iframe-D8bTw1uu.js";import{L as e,R as r,h as i,u}from"./blocks-DauLqfvo.js";import{n as o,t}from"./T-BXLsDS-i.js";import{n as c,t as l}from"./Command-CsvMMX5q.js";function a(n){let s={code:`code`,h1:`h1`,h2:`h2`,hr:`hr`,pre:`pre`,...r(),...n.components};return f.jsxs(f.Fragment,{children:[f.jsx(u,{title:`Standardization/Styling Standardization`}),`
`,f.jsx(s.h1,{id:``,children:f.jsx(t,{k:`guide.styling_std_title`})}),`
`,f.jsx(`p`,{children:f.jsx(t,{k:`guide.styling_std_desc`})}),`
`,f.jsx(s.hr,{}),`
`,f.jsx(s.h2,{id:`-1`,children:f.jsx(t,{k:`guide.styling_std_concept_title`})}),`
`,f.jsx(`p`,{children:f.jsx(t,{k:`guide.styling_std_concept_desc`})}),`
`,f.jsx(s.hr,{}),`
`,f.jsx(s.h2,{id:`-2`,children:f.jsx(t,{k:`guide.styling_std_rules_title`})}),`
`,f.jsxs(`table`,{children:[f.jsx(`thead`,{children:f.jsxs(`tr`,{children:[f.jsx(`th`,{children:f.jsx(t,{k:`table.header_token_type`})}),f.jsx(`th`,{children:f.jsx(t,{k:`table.header_usage_policy`})})]})}),f.jsxs(`tbody`,{children:[f.jsxs(`tr`,{children:[f.jsx(`td`,{children:f.jsx(`strong`,{children:f.jsx(t,{k:`guide.styling_std_rule_scss_title`})})}),f.jsx(`td`,{children:f.jsx(t,{k:`guide.styling_std_rule_scss_desc`})})]}),f.jsxs(`tr`,{children:[f.jsx(`td`,{children:f.jsx(`strong`,{children:f.jsx(t,{k:`guide.styling_std_rule_css_title`})})}),f.jsx(`td`,{children:f.jsx(t,{k:`guide.styling_std_rule_css_desc`})})]}),f.jsxs(`tr`,{children:[f.jsx(`td`,{children:f.jsx(`strong`,{children:f.jsx(t,{k:`guide.styling_std_rule_component_title`})})}),f.jsx(`td`,{children:f.jsx(t,{k:`guide.styling_std_rule_component_desc`})})]})]})]}),`
`,f.jsx(s.hr,{}),`
`,f.jsx(s.h2,{id:`-3`,children:f.jsx(t,{k:`doc.implementation_example`})}),`
`,f.jsx(s.pre,{children:f.jsx(s.code,{className:`language-scss`,children:`// BAD
.wim-component {
  color: #006bff; // Hardcoded
  padding: 8px;   // Magic number
  height: 40px;  // Not using standardized heights
}

// GOOD
.wim-component {
  color: var(--wim-color-primary);        // Use token
  padding: var(--wim-spacing-md);        // Use spacing token
  min-height: var(--wim-height-md);  // Use shared height token
}
`})}),`
`,f.jsx(s.hr,{}),`
`,f.jsx(s.h2,{id:`-4`,children:f.jsx(t,{k:`doc.std_summary_title`})}),`
`,f.jsxs(`table`,{children:[f.jsx(`thead`,{children:f.jsxs(`tr`,{children:[f.jsx(`th`,{style:{width:`30%`},children:f.jsx(t,{k:`doc.std_summary_item`})}),f.jsx(`th`,{children:f.jsx(t,{k:`doc.std_summary_desc`})})]})}),f.jsxs(`tbody`,{children:[f.jsxs(`tr`,{children:[f.jsx(`td`,{children:f.jsx(`strong`,{children:f.jsx(t,{k:`doc.global_standards_title`})})}),f.jsx(`td`,{children:f.jsx(t,{k:`doc.global_standards_desc`})})]}),f.jsxs(`tr`,{children:[f.jsx(`td`,{children:f.jsx(`strong`,{children:f.jsx(t,{k:`doc.test_title`})})}),f.jsx(`td`,{children:f.jsx(l,{children:`npm run i18n:check`})})]})]})]})]})}function d(n={}){let{wrapper:s}={...r(),...n.components};return s?f.jsx(s,{...n,children:f.jsx(a,{...n})}):a(n)}var f;function p(){return(p=n((()=>{f=s(),e(),c(),i(),o()})))()}p();export{d as default};