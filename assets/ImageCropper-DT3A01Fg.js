"use client";
import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{On as t}from"./iframe-CvmJBRe3.js";import{L as n,R as r,h as i,m as a,n as o,u as s}from"./blocks-DFWf2lBb.js";import{n as c,t as l}from"./T-C7G-Yh5N.js";import{n as u,t as d}from"./Docgen-p3t3bncE.js";import{a as f,i as p,n as m,o as h,r as g,t as _}from"./ImageCropper.stories-DdwiZwux.js";function v(e){let t={code:`code`,h2:`h2`,h3:`h3`,pre:`pre`,...r(),...e.components};return b.jsxs(b.Fragment,{children:[b.jsx(s,{of:p}),`
`,b.jsx(a,{}),`
`,b.jsx(`p`,{style:{margin:`0 0 16px 0`,fontSize:`var(--wim-font-size-lg)`,lineHeight:`var(--wim-line-height-loose)`,color:`var(--wim-color-text-secondary)`},children:b.jsx(l,{k:`doc.imageCropper_title`})}),`
`,b.jsx(`p`,{children:b.jsx(l,{k:`doc.imageCropper_long_desc`})}),`
`,b.jsx(t.h2,{id:``,children:b.jsx(l,{k:`doc.design_intent_title`})}),`
`,b.jsx(`p`,{children:b.jsx(l,{k:`doc.imageCropper_design_intent`})}),`
`,b.jsx(t.h2,{id:`-1`,children:b.jsx(l,{k:`doc.choice_matrix_title`})}),`
`,b.jsx(`p`,{children:b.jsx(l,{k:`doc.imageCropper_choice_matrix_desc`})}),`
`,b.jsxs(`table`,{children:[b.jsx(`thead`,{children:b.jsxs(`tr`,{children:[b.jsx(`th`,{children:b.jsx(l,{k:`doc.component`})}),b.jsx(`th`,{children:b.jsx(l,{k:`doc.usage_scenario`})})]})}),b.jsxs(`tbody`,{children:[b.jsxs(`tr`,{children:[b.jsx(`td`,{children:b.jsx(`b`,{children:`ImageCropper`})}),b.jsx(`td`,{children:b.jsx(l,{k:`doc.imageCropper_choice_imagecropper_when`})})]}),b.jsxs(`tr`,{children:[b.jsx(`td`,{children:b.jsx(`b`,{children:`FileUpload`})}),b.jsx(`td`,{children:b.jsx(l,{k:`doc.imageCropper_choice_fileupload_when`})})]})]})]}),`
`,b.jsx(d,{componentName:`ImageCropper`,section:`anatomy`}),`
`,b.jsx(t.h2,{id:`-2`,children:b.jsx(l,{k:`doc.a11y_spec_title`})}),`
`,b.jsx(`p`,{children:b.jsx(l,{k:`doc.imageCropper_a11y_desc`})}),`
`,b.jsx(t.h2,{id:`-3`,children:b.jsx(l,{k:`doc.real_world_scenarios_title`})}),`
`,b.jsxs(`table`,{children:[b.jsx(`thead`,{children:b.jsxs(`tr`,{children:[b.jsx(`th`,{children:b.jsx(l,{k:`doc.usage_scenario`})}),b.jsx(`th`,{children:b.jsx(l,{k:`doc.table_header_description`})})]})}),b.jsx(`tbody`,{children:b.jsxs(`tr`,{children:[b.jsx(`td`,{children:b.jsx(`strong`,{children:b.jsx(l,{k:`doc.imageCropper_scenario_1_title`})})}),b.jsx(`td`,{children:b.jsx(l,{k:`doc.imageCropper_scenario_1_desc`})})]})})]}),`
`,b.jsx(t.h2,{id:`-4`,children:b.jsx(l,{k:`doc.best_practices_title`})}),`
`,b.jsxs(`ul`,{children:[b.jsx(`li`,{children:b.jsx(l,{k:`doc.imageCropper_best_practice_1`})}),b.jsx(`li`,{children:b.jsx(l,{k:`doc.imageCropper_best_practice_2`})})]}),`
`,b.jsx(d,{componentName:`ImageCropper`,section:`tokens`}),`
`,b.jsx(t.h2,{id:`-5`,children:b.jsx(l,{k:`doc.keyboard_nav_title`})}),`
`,b.jsx(`p`,{children:b.jsx(l,{k:`doc.imageCropper_keyboard_desc`})}),`
`,b.jsx(d,{componentName:`ImageCropper`,section:`test`}),`
`,b.jsx(d,{componentName:`ImageCropper`,section:`i18n`}),`
`,b.jsx(d,{componentName:`ImageCropper`,section:`props`}),`
`,b.jsx(t.h2,{id:`-6`,children:b.jsx(l,{k:`doc.stories`})}),`
`,b.jsx(t.h3,{id:`-7`,children:b.jsx(l,{k:`doc.story_default`})}),`
`,b.jsx(o,{of:g}),`
`,b.jsx(t.h3,{id:`-8`,children:b.jsx(l,{k:`doc.imagecropper_landscape_ratio`})}),`
`,b.jsx(`p`,{children:b.jsx(l,{k:`doc.imagecropper_landscape_desc`})}),`
`,b.jsx(o,{of:f}),`
`,b.jsx(t.h3,{id:`-9`,children:b.jsx(l,{k:`doc.imagecropper_circular_crop`})}),`
`,b.jsx(`p`,{children:b.jsx(l,{k:`doc.imagecropper_circular_desc`})}),`
`,b.jsx(o,{of:_}),`
`,b.jsx(t.h3,{id:`-10`,children:b.jsx(l,{k:`doc.imagecropper_crop_result`})}),`
`,b.jsx(`p`,{children:b.jsx(l,{k:`doc.imagecropper_crop_result_desc`})}),`
`,b.jsx(`p`,{children:b.jsx(l,{k:`doc.imagecropper_crop_cors_desc`})}),`
`,b.jsx(t.pre,{children:b.jsx(t.code,{className:`language-tsx`,children:`import { ImageCropper } from "wimui";

<ImageCropper
  src="/avatars/original.png"
  circular
  maxOutputSize={512}
  onApply={(dataUrl, detail) => uploadAvatar(dataUrl, detail)}
  onCropError={(error, detail) => cropOnServer(detail)}
/>;
`})}),`
`,b.jsx(o,{of:m})]})}function y(e={}){let{wrapper:t}={...r(),...e.components};return t?b.jsx(t,{...e,children:b.jsx(v,{...e})}):v(e)}var b;function x(){return(x=e((()=>{b=t(),n(),i(),h(),c(),u()})))()}x();export{y as default};