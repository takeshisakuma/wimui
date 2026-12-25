"use client";
import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{On as t}from"./iframe-CvmJBRe3.js";import{L as n,R as r,h as i,m as a,n as o,u as s}from"./blocks-DFWf2lBb.js";import{n as c,t as l}from"./T-C7G-Yh5N.js";import{n as u,t as d}from"./Docgen-p3t3bncE.js";import{a as f,c as p,i as m,l as h,n as g,o as _,r as v,s as y,t as b}from"./List.stories-DeHjgImO.js";function x(e){let t={blockquote:`blockquote`,code:`code`,h2:`h2`,h3:`h3`,p:`p`,pre:`pre`,...r(),...e.components};return C.jsxs(C.Fragment,{children:[C.jsx(s,{of:v}),`
`,C.jsx(a,{}),`
`,C.jsx(`p`,{style:{margin:`0 0 16px 0`,fontSize:`var(--wim-font-size-lg)`,lineHeight:`var(--wim-line-height-loose)`,color:`var(--wim-color-text-secondary)`},children:C.jsx(l,{k:`doc.list_long_desc`})}),`
`,C.jsx(`h2`,{children:C.jsx(l,{k:`doc.variants`})}),`
`,C.jsx(`h3`,{children:C.jsx(l,{k:`doc.list_unordered`})}),`
`,C.jsx(o,{of:y}),`
`,C.jsx(`h3`,{children:C.jsx(l,{k:`doc.list_bordered`})}),`
`,C.jsx(`p`,{children:C.jsx(l,{k:`doc.list_bordered_desc`})}),`
`,C.jsx(o,{of:b}),`
`,C.jsx(`h3`,{children:C.jsx(l,{k:`doc.list_ordered`})}),`
`,C.jsx(o,{of:f}),`
`,C.jsx(`h3`,{children:C.jsx(l,{k:`doc.size`})}),`
`,C.jsx(`p`,{children:C.jsx(l,{k:`doc.list_sizes_desc`})}),`
`,C.jsx(o,{of:_}),`
`,C.jsx(o,{of:g}),`
`,C.jsx(`h3`,{children:C.jsx(l,{k:`doc.list_spacing`})}),`
`,C.jsx(`p`,{children:C.jsx(l,{k:`doc.list_spacing_desc`})}),`
`,C.jsx(o,{of:m}),`
`,C.jsx(`h3`,{children:C.jsx(l,{k:`doc.list_with_icons`})}),`
`,C.jsx(`p`,{children:C.jsx(l,{k:`doc.list_with_icons_desc`})}),`
`,C.jsx(o,{of:p}),`
`,C.jsx(t.h2,{id:``,children:C.jsx(l,{k:`doc.design_intent_title`})}),`
`,C.jsx(`p`,{children:C.jsx(l,{k:`doc.list_design_intent`})}),`
`,C.jsx(t.h2,{id:`-1`,children:C.jsx(l,{k:`doc.choice_matrix_title`})}),`
`,C.jsxs(`table`,{children:[C.jsx(`thead`,{children:C.jsxs(`tr`,{children:[C.jsx(`th`,{children:C.jsx(l,{k:`doc.component`})}),C.jsx(`th`,{children:C.jsx(l,{k:`doc.usage_scenario`})})]})}),C.jsxs(`tbody`,{children:[C.jsxs(`tr`,{children:[C.jsx(`td`,{children:C.jsx(`b`,{children:`List`})}),C.jsx(`td`,{children:C.jsx(l,{k:`doc.list_choice_self_when`})})]}),C.jsxs(`tr`,{children:[C.jsx(`td`,{children:C.jsx(`b`,{children:`Table`})}),C.jsx(`td`,{children:C.jsx(l,{k:`doc.list_choice_alt_when`})})]})]})]}),`
`,C.jsx(d,{componentName:`List`,section:`anatomy`}),`
`,C.jsx(t.h2,{id:`-2`,children:C.jsx(l,{k:`doc.a11y_spec_title`})}),`
`,C.jsx(`p`,{children:C.jsx(l,{k:`doc.list_a11y_desc`})}),`
`,C.jsx(t.h2,{id:`-3`,children:C.jsx(l,{k:`doc.real_world_scenarios_title`})}),`
`,C.jsxs(`table`,{children:[C.jsx(`thead`,{children:C.jsxs(`tr`,{children:[C.jsx(`th`,{children:C.jsx(l,{k:`doc.usage_scenario`})}),C.jsx(`th`,{children:C.jsx(l,{k:`doc.table_header_description`})})]})}),C.jsxs(`tbody`,{children:[C.jsxs(`tr`,{children:[C.jsx(`td`,{children:C.jsx(`strong`,{children:C.jsx(l,{k:`doc.scenario_article_title`})})}),C.jsx(`td`,{children:C.jsx(l,{k:`doc.list_scenario_1`})})]}),C.jsxs(`tr`,{children:[C.jsx(`td`,{children:C.jsx(`strong`,{children:C.jsx(l,{k:`doc.scenario_dashboard_title`})})}),C.jsx(`td`,{children:C.jsx(l,{k:`doc.list_scenario_2`})})]})]})]}),`
`,C.jsx(t.h2,{id:`-4`,children:C.jsx(l,{k:`doc.best_practices_title`})}),`
`,C.jsxs(`ul`,{children:[C.jsx(`li`,{children:C.jsx(l,{k:`doc.list_best_practice_1`})}),C.jsx(`li`,{children:C.jsx(l,{k:`doc.list_best_practice_2`})})]}),`
`,C.jsx(d,{componentName:`List`,section:`tokens`}),`
`,C.jsx(t.h2,{id:`-5`,children:C.jsx(l,{k:`doc.keyboard_nav_title`})}),`
`,C.jsx(`p`,{children:C.jsx(l,{k:`doc.list_keyboard_desc`})}),`
`,C.jsx(d,{componentName:`List`,section:`i18n`}),`
`,C.jsx(d,{componentName:`List`,section:`test`}),`
`,C.jsx(t.h2,{id:`-6`,children:C.jsx(l,{k:`doc.polymorphism_title`})}),`
`,C.jsx(`p`,{children:C.jsx(l,{k:`doc.polymorphism_desc`})}),`
`,C.jsxs(t.blockquote,{children:[`
`,C.jsx(t.p,{children:`[!NOTE]`}),`
`,C.jsx(l,{k:`doc.polymorphism_note`}),`
`]}),`
`,C.jsx(t.pre,{children:C.jsx(t.code,{className:`language-tsx`,children:`import { NavLink } from "react-router-dom";
import { List, ListItem } from "wimui";

<List>
  <ListItem asChild iconName="HomeIcon">
    <NavLink to="/home">Home</NavLink>
  </ListItem>
  <ListItem asChild iconName="SettingsIcon">
    <NavLink to="/settings">Settings</NavLink>
  </ListItem>
</List>
`})}),`
`,C.jsx(d,{componentName:`List`,section:`props`}),`
`,C.jsx(t.h3,{id:`-7`,children:C.jsx(l,{k:`doc.list_item_props`})}),`
`,C.jsx(d,{componentName:`List.Item`,section:`props`})]})}function S(e={}){let{wrapper:t}={...r(),...e.components};return t?C.jsx(t,{...e,children:C.jsx(x,{...e})}):x(e)}var C;function w(){return(w=e((()=>{C=t(),n(),i(),h(),c(),u()})))()}w();export{S as default};