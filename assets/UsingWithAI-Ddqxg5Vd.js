"use client";
import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{An as l}from"./iframe-D8bTw1uu.js";import{L as e,R as r,h as i,u}from"./blocks-DauLqfvo.js";import{n as o,t as s}from"./T-BXLsDS-i.js";import{n as c,t}from"./Command-CsvMMX5q.js";function a(n){return f.jsxs(f.Fragment,{children:[f.jsx(u,{title:`Getting Started/Using with AI`}),`
`,f.jsxs(`div`,{className:`withai-container`,children:[f.jsx(`h1`,{children:f.jsx(s,{k:`withai.title`})}),f.jsx(`p`,{className:`lead`,children:f.jsx(s,{k:`withai.intro`})}),f.jsx(`h2`,{children:f.jsx(s,{k:`withai.files_title`})}),f.jsx(`p`,{children:f.jsx(s,{k:`withai.files_desc`})}),f.jsxs(`table`,{children:[f.jsx(`thead`,{children:f.jsxs(`tr`,{children:[f.jsx(`th`,{children:f.jsx(s,{k:`withai.files_h_file`})}),f.jsx(`th`,{children:f.jsx(s,{k:`withai.files_h_use`})})]})}),f.jsxs(`tbody`,{children:[f.jsxs(`tr`,{children:[f.jsx(`td`,{children:f.jsx(`code`,{children:`llms.txt`})}),f.jsx(`td`,{children:f.jsx(s,{k:`withai.concise_use`})})]}),f.jsxs(`tr`,{children:[f.jsx(`td`,{children:f.jsx(`code`,{children:`llms-full.txt`})}),f.jsx(`td`,{children:f.jsx(s,{k:`withai.full_use`})})]}),f.jsxs(`tr`,{children:[f.jsx(`td`,{children:f.jsx(`code`,{children:`llms/<Component>.md`})}),f.jsx(`td`,{children:f.jsx(s,{k:`withai.per_component_use`})})]})]})]}),f.jsx(`h2`,{children:f.jsx(s,{k:`withai.urls_title`})}),f.jsx(`p`,{children:f.jsx(s,{k:`withai.urls_desc`})}),f.jsx(`p`,{children:f.jsx(`strong`,{children:f.jsx(s,{k:`withai.urls_public_label`})})}),f.jsx(t,{children:`https://takeshisakuma.github.io/wimui/llms.txt
https://takeshisakuma.github.io/wimui/llms-full.txt`}),f.jsx(`p`,{children:f.jsx(`strong`,{children:f.jsx(s,{k:`withai.urls_npm_label`})})}),f.jsx(t,{children:`node -e "console.log(require.resolve('wimui/llms.txt'))"
# or reference the export directly: wimui/llms.txt  •  wimui/llms-full.txt
# one component (package only): wimui/llms/Select.md  →  node_modules/wimui/dist/llms/Select.md`}),f.jsx(`h2`,{children:f.jsx(s,{k:`withai.mcp_title`})}),f.jsx(`p`,{children:f.jsx(s,{k:`withai.mcp_desc`})}),f.jsxs(`ul`,{children:[f.jsx(`li`,{children:f.jsx(s,{k:`withai.mcp_tool_rules`})}),f.jsx(`li`,{children:f.jsx(s,{k:`withai.mcp_tool_search`})}),f.jsx(`li`,{children:f.jsx(s,{k:`withai.mcp_tool_get`})})]}),f.jsx(`p`,{children:f.jsx(s,{k:`withai.mcp_setup`})}),f.jsx(t,{children:`{
"mcpServers": {
  "wimui": {
    "command": "node",
    "args": ["node_modules/wimui/bin/wimui-mcp.mjs"]
  }
}
}`}),f.jsx(`p`,{children:f.jsx(s,{k:`withai.mcp_claude`})}),f.jsx(t,{children:`claude mcp add wimui -- node node_modules/wimui/bin/wimui-mcp.mjs`}),f.jsx(`p`,{className:`note`,children:f.jsx(s,{k:`withai.mcp_note`})}),f.jsx(`h2`,{children:f.jsx(s,{k:`withai.prompts_title`})}),f.jsx(`p`,{children:f.jsx(s,{k:`withai.prompts_desc`})}),f.jsx(`h3`,{children:f.jsx(s,{k:`withai.prompt_generic_title`})}),f.jsx(t,{children:`You are building UI with "wimui" (a React 19 component library).
Follow this file exactly — its import paths, its required CSS setup, and its
composition rules. Do not invent components or props that are not listed.

<paste llms.txt here, or llms-full.txt for real code>

Now build: a settings page with a sidebar, a profile form, and a save action.`}),f.jsx(`h3`,{children:f.jsx(s,{k:`withai.prompt_cursor_title`})}),f.jsx(`p`,{children:f.jsx(s,{k:`withai.prompt_cursor_desc`})}),f.jsx(t,{children:`@Docs wimui — build a dashboard screen. Use the import paths and CSS
setup from the doc, and follow its composition rules.`}),f.jsx(`h3`,{children:f.jsx(s,{k:`withai.prompt_claude_title`})}),f.jsx(`p`,{children:f.jsx(s,{k:`withai.prompt_claude_desc`})}),f.jsx(t,{children:`curl -o llms-full.txt https://takeshisakuma.github.io/wimui/llms-full.txt
# already installed? use node_modules/wimui/dist/llms-full.txt instead

Read llms-full.txt and use it to build a wimui screen: an auth page
(sign in + sign up). Follow the CSS contract and composition rules
from the file.`}),f.jsx(`h3`,{children:f.jsx(s,{k:`withai.prompt_v0_title`})}),f.jsx(`p`,{children:f.jsx(s,{k:`withai.prompt_v0_desc`})}),f.jsx(`h2`,{children:f.jsx(s,{k:`withai.includes_title`})}),f.jsx(`p`,{children:f.jsx(s,{k:`withai.includes_desc`})}),f.jsxs(`ul`,{children:[f.jsx(`li`,{children:f.jsx(s,{k:`withai.inc_setup`})}),f.jsx(`li`,{children:f.jsx(s,{k:`withai.inc_imports`})}),f.jsx(`li`,{children:f.jsx(s,{k:`withai.inc_catalog`})}),f.jsx(`li`,{children:f.jsx(s,{k:`withai.inc_composition`})})]}),f.jsx(`p`,{className:`note`,children:f.jsx(s,{k:`withai.note_version`})})]}),`
`,f.jsx(`style`,{children:`
/* No max-width here: Storybook already caps .sbdocs-content at 1000px and
   centers it. Capping again (this was 72ch) made this page narrower than
   every other MDX page. */
.withai-container {
  font-family: var(--wim-font-family-default, sans-serif);
  color: var(--wim-color-text-primary);
}

.withai-container h1 {
  font-size: var(--wim-font-size-3xl);
  font-weight: 700;
  margin: 0 0 var(--wim-spacing-2xl);
}

.withai-container .lead {
  font-size: var(--wim-font-size-md);
  line-height: 1.7;
  color: var(--wim-color-text-secondary);
  margin-bottom: var(--wim-spacing-md);
}

.withai-container h2 {
  margin-top: var(--wim-spacing-5xl);
  margin-bottom: var(--wim-spacing-2xl);
  font-size: var(--wim-font-size-xl);
}

.withai-container h3 {
  margin-top: var(--wim-spacing-3xl);
  margin-bottom: var(--wim-spacing-md);
  font-size: var(--wim-font-size-lg);
  font-weight: 600;
}

.withai-container .note {
  font-size: var(--wim-font-size-xs);
  color: var(--wim-color-text-secondary);
  border-left: 2px solid var(--wim-color-border-secondary);
  padding-left: var(--wim-spacing-xl);
  margin-top: var(--wim-spacing-3xl);
}

.withai-container ul {
  padding-left: var(--wim-spacing-3xl);
  margin-bottom: var(--wim-spacing-2xl);
}

.withai-container li {
  margin-bottom: var(--wim-spacing-md);
  font-size: var(--wim-font-size-sm);
  line-height: 1.6;
}

.withai-container table {
  width: 100%;
  border-collapse: collapse;
  margin-bottom: var(--wim-spacing-2xl);
  background: var(--wim-color-surface);
  border-radius: var(--wim-radius-lg);
  overflow: hidden;
  box-shadow: var(--wim-shadow-sm);
}

.withai-container th,
.withai-container td {
  text-align: left;
  padding: var(--wim-spacing-xl) var(--wim-spacing-2xl);
  border-bottom: 1px solid var(--wim-color-border-secondary);
  font-size: var(--wim-font-size-sm);
  vertical-align: top;
}

.withai-container th {
  background: var(--wim-color-surface-subtle);
  font-weight: 600;
  text-transform: uppercase;
  letter-spacing: 0.05em;
  font-size: var(--wim-font-size-xs);
}

.withai-container tr:last-child td {
  border-bottom: none;
}
`})]})}function d(n={}){let{wrapper:l}={...r(),...n.components};return l?f.jsx(l,{...n,children:f.jsx(a,{...n})}):a(n)}var f;function p(){return(p=n((()=>{f=l(),e(),i(),c(),o()})))()}p();export{d as default};