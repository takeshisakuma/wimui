"use client";
import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{An as f}from"./iframe-D8bTw1uu.js";import{L as e,R as g,d,h,m,n as s,u}from"./blocks-DauLqfvo.js";import{n as l,t as c}from"./T-BXLsDS-i.js";import{n as o,t}from"./Docgen-BTjC-PyZ.js";import{a,i,n as p,r,t as _}from"./Toast.stories-CidBRiIY.js";function v(n){let f={code:`code`,h2:`h2`,h3:`h3`,pre:`pre`,...g(),...n.components};return b.jsxs(b.Fragment,{children:[b.jsx(u,{of:r}),`
`,b.jsx(m,{}),`
`,b.jsx(`p`,{children:b.jsx(c,{k:`doc.toast_long_desc`})}),`
`,b.jsx(d,{}),`
`,b.jsx(t,{componentName:`Toast`,section:`props`}),`
`,b.jsx(f.h2,{id:``,children:b.jsx(c,{k:`doc.design_intent_title`})}),`
`,b.jsx(`p`,{children:b.jsx(c,{k:`doc.toast_design_intent`})}),`
`,b.jsx(f.h2,{id:`-1`,children:b.jsx(c,{k:`doc.choice_matrix_title`})}),`
`,b.jsx(`p`,{children:b.jsx(c,{k:`doc.toast_choice_matrix_desc`})}),`
`,b.jsxs(`table`,{children:[b.jsx(`thead`,{children:b.jsxs(`tr`,{children:[b.jsx(`th`,{children:b.jsx(c,{k:`doc.component`})}),b.jsx(`th`,{children:b.jsx(c,{k:`doc.usage_scenario`})})]})}),b.jsxs(`tbody`,{children:[b.jsxs(`tr`,{children:[b.jsx(`td`,{children:b.jsx(`b`,{children:`Toast`})}),b.jsx(`td`,{children:b.jsx(c,{k:`doc.toast_choice_toast_when`})})]}),b.jsxs(`tr`,{children:[b.jsx(`td`,{children:b.jsx(`b`,{children:`Snackbar`})}),b.jsx(`td`,{children:b.jsx(c,{k:`doc.toast_choice_snackbar_when`})})]}),b.jsxs(`tr`,{children:[b.jsx(`td`,{children:b.jsx(`b`,{children:`Alert`})}),b.jsx(`td`,{children:b.jsx(c,{k:`doc.toast_choice_alert_when`})})]})]})]}),`
`,b.jsx(t,{componentName:`Toast`,section:`anatomy`}),`
`,b.jsx(f.h2,{id:`-2`,children:b.jsx(c,{k:`doc.a11y_spec_title`})}),`
`,b.jsx(`ul`,{children:b.jsx(`li`,{children:b.jsx(c,{k:`doc.toast_a11y_status`})})}),`
`,b.jsx(f.h2,{id:`-3`,children:b.jsx(c,{k:`doc.real_world_scenarios_title`})}),`
`,b.jsxs(`table`,{children:[b.jsx(`thead`,{children:b.jsxs(`tr`,{children:[b.jsx(`th`,{children:b.jsx(c,{k:`doc.usage_scenario`})}),b.jsx(`th`,{children:b.jsx(c,{k:`doc.description`})})]})}),b.jsxs(`tbody`,{children:[b.jsxs(`tr`,{children:[b.jsx(`td`,{children:b.jsx(`b`,{children:b.jsx(c,{k:`doc.scenario_save_title`})})}),b.jsx(`td`,{children:b.jsx(c,{k:`doc.toast_scenario_save`})})]}),b.jsxs(`tr`,{children:[b.jsx(`td`,{children:b.jsx(`b`,{children:b.jsx(c,{k:`doc.scenario_copy_title`})})}),b.jsx(`td`,{children:b.jsx(c,{k:`doc.toast_scenario_copy`})})]})]})]}),`
`,b.jsx(f.h2,{id:`-4`,children:b.jsx(c,{k:`doc.best_practices_title`})}),`
`,b.jsxs(`ul`,{children:[b.jsx(`li`,{children:b.jsx(c,{k:`doc.toast_best_practice_1`})}),b.jsx(`li`,{children:b.jsx(c,{k:`doc.toast_best_practice_2`})}),b.jsx(`li`,{children:b.jsx(c,{k:`doc.toast_best_practice_3`})})]}),`
`,b.jsx(f.h2,{id:`-5`,children:b.jsx(c,{k:`doc.toast_system_usage`})}),`
`,b.jsx(`p`,{children:b.jsx(c,{k:`doc.toast_system_usage_desc`})}),`
`,b.jsx(f.pre,{children:b.jsx(f.code,{className:`language-tsx`,children:`import { ToastProvider, useToast } from "wimui";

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
`,b.jsx(f.h2,{id:`-6`,children:b.jsx(c,{k:`doc.variations`})}),`
`,b.jsx(`p`,{children:b.jsx(c,{k:`doc.toast_variants_desc`})}),`
`,b.jsx(f.h3,{id:`-7`,children:b.jsx(c,{k:`doc.success`})}),`
`,b.jsx(s,{of:p}),`
`,b.jsx(f.h3,{id:`-8`,children:b.jsx(c,{k:`doc.warning`})}),`
`,b.jsx(s,{of:i}),`
`,b.jsx(f.h3,{id:`-9`,children:b.jsx(c,{k:`doc.error`})}),`
`,b.jsx(s,{of:_}),`
`,b.jsx(t,{componentName:`Toast`,section:`tokens`}),`
`,b.jsx(f.h2,{id:`-10`,children:b.jsx(c,{k:`doc.keyboard_nav_title`})}),`
`,b.jsx(`p`,{children:b.jsx(c,{k:`doc.toast_keyboard_desc`})}),`
`,b.jsx(t,{componentName:`Toast`,section:`i18n`}),`
`,b.jsx(t,{componentName:`Toast`,section:`test`})]})}function y(n={}){let{wrapper:f}={...g(),...n.components};return f?b.jsx(f,{...n,children:b.jsx(v,{...n})}):v(n)}var b;function x(){return(x=n((()=>{b=f(),e(),h(),a(),l(),o()})))()}x();export{y as default};