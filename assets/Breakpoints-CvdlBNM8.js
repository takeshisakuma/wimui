"use client";
import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{On as t}from"./iframe-BH5xGdKt.js";import{L as n,R as r,h as i,u as a}from"./blocks-NurQNuxa.js";import{n as o,t as s}from"./T-ClJBVhwR.js";import{n as c,t as l}from"./Command-BEYomuPB.js";function u(e){let t={code:`code`,h2:`h2`,hr:`hr`,pre:`pre`,...r(),...e.components};return f.jsxs(f.Fragment,{children:[f.jsx(a,{title:`Token/Breakpoints`}),`
`,f.jsx(`h1`,{children:f.jsx(s,{k:`token.bp_title`})}),`
`,f.jsx(`p`,{children:f.jsx(s,{k:`token.bp_desc`})}),`
`,f.jsx(`hr`,{}),`
`,f.jsx(`h2`,{children:f.jsx(s,{k:`token.bp_list`})}),`
`,f.jsxs(`table`,{children:[f.jsx(`thead`,{children:f.jsxs(`tr`,{children:[f.jsx(`th`,{children:f.jsx(s,{k:`token.bp_th_key`})}),f.jsx(`th`,{children:f.jsx(s,{k:`token.bp_th_width`})}),f.jsx(`th`,{children:f.jsx(s,{k:`token.bp_th_device`})})]})}),f.jsxs(`tbody`,{children:[f.jsxs(`tr`,{children:[f.jsx(`td`,{children:f.jsx(t.code,{children:`sm`})}),f.jsx(`td`,{children:`576px`}),f.jsx(`td`,{children:f.jsx(s,{k:`token.bp_sm_device`})})]}),f.jsxs(`tr`,{children:[f.jsx(`td`,{children:f.jsx(t.code,{children:`md`})}),f.jsx(`td`,{children:`768px`}),f.jsx(`td`,{children:f.jsx(s,{k:`token.bp_md_device`})})]}),f.jsxs(`tr`,{children:[f.jsx(`td`,{children:f.jsx(t.code,{children:`lg`})}),f.jsx(`td`,{children:`992px`}),f.jsx(`td`,{children:f.jsx(s,{k:`token.bp_lg_device`})})]}),f.jsxs(`tr`,{children:[f.jsx(`td`,{children:f.jsx(t.code,{children:`xl`})}),f.jsx(`td`,{children:`1200px`}),f.jsx(`td`,{children:f.jsx(s,{k:`token.bp_xl_device`})})]})]})]}),`
`,f.jsx(`hr`,{}),`
`,f.jsx(`h2`,{children:f.jsx(s,{k:`token.bp_scss`})}),`
`,f.jsx(`p`,{dangerouslySetInnerHTML:{__html:`<T k='token.bp_scss_desc' />`}}),`
`,f.jsx(`h3`,{children:f.jsx(t.code,{children:`@include up($breakpoint)`})}),`
`,f.jsx(`p`,{dangerouslySetInnerHTML:{__html:`<T k='token.bp_up_desc' />`}}),`
`,f.jsx(t.pre,{children:f.jsx(t.code,{className:`language-scss`,children:`@use "../../tokens/breakpoints" as *;

.my-component {
  // Default (for small screens like smartphones)
  display: block;

  @include up(md) {
    // Style for screen width 768px and above
    display: flex;
  }
}
`})}),`
`,f.jsx(`h3`,{children:f.jsx(t.code,{children:`@include down($breakpoint)`})}),`
`,f.jsx(`p`,{dangerouslySetInnerHTML:{__html:`<T k='token.bp_down_desc' />`}}),`
`,f.jsx(t.pre,{children:f.jsx(t.code,{className:`language-scss`,children:`@use "../../tokens/breakpoints" as *;

.my-button {
  padding: 16px;

  @include down(sm) {
    // Reduce padding only when screen width is 576px or less
    padding: 8px;
  }
}
`})}),`
`,f.jsx(`hr`,{}),`
`,f.jsx(`h2`,{children:f.jsx(s,{k:`token.bp_mq_vs_cq_title`})}),`
`,f.jsx(`p`,{dangerouslySetInnerHTML:{__html:`<T k='token.bp_mq_vs_cq_desc' />`}}),`
`,f.jsxs(`table`,{children:[f.jsx(`thead`,{children:f.jsxs(`tr`,{children:[f.jsx(`th`,{}),f.jsx(`th`,{children:f.jsx(s,{k:`token.bp_mq_label`})}),f.jsx(`th`,{children:f.jsx(s,{k:`token.bp_cq_label`})})]})}),f.jsxs(`tbody`,{children:[f.jsxs(`tr`,{children:[f.jsx(`td`,{children:f.jsx(`strong`,{children:f.jsx(s,{k:`token.bp_decision_col`})})}),f.jsx(`td`,{children:f.jsx(s,{k:`token.bp_mq_criterion`})}),f.jsx(`td`,{children:f.jsx(s,{k:`token.bp_cq_criterion`})})]}),f.jsxs(`tr`,{children:[f.jsx(`td`,{children:f.jsx(`strong`,{children:f.jsx(s,{k:`doc.real_world_scenarios_title`})})}),f.jsx(`td`,{children:f.jsx(s,{k:`token.bp_mq_examples`})}),f.jsx(`td`,{children:f.jsx(s,{k:`token.bp_cq_examples`})})]})]})]}),`
`,f.jsx(`h3`,{children:f.jsx(s,{k:`token.bp_cq_why_title`})}),`
`,f.jsx(`p`,{children:f.jsx(s,{k:`token.bp_cq_why_desc`})}),`
`,f.jsx(`h3`,{children:f.jsx(s,{k:`token.bp_cq_usage_title`})}),`
`,f.jsx(`p`,{dangerouslySetInnerHTML:{__html:`<T k='token.bp_cq_usage_desc' />`}}),`
`,f.jsx(t.pre,{children:f.jsx(t.code,{className:`language-scss`,children:`@use "../../tokens/breakpoints" as *;

.wim-my-component {
  container-type: inline-size;

  // Narrow layout when container is 768px or less
  @include container-down(md) {
    .wim-my-component__fields {
      flex-direction: column;
    }
  }
}
`})}),`
`,f.jsx(`p`,{children:f.jsx(s,{k:`token.bp_cq_note`})}),`
`,f.jsx(t.hr,{}),`
`,f.jsx(t.h2,{id:``,children:f.jsx(s,{k:`doc.std_summary_title`})}),`
`,f.jsxs(`table`,{children:[f.jsx(`thead`,{children:f.jsxs(`tr`,{children:[f.jsx(`th`,{style:{width:`30%`},children:f.jsx(s,{k:`doc.std_summary_item`})}),f.jsx(`th`,{children:f.jsx(s,{k:`doc.std_summary_desc`})})]})}),f.jsxs(`tbody`,{children:[f.jsxs(`tr`,{children:[f.jsx(`td`,{children:f.jsx(`strong`,{children:f.jsx(s,{k:`doc.global_standards_title`})})}),f.jsx(`td`,{children:f.jsx(s,{k:`doc.global_standards_desc`})})]}),f.jsxs(`tr`,{children:[f.jsx(`td`,{children:f.jsx(`strong`,{children:f.jsx(s,{k:`doc.test_title`})})}),f.jsx(`td`,{children:f.jsx(l,{children:`npm run i18n:check`})})]})]})]})]})}function d(e={}){let{wrapper:t}={...r(),...e.components};return t?f.jsx(t,{...e,children:f.jsx(u,{...e})}):u(e)}var f;function p(){return(p=e((()=>{f=t(),n(),c(),i(),o()})))()}p();export{d as default};