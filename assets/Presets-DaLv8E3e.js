"use client";
import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{On as t}from"./iframe-BH5xGdKt.js";import{L as n,R as r,h as i,n as a,u as o}from"./blocks-NurQNuxa.js";import{n as s,t as c}from"./T-ClJBVhwR.js";import{n as l,r as u,t as d}from"./Presets.stories-BQUYIMoQ.js";import{n as f,t as p}from"./Command-BEYomuPB.js";function m(e){return g.jsxs(g.Fragment,{children:[g.jsx(o,{of:l}),`
`,g.jsxs(`div`,{className:`presets-doc`,children:[g.jsx(`h1`,{children:g.jsx(c,{k:`presets.doc_title`})}),g.jsx(`p`,{className:`lead`,children:g.jsx(c,{k:`presets.doc_intro`})}),g.jsx(`h2`,{children:g.jsx(c,{k:`presets.usage_title`})}),g.jsx(`p`,{children:g.jsx(c,{k:`presets.usage_desc`})}),g.jsx(p,{children:`import { WimProvider } from "wimui";

// Recommended — React
<WimProvider theme="system" preset="soft">
<App />
</WimProvider>

// Or set the attribute directly (or a subtree)
// <html data-wim-preset="bold">
// <section data-wim-preset="soft"> … </section>

// Imperative helpers
import { setWimPreset, WIM_PRESETS } from "wimui";
setWimPreset("bold"); // "minimal" | "soft" | "bold" | "none"`}),g.jsx(`h2`,{children:g.jsx(c,{k:`presets.list_title`})}),g.jsx(`p`,{children:g.jsx(c,{k:`presets.list_desc`})})]}),`
`,g.jsx(a,{of:d}),`
`,g.jsxs(`div`,{className:`presets-doc`,children:[g.jsx(`h2`,{children:g.jsx(c,{k:`presets.extend_title`})}),g.jsx(`p`,{children:g.jsx(c,{k:`presets.extend_desc`})}),g.jsx(p,{children:`// tokens/presets/ocean.json
{
"order": 4,
"label": "Ocean",
"description": "…",
"radius": { "component": "8px", "container": "12px", "overlay": "12px" },
"accent": "{pccs.s16}"
}`})]}),`
`,g.jsx(`style`,{children:`
/* No max-width here: Storybook already caps .sbdocs-content at 1000px and
   centers it. Capping again (this was 80ch) made this page narrower than
   every other MDX page. */
.presets-doc {
  font-family: var(--wim-font-family-default, sans-serif);
  color: var(--wim-color-text-primary);
}
.presets-doc h1 { font-size: var(--wim-font-size-3xl); font-weight: 700; margin: var(--wim-spacing-3xl) 0 var(--wim-spacing-2xl); }
.presets-doc .lead { font-size: 16px; line-height: 1.7; color: var(--wim-color-text-secondary); }
.presets-doc h2 { margin-top: var(--wim-spacing-4xl); margin-bottom: var(--wim-spacing-xl); font-size: var(--wim-font-size-xl); }
`})]})}function h(e={}){let{wrapper:t}={...r(),...e.components};return t?g.jsx(t,{...e,children:g.jsx(m,{...e})}):m(e)}var g;function _(){return(_=e((()=>{g=t(),n(),i(),u(),f(),s()})))()}_();export{h as default};