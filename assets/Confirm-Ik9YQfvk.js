"use client";
import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{An as d}from"./iframe-D8bTw1uu.js";import{L as e,R as a,h,m,n as o,u}from"./blocks-DauLqfvo.js";import{n as c,t as l}from"./T-BXLsDS-i.js";import{n as s,t}from"./Docgen-BTjC-PyZ.js";import{i,n as p,r,t as f}from"./Confirm.stories-D1MTSZ5h.js";function g(n){let d={code:`code`,h2:`h2`,pre:`pre`,...a(),...n.components};return v.jsxs(v.Fragment,{children:[v.jsx(u,{of:f}),`
`,v.jsx(m,{}),`
`,v.jsx(`p`,{children:v.jsx(l,{k:`doc.confirm_long_desc`})}),`
`,v.jsx(o,{of:p}),`
`,v.jsx(d.h2,{id:``,children:v.jsx(l,{k:`doc.design_intent_title`})}),`
`,v.jsx(`p`,{children:v.jsx(l,{k:`doc.confirm_design_intent`})}),`
`,v.jsx(d.h2,{id:`-1`,children:v.jsx(l,{k:`doc.choice_matrix_title`})}),`
`,v.jsx(`p`,{children:v.jsx(l,{k:`doc.confirm_choice_matrix_desc`})}),`
`,v.jsxs(`table`,{children:[v.jsx(`thead`,{children:v.jsxs(`tr`,{children:[v.jsx(`th`,{children:v.jsx(l,{k:`doc.component`})}),v.jsx(`th`,{children:v.jsx(l,{k:`doc.usage_scenario`})})]})}),v.jsxs(`tbody`,{children:[v.jsxs(`tr`,{children:[v.jsx(`td`,{children:v.jsx(`b`,{children:`Confirm`})}),v.jsx(`td`,{children:v.jsx(l,{k:`doc.confirm_choice_confirm_when`})})]}),v.jsxs(`tr`,{children:[v.jsx(`td`,{children:v.jsx(`b`,{children:`Popconfirm`})}),v.jsx(`td`,{children:v.jsx(l,{k:`doc.confirm_choice_popconfirm_when`})})]}),v.jsxs(`tr`,{children:[v.jsx(`td`,{children:v.jsx(`b`,{children:`Dialog`})}),v.jsx(`td`,{children:v.jsx(l,{k:`doc.confirm_choice_dialog_when`})})]})]})]}),`
`,v.jsx(t,{componentName:`ConfirmProvider`,section:`anatomy`}),`
`,v.jsx(d.h2,{id:`-2`,children:v.jsx(l,{k:`doc.a11y_spec_title`})}),`
`,v.jsxs(`ul`,{children:[v.jsx(`li`,{children:v.jsx(l,{k:`doc.confirm_a11y_role`})}),v.jsx(`li`,{children:v.jsx(l,{k:`doc.confirm_a11y_focus`})})]}),`
`,v.jsx(d.h2,{id:`-3`,children:v.jsx(l,{k:`doc.real_world_scenarios_title`})}),`
`,v.jsxs(`table`,{children:[v.jsx(`thead`,{children:v.jsxs(`tr`,{children:[v.jsx(`th`,{children:v.jsx(l,{k:`doc.usage_scenario`})}),v.jsx(`th`,{children:v.jsx(l,{k:`doc.description`})})]})}),v.jsxs(`tbody`,{children:[v.jsxs(`tr`,{children:[v.jsx(`td`,{children:v.jsx(`b`,{children:v.jsx(l,{k:`doc.scenario_delete_title`})})}),v.jsx(`td`,{children:v.jsx(l,{k:`doc.confirm_scenario_delete`})})]}),v.jsxs(`tr`,{children:[v.jsx(`td`,{children:v.jsx(`b`,{children:v.jsx(l,{k:`doc.scenario_status_title`})})}),v.jsx(`td`,{children:v.jsx(l,{k:`doc.confirm_scenario_publish`})})]})]})]}),`
`,v.jsx(d.h2,{id:`-4`,children:v.jsx(l,{k:`doc.best_practices_title`})}),`
`,v.jsxs(`ul`,{children:[v.jsx(`li`,{children:v.jsx(l,{k:`doc.confirm_best_practice_1`})}),v.jsx(`li`,{children:v.jsx(l,{k:`doc.confirm_best_practice_2`})})]}),`
`,v.jsx(d.h2,{id:`-5`,children:v.jsx(l,{k:`doc.usage`})}),`
`,v.jsx(`p`,{children:v.jsx(l,{k:`doc.confirm_usage_desc`})}),`
`,v.jsx(d.pre,{children:v.jsx(d.code,{className:`language-tsx`,children:`import { Button, ConfirmProvider, useConfirm, WimProvider } from "wimui";

// Once, near the root
<WimProvider>
  <ConfirmProvider>
    <App />
  </ConfirmProvider>
</WimProvider>;

// Anywhere below it
const DeleteButton = ({ id }: { id: string }) => {
  const confirm = useConfirm();
  const onDelete = async () => {
    const ok = await confirm({
      title: "Delete “Q3-report.pdf”?",
      description: "The 6 people it is shared with lose access. This cannot be undone.",
      confirmLabel: "Delete",
      intent: "danger",
    });
    if (ok) await deleteFile(id);
  };
  return <Button variant="ghost" intent="danger" onClick={onDelete}>Delete</Button>;
};
`})}),`
`,v.jsx(t,{componentName:`ConfirmProvider`,section:`props`}),`
`,v.jsx(d.h2,{id:`-6`,children:v.jsx(l,{k:`doc.example`})}),`
`,v.jsx(`p`,{children:v.jsx(l,{k:`doc.confirm_ex_publish_desc`})}),`
`,v.jsx(o,{of:r}),`
`,v.jsx(t,{componentName:`ConfirmProvider`,section:`tokens`}),`
`,v.jsx(d.h2,{id:`-7`,children:v.jsx(l,{k:`doc.keyboard_nav_title`})}),`
`,v.jsx(`p`,{children:v.jsx(l,{k:`doc.confirm_keyboard_desc`})}),`
`,v.jsx(t,{componentName:`ConfirmProvider`,section:`i18n`}),`
`,v.jsx(t,{componentName:`ConfirmProvider`,section:`test`})]})}function _(n={}){let{wrapper:d}={...a(),...n.components};return d?v.jsx(d,{...n,children:v.jsx(g,{...n})}):g(n)}var v;function y(){return(y=n((()=>{v=d(),e(),h(),i(),c(),s()})))()}y();export{_ as default};