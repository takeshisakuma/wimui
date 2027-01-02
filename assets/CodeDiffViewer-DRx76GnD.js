"use client";
import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{An as d}from"./iframe-D8bTw1uu.js";import{L as e,R as g,h,m,n as p,u}from"./blocks-DauLqfvo.js";import{n as c,t as l}from"./T-BXLsDS-i.js";import{n as _,t}from"./Docgen-BTjC-PyZ.js";import{a,i,n as f,o,r,s,t as v}from"./CodeDiffViewer.stories-CBr8sGzz.js";function y(n){let d={code:`code`,h2:`h2`,pre:`pre`,...g(),...n.components};return x.jsxs(x.Fragment,{children:[x.jsx(u,{of:v}),`
`,x.jsx(m,{}),`
`,x.jsx(`p`,{children:x.jsx(l,{k:`docs_ai:doc.codediff_intro`})}),`
`,x.jsx(t,{componentName:`CodeDiffViewer`,section:`import`}),`
`,x.jsx(p,{of:a}),`
`,x.jsx(d.h2,{id:``,children:x.jsx(l,{k:`common:doc.design_intent_title`})}),`
`,x.jsx(`p`,{children:x.jsx(l,{k:`docs_ai:doc.codediff_design_intent`})}),`
`,x.jsx(d.h2,{id:`-1`,children:x.jsx(l,{k:`common:doc.choice_matrix_title`})}),`
`,x.jsxs(`table`,{children:[x.jsx(`thead`,{children:x.jsxs(`tr`,{children:[x.jsx(`th`,{children:x.jsx(l,{k:`common:doc.usage`})}),x.jsx(`th`,{children:x.jsx(l,{k:`common:doc.recommendation`})})]})}),x.jsxs(`tbody`,{children:[x.jsxs(`tr`,{children:[x.jsx(`td`,{children:x.jsx(l,{k:`docs_ai:doc.codediff_choice_ai`})}),x.jsxs(`td`,{children:[`CodeDiffViewer + `,x.jsx(`code`,{children:`onApply`}),` / `,x.jsx(`code`,{children:`onReject`})]})]}),x.jsxs(`tr`,{children:[x.jsx(`td`,{children:x.jsx(l,{k:`docs_ai:doc.codediff_choice_readonly`})}),x.jsx(`td`,{children:`CodeDiffViewer`})]}),x.jsxs(`tr`,{children:[x.jsx(`td`,{children:x.jsx(l,{k:`docs_ai:doc.codediff_choice_codeblock`})}),x.jsx(`td`,{children:`CodeBlock`})]}),x.jsxs(`tr`,{children:[x.jsx(`td`,{children:x.jsx(l,{k:`docs_ai:doc.codediff_choice_json`})}),x.jsx(`td`,{children:`JsonDiffViewer`})]})]})]}),`
`,x.jsx(t,{componentName:`CodeDiffViewer`,section:`anatomy`}),`
`,x.jsx(d.h2,{id:`-2`,children:x.jsx(l,{k:`common:doc.a11y_spec_title`})}),`
`,x.jsxs(`ul`,{children:[x.jsx(`li`,{children:x.jsx(l,{k:`docs_ai:doc.codediff_a11y_1`})}),x.jsx(`li`,{children:x.jsx(l,{k:`docs_ai:doc.codediff_a11y_2`})}),x.jsx(`li`,{children:x.jsx(l,{k:`docs_ai:doc.codediff_a11y_3`})}),x.jsx(`li`,{children:x.jsx(l,{k:`docs_ai:doc.codediff_a11y_4`})}),x.jsx(`li`,{children:x.jsx(l,{k:`docs_ai:doc.codediff_a11y_5`})})]}),`
`,x.jsx(d.h2,{id:`-3`,children:x.jsx(l,{k:`common:doc.real_world_scenarios_title`})}),`
`,x.jsxs(`table`,{children:[x.jsx(`thead`,{children:x.jsxs(`tr`,{children:[x.jsx(`th`,{children:x.jsx(l,{k:`common:doc.scenario`})}),x.jsx(`th`,{children:x.jsx(l,{k:`common:doc.summary`})})]})}),x.jsxs(`tbody`,{children:[x.jsxs(`tr`,{children:[x.jsx(`td`,{children:x.jsx(`strong`,{children:x.jsx(l,{k:`docs_ai:doc.codediff_scenario_1_title`})})}),x.jsx(`td`,{children:x.jsx(l,{k:`docs_ai:doc.codediff_scenario_1_desc`})})]}),x.jsxs(`tr`,{children:[x.jsx(`td`,{children:x.jsx(`strong`,{children:x.jsx(l,{k:`docs_ai:doc.codediff_scenario_2_title`})})}),x.jsx(`td`,{children:x.jsx(l,{k:`docs_ai:doc.codediff_scenario_2_desc`})})]})]})]}),`
`,x.jsx(d.h2,{id:`-4`,children:x.jsx(l,{k:`common:doc.best_practices_title`})}),`
`,x.jsxs(`ul`,{children:[x.jsx(`li`,{children:x.jsx(l,{k:`docs_ai:doc.codediff_practice_1`})}),x.jsx(`li`,{children:x.jsx(l,{k:`docs_ai:doc.codediff_practice_2`})}),x.jsx(`li`,{children:x.jsx(l,{k:`docs_ai:doc.codediff_content_guidelines_1`})}),x.jsx(`li`,{children:x.jsx(l,{k:`docs_ai:doc.codediff_practice_focus`})})]}),`
`,x.jsx(d.pre,{children:x.jsx(d.code,{className:`language-tsx`,children:`import { useRef, useState } from "react";
import { PromptInput } from "wimui/ai";
import { CodeDiffViewer } from "wimui/ai/code-diff-viewer";

function Review({ before, after }: { before: string; after: string }) {
  const requestRef = useRef<HTMLTextAreaElement>(null);
  const [open, setOpen] = useState(true);

  const reject = () => {
    setOpen(false); // the Reject button that had focus is removed
    requestRef.current?.focus();
  };

  return (
    <>
      <CodeDiffViewer before={before} after={after} onReject={open ? reject : undefined} />
      <PromptInput ref={requestRef} label="Your request" />
    </>
  );
}
`})}),`
`,x.jsx(d.h2,{id:`-5`,children:x.jsx(l,{k:`common:doc.variations`})}),`
`,x.jsx(p,{of:f}),`
`,x.jsx(p,{of:o}),`
`,x.jsx(p,{of:i}),`
`,x.jsx(p,{of:r}),`
`,x.jsx(t,{componentName:`CodeDiffViewer`,section:`props`}),`
`,x.jsx(t,{componentName:`CodeDiffViewer`,section:`tokens`}),`
`,x.jsx(d.h2,{id:`-6`,children:x.jsx(l,{k:`common:doc.responsive_title`})}),`
`,x.jsx(`p`,{children:x.jsx(l,{k:`docs_ai:doc.codediff_responsive`})}),`
`,x.jsx(d.h2,{id:`-7`,children:x.jsx(l,{k:`common:doc.keyboard_nav_title`})}),`
`,x.jsxs(`table`,{children:[x.jsx(`thead`,{children:x.jsxs(`tr`,{children:[x.jsx(`th`,{children:x.jsx(l,{k:`common:doc.key`})}),x.jsx(`th`,{children:x.jsx(l,{k:`common:doc.summary`})})]})}),x.jsxs(`tbody`,{children:[x.jsxs(`tr`,{children:[x.jsx(`td`,{children:x.jsx(`code`,{children:`Tab`})}),x.jsx(`td`,{children:x.jsx(l,{k:`docs_ai:doc.codediff_kb_tab`})})]}),x.jsxs(`tr`,{children:[x.jsx(`td`,{children:x.jsx(`code`,{children:`Enter / Space`})}),x.jsx(`td`,{children:x.jsx(l,{k:`docs_ai:doc.codediff_kb_activate`})})]})]})]}),`
`,x.jsx(t,{componentName:`CodeDiffViewer`,section:`i18n`}),`
`,x.jsx(t,{componentName:`CodeDiffViewer`,section:`test`})]})}function b(n={}){let{wrapper:d}={...g(),...n.components};return d?x.jsx(d,{...n,children:x.jsx(y,{...n})}):y(n)}var x;function S(){return(S=n((()=>{x=d(),e(),h(),s(),c(),_()})))()}S();export{b as default};