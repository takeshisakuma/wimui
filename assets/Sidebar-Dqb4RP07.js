"use client";
import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{On as t}from"./iframe-CvmJBRe3.js";import{L as n,R as r,d as i,h as a,m as o,n as s,u as c}from"./blocks-DFWf2lBb.js";import{n as l,t as u}from"./T-C7G-Yh5N.js";import{n as d,t as f}from"./Docgen-p3t3bncE.js";import{a as p,i as m,n as h,r as g,t as _}from"./Sidebar.stories-DIVl9UhR.js";function v(e){let t={blockquote:`blockquote`,code:`code`,h2:`h2`,h3:`h3`,pre:`pre`,...r(),...e.components};return b.jsxs(b.Fragment,{children:[b.jsx(c,{of:m}),`
`,b.jsx(o,{}),`
`,b.jsx(`p`,{style:{margin:`0 0 16px 0`,fontSize:`var(--wim-font-size-lg)`,lineHeight:`var(--wim-line-height-loose)`,color:`var(--wim-color-text-secondary)`},children:b.jsx(u,{k:`doc.sidebar_title`})}),`
`,b.jsx(`p`,{children:b.jsx(u,{k:`doc.sidebar_long_desc`})}),`
`,b.jsxs(t.blockquote,{children:[`
`,b.jsx(u,{k:`doc.sidebar_pc_only`}),`
`]}),`
`,b.jsx(`p`,{children:b.jsx(u,{k:`doc.app_layout_guide_link`})}),`
`,b.jsx(f,{componentName:`Sidebar`,section:`import`}),`
`,b.jsx(t.h2,{id:``,children:b.jsx(u,{k:`doc.basic_usage`})}),`
`,b.jsx(u,{k:`doc.sidebar_usage_desc`}),`
`,b.jsx(s,{of:g}),`
`,b.jsx(t.h2,{id:`-1`,children:b.jsx(u,{k:`doc.design_intent_title`})}),`
`,b.jsx(`p`,{children:b.jsx(u,{k:`doc.sidebar_design_intent`})}),`
`,b.jsx(t.h2,{id:`-2`,children:b.jsx(u,{k:`doc.choice_matrix_title`})}),`
`,b.jsxs(`table`,{children:[b.jsx(`thead`,{children:b.jsxs(`tr`,{children:[b.jsx(`th`,{children:b.jsx(u,{k:`doc.component`})}),b.jsx(`th`,{children:b.jsx(u,{k:`doc.usage_scenario`})})]})}),b.jsxs(`tbody`,{children:[b.jsxs(`tr`,{children:[b.jsx(`td`,{children:b.jsx(`b`,{children:`Sidebar`})}),b.jsx(`td`,{children:b.jsx(u,{k:`doc.sidebar_choice_self_when`})})]}),b.jsxs(`tr`,{children:[b.jsx(`td`,{children:b.jsx(`b`,{children:`Navbar`})}),b.jsx(`td`,{children:b.jsx(u,{k:`doc.sidebar_choice_alt_when`})})]})]})]}),`
`,b.jsx(f,{componentName:`Sidebar`,section:`anatomy`}),`
`,b.jsx(t.h2,{id:`-3`,children:b.jsx(u,{k:`doc.a11y_spec_title`})}),`
`,b.jsx(`p`,{children:b.jsx(u,{k:`doc.sidebar_a11y_desc`})}),`
`,b.jsx(t.h2,{id:`-4`,children:b.jsx(u,{k:`doc.real_world_scenarios_title`})}),`
`,b.jsxs(`table`,{children:[b.jsx(`thead`,{children:b.jsxs(`tr`,{children:[b.jsx(`th`,{children:b.jsx(u,{k:`doc.usage_scenario`})}),b.jsx(`th`,{children:b.jsx(u,{k:`doc.table_header_description`})})]})}),b.jsxs(`tbody`,{children:[b.jsxs(`tr`,{children:[b.jsx(`td`,{children:b.jsx(`strong`,{children:b.jsx(u,{k:`doc.scenario_nav_title`})})}),b.jsx(`td`,{children:b.jsx(u,{k:`doc.sidebar_scenario_1`})})]}),b.jsxs(`tr`,{children:[b.jsx(`td`,{children:b.jsx(`strong`,{children:b.jsx(u,{k:`doc.scenario_admin_title`})})}),b.jsx(`td`,{children:b.jsx(u,{k:`doc.sidebar_scenario_2`})})]})]})]}),`
`,b.jsx(t.h2,{id:`-5`,children:b.jsx(u,{k:`doc.best_practices_title`})}),`
`,b.jsxs(`ul`,{children:[b.jsx(`li`,{children:b.jsx(u,{k:`doc.sidebar_best_practice_1`})}),b.jsx(`li`,{children:b.jsx(u,{k:`doc.sidebar_best_practice_2`})})]}),`
`,b.jsx(i,{}),`
`,b.jsx(t.h2,{id:`-6`,children:b.jsx(u,{k:`doc.sidebar_collapsed`})}),`
`,b.jsx(`p`,{children:b.jsx(u,{k:`doc.sidebar_collapsed_desc`})}),`
`,b.jsx(s,{of:_}),`
`,b.jsx(t.h2,{id:`-7`,children:b.jsx(u,{k:`doc.sidebar_custom_width`})}),`
`,b.jsx(`p`,{children:b.jsx(u,{k:`doc.sidebar_custom_width_desc`})}),`
`,b.jsx(s,{of:h}),`
`,b.jsx(t.h2,{id:`-8`,children:b.jsx(u,{k:`doc.sidebar_mobile_drawer`})}),`
`,b.jsx(`p`,{children:b.jsx(u,{k:`doc.sidebar_mobile_drawer_desc`})}),`
`,b.jsx(t.pre,{children:b.jsx(t.code,{className:`language-tsx`,children:`const [mobileOpen, setMobileOpen] = useState(false);

<>
  {/* In your Header — visible only at or below the md breakpoint */}
  <HamburgerMenu
    visibleBelow="md"
    open={mobileOpen}
    onOpenChange={setMobileOpen}
  />

  <Sidebar
    mobileOpen={mobileOpen}
    onOverlayClick={() => setMobileOpen(false)}
    onMobileClose={() => setMobileOpen(false)}
  >
    <Sidebar.Content>{/* Sidebar items */}</Sidebar.Content>
  </Sidebar>
</>
`})}),`
`,b.jsx(t.h3,{id:`-9`,children:b.jsx(u,{k:`doc.sidebar_drawer_container`})}),`
`,b.jsx(`p`,{children:b.jsx(u,{k:`doc.sidebar_drawer_container_desc`})}),`
`,b.jsx(t.pre,{children:b.jsx(t.code,{className:`language-tsx`,children:`<>
  <Header>{/* … HamburgerMenu … */}</Header>

  <Box
    position="relative"
    style={{ "--wim-sidebar-drawer-position": "absolute" } as React.CSSProperties}
  >
    <Sidebar
      mobileOpen={mobileOpen}
      onOverlayClick={() => setMobileOpen(false)}
      onMobileClose={() => setMobileOpen(false)}
    >
      <Sidebar.Content>{/* Sidebar items */}</Sidebar.Content>
    </Sidebar>
    {/* page content */}
  </Box>
</>
`})}),`
`,b.jsx(f,{componentName:`Sidebar`,section:`props`}),`
`,b.jsx(f,{componentName:`Sidebar`,section:`tokens`}),`
`,b.jsx(t.h2,{id:`-10`,children:b.jsx(u,{k:`doc.keyboard_nav_title`})}),`
`,b.jsx(`p`,{children:b.jsx(u,{k:`doc.sidebar_keyboard_desc`})}),`
`,b.jsx(f,{componentName:`Sidebar`,section:`i18n`}),`
`,b.jsx(f,{componentName:`Sidebar`,section:`test`})]})}function y(e={}){let{wrapper:t}={...r(),...e.components};return t?b.jsx(t,{...e,children:b.jsx(v,{...e})}):v(e)}var b;function x(){return(x=e((()=>{b=t(),n(),a(),p(),l(),d()})))()}x();export{y as default};