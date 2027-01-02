"use client";
import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{An as f}from"./iframe-D8bTw1uu.js";import{L as e,R as _,d,h,m,n as s,u}from"./blocks-DauLqfvo.js";import{n as l,t as c}from"./T-BXLsDS-i.js";import{n as g,t}from"./Docgen-BTjC-PyZ.js";import{a,i,n as p,o,r,t as v}from"./Snackbar.stories-CCIqPVPq.js";function y(n){let f={code:`code`,h2:`h2`,h3:`h3`,pre:`pre`,..._(),...n.components};return x.jsxs(x.Fragment,{children:[x.jsx(u,{of:r}),`
`,x.jsx(m,{}),`
`,x.jsx(`p`,{children:x.jsx(c,{k:`doc.snackbar_long_desc`})}),`
`,x.jsx(d,{}),`
`,x.jsx(t,{componentName:`Snackbar`,section:`props`}),`
`,x.jsx(f.h2,{id:``,children:x.jsx(c,{k:`doc.design_intent_title`})}),`
`,x.jsx(`p`,{children:x.jsx(c,{k:`doc.snackbar_design_intent`})}),`
`,x.jsx(f.h2,{id:`-1`,children:x.jsx(c,{k:`doc.choice_matrix_title`})}),`
`,x.jsx(`p`,{children:x.jsx(c,{k:`doc.snackbar_choice_matrix_desc`})}),`
`,x.jsxs(`table`,{children:[x.jsx(`thead`,{children:x.jsxs(`tr`,{children:[x.jsx(`th`,{children:x.jsx(c,{k:`doc.component`})}),x.jsx(`th`,{children:x.jsx(c,{k:`doc.usage_scenario`})})]})}),x.jsxs(`tbody`,{children:[x.jsxs(`tr`,{children:[x.jsx(`td`,{children:x.jsx(`b`,{children:`Snackbar`})}),x.jsx(`td`,{children:x.jsx(c,{k:`doc.snackbar_choice_snackbar_when`})})]}),x.jsxs(`tr`,{children:[x.jsx(`td`,{children:x.jsx(`b`,{children:`Toast`})}),x.jsx(`td`,{children:x.jsx(c,{k:`doc.snackbar_choice_toast_when`})})]}),x.jsxs(`tr`,{children:[x.jsx(`td`,{children:x.jsx(`b`,{children:`Dialog`})}),x.jsx(`td`,{children:x.jsx(c,{k:`doc.snackbar_choice_dialog_when`})})]})]})]}),`
`,x.jsx(t,{componentName:`Snackbar`,section:`anatomy`}),`
`,x.jsx(f.h2,{id:`-2`,children:x.jsx(c,{k:`doc.a11y_spec_title`})}),`
`,x.jsx(`ul`,{children:x.jsx(`li`,{children:x.jsx(c,{k:`doc.snackbar_a11y_polite`})})}),`
`,x.jsx(f.h2,{id:`-3`,children:x.jsx(c,{k:`doc.real_world_scenarios_title`})}),`
`,x.jsxs(`table`,{children:[x.jsx(`thead`,{children:x.jsxs(`tr`,{children:[x.jsx(`th`,{children:x.jsx(c,{k:`doc.usage_scenario`})}),x.jsx(`th`,{children:x.jsx(c,{k:`doc.description`})})]})}),x.jsxs(`tbody`,{children:[x.jsxs(`tr`,{children:[x.jsx(`td`,{children:x.jsx(`b`,{children:x.jsx(c,{k:`doc.scenario_undo_title`})})}),x.jsx(`td`,{children:x.jsx(c,{k:`doc.snackbar_scenario_undo`})})]}),x.jsxs(`tr`,{children:[x.jsx(`td`,{children:x.jsx(`b`,{children:x.jsx(c,{k:`doc.scenario_refresh_title`})})}),x.jsx(`td`,{children:x.jsx(c,{k:`doc.snackbar_scenario_refresh`})})]})]})]}),`
`,x.jsx(f.h2,{id:`-4`,children:x.jsx(c,{k:`doc.best_practices_title`})}),`
`,x.jsxs(`ul`,{children:[x.jsx(`li`,{children:x.jsx(c,{k:`doc.snackbar_best_practice_1`})}),x.jsx(`li`,{children:x.jsx(c,{k:`doc.snackbar_best_practice_2`})})]}),`
`,x.jsx(f.h2,{id:`-5`,children:x.jsx(c,{k:`doc.variations`})}),`
`,x.jsx(`p`,{children:x.jsx(c,{k:`doc.snackbar_var_desc`})}),`
`,x.jsx(f.h3,{id:`-6`,children:x.jsx(c,{k:`doc.success`})}),`
`,x.jsx(s,{of:i}),`
`,x.jsx(f.h3,{id:`-7`,children:x.jsx(c,{k:`doc.error`})}),`
`,x.jsx(s,{of:v}),`
`,x.jsx(f.h3,{id:`-8`,children:x.jsx(c,{k:`doc.warning`})}),`
`,x.jsx(s,{of:a}),`
`,x.jsx(f.h3,{id:`-9`,children:x.jsx(c,{k:`doc.info`})}),`
`,x.jsx(s,{of:p}),`
`,x.jsx(f.h2,{id:`-10`,children:x.jsx(c,{k:`doc.snackbar_adv_title`})}),`
`,x.jsx(`p`,{children:x.jsx(c,{k:`doc.snackbar_adv_desc`})}),`
`,x.jsx(f.pre,{children:x.jsx(f.code,{className:`language-tsx`,children:`import { SnackbarProvider, useSnackbar } from "wimui";

const MyComponent = () => {
  const { showMessage } = useSnackbar();

  return (
    <button
      onClick={() =>
        showMessage({
          message: "Data saved",
          intent: "success",
          actionLabel: "Undo",
        })
      }
    >
      Show Snackbar
    </button>
  );
};
`})}),`
`,x.jsx(t,{componentName:`Snackbar`,section:`tokens`}),`
`,x.jsx(f.h2,{id:`-11`,children:x.jsx(c,{k:`doc.keyboard_nav_title`})}),`
`,x.jsx(`p`,{children:x.jsx(c,{k:`doc.snackbar_keyboard_desc`})}),`
`,x.jsx(t,{componentName:`Snackbar`,section:`i18n`}),`
`,x.jsx(t,{componentName:`Snackbar`,section:`test`})]})}function b(n={}){let{wrapper:f}={..._(),...n.components};return f?x.jsx(f,{...n,children:x.jsx(y,{...n})}):y(n)}var x;function S(){return(S=n((()=>{x=f(),e(),h(),o(),l(),g()})))()}S();export{b as default};