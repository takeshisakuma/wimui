"use client";
import{a,n,r}from"./rolldown-runtime-Dxh6kD9_.js";import{An as u,Bn as i,Ir as e,Un as o,Vn as s,zn as c}from"./iframe-D8bTw1uu.js";import{n as l,t}from"./InlineEdit-BVt457ti.js";var d=r({Controlled:()=>y,Default:()=>h,Disabled:()=>_,Empty:()=>g,FullWidth:()=>v,__namedExportsOrder:()=>b,default:()=>m}),f,p,m,h,g,_,v,y,b;function x(){return(x=n((()=>{f=a(e(),1),s(),i(),l(),p=u(),m={title:`Components/Basic Inputs/InlineEdit`,component:t,parameters:{layout:`padded`},argTypes:{defaultValue:{control:`text`},placeholder:{control:`text`},disabled:{control:`boolean`},fullWidth:{control:`boolean`}}},h={render:a=>{let{t:n}=o(c);return p.jsx(t,{...a,defaultValue:n(`story.inlineedit_default_value`),placeholder:n(`story.inlineedit_placeholder_edit`)})}},g={render:a=>{let{t:n}=o(c);return p.jsx(t,{...a,placeholder:n(`story.inlineedit_placeholder_enter`)})}},_={render:a=>{let{t:n}=o(c);return p.jsx(t,{...a,defaultValue:n(`story.inlineedit_disabled_value`),disabled:!0})}},v={render:a=>{let{t:n}=o(c);return p.jsx(t,{...a,defaultValue:n(`story.inlineedit_fullwidth_value`),fullWidth:!0})},parameters:{layout:`padded`}},y={render:a=>{let{t:n}=o(c),[r,u]=f.useState(n(`story.inlineedit_controlled_value`));return p.jsx(t,{...a,value:r,onChange:u,onSave:a=>console.log(`Saved:`,a)})}},b=[`Default`,`Empty`,`Disabled`,`FullWidth`,`Controlled`],h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{
  render: (args) => {
    const { t } = useTranslation(ALL_NAMESPACES);
    return (
      <InlineEdit
        {...args}
        defaultValue={t("story.inlineedit_default_value")}
        placeholder={t("story.inlineedit_placeholder_edit")}
      />
    );
  },
}`,...h.parameters?.docs?.source}}},g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{
  render: (args) => {
    const { t } = useTranslation(ALL_NAMESPACES);
    return <InlineEdit {...args} placeholder={t("story.inlineedit_placeholder_enter")} />;
  },
}`,...g.parameters?.docs?.source}}},_.parameters={..._.parameters,docs:{..._.parameters?.docs,source:{originalSource:`{
  render: (args) => {
    const { t } = useTranslation(ALL_NAMESPACES);
    return <InlineEdit {...args} defaultValue={t("story.inlineedit_disabled_value")} disabled />;
  },
}`,..._.parameters?.docs?.source}}},v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{originalSource:`{
  render: (args) => {
    const { t } = useTranslation(ALL_NAMESPACES);
    return <InlineEdit {...args} defaultValue={t("story.inlineedit_fullwidth_value")} fullWidth />;
  },
  parameters: {
    layout: "padded",
  },
}`,...v.parameters?.docs?.source}}},y.parameters={...y.parameters,docs:{...y.parameters?.docs,source:{originalSource:`{
  render: (args) => {
    const { t } = useTranslation(ALL_NAMESPACES);
    const [value, setValue] = useState(t("story.inlineedit_controlled_value"));
    return (
      <InlineEdit
        {...args}
        value={value}
        onChange={setValue}
        onSave={(val) => console.log("Saved:", val)}
      />
    );
  },
}`,...y.parameters?.docs?.source}}}})))()}export{d as n,x as r,h as t};