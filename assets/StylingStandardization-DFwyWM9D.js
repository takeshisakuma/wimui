"use client";
import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{On as t}from"./iframe-CvmJBRe3.js";import{L as n,R as r,h as i,u as a}from"./blocks-DFWf2lBb.js";import{n as o,t as s}from"./T-C7G-Yh5N.js";import{n as c,t as l}from"./Command-qWM-yKi7.js";function u(e){let t={code:`code`,h1:`h1`,h2:`h2`,hr:`hr`,pre:`pre`,...r(),...e.components};return f.jsxs(f.Fragment,{children:[f.jsx(a,{title:`Standardization/Styling Standardization`}),`
`,f.jsx(t.h1,{id:``,children:f.jsx(s,{k:`guide.styling_std_title`})}),`
`,f.jsx(`p`,{children:f.jsx(s,{k:`guide.styling_std_desc`})}),`
`,f.jsx(t.hr,{}),`
`,f.jsx(t.h2,{id:`-1`,children:f.jsx(s,{k:`guide.styling_std_concept_title`})}),`
`,f.jsx(`p`,{children:f.jsx(s,{k:`guide.styling_std_concept_desc`})}),`
`,f.jsx(t.hr,{}),`
`,f.jsx(t.h2,{id:`-2`,children:f.jsx(s,{k:`guide.styling_std_rules_title`})}),`
`,f.jsxs(`table`,{children:[f.jsx(`thead`,{children:f.jsxs(`tr`,{children:[f.jsx(`th`,{children:f.jsx(s,{k:`table.header_token_type`})}),f.jsx(`th`,{children:f.jsx(s,{k:`table.header_usage_policy`})})]})}),f.jsxs(`tbody`,{children:[f.jsxs(`tr`,{children:[f.jsx(`td`,{children:f.jsx(`strong`,{children:f.jsx(s,{k:`guide.styling_std_rule_scss_title`})})}),f.jsx(`td`,{children:f.jsx(s,{k:`guide.styling_std_rule_scss_desc`})})]}),f.jsxs(`tr`,{children:[f.jsx(`td`,{children:f.jsx(`strong`,{children:f.jsx(s,{k:`guide.styling_std_rule_css_title`})})}),f.jsx(`td`,{children:f.jsx(s,{k:`guide.styling_std_rule_css_desc`})})]}),f.jsxs(`tr`,{children:[f.jsx(`td`,{children:f.jsx(`strong`,{children:f.jsx(s,{k:`guide.styling_std_rule_component_title`})})}),f.jsx(`td`,{children:f.jsx(s,{k:`guide.styling_std_rule_component_desc`})})]})]})]}),`
`,f.jsx(t.hr,{}),`
`,f.jsx(t.h2,{id:`-3`,children:f.jsx(s,{k:`doc.implementation_example`})}),`
`,f.jsx(t.pre,{children:f.jsx(t.code,{className:`language-scss`,children:`// BAD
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
`,f.jsx(t.hr,{}),`
`,f.jsx(t.h2,{id:`-4`,children:f.jsx(s,{k:`doc.std_summary_title`})}),`
`,f.jsxs(`table`,{children:[f.jsx(`thead`,{children:f.jsxs(`tr`,{children:[f.jsx(`th`,{style:{width:`30%`},children:f.jsx(s,{k:`doc.std_summary_item`})}),f.jsx(`th`,{children:f.jsx(s,{k:`doc.std_summary_desc`})})]})}),f.jsxs(`tbody`,{children:[f.jsxs(`tr`,{children:[f.jsx(`td`,{children:f.jsx(`strong`,{children:f.jsx(s,{k:`doc.global_standards_title`})})}),f.jsx(`td`,{children:f.jsx(s,{k:`doc.global_standards_desc`})})]}),f.jsxs(`tr`,{children:[f.jsx(`td`,{children:f.jsx(`strong`,{children:f.jsx(s,{k:`doc.test_title`})})}),f.jsx(`td`,{children:f.jsx(l,{children:`npm run i18n:check`})})]})]})]})]})}function d(e={}){let{wrapper:t}={...r(),...e.components};return t?f.jsx(t,{...e,children:f.jsx(u,{...e})}):u(e)}var f;function p(){return(p=e((()=>{f=t(),n(),c(),i(),o()})))()}p();export{d as default};