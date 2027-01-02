"use client";
import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{An as p}from"./iframe-D8bTw1uu.js";import{L as e,R as g,d,h,i,m,n as c,u}from"./blocks-DauLqfvo.js";import{n as l,t as o}from"./T-BXLsDS-i.js";import{n as f,t}from"./Docgen-BTjC-PyZ.js";import{i as s,n as a,r,t as _}from"./Toolbar.stories-CEVJ6YDa.js";function v(n){let p={code:`code`,h2:`h2`,h3:`h3`,pre:`pre`,...g(),...n.components};return b.jsxs(b.Fragment,{children:[b.jsx(u,{of:r}),`
`,b.jsx(m,{}),`
`,b.jsx(`p`,{style:{margin:`0 0 16px 0`,fontSize:`var(--wim-font-size-lg)`,lineHeight:`var(--wim-line-height-loose)`,color:`var(--wim-color-text-secondary)`},children:b.jsx(o,{k:`doc.toolbar_title`})}),`
`,b.jsx(`p`,{children:b.jsx(o,{k:`doc.toolbar_long_desc`})}),`
`,b.jsx(p.h2,{id:``,children:b.jsx(o,{k:`doc.design_intent_title`})}),`
`,b.jsx(`p`,{children:b.jsx(o,{k:`doc.toolbar_design_intent`})}),`
`,b.jsx(p.h2,{id:`-1`,children:b.jsx(o,{k:`doc.choice_matrix_title`})}),`
`,b.jsx(`p`,{children:b.jsx(o,{k:`doc.toolbar_choice_matrix_desc`})}),`
`,b.jsxs(`table`,{children:[b.jsx(`thead`,{children:b.jsxs(`tr`,{children:[b.jsx(`th`,{children:b.jsx(o,{k:`doc.component`})}),b.jsx(`th`,{children:b.jsx(o,{k:`doc.usage_scenario`})})]})}),b.jsxs(`tbody`,{children:[b.jsxs(`tr`,{children:[b.jsx(`td`,{children:b.jsx(`b`,{children:`Toolbar`})}),b.jsx(`td`,{children:b.jsx(o,{k:`doc.toolbar_choice_self_when`})})]}),b.jsxs(`tr`,{children:[b.jsx(`td`,{children:b.jsx(`b`,{children:`ButtonGroup`})}),b.jsx(`td`,{children:b.jsx(o,{k:`doc.toolbar_choice_alt_when`})})]}),b.jsxs(`tr`,{children:[b.jsx(`td`,{children:b.jsx(`b`,{children:`Menubar`})}),b.jsx(`td`,{children:b.jsx(o,{k:`doc.toolbar_choice_menubar_when`})})]})]})]}),`
`,b.jsx(t,{componentName:`Toolbar`,section:`anatomy`}),`
`,b.jsx(p.h2,{id:`-2`,children:b.jsx(o,{k:`doc.a11y_spec_title`})}),`
`,b.jsx(`p`,{children:b.jsx(o,{k:`doc.toolbar_a11y_desc`})}),`
`,b.jsx(p.h2,{id:`-3`,children:b.jsx(o,{k:`doc.real_world_scenarios_title`})}),`
`,b.jsxs(`table`,{children:[b.jsx(`thead`,{children:b.jsxs(`tr`,{children:[b.jsx(`th`,{children:b.jsx(o,{k:`doc.usage_scenario`})}),b.jsx(`th`,{children:b.jsx(o,{k:`doc.table_header_description`})})]})}),b.jsxs(`tbody`,{children:[b.jsxs(`tr`,{children:[b.jsx(`td`,{children:b.jsx(`strong`,{children:b.jsx(o,{k:`doc.toolbar_scenario_1_title`})})}),b.jsx(`td`,{children:b.jsx(o,{k:`doc.toolbar_scenario_1`})})]}),b.jsxs(`tr`,{children:[b.jsx(`td`,{children:b.jsx(`strong`,{children:b.jsx(o,{k:`doc.toolbar_scenario_2_title`})})}),b.jsx(`td`,{children:b.jsx(o,{k:`doc.toolbar_scenario_2`})})]})]})]}),`
`,b.jsx(p.h2,{id:`-4`,children:b.jsx(o,{k:`doc.best_practices_title`})}),`
`,b.jsxs(`ul`,{children:[b.jsx(`li`,{children:b.jsx(o,{k:`doc.toolbar_best_practice_1`})}),b.jsx(`li`,{children:b.jsx(o,{k:`doc.toolbar_best_practice_2`})}),b.jsx(`li`,{children:b.jsx(o,{k:`doc.toolbar_best_practice_3`})})]}),`
`,b.jsx(d,{}),`
`,b.jsx(p.h2,{id:`-5`,children:b.jsx(o,{k:`doc.usage`})}),`
`,b.jsx(p.pre,{children:b.jsx(p.code,{className:`language-tsx`,children:`import { Toolbar, IconButton, Button } from "wimui";

const Demo = () => (
  <Toolbar aria-label="Formatting" size="sm">
    <Toolbar.Group aria-label="Style">
      <IconButton iconName="EditIcon" aria-label="Edit" variant="ghost" size="sm" />
      <IconButton iconName="CopyIcon" aria-label="Copy" variant="ghost" size="sm" />
    </Toolbar.Group>
    <Toolbar.Separator />
    <Button size="sm" variant="ghost">Clear</Button>
  </Toolbar>
);
`})}),`
`,b.jsx(c,{of:a}),`
`,b.jsx(i,{of:a}),`
`,b.jsx(t,{componentName:`Toolbar`,section:`props`}),`
`,b.jsx(t,{componentName:`Toolbar`,section:`tokens`}),`
`,b.jsx(p.h3,{id:`-6`,children:b.jsx(o,{k:`doc.toolbar_collapse`})}),`
`,b.jsx(`p`,{children:b.jsx(o,{k:`doc.toolbar_collapse_desc`})}),`
`,b.jsx(c,{of:_}),`
`,b.jsx(p.h2,{id:`-7`,children:b.jsx(o,{k:`doc.keyboard_nav_title`})}),`
`,b.jsx(`p`,{children:b.jsx(o,{k:`doc.toolbar_keyboard_desc`})}),`
`,b.jsx(p.h2,{id:`-8`,children:b.jsx(o,{k:`doc.i18n_title`})}),`
`,b.jsx(`p`,{children:b.jsx(o,{k:`doc.toolbar_i18n_desc`})}),`
`,b.jsx(t,{componentName:`Toolbar`,section:`test`})]})}function y(n={}){let{wrapper:p}={...g(),...n.components};return p?b.jsx(p,{...n,children:b.jsx(v,{...n})}):v(n)}var b;function x(){return(x=n((()=>{b=p(),e(),h(),s(),l(),f()})))()}x();export{y as default};