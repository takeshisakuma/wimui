"use client";
import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{An as t}from"./iframe-D8bTw1uu.js";import{L as e,R as y,h,m,n as v,u}from"./blocks-DauLqfvo.js";import{n as p,t as g}from"./T-BXLsDS-i.js";import{n as b,t as f}from"./Docgen-BTjC-PyZ.js";import{a,c,d,i,l,n as _,o,r,s,t as x,u as S}from"./RichTextEditor.stories-CcGsc1Vv.js";function C(n){let t={code:`code`,h2:`h2`,h3:`h3`,pre:`pre`,...y(),...n.components};return T.jsxs(T.Fragment,{children:[T.jsx(u,{of:l}),`
`,T.jsx(m,{}),`
`,T.jsx(`p`,{style:{margin:`0 0 16px 0`,fontSize:`var(--wim-font-size-lg)`,lineHeight:`var(--wim-line-height-loose)`,color:`var(--wim-color-text-secondary)`},children:T.jsx(g,{k:`doc.richTextEditor_title`})}),`
`,T.jsx(`p`,{children:T.jsx(g,{k:`doc.richTextEditor_long_desc`})}),`
`,T.jsx(t.h2,{id:``,children:T.jsx(g,{k:`doc.design_intent_title`})}),`
`,T.jsx(`p`,{children:T.jsx(g,{k:`doc.richTextEditor_design_intent`})}),`
`,T.jsx(t.h2,{id:`-1`,children:T.jsx(g,{k:`doc.choice_matrix_title`})}),`
`,T.jsx(`p`,{children:T.jsx(g,{k:`doc.richTextEditor_choice_matrix_desc`})}),`
`,T.jsxs(`table`,{children:[T.jsx(`thead`,{children:T.jsxs(`tr`,{children:[T.jsx(`th`,{children:T.jsx(g,{k:`doc.component`})}),T.jsx(`th`,{children:T.jsx(g,{k:`doc.usage_scenario`})})]})}),T.jsxs(`tbody`,{children:[T.jsxs(`tr`,{children:[T.jsx(`td`,{children:T.jsx(`b`,{children:`RichTextEditor`})}),T.jsx(`td`,{children:T.jsx(g,{k:`doc.richTextEditor_choice_rte_when`})})]}),T.jsxs(`tr`,{children:[T.jsx(`td`,{children:T.jsx(`b`,{children:`Textarea`})}),T.jsx(`td`,{children:T.jsx(g,{k:`doc.richTextEditor_choice_textarea_when`})})]}),T.jsxs(`tr`,{children:[T.jsx(`td`,{children:T.jsx(`b`,{children:`Markdown`})}),T.jsx(`td`,{children:T.jsx(g,{k:`doc.richTextEditor_choice_markdown_when`})})]})]})]}),`
`,T.jsx(f,{componentName:`RichTextEditor`,section:`anatomy`}),`
`,T.jsx(f,{componentName:`RichTextEditor`,section:`props`}),`
`,T.jsx(t.h2,{id:`-2`,children:T.jsx(g,{k:`doc.variations`})}),`
`,T.jsx(`p`,{children:T.jsx(g,{k:`doc.richTextEditor_variant_desc`})}),`
`,T.jsx(t.h3,{id:`-3`,children:T.jsx(g,{k:`doc.ghost`})}),`
`,T.jsx(v,{of:o}),`
`,T.jsx(t.h3,{id:`-4`,children:T.jsx(g,{k:`doc.full_width`})}),`
`,T.jsx(v,{of:a}),`
`,T.jsx(t.h2,{id:`-5`,children:T.jsx(g,{k:`doc.richtexteditor_toolbar`})}),`
`,T.jsx(`p`,{children:T.jsx(g,{k:`doc.richTextEditor_toolbar_desc`})}),`
`,T.jsx(v,{of:c}),`
`,T.jsx(t.h2,{id:`-6`,children:T.jsx(g,{k:`doc.richtexteditor_images_title`})}),`
`,T.jsx(`p`,{children:T.jsx(g,{k:`doc.richtexteditor_images_desc`})}),`
`,T.jsx(`p`,{children:T.jsx(g,{k:`doc.richtexteditor_images_upload`})}),`
`,T.jsx(v,{of:S}),`
`,T.jsx(t.pre,{children:T.jsx(t.code,{className:`language-tsx`,children:`<RichTextEditor
  toolbar={["bold", "italic", "separator", "link", "image"]}
  onImageUpload={async (file) => {
    const body = new FormData();
    body.append("file", file);
    const res = await fetch("/api/uploads", { method: "POST", body });
    return (await res.json()).url; // http(s) or relative URL
  }}
/>
`})}),`
`,T.jsx(t.h2,{id:`-7`,children:T.jsx(g,{k:`doc.richtexteditor_markdown_title`})}),`
`,T.jsx(`p`,{children:T.jsx(g,{k:`doc.richtexteditor_markdown_desc`})}),`
`,T.jsx(`p`,{children:T.jsx(g,{k:`doc.richtexteditor_markdown_input`})}),`
`,T.jsx(`p`,{children:T.jsx(g,{k:`doc.richtexteditor_markdown_fixed`})}),`
`,T.jsx(v,{of:s}),`
`,T.jsx(t.pre,{children:T.jsx(t.code,{className:`language-tsx`,children:`const [markdown, setMarkdown] = useState("## Notes\\n\\n- first item");
<RichTextEditor format="markdown" value={markdown} onChange={setMarkdown} />;
`})}),`
`,T.jsx(t.h2,{id:`-8`,children:T.jsx(g,{k:`doc.richtexteditor_controlled`})}),`
`,T.jsx(v,{of:_}),`
`,T.jsx(t.h2,{id:`-9`,children:T.jsx(g,{k:`doc.states`})}),`
`,T.jsx(t.h3,{id:`-10`,children:T.jsx(g,{k:`doc.status_error`})}),`
`,T.jsx(v,{of:r}),`
`,T.jsx(t.h3,{id:`-11`,children:T.jsx(g,{k:`doc.status_disabled`})}),`
`,T.jsx(v,{of:i}),`
`,T.jsx(t.h2,{id:`-12`,children:T.jsx(g,{k:`doc.a11y_spec_title`})}),`
`,T.jsx(`p`,{children:T.jsx(g,{k:`doc.richTextEditor_a11y_desc`})}),`
`,T.jsx(t.h2,{id:`-13`,children:T.jsx(g,{k:`doc.richtexteditor_sanitize_title`})}),`
`,T.jsxs(`ul`,{children:[T.jsx(`li`,{children:T.jsx(g,{k:`doc.richtexteditor_sanitize_schema`})}),T.jsx(`li`,{children:T.jsx(g,{k:`doc.richtexteditor_sanitize_links`})}),T.jsx(`li`,{children:T.jsx(g,{k:`doc.richtexteditor_sanitize_boundary`})})]}),`
`,T.jsx(t.h2,{id:`-14`,children:T.jsx(g,{k:`doc.real_world_scenarios_title`})}),`
`,T.jsxs(`table`,{children:[T.jsx(`thead`,{children:T.jsxs(`tr`,{children:[T.jsx(`th`,{children:T.jsx(g,{k:`doc.usage_scenario`})}),T.jsx(`th`,{children:T.jsx(g,{k:`doc.table_header_description`})})]})}),T.jsxs(`tbody`,{children:[T.jsxs(`tr`,{children:[T.jsx(`td`,{children:T.jsx(`strong`,{children:T.jsx(g,{k:`doc.scenario_article_title`})})}),T.jsx(`td`,{children:T.jsx(g,{k:`doc.richTextEditor_scenario_article`})})]}),T.jsxs(`tr`,{children:[T.jsx(`td`,{children:T.jsx(`strong`,{children:T.jsx(g,{k:`doc.scenario_sns_title`})})}),T.jsx(`td`,{children:T.jsx(g,{k:`doc.richTextEditor_scenario_comment`})})]}),T.jsxs(`tr`,{children:[T.jsx(`td`,{children:T.jsx(`strong`,{children:T.jsx(g,{k:`doc.scenario_chat_title`})})}),T.jsx(`td`,{children:T.jsx(g,{k:`doc.richTextEditor_scenario_email`})})]})]})]}),`
`,T.jsx(t.h2,{id:`-15`,children:T.jsx(g,{k:`doc.best_practices_title`})}),`
`,T.jsxs(`table`,{children:[T.jsx(`thead`,{children:T.jsxs(`tr`,{children:[T.jsx(`th`,{children:T.jsx(g,{k:`doc.section`})}),T.jsx(`th`,{children:T.jsx(g,{k:`doc.description`})})]})}),T.jsxs(`tbody`,{children:[T.jsxs(`tr`,{children:[T.jsx(`td`,{children:T.jsx(`strong`,{children:T.jsx(g,{k:`doc.richTextEditor_best_practice_category_editor`})})}),T.jsx(`td`,{children:T.jsx(g,{k:`doc.richTextEditor_best_practice_1`})})]}),T.jsxs(`tr`,{children:[T.jsx(`td`,{children:T.jsx(`strong`,{children:T.jsx(g,{k:`doc.richTextEditor_best_practice_category_toolbar`})})}),T.jsx(`td`,{children:T.jsx(g,{k:`doc.richTextEditor_best_practice_2`})})]})]})]}),`
`,T.jsx(t.h2,{id:`-16`,children:T.jsx(g,{k:`doc.richtexteditor_install_title`})}),`
`,T.jsx(`p`,{children:T.jsx(g,{k:`doc.richtexteditor_install_desc`})}),`
`,T.jsx(t.pre,{children:T.jsx(t.code,{className:`language-bash`,children:`npm install @tiptap/core @tiptap/pm @tiptap/react @tiptap/starter-kit @tiptap/extensions @tiptap/extension-image @tiptap/markdown marked
`})}),`
`,T.jsx(t.h2,{id:`-17`,children:T.jsx(g,{k:`doc.basic_usage`})}),`
`,T.jsx(v,{of:x}),`
`,T.jsx(t.pre,{children:T.jsx(t.code,{className:`language-tsx`,children:`import { RichTextEditor } from "wimui/form/rich-text-editor";

// Uncontrolled
<RichTextEditor
  label="Content"
  placeholder="Meeting notes for the design review"
  defaultValue="<p>Hello world</p>"
  onChange={(html) => console.log(html)}
/>;

// Controlled
const [value, setValue] = useState("");
<RichTextEditor value={value} onChange={setValue} />;

// Custom toolbar
<RichTextEditor
  toolbar={["bold", "italic", "underline", "separator", "link"]}
/>;
`})}),`
`,T.jsx(f,{componentName:`RichTextEditor`,section:`tokens`}),`
`,T.jsx(t.h2,{id:`-18`,children:T.jsx(g,{k:`doc.keyboard_nav_title`})}),`
`,T.jsx(`p`,{children:T.jsx(g,{k:`doc.richtexteditor_keyboard_desc`})}),`
`,T.jsx(f,{componentName:`RichTextEditor`,section:`i18n`}),`
`,T.jsx(f,{componentName:`RichTextEditor`,section:`test`})]})}function w(n={}){let{wrapper:t}={...y(),...n.components};return t?T.jsx(t,{...n,children:T.jsx(C,{...n})}):C(n)}var T;function E(){return(E=n((()=>{T=t(),e(),h(),d(),p(),b()})))()}E();export{w as default};