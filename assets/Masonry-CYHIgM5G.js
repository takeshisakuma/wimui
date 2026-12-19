"use client";
import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{On as t}from"./iframe-BH5xGdKt.js";import{L as n,R as r,d as i,h as a,m as o,n as s,u as c}from"./blocks-NurQNuxa.js";import{n as l,t as u}from"./T-ClJBVhwR.js";import{a as d,i as f,n as p,r as m,t as h}from"./Masonry.stories-QPCf4CKC.js";import{n as g,t as _}from"./Docgen-Dn93mCiO.js";function v(e){let t={code:`code`,h2:`h2`,pre:`pre`,...r(),...e.components};return b.jsxs(b.Fragment,{children:[b.jsx(c,{of:f}),`
`,b.jsx(o,{}),`
`,b.jsx(`p`,{style:{margin:`0 0 16px 0`,fontSize:`var(--wim-font-size-lg)`,lineHeight:`var(--wim-line-height-loose)`,color:`var(--wim-color-text-secondary)`},children:b.jsx(u,{k:`doc.masonry_title`})}),`
`,b.jsx(`p`,{children:b.jsx(u,{k:`doc.masonry_long_desc`})}),`
`,b.jsx(t.h2,{id:``,children:b.jsx(u,{k:`doc.design_intent_title`})}),`
`,b.jsx(`p`,{children:b.jsx(u,{k:`doc.masonry_design_intent`})}),`
`,b.jsx(t.h2,{id:`-1`,children:b.jsx(u,{k:`doc.choice_matrix_title`})}),`
`,b.jsxs(`table`,{children:[b.jsx(`thead`,{children:b.jsxs(`tr`,{children:[b.jsx(`th`,{children:b.jsx(u,{k:`doc.component`})}),b.jsx(`th`,{children:b.jsx(u,{k:`doc.usage_scenario`})})]})}),b.jsxs(`tbody`,{children:[b.jsxs(`tr`,{children:[b.jsx(`td`,{children:b.jsx(`b`,{children:`Masonry`})}),b.jsx(`td`,{children:b.jsx(u,{k:`doc.masonry_choice_self_when`})})]}),b.jsxs(`tr`,{children:[b.jsx(`td`,{children:b.jsx(`b`,{children:`Grid`})}),b.jsx(`td`,{children:b.jsx(u,{k:`doc.masonry_choice_alt_when`})})]})]})]}),`
`,b.jsx(_,{componentName:`Masonry`,section:`anatomy`}),`
`,b.jsx(t.h2,{id:`-2`,children:b.jsx(u,{k:`doc.a11y_spec_title`})}),`
`,b.jsx(`p`,{children:b.jsx(u,{k:`doc.masonry_a11y_desc`})}),`
`,b.jsx(t.h2,{id:`-3`,children:b.jsx(u,{k:`doc.real_world_scenarios_title`})}),`
`,b.jsxs(`table`,{children:[b.jsx(`thead`,{children:b.jsxs(`tr`,{children:[b.jsx(`th`,{children:b.jsx(u,{k:`doc.usage_scenario`})}),b.jsx(`th`,{children:b.jsx(u,{k:`doc.table_header_description`})})]})}),b.jsxs(`tbody`,{children:[b.jsxs(`tr`,{children:[b.jsx(`td`,{children:b.jsx(`strong`,{children:b.jsx(u,{k:`doc.scenario_ec_title`})})}),b.jsx(`td`,{children:b.jsx(u,{k:`doc.masonry_scenario_1`})})]}),b.jsxs(`tr`,{children:[b.jsx(`td`,{children:b.jsx(`strong`,{children:b.jsx(u,{k:`doc.scenario_article_title`})})}),b.jsx(`td`,{children:b.jsx(u,{k:`doc.masonry_scenario_2`})})]})]})]}),`
`,b.jsx(t.h2,{id:`-4`,children:b.jsx(u,{k:`doc.best_practices_title`})}),`
`,b.jsxs(`ul`,{children:[b.jsx(`li`,{children:b.jsx(u,{k:`doc.masonry_best_practice_1`})}),b.jsx(`li`,{children:b.jsx(u,{k:`doc.masonry_best_practice_2`})})]}),`
`,b.jsx(i,{}),`
`,b.jsx(t.h2,{id:`-5`,children:b.jsx(u,{k:`doc.usage`})}),`
`,b.jsx(t.pre,{children:b.jsx(t.code,{className:`language-tsx`,children:`import { Masonry, Box } from "wimui";

const Demo = () => (
  <Masonry columns={3} spacing="2xl">
    <Box h={150} bg="lightblue">1</Box>
    <Box h={200} bg="lightgreen">2</Box>
    <Box h={100} bg="lightpink">3</Box>
    <Box h={250} bg="lightyellow">4</Box>
  </Masonry>
);
`})}),`
`,b.jsx(s,{of:h}),`
`,b.jsx(t.h2,{id:`-6`,children:b.jsx(u,{k:`doc.features`})}),`
`,b.jsxs(`table`,{children:[b.jsx(`thead`,{children:b.jsxs(`tr`,{children:[b.jsx(`th`,{children:b.jsx(u,{k:`doc.features`})}),b.jsx(`th`,{children:b.jsx(u,{k:`doc.description`})})]})}),b.jsxs(`tbody`,{children:[b.jsxs(`tr`,{children:[b.jsx(`td`,{children:b.jsx(`strong`,{children:b.jsx(u,{k:`doc.masonry_feat_auto`})})}),b.jsx(`td`,{children:b.jsx(u,{k:`doc.masonry_feat_auto_desc`})})]}),b.jsxs(`tr`,{children:[b.jsx(`td`,{children:b.jsx(`strong`,{children:b.jsx(u,{k:`doc.masonry_feat_spacing`})})}),b.jsx(`td`,{children:b.jsx(u,{k:`doc.masonry_feat_spacing_desc`})})]}),b.jsxs(`tr`,{children:[b.jsx(`td`,{children:b.jsx(`strong`,{children:b.jsx(u,{k:`doc.masonry_feat_columns`})})}),b.jsx(`td`,{children:b.jsx(u,{k:`doc.masonry_feat_columns_desc`})})]})]})]}),`
`,b.jsx(_,{componentName:`Masonry`,section:`props`}),`
`,b.jsx(t.h2,{id:`-7`,children:b.jsx(u,{k:`doc.masonry_columns_adj`})}),`
`,b.jsx(`p`,{children:b.jsx(u,{k:`doc.masonry_columns_adj_desc`})}),`
`,b.jsx(s,{of:m}),`
`,b.jsx(t.h2,{id:`-8`,children:b.jsx(u,{k:`doc.masonry_spacing_adj`})}),`
`,b.jsx(`p`,{children:b.jsx(u,{k:`doc.masonry_spacing_adj_desc`})}),`
`,b.jsx(s,{of:p}),`
`,b.jsx(_,{componentName:`Masonry`,section:`tokens`}),`
`,b.jsx(t.h2,{id:`-9`,children:b.jsx(u,{k:`doc.keyboard_nav_title`})}),`
`,b.jsx(`p`,{children:b.jsx(u,{k:`doc.masonry_keyboard_desc`})}),`
`,b.jsx(_,{componentName:`Masonry`,section:`i18n`}),`
`,b.jsx(_,{componentName:`Masonry`,section:`test`})]})}function y(e={}){let{wrapper:t}={...r(),...e.components};return t?b.jsx(t,{...e,children:b.jsx(v,{...e})}):v(e)}var b;function x(){return(x=e((()=>{b=t(),n(),a(),d(),l(),g()})))()}x();export{y as default};