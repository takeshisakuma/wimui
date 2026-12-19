"use client";
import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{On as t}from"./iframe-BH5xGdKt.js";import{L as n,R as r,d as i,h as a,i as o,m as s,n as c,u as l}from"./blocks-NurQNuxa.js";import{n as u,t as d}from"./T-ClJBVhwR.js";import{n as f,t as p}from"./Docgen-Dn93mCiO.js";import{i as m,n as h,r as g,t as _}from"./Toolbar.stories-D_viICS5.js";function v(e){let t={code:`code`,h2:`h2`,h3:`h3`,pre:`pre`,...r(),...e.components};return b.jsxs(b.Fragment,{children:[b.jsx(l,{of:g}),`
`,b.jsx(s,{}),`
`,b.jsx(`p`,{style:{margin:`0 0 16px 0`,fontSize:`var(--wim-font-size-lg)`,lineHeight:`var(--wim-line-height-loose)`,color:`var(--wim-color-text-secondary)`},children:b.jsx(d,{k:`doc.toolbar_title`})}),`
`,b.jsx(`p`,{children:b.jsx(d,{k:`doc.toolbar_long_desc`})}),`
`,b.jsx(t.h2,{id:``,children:b.jsx(d,{k:`doc.design_intent_title`})}),`
`,b.jsx(`p`,{children:b.jsx(d,{k:`doc.toolbar_design_intent`})}),`
`,b.jsx(t.h2,{id:`-1`,children:b.jsx(d,{k:`doc.choice_matrix_title`})}),`
`,b.jsx(`p`,{children:b.jsx(d,{k:`doc.toolbar_choice_matrix_desc`})}),`
`,b.jsxs(`table`,{children:[b.jsx(`thead`,{children:b.jsxs(`tr`,{children:[b.jsx(`th`,{children:b.jsx(d,{k:`doc.component`})}),b.jsx(`th`,{children:b.jsx(d,{k:`doc.usage_scenario`})})]})}),b.jsxs(`tbody`,{children:[b.jsxs(`tr`,{children:[b.jsx(`td`,{children:b.jsx(`b`,{children:`Toolbar`})}),b.jsx(`td`,{children:b.jsx(d,{k:`doc.toolbar_choice_self_when`})})]}),b.jsxs(`tr`,{children:[b.jsx(`td`,{children:b.jsx(`b`,{children:`ButtonGroup`})}),b.jsx(`td`,{children:b.jsx(d,{k:`doc.toolbar_choice_alt_when`})})]}),b.jsxs(`tr`,{children:[b.jsx(`td`,{children:b.jsx(`b`,{children:`Menubar`})}),b.jsx(`td`,{children:b.jsx(d,{k:`doc.toolbar_choice_menubar_when`})})]})]})]}),`
`,b.jsx(p,{componentName:`Toolbar`,section:`anatomy`}),`
`,b.jsx(t.h2,{id:`-2`,children:b.jsx(d,{k:`doc.a11y_spec_title`})}),`
`,b.jsx(`p`,{children:b.jsx(d,{k:`doc.toolbar_a11y_desc`})}),`
`,b.jsx(t.h2,{id:`-3`,children:b.jsx(d,{k:`doc.real_world_scenarios_title`})}),`
`,b.jsxs(`table`,{children:[b.jsx(`thead`,{children:b.jsxs(`tr`,{children:[b.jsx(`th`,{children:b.jsx(d,{k:`doc.usage_scenario`})}),b.jsx(`th`,{children:b.jsx(d,{k:`doc.table_header_description`})})]})}),b.jsxs(`tbody`,{children:[b.jsxs(`tr`,{children:[b.jsx(`td`,{children:b.jsx(`strong`,{children:b.jsx(d,{k:`doc.toolbar_scenario_1_title`})})}),b.jsx(`td`,{children:b.jsx(d,{k:`doc.toolbar_scenario_1`})})]}),b.jsxs(`tr`,{children:[b.jsx(`td`,{children:b.jsx(`strong`,{children:b.jsx(d,{k:`doc.toolbar_scenario_2_title`})})}),b.jsx(`td`,{children:b.jsx(d,{k:`doc.toolbar_scenario_2`})})]})]})]}),`
`,b.jsx(t.h2,{id:`-4`,children:b.jsx(d,{k:`doc.best_practices_title`})}),`
`,b.jsxs(`ul`,{children:[b.jsx(`li`,{children:b.jsx(d,{k:`doc.toolbar_best_practice_1`})}),b.jsx(`li`,{children:b.jsx(d,{k:`doc.toolbar_best_practice_2`})}),b.jsx(`li`,{children:b.jsx(d,{k:`doc.toolbar_best_practice_3`})})]}),`
`,b.jsx(i,{}),`
`,b.jsx(t.h2,{id:`-5`,children:b.jsx(d,{k:`doc.usage`})}),`
`,b.jsx(t.pre,{children:b.jsx(t.code,{className:`language-tsx`,children:`import { Toolbar, IconButton, Button } from "wimui";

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
`,b.jsx(c,{of:h}),`
`,b.jsx(o,{of:h}),`
`,b.jsx(p,{componentName:`Toolbar`,section:`props`}),`
`,b.jsx(p,{componentName:`Toolbar`,section:`tokens`}),`
`,b.jsx(t.h3,{id:`-6`,children:b.jsx(d,{k:`doc.toolbar_collapse`})}),`
`,b.jsx(`p`,{children:b.jsx(d,{k:`doc.toolbar_collapse_desc`})}),`
`,b.jsx(c,{of:_}),`
`,b.jsx(t.h2,{id:`-7`,children:b.jsx(d,{k:`doc.keyboard_nav_title`})}),`
`,b.jsx(`p`,{children:b.jsx(d,{k:`doc.toolbar_keyboard_desc`})}),`
`,b.jsx(t.h2,{id:`-8`,children:b.jsx(d,{k:`doc.i18n_title`})}),`
`,b.jsx(`p`,{children:b.jsx(d,{k:`doc.toolbar_i18n_desc`})}),`
`,b.jsx(p,{componentName:`Toolbar`,section:`test`})]})}function y(e={}){let{wrapper:t}={...r(),...e.components};return t?b.jsx(t,{...e,children:b.jsx(v,{...e})}):v(e)}var b;function x(){return(x=e((()=>{b=t(),n(),a(),m(),u(),f()})))()}x();export{y as default};