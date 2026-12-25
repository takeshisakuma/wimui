"use client";
import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{On as t}from"./iframe-CvmJBRe3.js";import{L as n,R as r,h as i,u as a}from"./blocks-DFWf2lBb.js";import{n as o,t as s}from"./T-C7G-Yh5N.js";import{n as c,t as l}from"./Command-qWM-yKi7.js";function u(e){return f.jsxs(f.Fragment,{children:[f.jsx(a,{title:`Token/Density`}),`
`,f.jsx(`h1`,{children:f.jsx(s,{k:`guide.density_title`})}),`
`,f.jsx(`p`,{children:f.jsx(s,{k:`guide.density_desc`})}),`
`,f.jsx(`hr`,{}),`
`,f.jsx(`h2`,{children:f.jsx(s,{k:`guide.density_modes_title`})}),`
`,f.jsx(`p`,{children:f.jsx(s,{k:`guide.density_modes_desc`})}),`
`,f.jsxs(`table`,{children:[f.jsx(`thead`,{children:f.jsxs(`tr`,{children:[f.jsx(`th`,{children:f.jsx(s,{k:`guide.density_mode`})}),f.jsx(`th`,{children:f.jsx(s,{k:`guide.density_when`})}),f.jsx(`th`,{children:f.jsx(s,{k:`guide.density_effect`})})]})}),f.jsxs(`tbody`,{children:[f.jsxs(`tr`,{children:[f.jsxs(`td`,{children:[f.jsx(`code`,{children:`comfortable`}),` (`,f.jsx(s,{k:`guide.density_default`}),`)`]}),f.jsx(`td`,{children:f.jsx(s,{k:`guide.density_comfortable_when`})}),f.jsx(`td`,{children:f.jsx(s,{k:`guide.density_comfortable_effect`})})]}),f.jsxs(`tr`,{children:[f.jsx(`td`,{children:f.jsx(`code`,{children:`compact`})}),f.jsx(`td`,{children:f.jsx(s,{k:`guide.density_compact_when`})}),f.jsx(`td`,{children:f.jsx(s,{k:`guide.density_compact_effect`})})]})]})]}),`
`,f.jsx(`hr`,{}),`
`,f.jsx(`h2`,{children:f.jsx(s,{k:`guide.density_usage_title`})}),`
`,f.jsx(`p`,{children:f.jsx(s,{k:`guide.density_usage_desc`})}),`
`,f.jsx(l,{children:`import { WimProvider, setWimDensity } from "wimui";

<WimProvider density="compact">{/* app */}</WimProvider>

setWimDensity("compact");
// or on a subtree:
setWimDensity("compact", document.getElementById("app-shell"));`}),`
`,f.jsx(`p`,{children:f.jsx(s,{k:`guide.density_attr_desc`})}),`
`,f.jsx(l,{children:`<html data-density="compact">`}),`
`,f.jsx(`hr`,{}),`
`,f.jsx(`h2`,{children:f.jsx(s,{k:`guide.density_tokens_title`})}),`
`,f.jsx(`p`,{children:f.jsx(s,{k:`guide.density_tokens_desc`})}),`
`,f.jsxs(`ul`,{children:[f.jsx(`li`,{children:f.jsx(`code`,{children:`--wim-height-xs|sm|md|lg`})}),f.jsx(`li`,{children:f.jsx(`code`,{children:`--wim-control-padding-x|y-sm|md|lg`})}),f.jsxs(`li`,{children:[f.jsx(`code`,{children:`--wim-field-padding-x|y`}),` / `,f.jsx(`code`,{children:`--wim-field-padding-y-tight`})]}),f.jsx(`li`,{children:f.jsx(`code`,{children:`--wim-control-item-padding-x-sm|md|lg`})}),f.jsx(`li`,{children:f.jsx(`code`,{children:`--wim-list-item-padding-x|y`})}),f.jsx(`li`,{children:f.jsx(`code`,{children:`--wim-table-cell-padding-x|y`})}),f.jsxs(`li`,{children:[f.jsx(`code`,{children:`--wim-checkbox-size`}),` / `,f.jsx(`code`,{children:`--wim-radio-size`})]}),f.jsx(`li`,{children:f.jsx(`code`,{children:`--wim-switch-*-sm|md|lg`})}),f.jsx(`li`,{children:f.jsx(`code`,{children:`--wim-segmented-control-item-size-*`})})]}),`
`,f.jsx(`p`,{children:f.jsx(s,{k:`guide.density_stable_desc`})}),`
`,f.jsxs(`ul`,{children:[f.jsx(`li`,{children:f.jsx(`code`,{children:`--wim-spacing-*`})}),f.jsx(`li`,{children:f.jsx(`code`,{children:`--wim-avatar-size-*`})})]}),`
`,f.jsx(`hr`,{}),`
`,f.jsx(`p`,{children:f.jsx(s,{k:`guide.density_storybook_hint`})})]})}function d(e={}){let{wrapper:t}={...r(),...e.components};return t?f.jsx(t,{...e,children:f.jsx(u,{...e})}):u(e)}var f;function p(){return(p=e((()=>{f=t(),n(),i(),o(),c()})))()}p();export{d as default};