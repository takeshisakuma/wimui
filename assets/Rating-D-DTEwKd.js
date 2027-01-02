"use client";
import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{An as d}from"./iframe-D8bTw1uu.js";import{L as e,R as g,h,m,n as p,u}from"./blocks-DauLqfvo.js";import{n as c,t as l}from"./T-BXLsDS-i.js";import{n as _,t}from"./Docgen-BTjC-PyZ.js";import{a,i,n as f,o,r,s,t as v}from"./Rating.stories-DNVpEerq.js";function y(n){let d={code:`code`,h2:`h2`,h3:`h3`,pre:`pre`,...g(),...n.components};return x.jsxs(x.Fragment,{children:[x.jsx(u,{of:i}),`
`,x.jsx(m,{}),`
`,x.jsx(`p`,{style:{margin:`0 0 16px 0`,fontSize:`var(--wim-font-size-lg)`,lineHeight:`var(--wim-line-height-loose)`,color:`var(--wim-color-text-secondary)`},children:x.jsx(l,{k:`doc.rating_title`})}),`
`,x.jsx(`p`,{children:x.jsx(l,{k:`doc.rating_long_desc`})}),`
`,x.jsx(d.h2,{id:``,children:x.jsx(l,{k:`doc.design_intent_title`})}),`
`,x.jsx(`p`,{children:x.jsx(l,{k:`doc.rating_design_intent`})}),`
`,x.jsx(t,{componentName:`Rating`,section:`anatomy`}),`
`,x.jsx(p,{of:f}),`
`,x.jsx(t,{componentName:`Rating`,section:`props`}),`
`,x.jsx(d.h2,{id:`-1`,children:x.jsx(l,{k:`doc.variants`})}),`
`,x.jsx(d.h3,{id:`-2`,children:x.jsx(l,{k:`doc.rating_half`})}),`
`,x.jsx(`p`,{children:x.jsx(l,{k:`doc.rating_half_desc`})}),`
`,x.jsx(p,{of:v}),`
`,x.jsx(d.h3,{id:`-3`,children:x.jsx(l,{k:`doc.sizes`})}),`
`,x.jsx(`p`,{children:x.jsx(l,{k:`doc.rating_size_desc`})}),`
`,x.jsx(p,{of:o}),`
`,x.jsx(d.h3,{id:`-4`,children:x.jsx(l,{k:`doc.rating_disabled`})}),`
`,x.jsx(`p`,{children:x.jsx(l,{k:`doc.rating_disabled_desc`})}),`
`,x.jsx(p,{of:r}),`
`,x.jsx(d.h3,{id:`-5`,children:x.jsx(l,{k:`doc.rating_readonly`})}),`
`,x.jsx(`p`,{children:x.jsx(l,{k:`doc.rating_readonly_desc`})}),`
`,x.jsx(p,{of:a}),`
`,x.jsx(d.h2,{id:`-6`,children:x.jsx(l,{k:`doc.guidelines_title`})}),`
`,x.jsx(d.h3,{id:`-7`,children:x.jsx(l,{k:`doc.content_guidelines_title`})}),`
`,x.jsx(`ul`,{children:x.jsx(`li`,{children:x.jsx(l,{k:`doc.rating_content_precision`})})}),`
`,x.jsx(d.h2,{id:`-8`,children:x.jsx(l,{k:`doc.a11y_spec_title`})}),`
`,x.jsx(`p`,{children:x.jsx(l,{k:`doc.rating_a11y_reading`})}),`
`,x.jsx(d.h2,{id:`-9`,children:x.jsx(l,{k:`doc.real_world_scenarios_title`})}),`
`,x.jsxs(`table`,{children:[x.jsx(`thead`,{children:x.jsxs(`tr`,{children:[x.jsx(`th`,{children:x.jsx(l,{k:`doc.usage_scenario`})}),x.jsx(`th`,{children:x.jsx(l,{k:`doc.table_header_description`})})]})}),x.jsxs(`tbody`,{children:[x.jsxs(`tr`,{children:[x.jsx(`td`,{children:x.jsx(`strong`,{children:x.jsx(l,{k:`doc.scenario_ec_title`})})}),x.jsx(`td`,{children:x.jsx(l,{k:`doc.rating_scenario_review`})})]}),x.jsxs(`tr`,{children:[x.jsx(`td`,{children:x.jsx(`strong`,{children:x.jsx(l,{k:`doc.scenario_admin_title`})})}),x.jsx(`td`,{children:x.jsx(l,{k:`doc.rating_scenario_survey`})})]})]})]}),`
`,x.jsx(d.h2,{id:`-10`,children:x.jsx(l,{k:`doc.choice_matrix_title`})}),`
`,x.jsx(`p`,{children:x.jsx(l,{k:`doc.rating_choice_matrix_desc`})}),`
`,x.jsxs(`table`,{children:[x.jsx(`thead`,{children:x.jsxs(`tr`,{children:[x.jsx(`th`,{children:x.jsx(l,{k:`doc.component`})}),x.jsx(`th`,{children:x.jsx(l,{k:`doc.usage_scenario`})})]})}),x.jsxs(`tbody`,{children:[x.jsxs(`tr`,{children:[x.jsx(`td`,{children:x.jsx(`b`,{children:`Rating`})}),x.jsx(`td`,{children:x.jsx(l,{k:`doc.rating_choice_self_when`})})]}),x.jsxs(`tr`,{children:[x.jsx(`td`,{children:x.jsx(`b`,{children:`Textarea`})}),x.jsx(`td`,{children:x.jsx(l,{k:`doc.rating_choice_alt_when`})})]})]})]}),`
`,x.jsx(d.h2,{id:`-11`,children:x.jsx(l,{k:`doc.best_practices_title`})}),`
`,x.jsxs(`ul`,{children:[x.jsx(`li`,{children:x.jsx(l,{k:`doc.rating_best_practice_1`})}),x.jsx(`li`,{children:x.jsx(l,{k:`doc.rating_best_practice_2`})})]}),`
`,x.jsx(d.h2,{id:`-12`,children:x.jsx(l,{k:`doc.usage`})}),`
`,x.jsx(d.pre,{children:x.jsx(d.code,{className:`language-tsx`,children:`import { Rating } from "wimui";

const Example = () => {
  return <Rating defaultValue={3} onChange={(val) => console.log(val)} />;
};
`})}),`
`,x.jsx(t,{componentName:`Rating`,section:`tokens`}),`
`,x.jsx(d.h2,{id:`-13`,children:x.jsx(l,{k:`doc.keyboard_nav_title`})}),`
`,x.jsx(`p`,{children:x.jsx(l,{k:`doc.rating_keyboard_desc`})}),`
`,x.jsx(t,{componentName:`Rating`,section:`i18n`}),`
`,x.jsx(t,{componentName:`Rating`,section:`test`})]})}function b(n={}){let{wrapper:d}={...g(),...n.components};return d?x.jsx(d,{...n,children:x.jsx(y,{...n})}):y(n)}var x;function S(){return(S=n((()=>{x=d(),e(),h(),c(),s(),_()})))()}S();export{b as default};