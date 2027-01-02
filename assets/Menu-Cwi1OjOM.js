"use client";
import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{An as f}from"./iframe-D8bTw1uu.js";import{L as e,R as _,d,h,m,n as v,u}from"./blocks-DauLqfvo.js";import{n as l,t as c}from"./T-BXLsDS-i.js";import{n as g,t}from"./Docgen-BTjC-PyZ.js";import{a,i,n as p,o,r,s,t as y}from"./Menu.stories-BTK8ZjwL.js";function b(n){let f={code:`code`,h2:`h2`,h3:`h3`,pre:`pre`,..._(),...n.components};return S.jsxs(S.Fragment,{children:[S.jsx(u,{of:r}),`
`,S.jsx(m,{}),`
`,S.jsx(`p`,{children:S.jsx(c,{k:`doc.menu_long_desc`})}),`
`,S.jsx(f.h2,{id:``,children:S.jsx(c,{k:`doc.design_intent_title`})}),`
`,S.jsx(`p`,{children:S.jsx(c,{k:`doc.menu_design_intent`})}),`
`,S.jsx(f.h2,{id:`-1`,children:S.jsx(c,{k:`doc.choice_matrix_title`})}),`
`,S.jsxs(`table`,{children:[S.jsx(`thead`,{children:S.jsxs(`tr`,{children:[S.jsx(`th`,{children:S.jsx(c,{k:`doc.component`})}),S.jsx(`th`,{children:S.jsx(c,{k:`doc.usage_scenario`})})]})}),S.jsxs(`tbody`,{children:[S.jsxs(`tr`,{children:[S.jsx(`td`,{children:S.jsx(`b`,{children:`Menu`})}),S.jsx(`td`,{children:S.jsx(c,{k:`doc.menu_choice_self_when`})})]}),S.jsxs(`tr`,{children:[S.jsx(`td`,{children:S.jsx(`b`,{children:`Dropdown`})}),S.jsx(`td`,{children:S.jsx(c,{k:`doc.menu_choice_alt_when`})})]})]})]}),`
`,S.jsx(t,{componentName:`Menu`,section:`anatomy`}),`
`,S.jsx(f.h2,{id:`-2`,children:S.jsx(c,{k:`doc.a11y_spec_title`})}),`
`,S.jsx(`p`,{children:S.jsx(c,{k:`doc.menu_a11y_desc`})}),`
`,S.jsx(f.h2,{id:`-3`,children:S.jsx(c,{k:`doc.real_world_scenarios_title`})}),`
`,S.jsxs(`table`,{children:[S.jsx(`thead`,{children:S.jsxs(`tr`,{children:[S.jsx(`th`,{children:S.jsx(c,{k:`doc.usage_scenario`})}),S.jsx(`th`,{children:S.jsx(c,{k:`doc.table_header_description`})})]})}),S.jsxs(`tbody`,{children:[S.jsxs(`tr`,{children:[S.jsx(`td`,{children:S.jsx(`strong`,{children:S.jsx(c,{k:`doc.scenario_nav_title`})})}),S.jsx(`td`,{children:S.jsx(c,{k:`doc.menu_scenario_1`})})]}),S.jsxs(`tr`,{children:[S.jsx(`td`,{children:S.jsx(`strong`,{children:S.jsx(c,{k:`doc.scenario_admin_title`})})}),S.jsx(`td`,{children:S.jsx(c,{k:`doc.menu_scenario_2`})})]})]})]}),`
`,S.jsx(f.h2,{id:`-4`,children:S.jsx(c,{k:`doc.best_practices_title`})}),`
`,S.jsxs(`ul`,{children:[S.jsx(`li`,{children:S.jsx(c,{k:`doc.menu_best_practice_1`})}),S.jsx(`li`,{children:S.jsx(c,{k:`doc.menu_best_practice_2`})})]}),`
`,S.jsx(f.h2,{id:`-5`,children:S.jsx(c,{k:`doc.usage`})}),`
`,S.jsx(f.pre,{children:S.jsx(f.code,{className:`language-tsx`,children:`import { Icon, Menu, MenuItem, SubMenu, MenuItemGroup, MenuDivider } from "wimui";

<Menu>
  <MenuItem icon={<Icon name="CheckIcon" />}>Home</MenuItem>
  <MenuItem>About</MenuItem>
  <SubMenu itemKey="services" title="Services">
    <MenuItem>Service 1</MenuItem>
    <MenuItem>Service 2</MenuItem>
  </SubMenu>
</Menu>;
`})}),`
`,S.jsx(d,{}),`
`,S.jsx(t,{componentName:`Menu`,section:`props`}),`
`,S.jsx(f.h2,{id:`-6`,children:S.jsx(c,{k:`doc.examples`})}),`
`,S.jsx(f.h3,{id:`-7`,children:S.jsx(c,{k:`doc.with_icons`})}),`
`,S.jsx(`p`,{children:S.jsx(c,{k:`doc.menu_stories_icons_desc`})}),`
`,S.jsx(v,{of:a}),`
`,S.jsx(f.h3,{id:`-8`,children:S.jsx(c,{k:`doc.with_submenu`})}),`
`,S.jsx(`p`,{children:S.jsx(c,{k:`doc.menu_stories_submenu_desc`})}),`
`,S.jsx(v,{of:o}),`
`,S.jsx(f.h3,{id:`-9`,children:S.jsx(c,{k:`doc.with_groups`})}),`
`,S.jsx(`p`,{children:S.jsx(c,{k:`doc.menu_stories_groups_desc`})}),`
`,S.jsx(v,{of:i}),`
`,S.jsx(f.h3,{id:`-10`,children:S.jsx(c,{k:`doc.horizontal`})}),`
`,S.jsx(`p`,{children:S.jsx(c,{k:`doc.menu_stories_horizontal_desc`})}),`
`,S.jsx(v,{of:y}),`
`,S.jsx(f.h3,{id:`-11`,children:S.jsx(c,{k:`doc.inline`})}),`
`,S.jsx(`p`,{children:S.jsx(c,{k:`doc.menu_stories_inline_desc`})}),`
`,S.jsx(v,{of:p}),`
`,S.jsx(f.h2,{id:`-12`,children:S.jsx(c,{k:`doc.accessibility`})}),`
`,S.jsxs(`ul`,{children:[S.jsx(`li`,{children:S.jsx(c,{k:`doc.menu_a11y_1`})}),S.jsx(`li`,{children:S.jsx(c,{k:`doc.menu_a11y_2`})}),S.jsx(`li`,{children:S.jsx(c,{k:`doc.menu_a11y_3`})}),S.jsx(`li`,{children:S.jsx(c,{k:`doc.menu_a11y_4`})})]}),`
`,S.jsx(t,{componentName:`Menu`,section:`tokens`}),`
`,S.jsx(f.h2,{id:`-13`,children:S.jsx(c,{k:`doc.keyboard_nav_title`})}),`
`,S.jsx(`p`,{children:S.jsx(c,{k:`doc.menu_keyboard_desc`})}),`
`,S.jsx(t,{componentName:`Menu`,section:`i18n`}),`
`,S.jsx(t,{componentName:`Menu`,section:`test`})]})}function x(n={}){let{wrapper:f}={..._(),...n.components};return f?S.jsx(f,{...n,children:S.jsx(b,{...n})}):b(n)}var S;function C(){return(C=n((()=>{S=f(),e(),h(),s(),l(),g()})))()}C();export{x as default};