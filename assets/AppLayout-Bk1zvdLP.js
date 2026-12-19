"use client";
import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{On as t}from"./iframe-BH5xGdKt.js";import{L as n,R as r,h as i,u as a}from"./blocks-NurQNuxa.js";import{n as o,t as s}from"./T-ClJBVhwR.js";import{n as c,t as l}from"./Command-BEYomuPB.js";function u(e){let t={h1:`h1`,h2:`h2`,hr:`hr`,...r(),...e.components};return f.jsxs(f.Fragment,{children:[f.jsx(a,{title:`Guides/App Layout`}),`
`,f.jsx(t.h1,{id:``,children:f.jsx(s,{k:`guide.layout_title`})}),`
`,f.jsx(`p`,{children:f.jsx(s,{k:`guide.layout_desc`})}),`
`,f.jsx(`style`,{children:`
.layout-container {
  display: grid;
  grid-template-areas: "header header header" "sidebar main right" "footer footer footer";
  grid-template-rows: 60px 300px 40px;
  grid-template-columns: 200px 1fr 200px;
  gap: var(--wim-spacing-3xs);
  background: var(--wim-color-border);
  border: 1px solid var(--wim-color-border);
  color: var(--wim-color-text-secondary);
  font-size: var(--wim-font-size-sm);
  font-family: sans-serif;
  margin: var(--wim-spacing-3xl) 0;
  width: 100%;
  min-width: 0;
  overflow: hidden;
  position: relative;
}

.layout-header { grid-area: header; background: var(--wim-color-primary-muted); display: flex; align-items: center; justify-content: center; font-weight: bold; }
.layout-sidebar { grid-area: sidebar; background: var(--wim-color-surface-variant); display: flex; align-items: center; justify-content: center; font-weight: bold; }
.layout-main { grid-area: main; background: var(--wim-color-surface); position: relative; }
.layout-page-header { position: absolute; top: 0; left: 0; right: 0; height: 40px; background: var(--wim-color-surface-variant); border-bottom: 1px dashed var(--wim-color-border); display: flex; align-items: center; justify-content: center; font-size: 12px; }
.layout-main-content { display: flex; align-items: center; justify-content: center; height: 100%; padding-top: var(--wim-spacing-5xl); font-weight: bold; }
.layout-toast { position: absolute; bottom: 10px; right: 10px; width: 120px; height: 40px; background: var(--wim-color-primary-soft); border-radius: 4px; display: flex; align-items: center; justify-content: center; font-size: 11px; box-shadow: 0 2px 4px rgba(0,0,0,0.1); }
.layout-right { grid-area: right; background: var(--wim-color-surface-variant); display: flex; align-items: center; justify-content: center; font-weight: bold; border-left: 1px solid var(--wim-color-border); }
.layout-footer { grid-area: footer; background: var(--wim-color-surface-variant); display: flex; align-items: center; justify-content: center; font-size: 12px; }

@media (max-width: 1024px) {
  .layout-container {
    grid-template-areas: "header header" "sidebar main" "footer footer";
    grid-template-columns: 150px 1fr;
  }
  .layout-right { display: none; }
}

@media (max-width: 768px) {
  .layout-container {
    grid-template-areas: "header" "main" "sidebar" "footer";
    grid-template-columns: 1fr;
    grid-template-rows: 50px 300px 60px 40px;
  }
  .layout-sidebar { border-top: 1px solid var(--wim-color-border); }
  .layout-toast { width: 100px; height: 32px; font-size: 10px; }
}
`}),`
`,f.jsxs(`div`,{className:`layout-container`,children:[f.jsx(`div`,{className:`layout-header`,children:f.jsx(s,{k:`layout.diagram_header`})}),f.jsx(`div`,{className:`layout-sidebar`,children:f.jsx(s,{k:`layout.diagram_sidebar`})}),f.jsxs(`div`,{className:`layout-main`,children:[f.jsx(`div`,{className:`layout-page-header`,children:f.jsx(s,{k:`layout.diagram_page_header`})}),f.jsx(`div`,{className:`layout-main-content`,children:f.jsx(s,{k:`layout.diagram_main_content`})})]}),f.jsx(`div`,{className:`layout-toast`,children:f.jsx(s,{k:`layout.diagram_toast`})}),f.jsx(`div`,{className:`layout-right`,children:f.jsx(s,{k:`layout.diagram_right_panel`})}),f.jsx(`div`,{className:`layout-footer`,children:f.jsx(s,{k:`layout.diagram_footer`})})]}),`
`,f.jsx(t.hr,{}),`
`,f.jsx(t.h2,{id:`-1`,children:f.jsx(s,{k:`guide.layout_header_title`})}),`
`,f.jsx(`p`,{children:f.jsx(s,{k:`guide.layout_header_desc`})}),`
`,f.jsxs(`table`,{children:[f.jsx(`thead`,{children:f.jsxs(`tr`,{children:[f.jsx(`th`,{children:f.jsx(s,{k:`table.header_description`})}),f.jsx(`th`,{children:f.jsx(s,{k:`table.header_component`})})]})}),f.jsx(`tbody`,{children:f.jsxs(`tr`,{children:[f.jsx(`td`,{children:f.jsx(s,{k:`guide.layout_header_content`})}),f.jsxs(`td`,{children:[f.jsx(`code`,{children:`Header`}),`, `,f.jsx(`code`,{children:`Navbar`}),`, `,f.jsx(`code`,{children:`SearchInput`}),`, `,f.jsx(`code`,{children:`Avatar`})]})]})})]}),`
`,f.jsx(t.hr,{}),`
`,f.jsx(t.h2,{id:`-2`,children:f.jsx(s,{k:`guide.layout_sidebar_title`})}),`
`,f.jsx(`p`,{children:f.jsx(s,{k:`guide.layout_sidebar_desc`})}),`
`,f.jsxs(`table`,{children:[f.jsx(`thead`,{children:f.jsxs(`tr`,{children:[f.jsx(`th`,{children:f.jsx(s,{k:`table.header_description`})}),f.jsx(`th`,{children:f.jsx(s,{k:`table.header_component`})})]})}),f.jsx(`tbody`,{children:f.jsxs(`tr`,{children:[f.jsx(`td`,{children:f.jsx(s,{k:`guide.layout_sidebar_content`})}),f.jsxs(`td`,{children:[f.jsx(`code`,{children:`Sidebar`}),`, `,f.jsx(`code`,{children:`Menu`}),`, `,f.jsx(`code`,{children:`TreeView`}),`, `,f.jsx(`code`,{children:`Accordion`})]})]})})]}),`
`,f.jsx(t.hr,{}),`
`,f.jsx(t.h2,{id:`-3`,children:f.jsx(s,{k:`guide.layout_pageheader_title`})}),`
`,f.jsx(`p`,{children:f.jsx(s,{k:`guide.layout_pageheader_desc`})}),`
`,f.jsxs(`table`,{children:[f.jsx(`thead`,{children:f.jsxs(`tr`,{children:[f.jsx(`th`,{children:f.jsx(s,{k:`table.header_description`})}),f.jsx(`th`,{children:f.jsx(s,{k:`table.header_component`})})]})}),f.jsx(`tbody`,{children:f.jsxs(`tr`,{children:[f.jsx(`td`,{children:f.jsx(s,{k:`guide.layout_pageheader_content`})}),f.jsxs(`td`,{children:[f.jsx(`code`,{children:`Breadcrumb`}),`, `,f.jsx(`code`,{children:`Title`}),`, `,f.jsx(`code`,{children:`Button`}),` (Toolbar)`]})]})})]}),`
`,f.jsx(t.hr,{}),`
`,f.jsx(t.h2,{id:`-4`,children:f.jsx(s,{k:`guide.layout_main_title`})}),`
`,f.jsx(`p`,{children:f.jsx(s,{k:`guide.layout_main_desc`})}),`
`,f.jsxs(`table`,{children:[f.jsx(`thead`,{children:f.jsxs(`tr`,{children:[f.jsx(`th`,{children:f.jsx(s,{k:`table.header_description`})}),f.jsx(`th`,{children:f.jsx(s,{k:`table.header_component`})})]})}),f.jsx(`tbody`,{children:f.jsxs(`tr`,{children:[f.jsx(`td`,{children:f.jsx(s,{k:`guide.layout_main_content`})}),f.jsxs(`td`,{children:[f.jsx(`code`,{children:`Container`}),`, `,f.jsx(`code`,{children:`Grid`}),` / `,f.jsx(`code`,{children:`SimpleGrid`}),`, `,f.jsx(`code`,{children:`Card`}),`, `,f.jsx(`code`,{children:`Table`}),` / `,f.jsx(`code`,{children:`DataGrid`})]})]})})]}),`
`,f.jsx(t.hr,{}),`
`,f.jsx(t.h2,{id:`-5`,children:f.jsx(s,{k:`guide.layout_rightpanel_title`})}),`
`,f.jsx(`p`,{children:f.jsx(s,{k:`guide.layout_rightpanel_desc`})}),`
`,f.jsxs(`table`,{children:[f.jsx(`thead`,{children:f.jsxs(`tr`,{children:[f.jsx(`th`,{children:f.jsx(s,{k:`table.header_description`})}),f.jsx(`th`,{children:f.jsx(s,{k:`table.header_component`})})]})}),f.jsx(`tbody`,{children:f.jsxs(`tr`,{children:[f.jsx(`td`,{children:f.jsx(s,{k:`guide.layout_rightpanel_content`})}),f.jsxs(`td`,{children:[f.jsx(`code`,{children:`Drawer`}),`, `,f.jsx(`code`,{children:`Tabs`}),`, `,f.jsx(`code`,{children:`DescriptionList`})]})]})})]}),`
`,f.jsx(t.hr,{}),`
`,f.jsx(t.h2,{id:`-6`,children:f.jsx(s,{k:`guide.layout_footer_title`})}),`
`,f.jsx(`p`,{children:f.jsx(s,{k:`guide.layout_footer_desc`})}),`
`,f.jsxs(`table`,{children:[f.jsx(`thead`,{children:f.jsxs(`tr`,{children:[f.jsx(`th`,{children:f.jsx(s,{k:`table.header_description`})}),f.jsx(`th`,{children:f.jsx(s,{k:`table.header_component`})})]})}),f.jsx(`tbody`,{children:f.jsxs(`tr`,{children:[f.jsx(`td`,{children:f.jsx(s,{k:`guide.layout_footer_content`})}),f.jsxs(`td`,{children:[f.jsx(`code`,{children:`Footer`}),`, `,f.jsx(`code`,{children:`Link`}),`, `,f.jsx(`code`,{children:`Divider`})]})]})})]}),`
`,f.jsx(t.hr,{}),`
`,f.jsx(t.h2,{id:`-7`,children:f.jsx(s,{k:`guide.layout_overlay_title`})}),`
`,f.jsx(`p`,{children:f.jsx(s,{k:`guide.layout_overlay_desc`})}),`
`,f.jsxs(`table`,{children:[f.jsx(`thead`,{children:f.jsxs(`tr`,{children:[f.jsx(`th`,{children:f.jsx(s,{k:`table.header_description`})}),f.jsx(`th`,{children:f.jsx(s,{k:`table.header_component`})})]})}),f.jsx(`tbody`,{children:f.jsxs(`tr`,{children:[f.jsx(`td`,{children:f.jsx(s,{k:`guide.layout_overlay_content`})}),f.jsxs(`td`,{children:[f.jsx(`code`,{children:`Toast`}),`, `,f.jsx(`code`,{children:`Dialog`}),`, `,f.jsx(`code`,{children:`Tooltip`})]})]})})]}),`
`,f.jsx(t.hr,{}),`
`,f.jsx(t.h2,{id:`-8`,children:f.jsx(s,{k:`guide.layout_responsive_title`})}),`
`,f.jsx(`p`,{children:f.jsx(s,{k:`guide.layout_responsive_desc`})}),`
`,f.jsxs(`table`,{children:[f.jsx(`thead`,{children:f.jsxs(`tr`,{children:[f.jsx(`th`,{children:f.jsx(s,{k:`applayout.device`})}),f.jsx(`th`,{children:f.jsx(s,{k:`applayout.breakpoint`})}),f.jsx(`th`,{children:f.jsx(s,{k:`applayout.behavior`})})]})}),f.jsxs(`tbody`,{children:[f.jsxs(`tr`,{children:[f.jsx(`td`,{children:f.jsx(`strong`,{children:`Mobile`})}),f.jsx(`td`,{children:`< 768px`}),f.jsx(`td`,{children:f.jsx(s,{k:`guide.layout_responsive_mobile`})})]}),f.jsxs(`tr`,{children:[f.jsx(`td`,{children:f.jsx(`strong`,{children:`Tablet`})}),f.jsx(`td`,{children:`768px - 992px`}),f.jsx(`td`,{children:f.jsx(s,{k:`guide.layout_responsive_tablet`})})]}),f.jsxs(`tr`,{children:[f.jsx(`td`,{children:f.jsx(`strong`,{children:`Desktop`})}),f.jsx(`td`,{children:`> 992px`}),f.jsx(`td`,{children:f.jsx(s,{k:`guide.layout_responsive_desktop`})})]})]})]}),`
`,f.jsx(t.hr,{}),`
`,f.jsx(t.h2,{id:`-9`,children:f.jsx(s,{k:`doc.std_summary_title`})}),`
`,f.jsxs(`table`,{children:[f.jsx(`thead`,{children:f.jsxs(`tr`,{children:[f.jsx(`th`,{style:{width:`30%`},children:f.jsx(s,{k:`doc.std_summary_item`})}),f.jsx(`th`,{children:f.jsx(s,{k:`doc.std_summary_desc`})})]})}),f.jsxs(`tbody`,{children:[f.jsxs(`tr`,{children:[f.jsx(`td`,{children:f.jsx(`strong`,{children:f.jsx(s,{k:`doc.global_standards_title`})})}),f.jsx(`td`,{children:f.jsx(s,{k:`doc.global_standards_desc`})})]}),f.jsxs(`tr`,{children:[f.jsx(`td`,{children:f.jsx(`strong`,{children:f.jsx(s,{k:`doc.test_title`})})}),f.jsx(`td`,{children:f.jsx(l,{children:`npm run i18n:check`})})]})]})]})]})}function d(e={}){let{wrapper:t}={...r(),...e.components};return t?f.jsx(t,{...e,children:f.jsx(u,{...e})}):u(e)}var f;function p(){return(p=e((()=>{f=t(),n(),c(),i(),o()})))()}p();export{d as default};