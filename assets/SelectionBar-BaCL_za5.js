"use client";
import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{On as t}from"./iframe-BH5xGdKt.js";import{L as n,R as r,d as i,h as a,i as o,m as s,n as c,u as l}from"./blocks-NurQNuxa.js";import{n as u,t as d}from"./T-ClJBVhwR.js";import{n as f,t as p}from"./Docgen-Dn93mCiO.js";import{i as m,n as h,r as g,t as _}from"./SelectionBar.stories-BE5A7cEY.js";function v(e){let t={code:`code`,h2:`h2`,pre:`pre`,...r(),...e.components};return b.jsxs(b.Fragment,{children:[b.jsx(l,{of:h}),`
`,b.jsx(s,{}),`
`,b.jsx(`p`,{style:{margin:`0 0 16px 0`,fontSize:`var(--wim-font-size-lg)`,lineHeight:`var(--wim-line-height-loose)`,color:`var(--wim-color-text-secondary)`},children:b.jsx(d,{k:`doc.selectionBar_title`})}),`
`,b.jsx(`p`,{children:b.jsx(d,{k:`doc.selectionBar_long_desc`})}),`
`,b.jsx(c,{of:g}),`
`,b.jsx(t.h2,{id:``,children:b.jsx(d,{k:`doc.design_intent_title`})}),`
`,b.jsx(`p`,{children:b.jsx(d,{k:`doc.selectionBar_design_intent`})}),`
`,b.jsx(t.h2,{id:`-1`,children:b.jsx(d,{k:`doc.choice_matrix_title`})}),`
`,b.jsx(`p`,{children:b.jsx(d,{k:`doc.selectionBar_choice_matrix_desc`})}),`
`,b.jsxs(`table`,{children:[b.jsx(`thead`,{children:b.jsxs(`tr`,{children:[b.jsx(`th`,{children:b.jsx(d,{k:`doc.component`})}),b.jsx(`th`,{children:b.jsx(d,{k:`doc.usage_scenario`})})]})}),b.jsxs(`tbody`,{children:[b.jsxs(`tr`,{children:[b.jsx(`td`,{children:b.jsx(`b`,{children:`SelectionBar`})}),b.jsx(`td`,{children:b.jsx(d,{k:`doc.selectionBar_choice_self_when`})})]}),b.jsxs(`tr`,{children:[b.jsx(`td`,{children:b.jsx(`b`,{children:`DataGrid`})}),b.jsx(`td`,{children:b.jsx(d,{k:`doc.selectionBar_choice_footer_when`})})]}),b.jsxs(`tr`,{children:[b.jsx(`td`,{children:b.jsx(`b`,{children:`Toolbar`})}),b.jsx(`td`,{children:b.jsx(d,{k:`doc.selectionBar_choice_toolbar_when`})})]})]})]}),`
`,b.jsx(p,{componentName:`SelectionBar`,section:`anatomy`}),`
`,b.jsx(t.h2,{id:`-2`,children:b.jsx(d,{k:`doc.a11y_spec_title`})}),`
`,b.jsx(`p`,{children:b.jsx(d,{k:`doc.selectionBar_a11y_desc`})}),`
`,b.jsx(t.h2,{id:`-3`,children:b.jsx(d,{k:`doc.real_world_scenarios_title`})}),`
`,b.jsxs(`table`,{children:[b.jsx(`thead`,{children:b.jsxs(`tr`,{children:[b.jsx(`th`,{children:b.jsx(d,{k:`doc.usage_scenario`})}),b.jsx(`th`,{children:b.jsx(d,{k:`doc.table_header_description`})})]})}),b.jsxs(`tbody`,{children:[b.jsxs(`tr`,{children:[b.jsx(`td`,{children:b.jsx(`strong`,{children:b.jsx(d,{k:`doc.selectionBar_scenario_1_title`})})}),b.jsx(`td`,{children:b.jsx(d,{k:`doc.selectionBar_scenario_1`})})]}),b.jsxs(`tr`,{children:[b.jsx(`td`,{children:b.jsx(`strong`,{children:b.jsx(d,{k:`doc.selectionBar_scenario_2_title`})})}),b.jsx(`td`,{children:b.jsx(d,{k:`doc.selectionBar_scenario_2`})})]})]})]}),`
`,b.jsx(t.h2,{id:`-4`,children:b.jsx(d,{k:`doc.best_practices_title`})}),`
`,b.jsxs(`ul`,{children:[b.jsx(`li`,{children:b.jsx(d,{k:`doc.selectionBar_best_practice_1`})}),b.jsx(`li`,{children:b.jsx(d,{k:`doc.selectionBar_best_practice_2`})}),b.jsx(`li`,{children:b.jsx(d,{k:`doc.selectionBar_best_practice_3`})})]}),`
`,b.jsx(i,{}),`
`,b.jsx(t.h2,{id:`-5`,children:b.jsx(d,{k:`doc.usage`})}),`
`,b.jsx(t.pre,{children:b.jsx(t.code,{className:`language-tsx`,children:`import { useState } from "react";
import { SelectionBar, DataGrid, Button, Stack, type DataGridColumn } from "wimui";

type Order = { id: string; customer: string; total: string };

const Orders = ({ orders, columns }: { orders: Order[]; columns: DataGridColumn<Order>[] }) => {
  const [selected, setSelected] = useState<string[]>([]);
  return (
    <Stack gap="xs">
      <SelectionBar count={selected.length} onClear={() => setSelected([])}>
        <Button variant="outline" size="sm">Print shipping labels</Button>
        <Button variant="outline" size="sm">Mark as shipped</Button>
      </SelectionBar>
      <DataGrid
        columns={columns}
        data={orders}
        rowKey="id"
        selection
        selectedRowKeys={selected}
        onSelectionChange={(keys) => setSelected(keys)}
      />
    </Stack>
  );
};
`})}),`
`,b.jsx(o,{of:_}),`
`,b.jsx(p,{componentName:`SelectionBar`,section:`props`}),`
`,b.jsx(p,{componentName:`SelectionBar`,section:`tokens`}),`
`,b.jsx(t.h2,{id:`-6`,children:b.jsx(d,{k:`doc.keyboard_nav_title`})}),`
`,b.jsx(`p`,{children:b.jsx(d,{k:`doc.selectionBar_keyboard_desc`})}),`
`,b.jsx(t.h2,{id:`-7`,children:b.jsx(d,{k:`doc.i18n_title`})}),`
`,b.jsx(`p`,{children:b.jsx(d,{k:`doc.selectionBar_i18n_desc`})}),`
`,b.jsx(p,{componentName:`SelectionBar`,section:`test`})]})}function y(e={}){let{wrapper:t}={...r(),...e.components};return t?b.jsx(t,{...e,children:b.jsx(v,{...e})}):v(e)}var b;function x(){return(x=e((()=>{b=t(),n(),a(),m(),u(),f()})))()}x();export{y as default};