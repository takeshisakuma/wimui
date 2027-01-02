"use client";
import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{An as s}from"./iframe-D8bTw1uu.js";import{L as e,R as r,h as i,u}from"./blocks-DauLqfvo.js";import{n as o,t}from"./T-BXLsDS-i.js";import{n as c,t as l}from"./Playground-BgYnQo31.js";function a(n){return f.jsxs(f.Fragment,{children:[f.jsx(u,{title:`Getting Started/Playground`}),`
`,`
`,f.jsxs(`div`,{className:`playground-doc sb-unstyled`,children:[f.jsx(`h1`,{children:f.jsx(t,{k:`playground.title`})}),f.jsx(`p`,{className:`lead`,children:f.jsx(t,{k:`playground.intro`})}),f.jsx(l,{}),f.jsx(`p`,{className:`note`,children:f.jsx(t,{k:`playground.note`})})]}),`
`,f.jsx(`style`,{children:`
/* Storybook caps docs content at 1000px; the gallery needs the wider measure
   so the featured preview reaches its own lg breakpoint. */
.sbdocs-content:has(> .playground-doc) {
  max-width: none;
}

/* Block padding only: .sbdocs-wrapper already supplies the 20px side gutter.
   Adding inline padding here stacked on it and made this page narrower than
   every other MDX page on small screens. */
.playground-doc {
  padding-block: var(--wim-spacing-4xl);
  max-width: var(--wim-breakpoint-xl);
  margin: 0 auto;
  font-family: var(--wim-font-family-default, sans-serif);
  color: var(--wim-color-text-primary);
}

/* Direct child only — the recipes render their own h1, and those belong to
   the Title component. */
.playground-doc > h1 {
  font-size: var(--wim-font-size-3xl);
  font-weight: var(--wim-font-weight-semibold);
  line-height: var(--wim-line-height-tight);
  margin: 0 0 var(--wim-spacing-2xl);
}

/* Intro copy stays at a readable measure even though the gallery below is wide. */
.playground-doc .lead {
  max-width: 68ch;
  font-size: var(--wim-font-size-md);
  line-height: var(--wim-line-height-loose);
  color: var(--wim-color-text-secondary);
  margin-bottom: var(--wim-spacing-5xl);
}

.playground-doc .note {
  max-width: 68ch;
  font-size: var(--wim-font-size-sm);
  line-height: var(--wim-line-height-loose);
  color: var(--wim-color-text-secondary);
  border-left: var(--wim-border-width-thin) solid var(--wim-color-border-secondary);
  padding-left: var(--wim-spacing-2xl);
  margin-top: var(--wim-spacing-5xl);
}
`})]})}function d(n={}){let{wrapper:s}={...r(),...n.components};return s?f.jsx(s,{...n,children:f.jsx(a,{...n})}):a(n)}var f;function p(){return(p=n((()=>{f=s(),e(),i(),o(),c()})))()}p();export{d as default};