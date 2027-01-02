"use client";
import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{An as f}from"./iframe-D8bTw1uu.js";import{L as e,R as _,d,h,m,n as s,u}from"./blocks-DauLqfvo.js";import{n as l,t as c}from"./T-BXLsDS-i.js";import{n as g,t}from"./Docgen-BTjC-PyZ.js";import{a,i,n as p,o,r,t as v}from"./ContextMenu.stories-UUal3fBo.js";function y(n){let f={code:`code`,h2:`h2`,h3:`h3`,pre:`pre`,..._(),...n.components};return x.jsxs(x.Fragment,{children:[x.jsx(u,{of:v}),`
`,x.jsx(m,{}),`
`,x.jsx(`p`,{children:x.jsx(c,{k:`doc.contextmenu_long_desc_1`})}),`
`,x.jsx(`p`,{children:x.jsx(c,{k:`doc.contextmenu_note`})}),`
`,x.jsx(f.h2,{id:``,children:x.jsx(c,{k:`doc.design_intent_title`})}),`
`,x.jsx(`p`,{children:x.jsx(c,{k:`doc.contextmenu_design_intent`})}),`
`,x.jsx(f.h2,{id:`-1`,children:x.jsx(c,{k:`doc.choice_matrix_title`})}),`
`,x.jsxs(`table`,{children:[x.jsx(`thead`,{children:x.jsxs(`tr`,{children:[x.jsx(`th`,{children:x.jsx(c,{k:`doc.component`})}),x.jsx(`th`,{children:x.jsx(c,{k:`doc.usage_scenario`})})]})}),x.jsxs(`tbody`,{children:[x.jsxs(`tr`,{children:[x.jsx(`td`,{children:x.jsx(`b`,{children:`ContextMenu`})}),x.jsx(`td`,{children:x.jsx(c,{k:`doc.contextmenu_choice_self_when`})})]}),x.jsxs(`tr`,{children:[x.jsx(`td`,{children:x.jsx(`b`,{children:`Dropdown`})}),x.jsx(`td`,{children:x.jsx(c,{k:`doc.contextmenu_choice_alt_when`})})]})]})]}),`
`,x.jsx(t,{componentName:`ContextMenu`,section:`anatomy`}),`
`,x.jsx(f.h2,{id:`-2`,children:x.jsx(c,{k:`doc.a11y_spec_title`})}),`
`,x.jsx(`p`,{children:x.jsx(c,{k:`doc.contextmenu_a11y_desc`})}),`
`,x.jsx(f.h2,{id:`-3`,children:x.jsx(c,{k:`doc.real_world_scenarios_title`})}),`
`,x.jsxs(`table`,{children:[x.jsx(`thead`,{children:x.jsxs(`tr`,{children:[x.jsx(`th`,{children:x.jsx(c,{k:`doc.usage_scenario`})}),x.jsx(`th`,{children:x.jsx(c,{k:`doc.table_header_description`})})]})}),x.jsxs(`tbody`,{children:[x.jsxs(`tr`,{children:[x.jsx(`td`,{children:x.jsx(`strong`,{children:x.jsx(c,{k:`doc.scenario_files_title`})})}),x.jsx(`td`,{children:x.jsx(c,{k:`doc.contextmenu_scenario_1`})})]}),x.jsxs(`tr`,{children:[x.jsx(`td`,{children:x.jsx(`strong`,{children:x.jsx(c,{k:`doc.scenario_admin_title`})})}),x.jsx(`td`,{children:x.jsx(c,{k:`doc.contextmenu_scenario_2`})})]})]})]}),`
`,x.jsx(f.h2,{id:`-4`,children:x.jsx(c,{k:`doc.best_practices_title`})}),`
`,x.jsxs(`ul`,{children:[x.jsx(`li`,{children:x.jsx(c,{k:`doc.contextmenu_best_practice_1`})}),x.jsx(`li`,{children:x.jsx(c,{k:`doc.contextmenu_best_practice_2`})}),x.jsx(`li`,{children:x.jsx(c,{k:`doc.contextmenu_best_practice_3`})})]}),`
`,x.jsx(f.h2,{id:`-5`,children:x.jsx(c,{k:`doc.usage`})}),`
`,x.jsx(f.pre,{children:x.jsx(f.code,{className:`language-tsx`,children:`import { ContextMenu, ContextMenuItem, ContextMenuDivider } from "wimui";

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
`,x.jsx(`p`,{children:x.jsx(c,{k:`doc.contextmenu_table_row_usage`})}),`
`,x.jsx(f.pre,{children:x.jsx(f.code,{className:`language-tsx`,children:`<Table.Body>
  {rows.map((row) => (
    <ContextMenu key={row.id} asChild menu={<ContextMenuItem>History</ContextMenuItem>}>
      <Table.Row>
        <Table.Cell>{row.tc}</Table.Cell>
      </Table.Row>
    </ContextMenu>
  ))}
</Table.Body>
`})}),`
`,x.jsx(d,{}),`
`,x.jsx(t,{componentName:`ContextMenu`,section:`props`}),`
`,x.jsx(f.h2,{id:`-6`,children:x.jsx(c,{k:`doc.examples`})}),`
`,x.jsx(f.h3,{id:`-7`,children:x.jsx(c,{k:`doc.contextmenu_story_1`})}),`
`,x.jsx(`p`,{children:x.jsx(c,{k:`doc.contextmenu_story_1_desc`})}),`
`,x.jsx(s,{of:a}),`
`,x.jsx(f.h3,{id:`-8`,children:x.jsx(c,{k:`doc.contextmenu_story_2`})}),`
`,x.jsx(`p`,{children:x.jsx(c,{k:`doc.contextmenu_story_2_desc`})}),`
`,x.jsx(s,{of:i}),`
`,x.jsx(f.h3,{id:`-9`,children:x.jsx(c,{k:`doc.contextmenu_story_3`})}),`
`,x.jsx(`p`,{children:x.jsx(c,{k:`doc.contextmenu_story_3_desc`})}),`
`,x.jsx(s,{of:r}),`
`,x.jsx(f.h3,{id:`-10`,children:x.jsx(c,{k:`doc.contextmenu_story_4`})}),`
`,x.jsx(`p`,{children:x.jsx(c,{k:`doc.contextmenu_story_4_desc`})}),`
`,x.jsx(s,{of:p}),`
`,x.jsx(f.h2,{id:`-11`,children:x.jsx(c,{k:`doc.features`})}),`
`,x.jsxs(`table`,{children:[x.jsx(`thead`,{children:x.jsxs(`tr`,{children:[x.jsx(`th`,{children:x.jsx(c,{k:`doc.features`})}),x.jsx(`th`,{children:x.jsx(c,{k:`doc.description`})})]})}),x.jsxs(`tbody`,{children:[x.jsxs(`tr`,{children:[x.jsx(`td`,{children:x.jsx(`strong`,{children:x.jsx(c,{k:`doc.contextmenu_feat_1`})})}),x.jsx(`td`,{children:x.jsx(c,{k:`doc.contextmenu_feat_1_desc`})})]}),x.jsxs(`tr`,{children:[x.jsx(`td`,{children:x.jsx(`strong`,{children:x.jsx(c,{k:`doc.contextmenu_feat_2`})})}),x.jsx(`td`,{children:x.jsx(c,{k:`doc.contextmenu_feat_2_desc`})})]}),x.jsxs(`tr`,{children:[x.jsx(`td`,{children:x.jsx(`strong`,{children:x.jsx(c,{k:`doc.contextmenu_feat_3`})})}),x.jsx(`td`,{children:x.jsx(c,{k:`doc.contextmenu_feat_3_desc`})})]}),x.jsxs(`tr`,{children:[x.jsx(`td`,{children:x.jsx(`strong`,{children:x.jsx(c,{k:`doc.contextmenu_feat_4`})})}),x.jsx(`td`,{children:x.jsx(c,{k:`doc.contextmenu_feat_4_desc`})})]})]})]}),`
`,x.jsx(f.h2,{id:`-12`,children:x.jsx(c,{k:`doc.accessibility`})}),`
`,x.jsx(`p`,{children:x.jsx(c,{k:`doc.contextmenu_a11y_1`})}),`
`,x.jsx(`p`,{children:x.jsx(c,{k:`doc.contextmenu_a11y_2`})}),`
`,x.jsx(`p`,{children:x.jsx(c,{k:`doc.contextmenu_a11y_3`})}),`
`,x.jsx(t,{componentName:`ContextMenu`,section:`tokens`}),`
`,x.jsx(f.h2,{id:`-13`,children:x.jsx(c,{k:`doc.keyboard_nav_title`})}),`
`,x.jsx(`p`,{children:x.jsx(c,{k:`doc.contextmenu_keyboard_desc`})}),`
`,x.jsx(t,{componentName:`ContextMenu`,section:`i18n`}),`
`,x.jsx(t,{componentName:`ContextMenu`,section:`test`})]})}function b(n={}){let{wrapper:f}={..._(),...n.components};return f?x.jsx(f,{...n,children:x.jsx(y,{...n})}):y(n)}var x;function S(){return(S=n((()=>{x=f(),e(),h(),o(),l(),g()})))()}S();export{b as default};