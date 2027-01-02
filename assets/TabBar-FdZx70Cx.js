"use client";
import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{An as d}from"./iframe-D8bTw1uu.js";import{L as e,R as a,h,m,n as o,u}from"./blocks-DauLqfvo.js";import{n as c,t as l}from"./T-BXLsDS-i.js";import{n as s,t}from"./Docgen-BTjC-PyZ.js";import{i,n as p,r,t as f}from"./TabBar.stories-DkvBs1eY.js";function g(n){let d={blockquote:`blockquote`,code:`code`,h2:`h2`,pre:`pre`,...a(),...n.components};return v.jsxs(v.Fragment,{children:[v.jsx(u,{of:p}),`
`,v.jsx(m,{}),`
`,v.jsx(`p`,{children:v.jsx(l,{k:`doc.tabbar_long_desc_p1`})}),`
`,v.jsxs(d.blockquote,{children:[`
`,v.jsx(l,{k:`doc.tabbar_mobile_only`}),`
`]}),`
`,v.jsx(d.h2,{id:``,children:v.jsx(l,{k:`doc.design_intent_title`})}),`
`,v.jsx(`p`,{children:v.jsx(l,{k:`doc.tabbar_design_intent`})}),`
`,v.jsx(d.h2,{id:`-1`,children:v.jsx(l,{k:`doc.choice_matrix_title`})}),`
`,v.jsxs(`table`,{children:[v.jsx(`thead`,{children:v.jsxs(`tr`,{children:[v.jsx(`th`,{children:v.jsx(l,{k:`doc.component`})}),v.jsx(`th`,{children:v.jsx(l,{k:`doc.usage_scenario`})})]})}),v.jsxs(`tbody`,{children:[v.jsxs(`tr`,{children:[v.jsx(`td`,{children:v.jsx(`b`,{children:`TabBar`})}),v.jsx(`td`,{children:v.jsx(l,{k:`doc.tabbar_choice_self_when`})})]}),v.jsxs(`tr`,{children:[v.jsx(`td`,{children:v.jsx(`b`,{children:`Tabs`})}),v.jsx(`td`,{children:v.jsx(l,{k:`doc.tabbar_choice_alt_when`})})]})]})]}),`
`,v.jsx(t,{componentName:`TabBar`,section:`anatomy`}),`
`,v.jsx(d.h2,{id:`-2`,children:v.jsx(l,{k:`doc.a11y_spec_title`})}),`
`,v.jsx(`p`,{children:v.jsx(l,{k:`doc.tabbar_a11y_desc`})}),`
`,v.jsx(d.h2,{id:`-3`,children:v.jsx(l,{k:`doc.real_world_scenarios_title`})}),`
`,v.jsxs(`table`,{children:[v.jsx(`thead`,{children:v.jsxs(`tr`,{children:[v.jsx(`th`,{children:v.jsx(l,{k:`doc.usage_scenario`})}),v.jsx(`th`,{children:v.jsx(l,{k:`doc.table_header_description`})})]})}),v.jsxs(`tbody`,{children:[v.jsxs(`tr`,{children:[v.jsx(`td`,{children:v.jsx(`strong`,{children:v.jsx(l,{k:`doc.scenario_nav_title`})})}),v.jsx(`td`,{children:v.jsx(l,{k:`doc.tabbar_scenario_1`})})]}),v.jsxs(`tr`,{children:[v.jsx(`td`,{children:v.jsx(`strong`,{children:v.jsx(l,{k:`doc.scenario_admin_title`})})}),v.jsx(`td`,{children:v.jsx(l,{k:`doc.tabbar_scenario_2`})})]})]})]}),`
`,v.jsx(d.h2,{id:`-4`,children:v.jsx(l,{k:`doc.best_practices_title`})}),`
`,v.jsxs(`ul`,{children:[v.jsx(`li`,{children:v.jsx(l,{k:`doc.tabbar_best_practice_1`})}),v.jsx(`li`,{children:v.jsx(l,{k:`doc.tabbar_best_practice_2`})})]}),`
`,v.jsx(d.h2,{id:`-5`,children:v.jsx(l,{k:`doc.usage`})}),`
`,v.jsx(d.pre,{children:v.jsx(d.code,{className:`language-jsx`,children:`import { TabBar } from "wimui";
`})}),`
`,v.jsx(d.h2,{id:`-6`,children:v.jsx(l,{k:`doc.basic_usage`})}),`
`,v.jsx(`p`,{children:v.jsx(l,{k:`doc.tabbar_basic_usage_desc`})}),`
`,v.jsx(d.pre,{children:v.jsx(d.code,{className:`language-jsx`,children:`const [active, setActive] = useState("home");

<TabBar>
  <TabBar.Item
    label="Home"
    icon={<HomeIcon />}
    active={active === "home"}
    onClick={() => setActive("home")}
  />
  <TabBar.Item
    label="Search"
    icon={<SearchIcon />}
    active={active === "search"}
    onClick={() => setActive("search")}
  />
  <TabBar.Item
    label="Profile"
    icon={<UserIcon />}
    active={active === "profile"}
    onClick={() => setActive("profile")}
  />
</TabBar>;
`})}),`
`,v.jsx(d.h2,{id:`-7`,children:v.jsx(l,{k:`doc.tabbar_badge_title`})}),`
`,v.jsx(`p`,{children:v.jsx(l,{k:`doc.tabbar_badge_desc`})}),`
`,v.jsx(o,{of:f}),`
`,v.jsx(d.h2,{id:`-8`,children:v.jsx(l,{k:`doc.tabbar_icon_only_title`})}),`
`,v.jsx(`p`,{children:v.jsx(l,{k:`doc.tabbar_icon_only_desc`})}),`
`,v.jsx(o,{of:r}),`
`,v.jsx(t,{componentName:`TabBar`,section:`props`}),`
`,v.jsx(t,{componentName:`TabBar`,section:`tokens`}),`
`,v.jsx(d.h2,{id:`-9`,children:v.jsx(l,{k:`doc.keyboard_nav_title`})}),`
`,v.jsx(`p`,{children:v.jsx(l,{k:`doc.tabbar_keyboard_desc`})}),`
`,v.jsx(t,{componentName:`TabBar`,section:`i18n`}),`
`,v.jsx(t,{componentName:`TabBar`,section:`test`})]})}function _(n={}){let{wrapper:d}={...a(),...n.components};return d?v.jsx(d,{...n,children:v.jsx(g,{...n})}):g(n)}var v;function y(){return(y=n((()=>{v=d(),e(),h(),i(),c(),s()})))()}y();export{_ as default};