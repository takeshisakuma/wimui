"use client";
import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{On as t}from"./iframe-BH5xGdKt.js";import{L as n,R as r,h as i,m as a,n as o,u as s}from"./blocks-NurQNuxa.js";import{n as c,t as l}from"./T-ClJBVhwR.js";import{n as u,t as d}from"./Docgen-Dn93mCiO.js";import{i as f,n as p,r as m,t as h}from"./Confirm.stories-Dvv8h0oT.js";function g(e){let t={code:`code`,h2:`h2`,pre:`pre`,...r(),...e.components};return v.jsxs(v.Fragment,{children:[v.jsx(s,{of:h}),`
`,v.jsx(a,{}),`
`,v.jsx(`p`,{children:v.jsx(l,{k:`doc.confirm_long_desc`})}),`
`,v.jsx(o,{of:p}),`
`,v.jsx(t.h2,{id:``,children:v.jsx(l,{k:`doc.design_intent_title`})}),`
`,v.jsx(`p`,{children:v.jsx(l,{k:`doc.confirm_design_intent`})}),`
`,v.jsx(t.h2,{id:`-1`,children:v.jsx(l,{k:`doc.choice_matrix_title`})}),`
`,v.jsx(`p`,{children:v.jsx(l,{k:`doc.confirm_choice_matrix_desc`})}),`
`,v.jsxs(`table`,{children:[v.jsx(`thead`,{children:v.jsxs(`tr`,{children:[v.jsx(`th`,{children:v.jsx(l,{k:`doc.component`})}),v.jsx(`th`,{children:v.jsx(l,{k:`doc.usage_scenario`})})]})}),v.jsxs(`tbody`,{children:[v.jsxs(`tr`,{children:[v.jsx(`td`,{children:v.jsx(`b`,{children:`Confirm`})}),v.jsx(`td`,{children:v.jsx(l,{k:`doc.confirm_choice_confirm_when`})})]}),v.jsxs(`tr`,{children:[v.jsx(`td`,{children:v.jsx(`b`,{children:`Popconfirm`})}),v.jsx(`td`,{children:v.jsx(l,{k:`doc.confirm_choice_popconfirm_when`})})]}),v.jsxs(`tr`,{children:[v.jsx(`td`,{children:v.jsx(`b`,{children:`Dialog`})}),v.jsx(`td`,{children:v.jsx(l,{k:`doc.confirm_choice_dialog_when`})})]})]})]}),`
`,v.jsx(d,{componentName:`ConfirmProvider`,section:`anatomy`}),`
`,v.jsx(t.h2,{id:`-2`,children:v.jsx(l,{k:`doc.a11y_spec_title`})}),`
`,v.jsxs(`ul`,{children:[v.jsx(`li`,{children:v.jsx(l,{k:`doc.confirm_a11y_role`})}),v.jsx(`li`,{children:v.jsx(l,{k:`doc.confirm_a11y_focus`})})]}),`
`,v.jsx(t.h2,{id:`-3`,children:v.jsx(l,{k:`doc.real_world_scenarios_title`})}),`
`,v.jsxs(`table`,{children:[v.jsx(`thead`,{children:v.jsxs(`tr`,{children:[v.jsx(`th`,{children:v.jsx(l,{k:`doc.usage_scenario`})}),v.jsx(`th`,{children:v.jsx(l,{k:`doc.description`})})]})}),v.jsxs(`tbody`,{children:[v.jsxs(`tr`,{children:[v.jsx(`td`,{children:v.jsx(`b`,{children:v.jsx(l,{k:`doc.scenario_delete_title`})})}),v.jsx(`td`,{children:v.jsx(l,{k:`doc.confirm_scenario_delete`})})]}),v.jsxs(`tr`,{children:[v.jsx(`td`,{children:v.jsx(`b`,{children:v.jsx(l,{k:`doc.scenario_status_title`})})}),v.jsx(`td`,{children:v.jsx(l,{k:`doc.confirm_scenario_publish`})})]})]})]}),`
`,v.jsx(t.h2,{id:`-4`,children:v.jsx(l,{k:`doc.best_practices_title`})}),`
`,v.jsxs(`ul`,{children:[v.jsx(`li`,{children:v.jsx(l,{k:`doc.confirm_best_practice_1`})}),v.jsx(`li`,{children:v.jsx(l,{k:`doc.confirm_best_practice_2`})})]}),`
`,v.jsx(t.h2,{id:`-5`,children:v.jsx(l,{k:`doc.usage`})}),`
`,v.jsx(`p`,{children:v.jsx(l,{k:`doc.confirm_usage_desc`})}),`
`,v.jsx(t.pre,{children:v.jsx(t.code,{className:`language-tsx`,children:`import { Button, ConfirmProvider, useConfirm, WimProvider } from "wimui";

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
`,v.jsx(d,{componentName:`ConfirmProvider`,section:`props`}),`
`,v.jsx(t.h2,{id:`-6`,children:v.jsx(l,{k:`doc.example`})}),`
`,v.jsx(`p`,{children:v.jsx(l,{k:`doc.confirm_ex_publish_desc`})}),`
`,v.jsx(o,{of:m}),`
`,v.jsx(d,{componentName:`ConfirmProvider`,section:`tokens`}),`
`,v.jsx(t.h2,{id:`-7`,children:v.jsx(l,{k:`doc.keyboard_nav_title`})}),`
`,v.jsx(`p`,{children:v.jsx(l,{k:`doc.confirm_keyboard_desc`})}),`
`,v.jsx(d,{componentName:`ConfirmProvider`,section:`i18n`}),`
`,v.jsx(d,{componentName:`ConfirmProvider`,section:`test`})]})}function _(e={}){let{wrapper:t}={...r(),...e.components};return t?v.jsx(t,{...e,children:v.jsx(g,{...e})}):g(e)}var v;function y(){return(y=e((()=>{v=t(),n(),i(),f(),c(),u()})))()}y();export{_ as default};