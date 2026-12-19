"use client";
import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{On as t}from"./iframe-BH5xGdKt.js";import{L as n,R as r,d as i,h as a,m as o,n as s,u as c}from"./blocks-NurQNuxa.js";import{n as l,t as u}from"./T-ClJBVhwR.js";import{n as d,t as f}from"./Docgen-Dn93mCiO.js";import{a as p,i as m,n as h,r as g,t as _}from"./Toast.stories-3Pc4ib2z.js";function v(e){let t={code:`code`,h2:`h2`,h3:`h3`,pre:`pre`,...r(),...e.components};return b.jsxs(b.Fragment,{children:[b.jsx(c,{of:g}),`
`,b.jsx(o,{}),`
`,b.jsx(`p`,{children:b.jsx(u,{k:`doc.toast_long_desc`})}),`
`,b.jsx(i,{}),`
`,b.jsx(f,{componentName:`Toast`,section:`props`}),`
`,b.jsx(t.h2,{id:``,children:b.jsx(u,{k:`doc.design_intent_title`})}),`
`,b.jsx(`p`,{children:b.jsx(u,{k:`doc.toast_design_intent`})}),`
`,b.jsx(t.h2,{id:`-1`,children:b.jsx(u,{k:`doc.choice_matrix_title`})}),`
`,b.jsx(`p`,{children:b.jsx(u,{k:`doc.toast_choice_matrix_desc`})}),`
`,b.jsxs(`table`,{children:[b.jsx(`thead`,{children:b.jsxs(`tr`,{children:[b.jsx(`th`,{children:b.jsx(u,{k:`doc.component`})}),b.jsx(`th`,{children:b.jsx(u,{k:`doc.usage_scenario`})})]})}),b.jsxs(`tbody`,{children:[b.jsxs(`tr`,{children:[b.jsx(`td`,{children:b.jsx(`b`,{children:`Toast`})}),b.jsx(`td`,{children:b.jsx(u,{k:`doc.toast_choice_toast_when`})})]}),b.jsxs(`tr`,{children:[b.jsx(`td`,{children:b.jsx(`b`,{children:`Snackbar`})}),b.jsx(`td`,{children:b.jsx(u,{k:`doc.toast_choice_snackbar_when`})})]}),b.jsxs(`tr`,{children:[b.jsx(`td`,{children:b.jsx(`b`,{children:`Alert`})}),b.jsx(`td`,{children:b.jsx(u,{k:`doc.toast_choice_alert_when`})})]})]})]}),`
`,b.jsx(f,{componentName:`Toast`,section:`anatomy`}),`
`,b.jsx(t.h2,{id:`-2`,children:b.jsx(u,{k:`doc.a11y_spec_title`})}),`
`,b.jsx(`ul`,{children:b.jsx(`li`,{children:b.jsx(u,{k:`doc.toast_a11y_status`})})}),`
`,b.jsx(t.h2,{id:`-3`,children:b.jsx(u,{k:`doc.real_world_scenarios_title`})}),`
`,b.jsxs(`table`,{children:[b.jsx(`thead`,{children:b.jsxs(`tr`,{children:[b.jsx(`th`,{children:b.jsx(u,{k:`doc.usage_scenario`})}),b.jsx(`th`,{children:b.jsx(u,{k:`doc.description`})})]})}),b.jsxs(`tbody`,{children:[b.jsxs(`tr`,{children:[b.jsx(`td`,{children:b.jsx(`b`,{children:b.jsx(u,{k:`doc.scenario_save_title`})})}),b.jsx(`td`,{children:b.jsx(u,{k:`doc.toast_scenario_save`})})]}),b.jsxs(`tr`,{children:[b.jsx(`td`,{children:b.jsx(`b`,{children:b.jsx(u,{k:`doc.scenario_copy_title`})})}),b.jsx(`td`,{children:b.jsx(u,{k:`doc.toast_scenario_copy`})})]})]})]}),`
`,b.jsx(t.h2,{id:`-4`,children:b.jsx(u,{k:`doc.best_practices_title`})}),`
`,b.jsxs(`ul`,{children:[b.jsx(`li`,{children:b.jsx(u,{k:`doc.toast_best_practice_1`})}),b.jsx(`li`,{children:b.jsx(u,{k:`doc.toast_best_practice_2`})})]}),`
`,b.jsx(t.h2,{id:`-5`,children:b.jsx(u,{k:`doc.toast_system_usage`})}),`
`,b.jsx(`p`,{children:b.jsx(u,{k:`doc.toast_system_usage_desc`})}),`
`,b.jsx(t.pre,{children:b.jsx(t.code,{className:`language-tsx`,children:`import { ToastProvider, useToast } from "wimui";

const MyComponent = () => {
  const { show } = useToast();

  return (
    <button
      onClick={() =>
        show({
          title: "Success",
          description: "Data has been successfully saved.",
          intent: "success",
        })
      }
    >
      Show Toast
    </button>
  );
};
`})}),`
`,b.jsx(t.h2,{id:`-6`,children:b.jsx(u,{k:`doc.variations`})}),`
`,b.jsx(`p`,{children:b.jsx(u,{k:`doc.toast_variants_desc`})}),`
`,b.jsx(t.h3,{id:`-7`,children:b.jsx(u,{k:`doc.success`})}),`
`,b.jsx(s,{of:h}),`
`,b.jsx(t.h3,{id:`-8`,children:b.jsx(u,{k:`doc.warning`})}),`
`,b.jsx(s,{of:m}),`
`,b.jsx(t.h3,{id:`-9`,children:b.jsx(u,{k:`doc.error`})}),`
`,b.jsx(s,{of:_}),`
`,b.jsx(f,{componentName:`Toast`,section:`tokens`}),`
`,b.jsx(t.h2,{id:`-10`,children:b.jsx(u,{k:`doc.keyboard_nav_title`})}),`
`,b.jsx(`p`,{children:b.jsx(u,{k:`doc.toast_keyboard_desc`})}),`
`,b.jsx(f,{componentName:`Toast`,section:`i18n`}),`
`,b.jsx(f,{componentName:`Toast`,section:`test`})]})}function y(e={}){let{wrapper:t}={...r(),...e.components};return t?b.jsx(t,{...e,children:b.jsx(v,{...e})}):v(e)}var b;function x(){return(x=e((()=>{b=t(),n(),a(),p(),l(),d()})))()}x();export{y as default};