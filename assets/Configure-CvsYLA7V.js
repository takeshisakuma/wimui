"use client";
import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{On as t}from"./iframe-BH5xGdKt.js";import{L as n,R as r,h as i,u as a}from"./blocks-NurQNuxa.js";import{n as o,t as s}from"./T-ClJBVhwR.js";import{n as c,t as l}from"./Command-BEYomuPB.js";var u;function d(){return(d=e((()=>{u=`data:image/svg+xml,%3c?xml%20version='1.0'%20encoding='UTF-8'%20standalone='no'?%3e%3c!DOCTYPE%20svg%20PUBLIC%20'-//W3C//DTD%20SVG%201.1//EN'%20'http://www.w3.org/Graphics/SVG/1.1/DTD/svg11.dtd'%3e%3csvg%20width='100%25'%20height='100%25'%20viewBox='0%200%20778%20399'%20version='1.1'%20xmlns='http://www.w3.org/2000/svg'%20xmlns:xlink='http://www.w3.org/1999/xlink'%20xml:space='preserve'%20xmlns:serif='http://www.serif.com/'%20style='fill-rule:evenodd;clip-rule:evenodd;stroke-linejoin:round;stroke-miterlimit:2;'%3e%3crect%20id='Artboard1'%20x='0'%20y='0'%20width='777.083'%20height='398.958'%20style='fill:none;'/%3e%3cclipPath%20id='_clip1'%3e%3crect%20x='0'%20y='0'%20width='777.083'%20height='398.958'/%3e%3c/clipPath%3e%3cg%20clip-path='url(%23_clip1)'%3e%3crect%20x='-0'%20y='0'%20width='777.083'%20height='398.958'%20style='fill:%23ff0808;'/%3e%3cpath%20d='M53.226,52.821l49.714,-0.169l0.622,183.532l89.988,-193.204l47.389,10.325l1.263,184.809l93.457,-195.366l44.847,21.453l-140,292.661l-47.28,-10.557l-1.245,-182.211l-90.365,194.015l-47.39,-10.411l-1,-294.878Z'%20style='fill:%23fff;'/%3e%3cpath%20d='M729.336,347.531l-49.714,0.169l-0.622,-183.532l-89.988,193.204l-47.389,-10.325l-1.263,-184.809l-93.457,195.366l-44.847,-21.453l140,-292.661l47.28,10.557l1.245,182.211l90.365,-194.015l47.39,10.411l1,294.878Z'%20style='fill:%23fff;'/%3e%3cpath%20d='M340.598,356.671l-45.03,-21.068l139,-297.096l45.03,21.068l-139,297.096Z'%20style='fill:%23fff;'/%3e%3c/g%3e%3c/svg%3e`})))()}function f(e){let t={h2:`h2`,hr:`hr`,...r(),...e.components};return m.jsxs(m.Fragment,{children:[m.jsx(a,{title:`Getting Started/Installation`}),`
`,m.jsxs(`div`,{className:`config-container`,children:[m.jsxs(`div`,{className:`logo-section`,children:[m.jsx(`img`,{src:u,alt:`WIM UI Logo`,className:`logo-img`}),m.jsx(`h1`,{children:`WIM UI`})]}),m.jsx(`h2`,{children:m.jsx(s,{k:`config.install_title`})}),m.jsx(l,{children:`npm install wimui
# peers (React 19):
npm install react@^19 react-dom@^19`}),m.jsxs(`p`,{children:[m.jsx(s,{k:`config.install_note`}),` `,m.jsx(`a`,{href:`https://www.npmjs.com/package/wimui`,target:`_blank`,rel:`noreferrer`,children:m.jsx(s,{k:`config.install_npm_link`})})]}),m.jsx(`h2`,{children:m.jsx(s,{k:`config.scope_title`})}),m.jsx(`p`,{children:m.jsx(s,{k:`config.scope_desc`})}),m.jsxs(`table`,{children:[m.jsx(`thead`,{children:m.jsxs(`tr`,{children:[m.jsx(`th`,{children:m.jsx(s,{k:`config.scope_header_scope`})}),m.jsx(`th`,{children:m.jsx(s,{k:`config.scope_header_import`})}),m.jsx(`th`,{children:m.jsx(s,{k:`config.scope_header_peers`})})]})}),m.jsxs(`tbody`,{children:[m.jsxs(`tr`,{children:[m.jsx(`td`,{children:m.jsx(s,{k:`config.scope_core_name`})}),m.jsx(`td`,{children:m.jsx(s,{k:`config.scope_core_import`})}),m.jsx(`td`,{children:m.jsx(s,{k:`config.scope_core_peers`})})]}),m.jsxs(`tr`,{children:[m.jsx(`td`,{children:m.jsx(s,{k:`config.scope_charts_name`})}),m.jsx(`td`,{children:m.jsx(s,{k:`config.scope_charts_import`})}),m.jsx(`td`,{children:m.jsx(s,{k:`config.scope_charts_peers`})})]}),m.jsxs(`tr`,{children:[m.jsx(`td`,{children:m.jsx(s,{k:`config.scope_ai_name`})}),m.jsx(`td`,{children:m.jsx(s,{k:`config.scope_ai_import`})}),m.jsx(`td`,{children:m.jsx(s,{k:`config.scope_ai_peers`})})]}),m.jsxs(`tr`,{children:[m.jsx(`td`,{children:m.jsx(s,{k:`config.scope_data_name`})}),m.jsx(`td`,{children:m.jsx(s,{k:`config.scope_data_import`})}),m.jsx(`td`,{children:m.jsx(s,{k:`config.scope_data_peers`})})]}),m.jsxs(`tr`,{children:[m.jsx(`td`,{children:m.jsx(s,{k:`config.scope_rhf_name`})}),m.jsx(`td`,{children:m.jsx(s,{k:`config.scope_rhf_import`})}),m.jsx(`td`,{children:m.jsx(s,{k:`config.scope_rhf_peers`})})]})]})]}),m.jsx(`p`,{children:m.jsx(s,{k:`config.scope_note`})}),m.jsx(l,{children:`// ✅ Core — start here (no optional peers)
import { Button } from "wimui";

// ✅ Optional — subpath + install that peer only
import { BarChart } from "wimui/charts"; // peer: recharts
import { StreamingText } from "wimui/ai/streaming-text";
import { FormField } from "wimui/rhf";

// ❌ Not on the root barrel
// import { BarChart } from "wimui";`}),m.jsx(`h2`,{children:m.jsx(s,{k:`config.features_title`})}),m.jsxs(`ul`,{children:[m.jsx(`li`,{children:m.jsx(s,{k:`config.features_a11y`})}),m.jsx(`li`,{children:m.jsx(s,{k:`config.features_responsive`})}),m.jsx(`li`,{children:m.jsx(s,{k:`config.features_darkmode`})}),m.jsx(`li`,{children:m.jsx(s,{k:`language.support`})})]}),m.jsx(`h2`,{children:m.jsx(s,{k:`config.tech_stack_title`})}),m.jsxs(`ul`,{children:[m.jsx(`li`,{children:m.jsx(s,{k:`config.tech_stack_react`})}),m.jsx(`li`,{children:m.jsx(s,{k:`config.tech_stack_typescript`})}),m.jsx(`li`,{children:m.jsx(s,{k:`config.tech_stack_vite`})}),m.jsx(`li`,{children:m.jsx(s,{k:`config.tech_stack_scss`})})]}),m.jsx(`h2`,{children:m.jsx(s,{k:`config.css_title`})}),m.jsx(`p`,{children:m.jsx(s,{k:`config.css_desc`})}),m.jsx(l,{children:`import "wimui/styles.css"; // required
import "wimui/reset.css";  // optional`}),m.jsxs(`table`,{children:[m.jsx(`thead`,{children:m.jsxs(`tr`,{children:[m.jsx(`th`,{children:`Entry`}),m.jsx(`th`,{children:m.jsx(s,{k:`config.quality_header_purpose`})})]})}),m.jsxs(`tbody`,{children:[m.jsxs(`tr`,{children:[m.jsxs(`td`,{children:[m.jsx(`code`,{children:`wimui/styles.css`}),` (`,m.jsx(s,{k:`config.css_required`}),`)`]}),m.jsx(`td`,{children:m.jsx(s,{k:`config.css_styles_role`})})]}),m.jsxs(`tr`,{children:[m.jsxs(`td`,{children:[m.jsx(`code`,{children:`wimui/reset.css`}),` (`,m.jsx(s,{k:`config.css_optional`}),`)`]}),m.jsx(`td`,{children:m.jsx(s,{k:`config.css_reset_role`})})]})]})]}),m.jsx(`p`,{children:m.jsx(s,{k:`config.css_umd_note`})}),m.jsx(`h2`,{children:m.jsx(s,{k:`config.theme_title`})}),m.jsx(`p`,{children:m.jsx(s,{k:`config.theme_desc`})}),m.jsx(l,{children:`import { WimProvider } from "wimui";

<WimProvider theme="dark" density="compact" locale="ja">
<App />
</WimProvider>`}),m.jsx(l,{children:`<html data-theme="dark">
<html data-theme="light">
<html> <!-- OS preference (system) -->`}),m.jsx(`h2`,{children:m.jsx(s,{k:`config.brand_title`})}),m.jsx(`p`,{children:m.jsx(s,{k:`config.brand_desc`})}),m.jsx(l,{children:`/* After import "wimui/styles.css" — override role tokens only */
:root {
--wim-color-primary: #0b6e4f;
--wim-color-primary-rgb: 11, 110, 79; /* comma-separated for rgba(var(--wim-color-primary-rgb), a) */
--wim-color-text-on-primary: #ffffff;
}

[data-theme="dark"] {
--wim-color-primary: #3dd68c;
--wim-color-primary-rgb: 61, 214, 140;
--wim-color-text-on-primary: #06281a;
}`}),m.jsx(`p`,{children:m.jsx(s,{k:`config.brand_note`})}),m.jsx(`h2`,{children:m.jsx(s,{k:`config.density_title`})}),m.jsx(`p`,{children:m.jsx(s,{k:`config.density_desc`})}),m.jsx(l,{children:`// via WimProvider (recommended) or:
import { setWimDensity } from "wimui";
setWimDensity("compact");
// <html data-density="compact">`}),m.jsx(`h2`,{children:m.jsx(s,{k:`config.quality_title`})}),m.jsxs(`table`,{children:[m.jsx(`thead`,{children:m.jsxs(`tr`,{children:[m.jsx(`th`,{children:m.jsx(s,{k:`config.quality_header_tool`})}),m.jsx(`th`,{children:m.jsx(s,{k:`config.quality_header_purpose`})})]})}),m.jsxs(`tbody`,{children:[m.jsxs(`tr`,{children:[m.jsx(`td`,{children:m.jsx(s,{k:`config.quality_eslint_title`})}),m.jsx(`td`,{children:m.jsx(s,{k:`config.quality_eslint_desc`})})]}),m.jsxs(`tr`,{children:[m.jsx(`td`,{children:m.jsx(s,{k:`config.quality_stylelint_title`})}),m.jsx(`td`,{children:m.jsx(s,{k:`config.quality_stylelint_desc`})})]}),m.jsxs(`tr`,{children:[m.jsx(`td`,{children:m.jsx(s,{k:`config.quality_prettier_title`})}),m.jsx(`td`,{children:m.jsx(s,{k:`config.quality_prettier_desc`})})]}),m.jsxs(`tr`,{children:[m.jsx(`td`,{children:m.jsx(s,{k:`config.quality_husky_title`})}),m.jsx(`td`,{children:m.jsx(s,{k:`config.quality_husky_desc`})})]}),m.jsxs(`tr`,{children:[m.jsx(`td`,{children:m.jsx(s,{k:`config.quality_lint_staged_title`})}),m.jsx(`td`,{children:m.jsx(s,{k:`config.quality_lint_staged_desc`})})]})]})]}),m.jsx(`h2`,{children:m.jsx(s,{k:`config.test_title`})}),m.jsxs(`table`,{children:[m.jsx(`thead`,{children:m.jsxs(`tr`,{children:[m.jsx(`th`,{children:m.jsx(s,{k:`config.test_header_type`})}),m.jsx(`th`,{children:m.jsx(s,{k:`config.test_header_tool`})}),m.jsx(`th`,{children:m.jsx(s,{k:`config.test_header_purpose`})})]})}),m.jsxs(`tbody`,{children:[m.jsxs(`tr`,{children:[m.jsx(`td`,{children:m.jsx(s,{k:`config.test_unit_title`})}),m.jsx(`td`,{children:m.jsx(s,{k:`config.test_unit_tool`})}),m.jsx(`td`,{children:m.jsx(s,{k:`config.test_unit_desc`})})]}),m.jsxs(`tr`,{children:[m.jsx(`td`,{children:m.jsx(s,{k:`config.test_storybook_title`})}),m.jsx(`td`,{children:m.jsx(s,{k:`config.test_storybook_tool`})}),m.jsx(`td`,{children:m.jsx(s,{k:`config.test_storybook_desc`})})]}),m.jsxs(`tr`,{children:[m.jsx(`td`,{children:m.jsx(s,{k:`config.test_e2e_title`})}),m.jsx(`td`,{children:m.jsx(s,{k:`config.test_e2e_tool`})}),m.jsx(`td`,{children:m.jsx(s,{k:`config.test_e2e_desc`})})]}),m.jsxs(`tr`,{children:[m.jsx(`td`,{children:m.jsx(s,{k:`config.test_a11y_title`})}),m.jsx(`td`,{children:m.jsx(s,{k:`config.test_a11y_tool`})}),m.jsx(`td`,{children:m.jsx(s,{k:`config.test_a11y_desc`})})]}),m.jsxs(`tr`,{children:[m.jsx(`td`,{children:m.jsx(s,{k:`config.test_vrt_title`})}),m.jsx(`td`,{children:m.jsx(s,{k:`config.test_vrt_tool`})}),m.jsx(`td`,{children:m.jsx(s,{k:`config.test_vrt_desc`})})]})]})]})]}),`
`,m.jsx(`style`,{children:`
/* No max-width here: Storybook already caps .sbdocs-content at 1000px and
   centers it. Capping again (this was 72ch) made this page visibly narrower
   than every other MDX page — and narrower than its own trailing section,
   which sits outside this container. */
.config-container {
  font-family: var(--wim-font-family-default, sans-serif);
  color: var(--wim-color-text-primary);
}

.logo-section {
  display: flex;
  align-items: center;
  gap: var(--wim-spacing-3xl);
  margin-bottom: var(--wim-spacing-5xl);
  border-bottom: 1px solid var(--wim-color-border-secondary);
  padding-bottom: var(--wim-spacing-3xl);
}

.logo-img {
  height: 64px;
  width: auto;
}

.logo-section h1 {
  margin: 0;
  font-size: var(--wim-font-size-3xl);
  font-weight: 700;
}

.config-container h2 {
  margin-top: var(--wim-spacing-5xl);
  margin-bottom: var(--wim-spacing-2xl);
  font-size: var(--wim-font-size-xl);
}

ul {
  padding-left: var(--wim-spacing-3xl);
  margin-bottom: var(--wim-spacing-3xl);
}

li {
  margin-bottom: var(--wim-spacing-md);
  line-height: 1.6;
}

table {
  width: 100%;
  border-collapse: collapse;
  margin-bottom: var(--wim-spacing-4xl);
  background: var(--wim-color-surface);
  border-radius: var(--wim-radius-lg);
  overflow: hidden;
  box-shadow: var(--wim-shadow-sm);
}

th, td {
  text-align: left;
  padding: var(--wim-spacing-xl) var(--wim-spacing-2xl);
  border-bottom: 1px solid var(--wim-color-border-secondary);
}

th {
  background: var(--wim-color-surface-subtle);
  font-weight: 600;
  font-size: var(--wim-font-size-sm);
  text-transform: uppercase;
  letter-spacing: 0.05em;
}

td {
  font-size: var(--wim-font-size-sm);
}

tr:last-child td {
  border-bottom: none;
}
`}),`
`,m.jsx(t.hr,{}),`
`,m.jsx(t.h2,{id:``,children:m.jsx(s,{k:`doc.std_summary_title`})}),`
`,m.jsxs(`table`,{children:[m.jsx(`thead`,{children:m.jsxs(`tr`,{children:[m.jsx(`th`,{style:{width:`30%`},children:m.jsx(s,{k:`doc.std_summary_item`})}),m.jsx(`th`,{children:m.jsx(s,{k:`doc.std_summary_desc`})})]})}),m.jsxs(`tbody`,{children:[m.jsxs(`tr`,{children:[m.jsx(`td`,{children:m.jsx(`strong`,{children:m.jsx(s,{k:`doc.global_standards_title`})})}),m.jsx(`td`,{children:m.jsx(s,{k:`doc.global_standards_desc`})})]}),m.jsxs(`tr`,{children:[m.jsx(`td`,{children:m.jsx(`strong`,{children:m.jsx(s,{k:`doc.test_title`})})}),m.jsx(`td`,{children:m.jsx(l,{children:`npm test`})})]})]})]})]})}function p(e={}){let{wrapper:t}={...r(),...e.components};return t?m.jsx(t,{...e,children:m.jsx(f,{...e})}):f(e)}var m,h;function g(){return(g=e((()=>{m=t(),n(),c(),i(),o(),d(),h=()=>m.jsx(`svg`,{viewBox:`0 0 14 14`,width:`8px`,height:`14px`,style:{marginLeft:`4px`,display:`inline-block`,shapeRendering:`inherit`,verticalAlign:`middle`,fill:`currentColor`},children:m.jsx(`path`,{d:`m11.1 7.35-5.5 5.5a.5.5 0 0 1-.7-.7L10.04 7 4.9 1.85a.5.5 0 1 1 .7-.7l5.5 5.5c.2.2.2.5 0 .7Z`})})})))()}g();export{h as RightArrow,p as default};