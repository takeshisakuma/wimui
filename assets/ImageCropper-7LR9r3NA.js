"use client";
import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{An as d}from"./iframe-D8bTw1uu.js";import{L as e,R as g,h,m,n as p,u}from"./blocks-DauLqfvo.js";import{n as c,t as l}from"./T-BXLsDS-i.js";import{n as s,t}from"./Docgen-BTjC-PyZ.js";import{a,i,n as f,o,r,t as _}from"./ImageCropper.stories-UtFqaLxQ.js";function v(n){let d={code:`code`,h2:`h2`,h3:`h3`,pre:`pre`,...g(),...n.components};return b.jsxs(b.Fragment,{children:[b.jsx(u,{of:i}),`
`,b.jsx(m,{}),`
`,b.jsx(`p`,{style:{margin:`0 0 16px 0`,fontSize:`var(--wim-font-size-lg)`,lineHeight:`var(--wim-line-height-loose)`,color:`var(--wim-color-text-secondary)`},children:b.jsx(l,{k:`doc.imageCropper_title`})}),`
`,b.jsx(`p`,{children:b.jsx(l,{k:`doc.imageCropper_long_desc`})}),`
`,b.jsx(d.h2,{id:``,children:b.jsx(l,{k:`doc.design_intent_title`})}),`
`,b.jsx(`p`,{children:b.jsx(l,{k:`doc.imageCropper_design_intent`})}),`
`,b.jsx(d.h2,{id:`-1`,children:b.jsx(l,{k:`doc.choice_matrix_title`})}),`
`,b.jsx(`p`,{children:b.jsx(l,{k:`doc.imageCropper_choice_matrix_desc`})}),`
`,b.jsxs(`table`,{children:[b.jsx(`thead`,{children:b.jsxs(`tr`,{children:[b.jsx(`th`,{children:b.jsx(l,{k:`doc.component`})}),b.jsx(`th`,{children:b.jsx(l,{k:`doc.usage_scenario`})})]})}),b.jsxs(`tbody`,{children:[b.jsxs(`tr`,{children:[b.jsx(`td`,{children:b.jsx(`b`,{children:`ImageCropper`})}),b.jsx(`td`,{children:b.jsx(l,{k:`doc.imageCropper_choice_imagecropper_when`})})]}),b.jsxs(`tr`,{children:[b.jsx(`td`,{children:b.jsx(`b`,{children:`FileUpload`})}),b.jsx(`td`,{children:b.jsx(l,{k:`doc.imageCropper_choice_fileupload_when`})})]})]})]}),`
`,b.jsx(t,{componentName:`ImageCropper`,section:`anatomy`}),`
`,b.jsx(d.h2,{id:`-2`,children:b.jsx(l,{k:`doc.a11y_spec_title`})}),`
`,b.jsx(`p`,{children:b.jsx(l,{k:`doc.imageCropper_a11y_desc`})}),`
`,b.jsx(d.h2,{id:`-3`,children:b.jsx(l,{k:`doc.real_world_scenarios_title`})}),`
`,b.jsxs(`table`,{children:[b.jsx(`thead`,{children:b.jsxs(`tr`,{children:[b.jsx(`th`,{children:b.jsx(l,{k:`doc.usage_scenario`})}),b.jsx(`th`,{children:b.jsx(l,{k:`doc.table_header_description`})})]})}),b.jsx(`tbody`,{children:b.jsxs(`tr`,{children:[b.jsx(`td`,{children:b.jsx(`strong`,{children:b.jsx(l,{k:`doc.imageCropper_scenario_1_title`})})}),b.jsx(`td`,{children:b.jsx(l,{k:`doc.imageCropper_scenario_1_desc`})})]})})]}),`
`,b.jsx(d.h2,{id:`-4`,children:b.jsx(l,{k:`doc.best_practices_title`})}),`
`,b.jsxs(`ul`,{children:[b.jsx(`li`,{children:b.jsx(l,{k:`doc.imageCropper_best_practice_1`})}),b.jsx(`li`,{children:b.jsx(l,{k:`doc.imageCropper_best_practice_2`})})]}),`
`,b.jsx(t,{componentName:`ImageCropper`,section:`tokens`}),`
`,b.jsx(d.h2,{id:`-5`,children:b.jsx(l,{k:`doc.keyboard_nav_title`})}),`
`,b.jsx(`p`,{children:b.jsx(l,{k:`doc.imageCropper_keyboard_desc`})}),`
`,b.jsx(t,{componentName:`ImageCropper`,section:`test`}),`
`,b.jsx(t,{componentName:`ImageCropper`,section:`i18n`}),`
`,b.jsx(t,{componentName:`ImageCropper`,section:`props`}),`
`,b.jsx(d.h2,{id:`-6`,children:b.jsx(l,{k:`doc.stories`})}),`
`,b.jsx(d.h3,{id:`-7`,children:b.jsx(l,{k:`doc.story_default`})}),`
`,b.jsx(p,{of:r}),`
`,b.jsx(d.h3,{id:`-8`,children:b.jsx(l,{k:`doc.imagecropper_landscape_ratio`})}),`
`,b.jsx(`p`,{children:b.jsx(l,{k:`doc.imagecropper_landscape_desc`})}),`
`,b.jsx(p,{of:a}),`
`,b.jsx(d.h3,{id:`-9`,children:b.jsx(l,{k:`doc.imagecropper_circular_crop`})}),`
`,b.jsx(`p`,{children:b.jsx(l,{k:`doc.imagecropper_circular_desc`})}),`
`,b.jsx(p,{of:_}),`
`,b.jsx(d.h3,{id:`-10`,children:b.jsx(l,{k:`doc.imagecropper_crop_result`})}),`
`,b.jsx(`p`,{children:b.jsx(l,{k:`doc.imagecropper_crop_result_desc`})}),`
`,b.jsx(`p`,{children:b.jsx(l,{k:`doc.imagecropper_crop_cors_desc`})}),`
`,b.jsx(d.pre,{children:b.jsx(d.code,{className:`language-tsx`,children:`import { ImageCropper } from "wimui";

<ImageCropper
  src="/avatars/original.png"
  circular
  maxOutputSize={512}
  onApply={(dataUrl, detail) => uploadAvatar(dataUrl, detail)}
  onCropError={(error, detail) => cropOnServer(detail)}
/>;
`})}),`
`,b.jsx(p,{of:f})]})}function y(n={}){let{wrapper:d}={...g(),...n.components};return d?b.jsx(d,{...n,children:b.jsx(v,{...n})}):v(n)}var b;function x(){return(x=n((()=>{b=d(),e(),h(),o(),c(),s()})))()}x();export{y as default};