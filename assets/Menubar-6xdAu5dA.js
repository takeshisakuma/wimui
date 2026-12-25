"use client";
import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{On as t}from"./iframe-CvmJBRe3.js";import{L as n,R as r,d as i,h as a,i as o,m as s,n as c,u as l}from"./blocks-DFWf2lBb.js";import{n as u,t as d}from"./T-C7G-Yh5N.js";import{n as f,t as p}from"./Docgen-p3t3bncE.js";import{n as m,r as h,t as g}from"./Menubar.stories-DKU6OYaL.js";function _(e){let t={code:`code`,h2:`h2`,pre:`pre`,...r(),...e.components};return y.jsxs(y.Fragment,{children:[y.jsx(l,{of:m}),`
`,y.jsx(s,{}),`
`,y.jsx(`p`,{style:{margin:`0 0 16px 0`,fontSize:`var(--wim-font-size-lg)`,lineHeight:`var(--wim-line-height-loose)`,color:`var(--wim-color-text-secondary)`},children:y.jsx(d,{k:`doc.menubar_title`})}),`
`,y.jsx(`p`,{children:y.jsx(d,{k:`doc.menubar_long_desc`})}),`
`,y.jsx(t.h2,{id:``,children:y.jsx(d,{k:`doc.design_intent_title`})}),`
`,y.jsx(`p`,{children:y.jsx(d,{k:`doc.menubar_design_intent`})}),`
`,y.jsx(t.h2,{id:`-1`,children:y.jsx(d,{k:`doc.choice_matrix_title`})}),`
`,y.jsx(`p`,{children:y.jsx(d,{k:`doc.menubar_choice_matrix_desc`})}),`
`,y.jsxs(`table`,{children:[y.jsx(`thead`,{children:y.jsxs(`tr`,{children:[y.jsx(`th`,{children:y.jsx(d,{k:`doc.component`})}),y.jsx(`th`,{children:y.jsx(d,{k:`doc.usage_scenario`})})]})}),y.jsxs(`tbody`,{children:[y.jsxs(`tr`,{children:[y.jsx(`td`,{children:y.jsx(`b`,{children:`Menubar`})}),y.jsx(`td`,{children:y.jsx(d,{k:`doc.menubar_choice_self_when`})})]}),y.jsxs(`tr`,{children:[y.jsx(`td`,{children:y.jsx(`b`,{children:`Dropdown`})}),y.jsx(`td`,{children:y.jsx(d,{k:`doc.menubar_choice_alt_when`})})]}),y.jsxs(`tr`,{children:[y.jsx(`td`,{children:y.jsx(`b`,{children:`Menu (horizontal)`})}),y.jsx(`td`,{children:y.jsx(d,{k:`doc.menubar_choice_menu_when`})})]})]})]}),`
`,y.jsx(p,{componentName:`Menubar`,section:`anatomy`}),`
`,y.jsx(t.h2,{id:`-2`,children:y.jsx(d,{k:`doc.a11y_spec_title`})}),`
`,y.jsx(`p`,{children:y.jsx(d,{k:`doc.menubar_a11y_desc`})}),`
`,y.jsx(t.h2,{id:`-3`,children:y.jsx(d,{k:`doc.real_world_scenarios_title`})}),`
`,y.jsxs(`table`,{children:[y.jsx(`thead`,{children:y.jsxs(`tr`,{children:[y.jsx(`th`,{children:y.jsx(d,{k:`doc.usage_scenario`})}),y.jsx(`th`,{children:y.jsx(d,{k:`doc.table_header_description`})})]})}),y.jsxs(`tbody`,{children:[y.jsxs(`tr`,{children:[y.jsx(`td`,{children:y.jsx(`strong`,{children:y.jsx(d,{k:`doc.menubar_scenario_1_title`})})}),y.jsx(`td`,{children:y.jsx(d,{k:`doc.menubar_scenario_1`})})]}),y.jsxs(`tr`,{children:[y.jsx(`td`,{children:y.jsx(`strong`,{children:y.jsx(d,{k:`doc.menubar_scenario_2_title`})})}),y.jsx(`td`,{children:y.jsx(d,{k:`doc.menubar_scenario_2`})})]})]})]}),`
`,y.jsx(t.h2,{id:`-4`,children:y.jsx(d,{k:`doc.best_practices_title`})}),`
`,y.jsxs(`ul`,{children:[y.jsx(`li`,{children:y.jsx(d,{k:`doc.menubar_best_practice_1`})}),y.jsx(`li`,{children:y.jsx(d,{k:`doc.menubar_best_practice_2`})}),y.jsx(`li`,{children:y.jsx(d,{k:`doc.menubar_best_practice_3`})})]}),`
`,y.jsx(i,{}),`
`,y.jsx(t.h2,{id:`-5`,children:y.jsx(d,{k:`doc.usage`})}),`
`,y.jsx(t.pre,{children:y.jsx(t.code,{className:`language-tsx`,children:`import { Menubar } from "wimui";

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
`,y.jsx(o,{of:g}),`
`,y.jsx(p,{componentName:`Menubar`,section:`props`}),`
`,y.jsx(p,{componentName:`Menubar`,section:`tokens`}),`
`,y.jsx(t.h2,{id:`-6`,children:y.jsx(d,{k:`doc.keyboard_nav_title`})}),`
`,y.jsx(`p`,{children:y.jsx(d,{k:`doc.menubar_keyboard_desc`})}),`
`,y.jsx(t.h2,{id:`-7`,children:y.jsx(d,{k:`doc.i18n_title`})}),`
`,y.jsx(`p`,{children:y.jsx(d,{k:`doc.menubar_i18n_desc`})}),`
`,y.jsx(p,{componentName:`Menubar`,section:`test`})]})}function v(e={}){let{wrapper:t}={...r(),...e.components};return t?y.jsx(t,{...e,children:y.jsx(_,{...e})}):_(e)}var y;function b(){return(b=e((()=>{y=t(),n(),a(),h(),u(),f()})))()}b();export{v as default};