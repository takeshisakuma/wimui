"use client";
import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{An as p}from"./iframe-D8bTw1uu.js";import{L as e,R as a,d,h,i,m,n as c,u}from"./blocks-DauLqfvo.js";import{n as l,t as o}from"./T-BXLsDS-i.js";import{n as f,t}from"./Docgen-BTjC-PyZ.js";import{n as s,r,t as g}from"./Menubar.stories-CkCYluqF.js";function _(n){let p={code:`code`,h2:`h2`,pre:`pre`,...a(),...n.components};return y.jsxs(y.Fragment,{children:[y.jsx(u,{of:s}),`
`,y.jsx(m,{}),`
`,y.jsx(`p`,{style:{margin:`0 0 16px 0`,fontSize:`var(--wim-font-size-lg)`,lineHeight:`var(--wim-line-height-loose)`,color:`var(--wim-color-text-secondary)`},children:y.jsx(o,{k:`doc.menubar_title`})}),`
`,y.jsx(`p`,{children:y.jsx(o,{k:`doc.menubar_long_desc`})}),`
`,y.jsx(p.h2,{id:``,children:y.jsx(o,{k:`doc.design_intent_title`})}),`
`,y.jsx(`p`,{children:y.jsx(o,{k:`doc.menubar_design_intent`})}),`
`,y.jsx(p.h2,{id:`-1`,children:y.jsx(o,{k:`doc.choice_matrix_title`})}),`
`,y.jsx(`p`,{children:y.jsx(o,{k:`doc.menubar_choice_matrix_desc`})}),`
`,y.jsxs(`table`,{children:[y.jsx(`thead`,{children:y.jsxs(`tr`,{children:[y.jsx(`th`,{children:y.jsx(o,{k:`doc.component`})}),y.jsx(`th`,{children:y.jsx(o,{k:`doc.usage_scenario`})})]})}),y.jsxs(`tbody`,{children:[y.jsxs(`tr`,{children:[y.jsx(`td`,{children:y.jsx(`b`,{children:`Menubar`})}),y.jsx(`td`,{children:y.jsx(o,{k:`doc.menubar_choice_self_when`})})]}),y.jsxs(`tr`,{children:[y.jsx(`td`,{children:y.jsx(`b`,{children:`Dropdown`})}),y.jsx(`td`,{children:y.jsx(o,{k:`doc.menubar_choice_alt_when`})})]}),y.jsxs(`tr`,{children:[y.jsx(`td`,{children:y.jsx(`b`,{children:`Menu`})}),y.jsx(`td`,{children:y.jsx(o,{k:`doc.menubar_choice_menu_when`})})]})]})]}),`
`,y.jsx(t,{componentName:`Menubar`,section:`anatomy`}),`
`,y.jsx(p.h2,{id:`-2`,children:y.jsx(o,{k:`doc.a11y_spec_title`})}),`
`,y.jsx(`p`,{children:y.jsx(o,{k:`doc.menubar_a11y_desc`})}),`
`,y.jsx(p.h2,{id:`-3`,children:y.jsx(o,{k:`doc.real_world_scenarios_title`})}),`
`,y.jsxs(`table`,{children:[y.jsx(`thead`,{children:y.jsxs(`tr`,{children:[y.jsx(`th`,{children:y.jsx(o,{k:`doc.usage_scenario`})}),y.jsx(`th`,{children:y.jsx(o,{k:`doc.table_header_description`})})]})}),y.jsxs(`tbody`,{children:[y.jsxs(`tr`,{children:[y.jsx(`td`,{children:y.jsx(`strong`,{children:y.jsx(o,{k:`doc.menubar_scenario_1_title`})})}),y.jsx(`td`,{children:y.jsx(o,{k:`doc.menubar_scenario_1`})})]}),y.jsxs(`tr`,{children:[y.jsx(`td`,{children:y.jsx(`strong`,{children:y.jsx(o,{k:`doc.menubar_scenario_2_title`})})}),y.jsx(`td`,{children:y.jsx(o,{k:`doc.menubar_scenario_2`})})]})]})]}),`
`,y.jsx(p.h2,{id:`-4`,children:y.jsx(o,{k:`doc.best_practices_title`})}),`
`,y.jsxs(`ul`,{children:[y.jsx(`li`,{children:y.jsx(o,{k:`doc.menubar_best_practice_1`})}),y.jsx(`li`,{children:y.jsx(o,{k:`doc.menubar_best_practice_2`})}),y.jsx(`li`,{children:y.jsx(o,{k:`doc.menubar_best_practice_3`})})]}),`
`,y.jsx(d,{}),`
`,y.jsx(p.h2,{id:`-5`,children:y.jsx(o,{k:`doc.usage`})}),`
`,y.jsx(p.pre,{children:y.jsx(p.code,{className:`language-tsx`,children:`import { Menubar } from "wimui";

const Demo = () => (
  <Menubar aria-label="Application">
    <Menubar.Menu value="file">
      <Menubar.Trigger>File</Menubar.Trigger>
      <Menubar.Content>
        <Menubar.Item>New</Menubar.Item>
        <Menubar.Item>Open…</Menubar.Item>
      </Menubar.Content>
    </Menubar.Menu>
  </Menubar>
);
`})}),`
`,y.jsx(c,{of:g}),`
`,y.jsx(i,{of:g}),`
`,y.jsx(t,{componentName:`Menubar`,section:`props`}),`
`,y.jsx(t,{componentName:`Menubar`,section:`tokens`}),`
`,y.jsx(p.h2,{id:`-6`,children:y.jsx(o,{k:`doc.keyboard_nav_title`})}),`
`,y.jsx(`p`,{children:y.jsx(o,{k:`doc.menubar_keyboard_desc`})}),`
`,y.jsx(p.h2,{id:`-7`,children:y.jsx(o,{k:`doc.i18n_title`})}),`
`,y.jsx(`p`,{children:y.jsx(o,{k:`doc.menubar_i18n_desc`})}),`
`,y.jsx(t,{componentName:`Menubar`,section:`test`})]})}function v(n={}){let{wrapper:p}={...a(),...n.components};return p?y.jsx(p,{...n,children:y.jsx(_,{...n})}):_(n)}var y;function b(){return(b=n((()=>{y=p(),e(),h(),r(),l(),f()})))()}b();export{v as default};