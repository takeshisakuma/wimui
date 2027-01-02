"use client";
import{n,r}from"./rolldown-runtime-Dxh6kD9_.js";import{An as e,Bn as l,Ir as i,Un as a,Vn as o,zn as s}from"./iframe-D8bTw1uu.js";import{n as c,t}from"./InputBase-DaWUeISR.js";var u=r({Default:()=>m,Disabled:()=>_,Error:()=>g,Ghost:()=>v,MultipleRightIcons:()=>y,WithIcons:()=>h,__namedExportsOrder:()=>b,default:()=>f}),d,f,p,m,h,g,_,v,y,b;function x(){return(x=n((()=>{i(),o(),l(),c(),d=e(),f={title:`Components/Form Layout/InputBase`,component:t,parameters:{layout:`centered`}},p=({placeholder:n,className:r,...e})=>d.jsx(`input`,{className:r,style:{flex:1,border:`none`,background:`transparent`,outline:`none`,color:`inherit`},placeholder:n,...e}),m={render:function(n){let{t:r}=a(s);return d.jsx(t,{...n,children:d.jsx(p,{placeholder:r(`doc.inputBase_placeholder`)})})},args:{width:`md`}},h={render:function(n){let{t:r}=a(s);return d.jsx(t,{...n,leftIcon:`SearchIcon`,rightIcons:[{name:`CloseIcon`,onClick:()=>alert(r(`button.clear`))}],children:d.jsx(p,{placeholder:r(`doc.inputBase_placeholder`)})})},args:{...m.args}},g={render:function(n){let{t:r}=a(s);return d.jsx(t,{...n,intent:`danger`,leftIcon:`AlertCircleIcon`,children:d.jsx(p,{placeholder:r(`doc.inputBase_placeholder`)})})},args:{...m.args}},_={render:function(n){let{t:r}=a(s);return d.jsx(t,{...n,disabled:!0,leftIcon:`ClockIcon`,children:d.jsx(p,{defaultValue:r(`doc.inputBase_placeholder`),"aria-label":r(`doc.inputBase_placeholder`)})})},args:{...m.args}},v={render:function(n){let{t:r}=a(s);return d.jsx(t,{...n,variant:`ghost`,leftIcon:`SearchIcon`,children:d.jsx(p,{placeholder:r(`doc.inputBase_placeholder`)})})},args:{...m.args}},y={render:function(n){let{t:r}=a(s);return d.jsx(t,{...n,rightIcons:[{name:`EyeIcon`,onClick:()=>alert(r(`a11y.play`))},{name:`SettingsIcon`,onClick:()=>alert(r(`settings`))}],children:d.jsx(p,{placeholder:r(`doc.inputBase_placeholder`)})})},args:{...m.args}},b=[`Default`,`WithIcons`,`Error`,`Disabled`,`Ghost`,`MultipleRightIcons`],m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
  render: function Render(args) {
    const { t } = useTranslation(ALL_NAMESPACES);
    return <InputBase {...args}><DummyInput placeholder={t("doc.inputBase_placeholder")} /></InputBase>;
  },
  args: {
    width: "md",
  },
}`,...m.parameters?.docs?.source}}},h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{
  render: function Render(args) {
    const { t } = useTranslation(ALL_NAMESPACES);
    return (
      <InputBase 
        {...args} 
        leftIcon="SearchIcon" 
        rightIcons={[{ name: "CloseIcon", onClick: () => alert(t("button.clear")) }]}
      >
        <DummyInput placeholder={t("doc.inputBase_placeholder")} />
      </InputBase>
    );
  },
  args: {
    ...Default.args,
  },
}`,...h.parameters?.docs?.source}}},g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{
  render: function Render(args) {
    const { t } = useTranslation(ALL_NAMESPACES);
    return (
      <InputBase {...args} intent="danger" leftIcon="AlertCircleIcon">
        <DummyInput placeholder={t("doc.inputBase_placeholder")} />
      </InputBase>
    );
  },
  args: {
    ...Default.args,
  },
}`,...g.parameters?.docs?.source}}},_.parameters={..._.parameters,docs:{..._.parameters?.docs,source:{originalSource:`{
  render: function Render(args) {
    const { t } = useTranslation(ALL_NAMESPACES);
    return (
      <InputBase {...args} disabled leftIcon="ClockIcon">
        {/* placeholder が無い disabled デモでも名無しにしない（axe: label） */}
        <DummyInput defaultValue={t("doc.inputBase_placeholder")} aria-label={t("doc.inputBase_placeholder")} />
      </InputBase>
    );
  },
  args: {
    ...Default.args,
  },
}`,..._.parameters?.docs?.source}}},v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{originalSource:`{
  render: function Render(args) {
    const { t } = useTranslation(ALL_NAMESPACES);
    return (
      <InputBase {...args} variant="ghost" leftIcon="SearchIcon">
        <DummyInput placeholder={t("doc.inputBase_placeholder")} />
      </InputBase>
    );
  },
  args: {
    ...Default.args,
  },
}`,...v.parameters?.docs?.source}}},y.parameters={...y.parameters,docs:{...y.parameters?.docs,source:{originalSource:`{
  render: function Render(args) {
    const { t } = useTranslation(ALL_NAMESPACES);
    return (
      <InputBase 
        {...args} 
        rightIcons={[
          { name: "EyeIcon", onClick: () => alert(t("a11y.play")) },
          { name: "SettingsIcon", onClick: () => alert(t("settings")) }
        ]}
      >
        <DummyInput placeholder={t("doc.inputBase_placeholder")} />
      </InputBase>
    );
  },
  args: {
    ...Default.args,
  },
}`,...y.parameters?.docs?.source}}}})))()}export{u as a,x as c,v as i,_ as n,y as o,g as r,h as s,m as t};