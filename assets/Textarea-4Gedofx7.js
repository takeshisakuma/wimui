"use client";
import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{An as t}from"./iframe-D8bTw1uu.js";import{L as e,R as _,h,m,n as g,u}from"./blocks-DauLqfvo.js";import{n as p,t as l}from"./T-BXLsDS-i.js";import{n as v,t as d}from"./Docgen-BTjC-PyZ.js";import{a,c,i,n as f,o,r,s,t as y}from"./Textarea.stories-W_JBGYae.js";function b(n){let t={code:`code`,h2:`h2`,h3:`h3`,pre:`pre`,..._(),...n.components};return S.jsxs(S.Fragment,{children:[S.jsx(u,{of:s}),`
`,S.jsx(m,{}),`
`,S.jsx(`p`,{style:{margin:`0 0 16px 0`,fontSize:`var(--wim-font-size-lg)`,lineHeight:`var(--wim-line-height-loose)`,color:`var(--wim-color-text-secondary)`},children:S.jsx(l,{k:`doc.textarea_title`})}),`
`,S.jsx(`p`,{children:S.jsx(l,{k:`doc.textarea_long_desc`})}),`
`,S.jsx(t.h2,{id:``,children:S.jsx(l,{k:`doc.design_intent_title`})}),`
`,S.jsx(`p`,{children:S.jsx(l,{k:`doc.textarea_design_intent`})}),`
`,S.jsx(t.h2,{id:`-1`,children:S.jsx(l,{k:`doc.choice_matrix_title`})}),`
`,S.jsx(`p`,{children:S.jsx(l,{k:`doc.textarea_choice_matrix_desc`})}),`
`,S.jsxs(`table`,{children:[S.jsx(`thead`,{children:S.jsxs(`tr`,{children:[S.jsx(`th`,{children:S.jsx(l,{k:`doc.component`})}),S.jsx(`th`,{children:S.jsx(l,{k:`doc.button_case`})})]})}),S.jsxs(`tbody`,{children:[S.jsxs(`tr`,{children:[S.jsx(`td`,{children:S.jsx(`b`,{children:`Textarea`})}),S.jsx(`td`,{children:S.jsx(l,{k:`doc.textarea_choice_textarea_when`})})]}),S.jsxs(`tr`,{children:[S.jsx(`td`,{children:S.jsx(`b`,{children:`Input`})}),S.jsx(`td`,{children:S.jsx(l,{k:`doc.textarea_choice_input_when`})})]})]})]}),`
`,S.jsx(d,{componentName:`Textarea`,section:`anatomy`}),`
`,S.jsx(d,{componentName:`Textarea`,section:`props`}),`
`,S.jsx(t.h2,{id:`-2`,children:S.jsx(l,{k:`doc.variations`})}),`
`,S.jsx(l,{k:`doc.textarea_variant_desc`}),`
`,S.jsx(t.h3,{id:`-3`,children:S.jsx(l,{k:`doc.ghost`})}),`
`,S.jsx(`p`,{children:S.jsx(l,{k:`doc.textarea_var_ghost_desc`})}),`
`,S.jsx(g,{of:a}),`
`,S.jsx(t.h2,{id:`-4`,children:S.jsx(l,{k:`doc.states`})}),`
`,S.jsx(t.h3,{id:`-5`,children:S.jsx(l,{k:`doc.status_error`})}),`
`,S.jsx(g,{of:f}),`
`,S.jsx(t.h3,{id:`-6`,children:S.jsx(l,{k:`doc.status_disabled`})}),`
`,S.jsx(g,{of:r}),`
`,S.jsx(t.h3,{id:`-7`,children:S.jsx(l,{k:`doc.input_readonly`})}),`
`,S.jsx(`p`,{children:S.jsx(l,{k:`doc.input_readonly_desc`})}),`
`,S.jsx(g,{of:o}),`
`,S.jsx(t.h2,{id:`-8`,children:S.jsx(l,{k:`doc.layout`})}),`
`,S.jsx(t.h3,{id:`-9`,children:S.jsx(l,{k:`doc.full_width`})}),`
`,S.jsx(g,{of:i}),`
`,S.jsx(t.h2,{id:`-10`,children:S.jsx(l,{k:`doc.guidelines_title`})}),`
`,S.jsx(t.h3,{id:`-11`,children:S.jsx(l,{k:`doc.content_guidelines_title`})}),`
`,S.jsx(`ul`,{children:S.jsx(`li`,{children:S.jsx(l,{k:`doc.textarea_content_prefill`})})}),`
`,S.jsx(t.h2,{id:`-12`,children:S.jsx(l,{k:`doc.a11y_spec_title`})}),`
`,S.jsx(`p`,{children:S.jsx(l,{k:`doc.textarea_a11y_desc`})}),`
`,S.jsx(t.h2,{id:`-13`,children:S.jsx(l,{k:`doc.real_world_scenarios_title`})}),`
`,S.jsxs(`table`,{children:[S.jsx(`thead`,{children:S.jsxs(`tr`,{children:[S.jsx(`th`,{children:S.jsx(l,{k:`doc.usage_scenario`})}),S.jsx(`th`,{children:S.jsx(l,{k:`doc.table_header_description`})})]})}),S.jsxs(`tbody`,{children:[S.jsxs(`tr`,{children:[S.jsx(`td`,{children:S.jsx(`strong`,{children:S.jsx(l,{k:`doc.scenario_sns_title`})})}),S.jsx(`td`,{children:S.jsx(l,{k:`doc.textarea_scenario_comment`})})]}),S.jsxs(`tr`,{children:[S.jsx(`td`,{children:S.jsx(`strong`,{children:S.jsx(l,{k:`doc.scenario_form_title`})})}),S.jsx(`td`,{children:S.jsx(l,{k:`doc.textarea_scenario_contact`})})]})]})]}),`
`,S.jsx(t.h2,{id:`-14`,children:S.jsx(l,{k:`doc.best_practices_title`})}),`
`,S.jsxs(`ul`,{children:[S.jsx(`li`,{children:S.jsx(l,{k:`doc.textarea_best_practice_1`})}),S.jsx(`li`,{children:S.jsx(l,{k:`doc.textarea_best_practice_2`})})]}),`
`,S.jsx(t.h2,{id:`-15`,children:S.jsx(l,{k:`doc.basic_usage`})}),`
`,S.jsx(g,{of:y}),`
`,S.jsx(t.pre,{children:S.jsx(t.code,{className:`language-tsx`,children:`import { Textarea } from "wimui";

<Textarea placeholder="I have some feedback about the new design." onChange={(e) => console.log(e.target.value)} />;
`})}),`
`,S.jsx(d,{componentName:`Textarea`,section:`tokens`}),`
`,S.jsx(t.h2,{id:`-16`,children:S.jsx(l,{k:`doc.keyboard_nav_title`})}),`
`,S.jsx(`p`,{children:S.jsx(l,{k:`doc.textarea_keyboard_desc`})}),`
`,S.jsx(d,{componentName:`Textarea`,section:`i18n`}),`
`,S.jsx(d,{componentName:`Textarea`,section:`test`})]})}function x(n={}){let{wrapper:t}={..._(),...n.components};return t?S.jsx(t,{...n,children:S.jsx(b,{...n})}):b(n)}var S;function C(){return(C=n((()=>{S=t(),e(),h(),c(),p(),v()})))()}C();export{x as default};