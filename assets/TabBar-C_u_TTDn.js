"use client";
import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{On as t}from"./iframe-CvmJBRe3.js";import{L as n,R as r,h as i,m as a,n as o,u as s}from"./blocks-DFWf2lBb.js";import{n as c,t as l}from"./T-C7G-Yh5N.js";import{n as u,t as d}from"./Docgen-p3t3bncE.js";import{i as f,n as p,r as m,t as h}from"./TabBar.stories-CmiuM-2d.js";function g(e){let t={blockquote:`blockquote`,code:`code`,h2:`h2`,pre:`pre`,...r(),...e.components};return v.jsxs(v.Fragment,{children:[v.jsx(s,{of:p}),`
`,v.jsx(a,{}),`
`,v.jsx(`p`,{children:v.jsx(l,{k:`doc.tabbar_long_desc_p1`})}),`
`,v.jsxs(t.blockquote,{children:[`
`,v.jsx(l,{k:`doc.tabbar_mobile_only`}),`
`]}),`
`,v.jsx(t.h2,{id:``,children:v.jsx(l,{k:`doc.design_intent_title`})}),`
`,v.jsx(`p`,{children:v.jsx(l,{k:`doc.tabbar_design_intent`})}),`
`,v.jsx(t.h2,{id:`-1`,children:v.jsx(l,{k:`doc.choice_matrix_title`})}),`
`,v.jsxs(`table`,{children:[v.jsx(`thead`,{children:v.jsxs(`tr`,{children:[v.jsx(`th`,{children:v.jsx(l,{k:`doc.component`})}),v.jsx(`th`,{children:v.jsx(l,{k:`doc.usage_scenario`})})]})}),v.jsxs(`tbody`,{children:[v.jsxs(`tr`,{children:[v.jsx(`td`,{children:v.jsx(`b`,{children:`TabBar`})}),v.jsx(`td`,{children:v.jsx(l,{k:`doc.tabbar_choice_self_when`})})]}),v.jsxs(`tr`,{children:[v.jsx(`td`,{children:v.jsx(`b`,{children:`Tabs`})}),v.jsx(`td`,{children:v.jsx(l,{k:`doc.tabbar_choice_alt_when`})})]})]})]}),`
`,v.jsx(d,{componentName:`TabBar`,section:`anatomy`}),`
`,v.jsx(t.h2,{id:`-2`,children:v.jsx(l,{k:`doc.a11y_spec_title`})}),`
`,v.jsx(`p`,{children:v.jsx(l,{k:`doc.tabbar_a11y_desc`})}),`
`,v.jsx(t.h2,{id:`-3`,children:v.jsx(l,{k:`doc.real_world_scenarios_title`})}),`
`,v.jsxs(`table`,{children:[v.jsx(`thead`,{children:v.jsxs(`tr`,{children:[v.jsx(`th`,{children:v.jsx(l,{k:`doc.usage_scenario`})}),v.jsx(`th`,{children:v.jsx(l,{k:`doc.table_header_description`})})]})}),v.jsxs(`tbody`,{children:[v.jsxs(`tr`,{children:[v.jsx(`td`,{children:v.jsx(`strong`,{children:v.jsx(l,{k:`doc.scenario_nav_title`})})}),v.jsx(`td`,{children:v.jsx(l,{k:`doc.tabbar_scenario_1`})})]}),v.jsxs(`tr`,{children:[v.jsx(`td`,{children:v.jsx(`strong`,{children:v.jsx(l,{k:`doc.scenario_admin_title`})})}),v.jsx(`td`,{children:v.jsx(l,{k:`doc.tabbar_scenario_2`})})]})]})]}),`
`,v.jsx(t.h2,{id:`-4`,children:v.jsx(l,{k:`doc.best_practices_title`})}),`
`,v.jsxs(`ul`,{children:[v.jsx(`li`,{children:v.jsx(l,{k:`doc.tabbar_best_practice_1`})}),v.jsx(`li`,{children:v.jsx(l,{k:`doc.tabbar_best_practice_2`})})]}),`
`,v.jsx(t.h2,{id:`-5`,children:v.jsx(l,{k:`doc.usage`})}),`
`,v.jsx(t.pre,{children:v.jsx(t.code,{className:`language-jsx`,children:`import { TabBar } from "wimui";
`})}),`
`,v.jsx(t.h2,{id:`-6`,children:v.jsx(l,{k:`doc.basic_usage`})}),`
`,v.jsx(`p`,{children:v.jsx(l,{k:`doc.tabbar_basic_usage_desc`})}),`
`,v.jsx(t.pre,{children:v.jsx(t.code,{className:`language-jsx`,children:`const [active, setActive] = useState("home");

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
`,v.jsx(t.h2,{id:`-7`,children:v.jsx(l,{k:`doc.tabbar_badge_title`})}),`
`,v.jsx(`p`,{children:v.jsx(l,{k:`doc.tabbar_badge_desc`})}),`
`,v.jsx(o,{of:h}),`
`,v.jsx(t.h2,{id:`-8`,children:v.jsx(l,{k:`doc.tabbar_icon_only_title`})}),`
`,v.jsx(`p`,{children:v.jsx(l,{k:`doc.tabbar_icon_only_desc`})}),`
`,v.jsx(o,{of:m}),`
`,v.jsx(d,{componentName:`TabBar`,section:`props`}),`
`,v.jsx(d,{componentName:`TabBar`,section:`tokens`}),`
`,v.jsx(t.h2,{id:`-9`,children:v.jsx(l,{k:`doc.keyboard_nav_title`})}),`
`,v.jsx(`p`,{children:v.jsx(l,{k:`doc.tabbar_keyboard_desc`})}),`
`,v.jsx(d,{componentName:`TabBar`,section:`i18n`}),`
`,v.jsx(d,{componentName:`TabBar`,section:`test`})]})}function _(e={}){let{wrapper:t}={...r(),...e.components};return t?v.jsx(t,{...e,children:v.jsx(g,{...e})}):g(e)}var v;function y(){return(y=e((()=>{v=t(),n(),i(),f(),c(),u()})))()}y();export{_ as default};