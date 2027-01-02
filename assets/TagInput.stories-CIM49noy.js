"use client";
import{a,n,r}from"./rolldown-runtime-Dxh6kD9_.js";import{An as u,Bn as i,Ir as e,Un as o,Vn as s,zn as c}from"./iframe-D8bTw1uu.js";import{n as l,t}from"./TagInput-sQxUpKQf.js";var d=r({Controlled:()=>g,Default:()=>h,Disabled:()=>v,Ghost:()=>y,MaxTags:()=>_,__namedExportsOrder:()=>b,default:()=>m}),f,p,m,h,g,_,v,y,b;function x(){return(x=n((()=>{f=a(e(),1),s(),i(),l(),p=u(),m={title:`Components/Advanced Inputs/TagInput`,component:t,parameters:{layout:`centered`}},h={render:a=>{let{t:n}=o(c);return p.jsx(t,{...a,placeholder:n(`story.taginput_placeholder_default`),defaultValue:[`React`,`TypeScript`,`SCSS`]})}},g={render:()=>{let{t:a}=o(c),[n,r]=f.useState([`WIM UI`,`Premium`,`Modern`]);return p.jsxs(`div`,{style:{display:`flex`,flexDirection:`column`,gap:`var(--wim-spacing-md)`},children:[p.jsxs(`p`,{style:{margin:0,fontSize:`var(--wim-font-size-sm)`,color:`var(--wim-color-text-secondary)`},children:[a(`story.taginput_current_tags`),` `,n.join(`, `)]}),p.jsx(t,{value:n,onChange:r,placeholder:`frontend`})]})}},_={render:a=>{let{t:n}=o(c);return p.jsx(t,{...a,maxTags:5,placeholder:n(`story.taginput_placeholder_max`),defaultValue:[`One`,`Two`,`Three`]})}},v={args:{disabled:!0,defaultValue:[`Locked`,`Tags`]}},y={...h,args:{...h.args,variant:`ghost`}},b=[`Default`,`Controlled`,`MaxTags`,`Disabled`,`Ghost`],h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{
  render: (args) => {
    const { t } = useTranslation(ALL_NAMESPACES);
    // Tag values are sample data / brand names, shared across locales.
    return (
      <TagInput
        {...args}
        placeholder={t("story.taginput_placeholder_default")}
        defaultValue={["React", "TypeScript", "SCSS"]}
      />
    );
  },
}`,...h.parameters?.docs?.source}}},g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{
  render: () => {
    const { t } = useTranslation(ALL_NAMESPACES);
    const [tags, setTags] = React.useState(["WIM UI", "Premium", "Modern"]);
    return (
      <div style={{ display: "flex", flexDirection: "column", gap: "var(--wim-spacing-md)" }}>
        <p style={{ margin: 0, fontSize: "var(--wim-font-size-sm)", color: "var(--wim-color-text-secondary)" }}>
          {t("story.taginput_current_tags")} {tags.join(", ")}
        </p>
        {/* placeholder "frontend" is a generic example tag, kept verbatim. i18n-ignore-next-line */}
        <TagInput value={tags} onChange={setTags} placeholder="frontend" />
      </div>
    );
  },
}`,...g.parameters?.docs?.source}}},_.parameters={..._.parameters,docs:{..._.parameters?.docs,source:{originalSource:`{
  render: (args) => {
    const { t } = useTranslation(ALL_NAMESPACES);
    return (
      <TagInput
        {...args}
        maxTags={5}
        placeholder={t("story.taginput_placeholder_max")}
        defaultValue={["One", "Two", "Three"]}
      />
    );
  },
}`,..._.parameters?.docs?.source}}},v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{originalSource:`{
  args: {
    disabled: true,
    defaultValue: ["Locked", "Tags"],
  },
}`,...v.parameters?.docs?.source}}},y.parameters={...y.parameters,docs:{...y.parameters?.docs,source:{originalSource:`{
  ...Default,
  args: { ...Default.args, variant: "ghost" },
}`,...y.parameters?.docs?.source}}}})))()}export{_ as a,y as i,h as n,d as o,v as r,x as s,g as t};