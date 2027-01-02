"use client";
import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{An as f}from"./iframe-D8bTw1uu.js";import{L as e,R as g,d,h,m,n as s,u}from"./blocks-DauLqfvo.js";import{n as l,t as c}from"./T-BXLsDS-i.js";import{n as o,t}from"./Docgen-BTjC-PyZ.js";import{a,i,n as p,r,t as _}from"./Sidebar.stories-D5hCoDVO.js";function v(n){let f={blockquote:`blockquote`,code:`code`,h2:`h2`,h3:`h3`,pre:`pre`,...g(),...n.components};return b.jsxs(b.Fragment,{children:[b.jsx(u,{of:i}),`
`,b.jsx(m,{}),`
`,b.jsx(`p`,{style:{margin:`0 0 16px 0`,fontSize:`var(--wim-font-size-lg)`,lineHeight:`var(--wim-line-height-loose)`,color:`var(--wim-color-text-secondary)`},children:b.jsx(c,{k:`doc.sidebar_title`})}),`
`,b.jsx(`p`,{children:b.jsx(c,{k:`doc.sidebar_long_desc`})}),`
`,b.jsxs(f.blockquote,{children:[`
`,b.jsx(c,{k:`doc.sidebar_pc_only`}),`
`]}),`
`,b.jsx(`p`,{children:b.jsx(c,{k:`doc.app_layout_guide_link`})}),`
`,b.jsx(t,{componentName:`Sidebar`,section:`import`}),`
`,b.jsx(f.h2,{id:``,children:b.jsx(c,{k:`doc.basic_usage`})}),`
`,b.jsx(c,{k:`doc.sidebar_usage_desc`}),`
`,b.jsx(s,{of:r}),`
`,b.jsx(f.h2,{id:`-1`,children:b.jsx(c,{k:`doc.design_intent_title`})}),`
`,b.jsx(`p`,{children:b.jsx(c,{k:`doc.sidebar_design_intent`})}),`
`,b.jsx(f.h2,{id:`-2`,children:b.jsx(c,{k:`doc.choice_matrix_title`})}),`
`,b.jsxs(`table`,{children:[b.jsx(`thead`,{children:b.jsxs(`tr`,{children:[b.jsx(`th`,{children:b.jsx(c,{k:`doc.component`})}),b.jsx(`th`,{children:b.jsx(c,{k:`doc.usage_scenario`})})]})}),b.jsxs(`tbody`,{children:[b.jsxs(`tr`,{children:[b.jsx(`td`,{children:b.jsx(`b`,{children:`Sidebar`})}),b.jsx(`td`,{children:b.jsx(c,{k:`doc.sidebar_choice_self_when`})})]}),b.jsxs(`tr`,{children:[b.jsx(`td`,{children:b.jsx(`b`,{children:`Navbar`})}),b.jsx(`td`,{children:b.jsx(c,{k:`doc.sidebar_choice_alt_when`})})]})]})]}),`
`,b.jsx(t,{componentName:`Sidebar`,section:`anatomy`}),`
`,b.jsx(f.h2,{id:`-3`,children:b.jsx(c,{k:`doc.a11y_spec_title`})}),`
`,b.jsx(`p`,{children:b.jsx(c,{k:`doc.sidebar_a11y_desc`})}),`
`,b.jsx(f.h2,{id:`-4`,children:b.jsx(c,{k:`doc.real_world_scenarios_title`})}),`
`,b.jsxs(`table`,{children:[b.jsx(`thead`,{children:b.jsxs(`tr`,{children:[b.jsx(`th`,{children:b.jsx(c,{k:`doc.usage_scenario`})}),b.jsx(`th`,{children:b.jsx(c,{k:`doc.table_header_description`})})]})}),b.jsxs(`tbody`,{children:[b.jsxs(`tr`,{children:[b.jsx(`td`,{children:b.jsx(`strong`,{children:b.jsx(c,{k:`doc.scenario_nav_title`})})}),b.jsx(`td`,{children:b.jsx(c,{k:`doc.sidebar_scenario_1`})})]}),b.jsxs(`tr`,{children:[b.jsx(`td`,{children:b.jsx(`strong`,{children:b.jsx(c,{k:`doc.scenario_admin_title`})})}),b.jsx(`td`,{children:b.jsx(c,{k:`doc.sidebar_scenario_2`})})]})]})]}),`
`,b.jsx(f.h2,{id:`-5`,children:b.jsx(c,{k:`doc.best_practices_title`})}),`
`,b.jsxs(`ul`,{children:[b.jsx(`li`,{children:b.jsx(c,{k:`doc.sidebar_best_practice_1`})}),b.jsx(`li`,{children:b.jsx(c,{k:`doc.sidebar_best_practice_2`})})]}),`
`,b.jsx(d,{}),`
`,b.jsx(f.h2,{id:`-6`,children:b.jsx(c,{k:`doc.sidebar_collapsed`})}),`
`,b.jsx(`p`,{children:b.jsx(c,{k:`doc.sidebar_collapsed_desc`})}),`
`,b.jsx(s,{of:_}),`
`,b.jsx(f.h2,{id:`-7`,children:b.jsx(c,{k:`doc.sidebar_custom_width`})}),`
`,b.jsx(`p`,{children:b.jsx(c,{k:`doc.sidebar_custom_width_desc`})}),`
`,b.jsx(s,{of:p}),`
`,b.jsx(f.h2,{id:`-8`,children:b.jsx(c,{k:`doc.sidebar_mobile_drawer`})}),`
`,b.jsx(`p`,{children:b.jsx(c,{k:`doc.sidebar_mobile_drawer_desc`})}),`
`,b.jsx(f.pre,{children:b.jsx(f.code,{className:`language-tsx`,children:`const [mobileOpen, setMobileOpen] = useState(false);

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
`,b.jsx(f.h3,{id:`-9`,children:b.jsx(c,{k:`doc.sidebar_drawer_container`})}),`
`,b.jsx(`p`,{children:b.jsx(c,{k:`doc.sidebar_drawer_container_desc`})}),`
`,b.jsx(f.pre,{children:b.jsx(f.code,{className:`language-tsx`,children:`<>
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
`,b.jsx(t,{componentName:`Sidebar`,section:`props`}),`
`,b.jsx(t,{componentName:`Sidebar`,section:`tokens`}),`
`,b.jsx(f.h2,{id:`-10`,children:b.jsx(c,{k:`doc.keyboard_nav_title`})}),`
`,b.jsx(`p`,{children:b.jsx(c,{k:`doc.sidebar_keyboard_desc`})}),`
`,b.jsx(t,{componentName:`Sidebar`,section:`i18n`}),`
`,b.jsx(t,{componentName:`Sidebar`,section:`test`})]})}function y(n={}){let{wrapper:f}={...g(),...n.components};return f?b.jsx(f,{...n,children:b.jsx(v,{...n})}):v(n)}var b;function x(){return(x=n((()=>{b=f(),e(),h(),a(),l(),o()})))()}x();export{y as default};