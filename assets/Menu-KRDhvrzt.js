"use client";
import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{On as t}from"./iframe-CvmJBRe3.js";import{L as n,R as r,d as i,h as a,m as o,n as s,u as c}from"./blocks-DFWf2lBb.js";import{n as l,t as u}from"./T-C7G-Yh5N.js";import{n as d,t as f}from"./Docgen-p3t3bncE.js";import{a as p,i as m,n as h,o as g,r as _,s as v,t as y}from"./Menu.stories-BrW5Tqt5.js";function b(e){let t={code:`code`,h2:`h2`,h3:`h3`,pre:`pre`,...r(),...e.components};return S.jsxs(S.Fragment,{children:[S.jsx(c,{of:_}),`
`,S.jsx(o,{}),`
`,S.jsx(`p`,{children:S.jsx(u,{k:`doc.menu_long_desc`})}),`
`,S.jsx(t.h2,{id:``,children:S.jsx(u,{k:`doc.design_intent_title`})}),`
`,S.jsx(`p`,{children:S.jsx(u,{k:`doc.menu_design_intent`})}),`
`,S.jsx(t.h2,{id:`-1`,children:S.jsx(u,{k:`doc.choice_matrix_title`})}),`
`,S.jsxs(`table`,{children:[S.jsx(`thead`,{children:S.jsxs(`tr`,{children:[S.jsx(`th`,{children:S.jsx(u,{k:`doc.component`})}),S.jsx(`th`,{children:S.jsx(u,{k:`doc.usage_scenario`})})]})}),S.jsxs(`tbody`,{children:[S.jsxs(`tr`,{children:[S.jsx(`td`,{children:S.jsx(`b`,{children:`Menu`})}),S.jsx(`td`,{children:S.jsx(u,{k:`doc.menu_choice_self_when`})})]}),S.jsxs(`tr`,{children:[S.jsx(`td`,{children:S.jsx(`b`,{children:`Dropdown`})}),S.jsx(`td`,{children:S.jsx(u,{k:`doc.menu_choice_alt_when`})})]})]})]}),`
`,S.jsx(f,{componentName:`Menu`,section:`anatomy`}),`
`,S.jsx(t.h2,{id:`-2`,children:S.jsx(u,{k:`doc.a11y_spec_title`})}),`
`,S.jsx(`p`,{children:S.jsx(u,{k:`doc.menu_a11y_desc`})}),`
`,S.jsx(t.h2,{id:`-3`,children:S.jsx(u,{k:`doc.real_world_scenarios_title`})}),`
`,S.jsxs(`table`,{children:[S.jsx(`thead`,{children:S.jsxs(`tr`,{children:[S.jsx(`th`,{children:S.jsx(u,{k:`doc.usage_scenario`})}),S.jsx(`th`,{children:S.jsx(u,{k:`doc.table_header_description`})})]})}),S.jsxs(`tbody`,{children:[S.jsxs(`tr`,{children:[S.jsx(`td`,{children:S.jsx(`strong`,{children:S.jsx(u,{k:`doc.scenario_nav_title`})})}),S.jsx(`td`,{children:S.jsx(u,{k:`doc.menu_scenario_1`})})]}),S.jsxs(`tr`,{children:[S.jsx(`td`,{children:S.jsx(`strong`,{children:S.jsx(u,{k:`doc.scenario_admin_title`})})}),S.jsx(`td`,{children:S.jsx(u,{k:`doc.menu_scenario_2`})})]})]})]}),`
`,S.jsx(t.h2,{id:`-4`,children:S.jsx(u,{k:`doc.best_practices_title`})}),`
`,S.jsxs(`ul`,{children:[S.jsx(`li`,{children:S.jsx(u,{k:`doc.menu_best_practice_1`})}),S.jsx(`li`,{children:S.jsx(u,{k:`doc.menu_best_practice_2`})})]}),`
`,S.jsx(t.h2,{id:`-5`,children:S.jsx(u,{k:`doc.usage`})}),`
`,S.jsx(t.pre,{children:S.jsx(t.code,{className:`language-tsx`,children:`import { Icon, Menu, MenuItem, SubMenu, MenuItemGroup, MenuDivider } from "wimui";

<Menu>
  <MenuItem icon={<Icon name="CheckIcon" />}>Home</MenuItem>
  <MenuItem>About</MenuItem>
  <SubMenu itemKey="services" title="Services">
    <MenuItem>Service 1</MenuItem>
    <MenuItem>Service 2</MenuItem>
  </SubMenu>
</Menu>;
`})}),`
`,S.jsx(i,{}),`
`,S.jsx(f,{componentName:`Menu`,section:`props`}),`
`,S.jsx(t.h2,{id:`-6`,children:S.jsx(u,{k:`doc.examples`})}),`
`,S.jsx(t.h3,{id:`-7`,children:S.jsx(u,{k:`doc.with_icons`})}),`
`,S.jsx(`p`,{children:S.jsx(u,{k:`doc.menu_stories_icons_desc`})}),`
`,S.jsx(s,{of:p}),`
`,S.jsx(t.h3,{id:`-8`,children:S.jsx(u,{k:`doc.with_submenu`})}),`
`,S.jsx(`p`,{children:S.jsx(u,{k:`doc.menu_stories_submenu_desc`})}),`
`,S.jsx(s,{of:g}),`
`,S.jsx(t.h3,{id:`-9`,children:S.jsx(u,{k:`doc.with_groups`})}),`
`,S.jsx(`p`,{children:S.jsx(u,{k:`doc.menu_stories_groups_desc`})}),`
`,S.jsx(s,{of:m}),`
`,S.jsx(t.h3,{id:`-10`,children:S.jsx(u,{k:`doc.horizontal`})}),`
`,S.jsx(`p`,{children:S.jsx(u,{k:`doc.menu_stories_horizontal_desc`})}),`
`,S.jsx(s,{of:y}),`
`,S.jsx(t.h3,{id:`-11`,children:S.jsx(u,{k:`doc.inline`})}),`
`,S.jsx(`p`,{children:S.jsx(u,{k:`doc.menu_stories_inline_desc`})}),`
`,S.jsx(s,{of:h}),`
`,S.jsx(t.h2,{id:`-12`,children:S.jsx(u,{k:`doc.accessibility`})}),`
`,S.jsxs(`ul`,{children:[S.jsx(`li`,{children:S.jsx(u,{k:`doc.menu_a11y_1`})}),S.jsx(`li`,{children:S.jsx(u,{k:`doc.menu_a11y_2`})}),S.jsx(`li`,{children:S.jsx(u,{k:`doc.menu_a11y_3`})}),S.jsx(`li`,{children:S.jsx(u,{k:`doc.menu_a11y_4`})})]}),`
`,S.jsx(f,{componentName:`Menu`,section:`tokens`}),`
`,S.jsx(t.h2,{id:`-13`,children:S.jsx(u,{k:`doc.keyboard_nav_title`})}),`
`,S.jsx(`p`,{children:S.jsx(u,{k:`doc.menu_keyboard_desc`})}),`
`,S.jsx(f,{componentName:`Menu`,section:`i18n`}),`
`,S.jsx(f,{componentName:`Menu`,section:`test`})]})}function x(e={}){let{wrapper:t}={...r(),...e.components};return t?S.jsx(t,{...e,children:S.jsx(b,{...e})}):b(e)}var S;function C(){return(C=e((()=>{S=t(),n(),a(),v(),l(),d()})))()}C();export{x as default};