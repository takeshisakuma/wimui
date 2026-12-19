"use client";
import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{On as t}from"./iframe-BH5xGdKt.js";import{L as n,R as r,d as i,h as a,m as o,n as s,u as c}from"./blocks-NurQNuxa.js";import{n as l,t as u}from"./T-ClJBVhwR.js";import{n as d,t as f}from"./Docgen-Dn93mCiO.js";import{a as p,i as m,n as h,o as g,r as _,t as v}from"./Snackbar.stories-Cz6jL3yO.js";function y(e){let t={code:`code`,h2:`h2`,h3:`h3`,pre:`pre`,...r(),...e.components};return x.jsxs(x.Fragment,{children:[x.jsx(c,{of:_}),`
`,x.jsx(o,{}),`
`,x.jsx(`p`,{children:x.jsx(u,{k:`doc.snackbar_long_desc`})}),`
`,x.jsx(i,{}),`
`,x.jsx(f,{componentName:`Snackbar`,section:`props`}),`
`,x.jsx(t.h2,{id:``,children:x.jsx(u,{k:`doc.design_intent_title`})}),`
`,x.jsx(`p`,{children:x.jsx(u,{k:`doc.snackbar_design_intent`})}),`
`,x.jsx(t.h2,{id:`-1`,children:x.jsx(u,{k:`doc.choice_matrix_title`})}),`
`,x.jsx(`p`,{children:x.jsx(u,{k:`doc.snackbar_choice_matrix_desc`})}),`
`,x.jsxs(`table`,{children:[x.jsx(`thead`,{children:x.jsxs(`tr`,{children:[x.jsx(`th`,{children:x.jsx(u,{k:`doc.component`})}),x.jsx(`th`,{children:x.jsx(u,{k:`doc.usage_scenario`})})]})}),x.jsxs(`tbody`,{children:[x.jsxs(`tr`,{children:[x.jsx(`td`,{children:x.jsx(`b`,{children:`Snackbar`})}),x.jsx(`td`,{children:x.jsx(u,{k:`doc.snackbar_choice_snackbar_when`})})]}),x.jsxs(`tr`,{children:[x.jsx(`td`,{children:x.jsx(`b`,{children:`Toast`})}),x.jsx(`td`,{children:x.jsx(u,{k:`doc.snackbar_choice_toast_when`})})]}),x.jsxs(`tr`,{children:[x.jsx(`td`,{children:x.jsx(`b`,{children:`Dialog`})}),x.jsx(`td`,{children:x.jsx(u,{k:`doc.snackbar_choice_dialog_when`})})]})]})]}),`
`,x.jsx(f,{componentName:`Snackbar`,section:`anatomy`}),`
`,x.jsx(t.h2,{id:`-2`,children:x.jsx(u,{k:`doc.a11y_spec_title`})}),`
`,x.jsx(`ul`,{children:x.jsx(`li`,{children:x.jsx(u,{k:`doc.snackbar_a11y_polite`})})}),`
`,x.jsx(t.h2,{id:`-3`,children:x.jsx(u,{k:`doc.real_world_scenarios_title`})}),`
`,x.jsxs(`table`,{children:[x.jsx(`thead`,{children:x.jsxs(`tr`,{children:[x.jsx(`th`,{children:x.jsx(u,{k:`doc.usage_scenario`})}),x.jsx(`th`,{children:x.jsx(u,{k:`doc.description`})})]})}),x.jsxs(`tbody`,{children:[x.jsxs(`tr`,{children:[x.jsx(`td`,{children:x.jsx(`b`,{children:x.jsx(u,{k:`doc.scenario_undo_title`})})}),x.jsx(`td`,{children:x.jsx(u,{k:`doc.snackbar_scenario_undo`})})]}),x.jsxs(`tr`,{children:[x.jsx(`td`,{children:x.jsx(`b`,{children:x.jsx(u,{k:`doc.scenario_refresh_title`})})}),x.jsx(`td`,{children:x.jsx(u,{k:`doc.snackbar_scenario_refresh`})})]})]})]}),`
`,x.jsx(t.h2,{id:`-4`,children:x.jsx(u,{k:`doc.best_practices_title`})}),`
`,x.jsxs(`ul`,{children:[x.jsx(`li`,{children:x.jsx(u,{k:`doc.snackbar_best_practice_1`})}),x.jsx(`li`,{children:x.jsx(u,{k:`doc.snackbar_best_practice_2`})})]}),`
`,x.jsx(t.h2,{id:`-5`,children:x.jsx(u,{k:`doc.variations`})}),`
`,x.jsx(`p`,{children:x.jsx(u,{k:`doc.snackbar_var_desc`})}),`
`,x.jsx(t.h3,{id:`-6`,children:x.jsx(u,{k:`doc.success`})}),`
`,x.jsx(s,{of:m}),`
`,x.jsx(t.h3,{id:`-7`,children:x.jsx(u,{k:`doc.error`})}),`
`,x.jsx(s,{of:v}),`
`,x.jsx(t.h3,{id:`-8`,children:x.jsx(u,{k:`doc.warning`})}),`
`,x.jsx(s,{of:p}),`
`,x.jsx(t.h3,{id:`-9`,children:x.jsx(u,{k:`doc.info`})}),`
`,x.jsx(s,{of:h}),`
`,x.jsx(t.h2,{id:`-10`,children:x.jsx(u,{k:`doc.snackbar_adv_title`})}),`
`,x.jsx(`p`,{children:x.jsx(u,{k:`doc.snackbar_adv_desc`})}),`
`,x.jsx(t.pre,{children:x.jsx(t.code,{className:`language-tsx`,children:`import { SnackbarProvider, useSnackbar } from "wimui";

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
`,x.jsx(f,{componentName:`Snackbar`,section:`tokens`}),`
`,x.jsx(t.h2,{id:`-11`,children:x.jsx(u,{k:`doc.keyboard_nav_title`})}),`
`,x.jsx(`p`,{children:x.jsx(u,{k:`doc.snackbar_keyboard_desc`})}),`
`,x.jsx(f,{componentName:`Snackbar`,section:`i18n`}),`
`,x.jsx(f,{componentName:`Snackbar`,section:`test`})]})}function b(e={}){let{wrapper:t}={...r(),...e.components};return t?x.jsx(t,{...e,children:x.jsx(y,{...e})}):y(e)}var x;function S(){return(S=e((()=>{x=t(),n(),a(),g(),l(),d()})))()}S();export{b as default};