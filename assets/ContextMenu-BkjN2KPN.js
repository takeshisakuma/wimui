"use client";
import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{On as t}from"./iframe-BH5xGdKt.js";import{L as n,R as r,d as i,h as a,m as o,n as s,u as c}from"./blocks-NurQNuxa.js";import{n as l,t as u}from"./T-ClJBVhwR.js";import{n as d,t as f}from"./Docgen-Dn93mCiO.js";import{a as p,i as m,n as h,o as g,r as _,t as v}from"./ContextMenu.stories-DsEfhpGE.js";function y(e){let t={code:`code`,h2:`h2`,h3:`h3`,pre:`pre`,...r(),...e.components};return x.jsxs(x.Fragment,{children:[x.jsx(c,{of:v}),`
`,x.jsx(o,{}),`
`,x.jsx(`p`,{children:x.jsx(u,{k:`doc.contextmenu_long_desc_1`})}),`
`,x.jsx(`p`,{children:x.jsx(u,{k:`doc.contextmenu_note`})}),`
`,x.jsx(t.h2,{id:``,children:x.jsx(u,{k:`doc.design_intent_title`})}),`
`,x.jsx(`p`,{children:x.jsx(u,{k:`doc.contextmenu_design_intent`})}),`
`,x.jsx(t.h2,{id:`-1`,children:x.jsx(u,{k:`doc.choice_matrix_title`})}),`
`,x.jsxs(`table`,{children:[x.jsx(`thead`,{children:x.jsxs(`tr`,{children:[x.jsx(`th`,{children:x.jsx(u,{k:`doc.component`})}),x.jsx(`th`,{children:x.jsx(u,{k:`doc.usage_scenario`})})]})}),x.jsxs(`tbody`,{children:[x.jsxs(`tr`,{children:[x.jsx(`td`,{children:x.jsx(`b`,{children:`ContextMenu`})}),x.jsx(`td`,{children:x.jsx(u,{k:`doc.contextmenu_choice_self_when`})})]}),x.jsxs(`tr`,{children:[x.jsx(`td`,{children:x.jsx(`b`,{children:`Dropdown`})}),x.jsx(`td`,{children:x.jsx(u,{k:`doc.contextmenu_choice_alt_when`})})]})]})]}),`
`,x.jsx(f,{componentName:`ContextMenu`,section:`anatomy`}),`
`,x.jsx(t.h2,{id:`-2`,children:x.jsx(u,{k:`doc.a11y_spec_title`})}),`
`,x.jsx(`p`,{children:x.jsx(u,{k:`doc.contextmenu_a11y_desc`})}),`
`,x.jsx(t.h2,{id:`-3`,children:x.jsx(u,{k:`doc.real_world_scenarios_title`})}),`
`,x.jsxs(`table`,{children:[x.jsx(`thead`,{children:x.jsxs(`tr`,{children:[x.jsx(`th`,{children:x.jsx(u,{k:`doc.usage_scenario`})}),x.jsx(`th`,{children:x.jsx(u,{k:`doc.table_header_description`})})]})}),x.jsxs(`tbody`,{children:[x.jsxs(`tr`,{children:[x.jsx(`td`,{children:x.jsx(`strong`,{children:x.jsx(u,{k:`doc.scenario_files_title`})})}),x.jsx(`td`,{children:x.jsx(u,{k:`doc.contextmenu_scenario_1`})})]}),x.jsxs(`tr`,{children:[x.jsx(`td`,{children:x.jsx(`strong`,{children:x.jsx(u,{k:`doc.scenario_admin_title`})})}),x.jsx(`td`,{children:x.jsx(u,{k:`doc.contextmenu_scenario_2`})})]})]})]}),`
`,x.jsx(t.h2,{id:`-4`,children:x.jsx(u,{k:`doc.best_practices_title`})}),`
`,x.jsxs(`ul`,{children:[x.jsx(`li`,{children:x.jsx(u,{k:`doc.contextmenu_best_practice_1`})}),x.jsx(`li`,{children:x.jsx(u,{k:`doc.contextmenu_best_practice_2`})}),x.jsx(`li`,{children:x.jsx(u,{k:`doc.contextmenu_best_practice_3`})})]}),`
`,x.jsx(t.h2,{id:`-5`,children:x.jsx(u,{k:`doc.usage`})}),`
`,x.jsx(t.pre,{children:x.jsx(t.code,{className:`language-tsx`,children:`import { ContextMenu, ContextMenuItem, ContextMenuDivider } from "wimui";

<ContextMenu
  menu={
    <>
      <ContextMenuItem onClick={handleEdit}>Edit</ContextMenuItem>
      <ContextMenuItem onClick={handleCopy}>Copy</ContextMenuItem>
      <ContextMenuDivider />
      <ContextMenuItem danger onClick={handleDelete}>
        Delete
      </ContextMenuItem>
    </>
  }
>
  <div>Right-click this element</div>
</ContextMenu>;
`})}),`
`,x.jsx(`p`,{children:x.jsx(u,{k:`doc.contextmenu_table_row_usage`})}),`
`,x.jsx(t.pre,{children:x.jsx(t.code,{className:`language-tsx`,children:`<Table.Body>
  {rows.map((row) => (
    <ContextMenu key={row.id} asChild menu={<ContextMenuItem>History</ContextMenuItem>}>
      <Table.Row>
        <Table.Cell>{row.tc}</Table.Cell>
      </Table.Row>
    </ContextMenu>
  ))}
</Table.Body>
`})}),`
`,x.jsx(i,{}),`
`,x.jsx(f,{componentName:`ContextMenu`,section:`props`}),`
`,x.jsx(t.h2,{id:`-6`,children:x.jsx(u,{k:`doc.examples`})}),`
`,x.jsx(t.h3,{id:`-7`,children:x.jsx(u,{k:`doc.contextmenu_story_1`})}),`
`,x.jsx(`p`,{children:x.jsx(u,{k:`doc.contextmenu_story_1_desc`})}),`
`,x.jsx(s,{of:p}),`
`,x.jsx(t.h3,{id:`-8`,children:x.jsx(u,{k:`doc.contextmenu_story_2`})}),`
`,x.jsx(`p`,{children:x.jsx(u,{k:`doc.contextmenu_story_2_desc`})}),`
`,x.jsx(s,{of:m}),`
`,x.jsx(t.h3,{id:`-9`,children:x.jsx(u,{k:`doc.contextmenu_story_3`})}),`
`,x.jsx(`p`,{children:x.jsx(u,{k:`doc.contextmenu_story_3_desc`})}),`
`,x.jsx(s,{of:_}),`
`,x.jsx(t.h3,{id:`-10`,children:x.jsx(u,{k:`doc.contextmenu_story_4`})}),`
`,x.jsx(`p`,{children:x.jsx(u,{k:`doc.contextmenu_story_4_desc`})}),`
`,x.jsx(s,{of:h}),`
`,x.jsx(t.h2,{id:`-11`,children:x.jsx(u,{k:`doc.features`})}),`
`,x.jsxs(`table`,{children:[x.jsx(`thead`,{children:x.jsxs(`tr`,{children:[x.jsx(`th`,{children:x.jsx(u,{k:`doc.features`})}),x.jsx(`th`,{children:x.jsx(u,{k:`doc.description`})})]})}),x.jsxs(`tbody`,{children:[x.jsxs(`tr`,{children:[x.jsx(`td`,{children:x.jsx(`strong`,{children:x.jsx(u,{k:`doc.contextmenu_feat_1`})})}),x.jsx(`td`,{children:x.jsx(u,{k:`doc.contextmenu_feat_1_desc`})})]}),x.jsxs(`tr`,{children:[x.jsx(`td`,{children:x.jsx(`strong`,{children:x.jsx(u,{k:`doc.contextmenu_feat_2`})})}),x.jsx(`td`,{children:x.jsx(u,{k:`doc.contextmenu_feat_2_desc`})})]}),x.jsxs(`tr`,{children:[x.jsx(`td`,{children:x.jsx(`strong`,{children:x.jsx(u,{k:`doc.contextmenu_feat_3`})})}),x.jsx(`td`,{children:x.jsx(u,{k:`doc.contextmenu_feat_3_desc`})})]}),x.jsxs(`tr`,{children:[x.jsx(`td`,{children:x.jsx(`strong`,{children:x.jsx(u,{k:`doc.contextmenu_feat_4`})})}),x.jsx(`td`,{children:x.jsx(u,{k:`doc.contextmenu_feat_4_desc`})})]})]})]}),`
`,x.jsx(t.h2,{id:`-12`,children:x.jsx(u,{k:`doc.accessibility`})}),`
`,x.jsx(`p`,{children:x.jsx(u,{k:`doc.contextmenu_a11y_1`})}),`
`,x.jsx(`p`,{children:x.jsx(u,{k:`doc.contextmenu_a11y_2`})}),`
`,x.jsx(`p`,{children:x.jsx(u,{k:`doc.contextmenu_a11y_3`})}),`
`,x.jsx(f,{componentName:`ContextMenu`,section:`tokens`}),`
`,x.jsx(t.h2,{id:`-13`,children:x.jsx(u,{k:`doc.keyboard_nav_title`})}),`
`,x.jsx(`p`,{children:x.jsx(u,{k:`doc.contextmenu_keyboard_desc`})}),`
`,x.jsx(f,{componentName:`ContextMenu`,section:`i18n`}),`
`,x.jsx(f,{componentName:`ContextMenu`,section:`test`})]})}function b(e={}){let{wrapper:t}={...r(),...e.components};return t?x.jsx(t,{...e,children:x.jsx(y,{...e})}):y(e)}var x;function S(){return(S=e((()=>{x=t(),n(),a(),g(),l(),d()})))()}S();export{b as default};