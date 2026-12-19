"use client";
import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{On as t}from"./iframe-BH5xGdKt.js";import{L as n,R as r,h as i,m as a,n as o,u as s}from"./blocks-NurQNuxa.js";import{n as c,t as l}from"./T-ClJBVhwR.js";import{n as u,t as d}from"./Docgen-Dn93mCiO.js";import{a as f,c as p,d as m,i as h,l as g,n as _,o as v,r as y,s as b,t as x,u as S}from"./RichTextEditor.stories-BONHvgdK.js";function C(e){let t={code:`code`,h2:`h2`,h3:`h3`,pre:`pre`,...r(),...e.components};return T.jsxs(T.Fragment,{children:[T.jsx(s,{of:g}),`
`,T.jsx(a,{}),`
`,T.jsx(`p`,{style:{margin:`0 0 16px 0`,fontSize:`var(--wim-font-size-lg)`,lineHeight:`var(--wim-line-height-loose)`,color:`var(--wim-color-text-secondary)`},children:T.jsx(l,{k:`doc.richTextEditor_title`})}),`
`,T.jsx(`p`,{children:T.jsx(l,{k:`doc.richTextEditor_long_desc`})}),`
`,T.jsx(t.h2,{id:``,children:T.jsx(l,{k:`doc.design_intent_title`})}),`
`,T.jsx(`p`,{children:T.jsx(l,{k:`doc.richTextEditor_design_intent`})}),`
`,T.jsx(t.h2,{id:`-1`,children:T.jsx(l,{k:`doc.choice_matrix_title`})}),`
`,T.jsx(`p`,{children:T.jsx(l,{k:`doc.richTextEditor_choice_matrix_desc`})}),`
`,T.jsxs(`table`,{children:[T.jsx(`thead`,{children:T.jsxs(`tr`,{children:[T.jsx(`th`,{children:T.jsx(l,{k:`doc.component`})}),T.jsx(`th`,{children:T.jsx(l,{k:`doc.usage_scenario`})})]})}),T.jsxs(`tbody`,{children:[T.jsxs(`tr`,{children:[T.jsx(`td`,{children:T.jsx(`b`,{children:`RichTextEditor`})}),T.jsx(`td`,{children:T.jsx(l,{k:`doc.richTextEditor_choice_rte_when`})})]}),T.jsxs(`tr`,{children:[T.jsx(`td`,{children:T.jsx(`b`,{children:`Textarea`})}),T.jsx(`td`,{children:T.jsx(l,{k:`doc.richTextEditor_choice_textarea_when`})})]}),T.jsxs(`tr`,{children:[T.jsx(`td`,{children:T.jsx(`b`,{children:`Markdown`})}),T.jsx(`td`,{children:T.jsx(l,{k:`doc.richTextEditor_choice_markdown_when`})})]})]})]}),`
`,T.jsx(d,{componentName:`RichTextEditor`,section:`anatomy`}),`
`,T.jsx(d,{componentName:`RichTextEditor`,section:`props`}),`
`,T.jsx(t.h2,{id:`-2`,children:T.jsx(l,{k:`doc.variations`})}),`
`,T.jsx(`p`,{children:T.jsx(l,{k:`doc.richTextEditor_variant_desc`})}),`
`,T.jsx(t.h3,{id:`-3`,children:T.jsx(l,{k:`doc.ghost`})}),`
`,T.jsx(o,{of:v}),`
`,T.jsx(t.h3,{id:`-4`,children:T.jsx(l,{k:`doc.full_width`})}),`
`,T.jsx(o,{of:f}),`
`,T.jsx(t.h2,{id:`-5`,children:T.jsx(l,{k:`doc.richtexteditor_toolbar`})}),`
`,T.jsx(`p`,{children:T.jsx(l,{k:`doc.richTextEditor_toolbar_desc`})}),`
`,T.jsx(o,{of:p}),`
`,T.jsx(t.h2,{id:`-6`,children:T.jsx(l,{k:`doc.richtexteditor_images_title`})}),`
`,T.jsx(`p`,{children:T.jsx(l,{k:`doc.richtexteditor_images_desc`})}),`
`,T.jsx(`p`,{children:T.jsx(l,{k:`doc.richtexteditor_images_upload`})}),`
`,T.jsx(o,{of:S}),`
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
`,T.jsx(t.h2,{id:`-7`,children:T.jsx(l,{k:`doc.richtexteditor_markdown_title`})}),`
`,T.jsx(`p`,{children:T.jsx(l,{k:`doc.richtexteditor_markdown_desc`})}),`
`,T.jsx(`p`,{children:T.jsx(l,{k:`doc.richtexteditor_markdown_input`})}),`
`,T.jsx(`p`,{children:T.jsx(l,{k:`doc.richtexteditor_markdown_fixed`})}),`
`,T.jsx(o,{of:b}),`
`,T.jsx(t.pre,{children:T.jsx(t.code,{className:`language-tsx`,children:`const [markdown, setMarkdown] = useState("## Notes\\n\\n- first item");
<RichTextEditor format="markdown" value={markdown} onChange={setMarkdown} />;
`})}),`
`,T.jsx(t.h2,{id:`-8`,children:T.jsx(l,{k:`doc.richtexteditor_controlled`})}),`
`,T.jsx(o,{of:_}),`
`,T.jsx(t.h2,{id:`-9`,children:T.jsx(l,{k:`doc.states`})}),`
`,T.jsx(t.h3,{id:`-10`,children:T.jsx(l,{k:`doc.status_error`})}),`
`,T.jsx(o,{of:y}),`
`,T.jsx(t.h3,{id:`-11`,children:T.jsx(l,{k:`doc.status_disabled`})}),`
`,T.jsx(o,{of:h}),`
`,T.jsx(t.h2,{id:`-12`,children:T.jsx(l,{k:`doc.a11y_spec_title`})}),`
`,T.jsx(`p`,{children:T.jsx(l,{k:`doc.richTextEditor_a11y_desc`})}),`
`,T.jsx(t.h2,{id:`-13`,children:T.jsx(l,{k:`doc.richtexteditor_sanitize_title`})}),`
`,T.jsxs(`ul`,{children:[T.jsx(`li`,{children:T.jsx(l,{k:`doc.richtexteditor_sanitize_schema`})}),T.jsx(`li`,{children:T.jsx(l,{k:`doc.richtexteditor_sanitize_links`})}),T.jsx(`li`,{children:T.jsx(l,{k:`doc.richtexteditor_sanitize_boundary`})})]}),`
`,T.jsx(t.h2,{id:`-14`,children:T.jsx(l,{k:`doc.real_world_scenarios_title`})}),`
`,T.jsxs(`table`,{children:[T.jsx(`thead`,{children:T.jsxs(`tr`,{children:[T.jsx(`th`,{children:T.jsx(l,{k:`doc.usage_scenario`})}),T.jsx(`th`,{children:T.jsx(l,{k:`doc.table_header_description`})})]})}),T.jsxs(`tbody`,{children:[T.jsxs(`tr`,{children:[T.jsx(`td`,{children:T.jsx(`strong`,{children:T.jsx(l,{k:`doc.scenario_article_title`})})}),T.jsx(`td`,{children:T.jsx(l,{k:`doc.richTextEditor_scenario_article`})})]}),T.jsxs(`tr`,{children:[T.jsx(`td`,{children:T.jsx(`strong`,{children:T.jsx(l,{k:`doc.scenario_sns_title`})})}),T.jsx(`td`,{children:T.jsx(l,{k:`doc.richTextEditor_scenario_comment`})})]}),T.jsxs(`tr`,{children:[T.jsx(`td`,{children:T.jsx(`strong`,{children:T.jsx(l,{k:`doc.scenario_chat_title`})})}),T.jsx(`td`,{children:T.jsx(l,{k:`doc.richTextEditor_scenario_email`})})]})]})]}),`
`,T.jsx(t.h2,{id:`-15`,children:T.jsx(l,{k:`doc.best_practices_title`})}),`
`,T.jsxs(`table`,{children:[T.jsx(`thead`,{children:T.jsxs(`tr`,{children:[T.jsx(`th`,{children:T.jsx(l,{k:`doc.section`})}),T.jsx(`th`,{children:T.jsx(l,{k:`doc.description`})})]})}),T.jsxs(`tbody`,{children:[T.jsxs(`tr`,{children:[T.jsx(`td`,{children:T.jsx(`strong`,{children:T.jsx(l,{k:`doc.richTextEditor_best_practice_category_editor`})})}),T.jsx(`td`,{children:T.jsx(l,{k:`doc.richTextEditor_best_practice_1`})})]}),T.jsxs(`tr`,{children:[T.jsx(`td`,{children:T.jsx(`strong`,{children:T.jsx(l,{k:`doc.richTextEditor_best_practice_category_toolbar`})})}),T.jsx(`td`,{children:T.jsx(l,{k:`doc.richTextEditor_best_practice_2`})})]})]})]}),`
`,T.jsx(t.h2,{id:`-16`,children:T.jsx(l,{k:`doc.richtexteditor_install_title`})}),`
`,T.jsx(`p`,{children:T.jsx(l,{k:`doc.richtexteditor_install_desc`})}),`
`,T.jsx(t.pre,{children:T.jsx(t.code,{className:`language-bash`,children:`npm install @tiptap/core @tiptap/pm @tiptap/react @tiptap/starter-kit @tiptap/extensions @tiptap/extension-image @tiptap/markdown marked
`})}),`
`,T.jsx(t.h2,{id:`-17`,children:T.jsx(l,{k:`doc.basic_usage`})}),`
`,T.jsx(o,{of:x}),`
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
`,T.jsx(d,{componentName:`RichTextEditor`,section:`tokens`}),`
`,T.jsx(t.h2,{id:`-18`,children:T.jsx(l,{k:`doc.keyboard_nav_title`})}),`
`,T.jsx(`p`,{children:T.jsx(l,{k:`doc.richtexteditor_keyboard_desc`})}),`
`,T.jsx(d,{componentName:`RichTextEditor`,section:`i18n`}),`
`,T.jsx(d,{componentName:`RichTextEditor`,section:`test`})]})}function w(e={}){let{wrapper:t}={...r(),...e.components};return t?T.jsx(t,{...e,children:T.jsx(C,{...e})}):C(e)}var T;function E(){return(E=e((()=>{T=t(),n(),i(),m(),c(),u()})))()}E();export{w as default};