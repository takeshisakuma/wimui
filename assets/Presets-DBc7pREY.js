"use client";
import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{An as c}from"./iframe-D8bTw1uu.js";import{L as e,R as o,h,n as a,u}from"./blocks-DauLqfvo.js";import{n as s,t}from"./T-BXLsDS-i.js";import{n as l,r,t as d}from"./Presets.stories-COiu1BZk.js";import{n as f,t as p}from"./Command-CsvMMX5q.js";function m(n){return g.jsxs(g.Fragment,{children:[g.jsx(u,{of:l}),`
`,g.jsxs(`div`,{className:`presets-doc`,children:[g.jsx(`h1`,{children:g.jsx(t,{k:`presets.doc_title`})}),g.jsx(`p`,{className:`lead`,children:g.jsx(t,{k:`presets.doc_intro`})}),g.jsx(`h2`,{children:g.jsx(t,{k:`presets.usage_title`})}),g.jsx(`p`,{children:g.jsx(t,{k:`presets.usage_desc`})}),g.jsx(p,{children:`import { WimProvider } from "wimui";

// Recommended — React
<WimProvider theme="system" preset="soft">
<App />
</WimProvider>

// Or set the attribute directly (or a subtree)
// <html data-wim-preset="bold">
// <section data-wim-preset="soft"> … </section>

// Imperative helpers
import { setWimPreset, WIM_PRESETS } from "wimui";
setWimPreset("bold"); // "minimal" | "soft" | "bold" | "none"`}),g.jsx(`h2`,{children:g.jsx(t,{k:`presets.list_title`})}),g.jsx(`p`,{children:g.jsx(t,{k:`presets.list_desc`})})]}),`
`,g.jsx(a,{of:d}),`
`,g.jsxs(`div`,{className:`presets-doc`,children:[g.jsx(`h2`,{children:g.jsx(t,{k:`presets.extend_title`})}),g.jsx(`p`,{children:g.jsx(t,{k:`presets.extend_desc`})}),g.jsx(p,{children:`// tokens/presets/ocean.json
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
`})]})}function i(n={}){let{wrapper:c}={...o(),...n.components};return c?g.jsx(c,{...n,children:g.jsx(m,{...n})}):m(n)}var g;function _(){return(_=n((()=>{g=c(),e(),h(),r(),f(),s()})))()}_();export{i as default};