"use client";
import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{An as d}from"./iframe-D8bTw1uu.js";import{L as e,R as v,h,m,n as _,u}from"./blocks-DauLqfvo.js";import{n as p,t as f}from"./T-BXLsDS-i.js";import{n as y,t}from"./Docgen-BTjC-PyZ.js";import{a,c,i,l,n as g,o,r,s,t as b}from"./List.stories-CCYsfzYB.js";function x(n){let d={blockquote:`blockquote`,code:`code`,h2:`h2`,h3:`h3`,p:`p`,pre:`pre`,...v(),...n.components};return C.jsxs(C.Fragment,{children:[C.jsx(u,{of:r}),`
`,C.jsx(m,{}),`
`,C.jsx(`p`,{style:{margin:`0 0 16px 0`,fontSize:`var(--wim-font-size-lg)`,lineHeight:`var(--wim-line-height-loose)`,color:`var(--wim-color-text-secondary)`},children:C.jsx(f,{k:`doc.list_long_desc`})}),`
`,C.jsx(`h2`,{children:C.jsx(f,{k:`doc.variants`})}),`
`,C.jsx(`h3`,{children:C.jsx(f,{k:`doc.list_unordered`})}),`
`,C.jsx(_,{of:s}),`
`,C.jsx(`h3`,{children:C.jsx(f,{k:`doc.list_bordered`})}),`
`,C.jsx(`p`,{children:C.jsx(f,{k:`doc.list_bordered_desc`})}),`
`,C.jsx(_,{of:b}),`
`,C.jsx(`h3`,{children:C.jsx(f,{k:`doc.list_ordered`})}),`
`,C.jsx(_,{of:a}),`
`,C.jsx(`h3`,{children:C.jsx(f,{k:`doc.size`})}),`
`,C.jsx(`p`,{children:C.jsx(f,{k:`doc.list_sizes_desc`})}),`
`,C.jsx(_,{of:o}),`
`,C.jsx(_,{of:g}),`
`,C.jsx(`h3`,{children:C.jsx(f,{k:`doc.list_spacing`})}),`
`,C.jsx(`p`,{children:C.jsx(f,{k:`doc.list_spacing_desc`})}),`
`,C.jsx(_,{of:i}),`
`,C.jsx(`h3`,{children:C.jsx(f,{k:`doc.list_with_icons`})}),`
`,C.jsx(`p`,{children:C.jsx(f,{k:`doc.list_with_icons_desc`})}),`
`,C.jsx(_,{of:c}),`
`,C.jsx(d.h2,{id:``,children:C.jsx(f,{k:`doc.design_intent_title`})}),`
`,C.jsx(`p`,{children:C.jsx(f,{k:`doc.list_design_intent`})}),`
`,C.jsx(d.h2,{id:`-1`,children:C.jsx(f,{k:`doc.choice_matrix_title`})}),`
`,C.jsxs(`table`,{children:[C.jsx(`thead`,{children:C.jsxs(`tr`,{children:[C.jsx(`th`,{children:C.jsx(f,{k:`doc.component`})}),C.jsx(`th`,{children:C.jsx(f,{k:`doc.usage_scenario`})})]})}),C.jsxs(`tbody`,{children:[C.jsxs(`tr`,{children:[C.jsx(`td`,{children:C.jsx(`b`,{children:`List`})}),C.jsx(`td`,{children:C.jsx(f,{k:`doc.list_choice_self_when`})})]}),C.jsxs(`tr`,{children:[C.jsx(`td`,{children:C.jsx(`b`,{children:`Table`})}),C.jsx(`td`,{children:C.jsx(f,{k:`doc.list_choice_alt_when`})})]})]})]}),`
`,C.jsx(t,{componentName:`List`,section:`anatomy`}),`
`,C.jsx(d.h2,{id:`-2`,children:C.jsx(f,{k:`doc.a11y_spec_title`})}),`
`,C.jsx(`p`,{children:C.jsx(f,{k:`doc.list_a11y_desc`})}),`
`,C.jsx(d.h2,{id:`-3`,children:C.jsx(f,{k:`doc.real_world_scenarios_title`})}),`
`,C.jsxs(`table`,{children:[C.jsx(`thead`,{children:C.jsxs(`tr`,{children:[C.jsx(`th`,{children:C.jsx(f,{k:`doc.usage_scenario`})}),C.jsx(`th`,{children:C.jsx(f,{k:`doc.table_header_description`})})]})}),C.jsxs(`tbody`,{children:[C.jsxs(`tr`,{children:[C.jsx(`td`,{children:C.jsx(`strong`,{children:C.jsx(f,{k:`doc.scenario_article_title`})})}),C.jsx(`td`,{children:C.jsx(f,{k:`doc.list_scenario_1`})})]}),C.jsxs(`tr`,{children:[C.jsx(`td`,{children:C.jsx(`strong`,{children:C.jsx(f,{k:`doc.scenario_dashboard_title`})})}),C.jsx(`td`,{children:C.jsx(f,{k:`doc.list_scenario_2`})})]})]})]}),`
`,C.jsx(d.h2,{id:`-4`,children:C.jsx(f,{k:`doc.best_practices_title`})}),`
`,C.jsxs(`ul`,{children:[C.jsx(`li`,{children:C.jsx(f,{k:`doc.list_best_practice_1`})}),C.jsx(`li`,{children:C.jsx(f,{k:`doc.list_best_practice_2`})})]}),`
`,C.jsx(t,{componentName:`List`,section:`tokens`}),`
`,C.jsx(d.h2,{id:`-5`,children:C.jsx(f,{k:`doc.keyboard_nav_title`})}),`
`,C.jsx(`p`,{children:C.jsx(f,{k:`doc.list_keyboard_desc`})}),`
`,C.jsx(t,{componentName:`List`,section:`i18n`}),`
`,C.jsx(t,{componentName:`List`,section:`test`}),`
`,C.jsx(d.h2,{id:`-6`,children:C.jsx(f,{k:`doc.polymorphism_title`})}),`
`,C.jsx(`p`,{children:C.jsx(f,{k:`doc.polymorphism_desc`})}),`
`,C.jsxs(d.blockquote,{children:[`
`,C.jsx(d.p,{children:`[!NOTE]`}),`
`,C.jsx(f,{k:`doc.polymorphism_note`}),`
`]}),`
`,C.jsx(d.pre,{children:C.jsx(d.code,{className:`language-tsx`,children:`import { NavLink } from "react-router-dom";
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
`,C.jsx(t,{componentName:`List`,section:`props`}),`
`,C.jsx(d.h3,{id:`-7`,children:C.jsx(f,{k:`doc.list_item_props`})}),`
`,C.jsx(t,{componentName:`List.Item`,section:`props`,heading:!1})]})}function S(n={}){let{wrapper:d}={...v(),...n.components};return d?C.jsx(d,{...n,children:C.jsx(x,{...n})}):x(n)}var C;function w(){return(w=n((()=>{C=d(),e(),h(),l(),p(),y()})))()}w();export{S as default};