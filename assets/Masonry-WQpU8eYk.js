"use client";
import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{An as f}from"./iframe-D8bTw1uu.js";import{L as e,R as o,d,h,m,n as s,u}from"./blocks-DauLqfvo.js";import{n as l,t as c}from"./T-BXLsDS-i.js";import{a,i,n as p,r,t}from"./Masonry.stories-DT1Cj0J7.js";import{n as g,t as _}from"./Docgen-BTjC-PyZ.js";function v(n){let f={code:`code`,h2:`h2`,pre:`pre`,...o(),...n.components};return b.jsxs(b.Fragment,{children:[b.jsx(u,{of:i}),`
`,b.jsx(m,{}),`
`,b.jsx(`p`,{style:{margin:`0 0 16px 0`,fontSize:`var(--wim-font-size-lg)`,lineHeight:`var(--wim-line-height-loose)`,color:`var(--wim-color-text-secondary)`},children:b.jsx(c,{k:`doc.masonry_title`})}),`
`,b.jsx(`p`,{children:b.jsx(c,{k:`doc.masonry_long_desc`})}),`
`,b.jsx(f.h2,{id:``,children:b.jsx(c,{k:`doc.design_intent_title`})}),`
`,b.jsx(`p`,{children:b.jsx(c,{k:`doc.masonry_design_intent`})}),`
`,b.jsx(f.h2,{id:`-1`,children:b.jsx(c,{k:`doc.choice_matrix_title`})}),`
`,b.jsxs(`table`,{children:[b.jsx(`thead`,{children:b.jsxs(`tr`,{children:[b.jsx(`th`,{children:b.jsx(c,{k:`doc.component`})}),b.jsx(`th`,{children:b.jsx(c,{k:`doc.usage_scenario`})})]})}),b.jsxs(`tbody`,{children:[b.jsxs(`tr`,{children:[b.jsx(`td`,{children:b.jsx(`b`,{children:`Masonry`})}),b.jsx(`td`,{children:b.jsx(c,{k:`doc.masonry_choice_self_when`})})]}),b.jsxs(`tr`,{children:[b.jsx(`td`,{children:b.jsx(`b`,{children:`Grid`})}),b.jsx(`td`,{children:b.jsx(c,{k:`doc.masonry_choice_alt_when`})})]})]})]}),`
`,b.jsx(_,{componentName:`Masonry`,section:`anatomy`}),`
`,b.jsx(f.h2,{id:`-2`,children:b.jsx(c,{k:`doc.a11y_spec_title`})}),`
`,b.jsx(`p`,{children:b.jsx(c,{k:`doc.masonry_a11y_desc`})}),`
`,b.jsx(f.h2,{id:`-3`,children:b.jsx(c,{k:`doc.real_world_scenarios_title`})}),`
`,b.jsxs(`table`,{children:[b.jsx(`thead`,{children:b.jsxs(`tr`,{children:[b.jsx(`th`,{children:b.jsx(c,{k:`doc.usage_scenario`})}),b.jsx(`th`,{children:b.jsx(c,{k:`doc.table_header_description`})})]})}),b.jsxs(`tbody`,{children:[b.jsxs(`tr`,{children:[b.jsx(`td`,{children:b.jsx(`strong`,{children:b.jsx(c,{k:`doc.scenario_ec_title`})})}),b.jsx(`td`,{children:b.jsx(c,{k:`doc.masonry_scenario_1`})})]}),b.jsxs(`tr`,{children:[b.jsx(`td`,{children:b.jsx(`strong`,{children:b.jsx(c,{k:`doc.scenario_article_title`})})}),b.jsx(`td`,{children:b.jsx(c,{k:`doc.masonry_scenario_2`})})]})]})]}),`
`,b.jsx(f.h2,{id:`-4`,children:b.jsx(c,{k:`doc.best_practices_title`})}),`
`,b.jsxs(`ul`,{children:[b.jsx(`li`,{children:b.jsx(c,{k:`doc.masonry_best_practice_1`})}),b.jsx(`li`,{children:b.jsx(c,{k:`doc.masonry_best_practice_2`})})]}),`
`,b.jsx(d,{}),`
`,b.jsx(f.h2,{id:`-5`,children:b.jsx(c,{k:`doc.usage`})}),`
`,b.jsx(f.pre,{children:b.jsx(f.code,{className:`language-tsx`,children:`import { Masonry, Box } from "wimui";

const Demo = () => (
  <Masonry columns={3} spacing="2xl">
    <Box h={150} bg="lightblue">1</Box>
    <Box h={200} bg="lightgreen">2</Box>
    <Box h={100} bg="lightpink">3</Box>
    <Box h={250} bg="lightyellow">4</Box>
  </Masonry>
);
`})}),`
`,b.jsx(s,{of:t}),`
`,b.jsx(f.h2,{id:`-6`,children:b.jsx(c,{k:`doc.features`})}),`
`,b.jsxs(`table`,{children:[b.jsx(`thead`,{children:b.jsxs(`tr`,{children:[b.jsx(`th`,{children:b.jsx(c,{k:`doc.features`})}),b.jsx(`th`,{children:b.jsx(c,{k:`doc.description`})})]})}),b.jsxs(`tbody`,{children:[b.jsxs(`tr`,{children:[b.jsx(`td`,{children:b.jsx(`strong`,{children:b.jsx(c,{k:`doc.masonry_feat_auto`})})}),b.jsx(`td`,{children:b.jsx(c,{k:`doc.masonry_feat_auto_desc`})})]}),b.jsxs(`tr`,{children:[b.jsx(`td`,{children:b.jsx(`strong`,{children:b.jsx(c,{k:`doc.masonry_feat_spacing`})})}),b.jsx(`td`,{children:b.jsx(c,{k:`doc.masonry_feat_spacing_desc`})})]}),b.jsxs(`tr`,{children:[b.jsx(`td`,{children:b.jsx(`strong`,{children:b.jsx(c,{k:`doc.masonry_feat_columns`})})}),b.jsx(`td`,{children:b.jsx(c,{k:`doc.masonry_feat_columns_desc`})})]})]})]}),`
`,b.jsx(_,{componentName:`Masonry`,section:`props`}),`
`,b.jsx(f.h2,{id:`-7`,children:b.jsx(c,{k:`doc.masonry_columns_adj`})}),`
`,b.jsx(`p`,{children:b.jsx(c,{k:`doc.masonry_columns_adj_desc`})}),`
`,b.jsx(s,{of:r}),`
`,b.jsx(f.h2,{id:`-8`,children:b.jsx(c,{k:`doc.masonry_spacing_adj`})}),`
`,b.jsx(`p`,{children:b.jsx(c,{k:`doc.masonry_spacing_adj_desc`})}),`
`,b.jsx(s,{of:p}),`
`,b.jsx(_,{componentName:`Masonry`,section:`tokens`}),`
`,b.jsx(f.h2,{id:`-9`,children:b.jsx(c,{k:`doc.keyboard_nav_title`})}),`
`,b.jsx(`p`,{children:b.jsx(c,{k:`doc.masonry_keyboard_desc`})}),`
`,b.jsx(_,{componentName:`Masonry`,section:`i18n`}),`
`,b.jsx(_,{componentName:`Masonry`,section:`test`})]})}function y(n={}){let{wrapper:f}={...o(),...n.components};return f?b.jsx(f,{...n,children:b.jsx(v,{...n})}):v(n)}var b;function x(){return(x=n((()=>{b=f(),e(),h(),a(),l(),g()})))()}x();export{y as default};