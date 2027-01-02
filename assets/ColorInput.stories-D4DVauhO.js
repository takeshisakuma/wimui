"use client";
import{n,r}from"./rolldown-runtime-Dxh6kD9_.js";import{An as e,Bn as l,Ir as i,Un as a,Vn as o,zn as s}from"./iframe-D8bTw1uu.js";import{n as c,t}from"./Label-DWx_wDdq.js";import{n as u,t as d}from"./ColorInput-C5iVDG-1.js";var f=r({CustomStates:()=>_,Default:()=>h,Ghost:()=>v,WithIcon:()=>g,__namedExportsOrder:()=>y,default:()=>m}),p,m,h,g,_,v,y;function b(){return(b=n((()=>{i(),o(),l(),u(),c(),p=e(),m={title:`Components/Pickers & Sliders/ColorInput`,component:d,tags:[],argTypes:{disabled:{control:`boolean`}}},h={render:function(n){let{t:r}=a(s);return p.jsx(t,{label:r(`story.colorinput_default`),children:p.jsx(d,{...n})})},args:{defaultValue:`#0052cc`}},g={render:function(n){let{t:r}=a(s);return p.jsx(t,{label:r(`story.colorinput_icon`),children:p.jsx(d,{...n})})},args:{defaultValue:`#0052cc`,leftIcon:`CheckIcon`}},_={render:function(n){let{t:r}=a(s);return p.jsxs(`div`,{children:[p.jsx(t,{label:r(`story.colorinput_states`)}),p.jsxs(`div`,{style:{display:`flex`,flexDirection:`column`,gap:`1rem`},children:[p.jsx(d,{...n,intent:`default`,defaultValue:`#10b981`,leftIcon:`CheckCircleIcon`,"aria-label":r(`story.colorinput_states`)}),p.jsx(d,{...n,intent:`danger`,defaultValue:`#ef4444`,leftIcon:`AlertCircleIcon`,"aria-label":r(`story.colorinput_states`)}),p.jsx(d,{...n,disabled:!0,defaultValue:`#6b7280`,leftIcon:`SettingsIcon`,"aria-label":r(`story.colorinput_states`)})]})]})}},v={...h,args:{...h.args,variant:`ghost`}},y=[`Default`,`WithIcon`,`CustomStates`,`Ghost`],h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{
  render: function Render(args) {
    const { t } = useTranslation(ALL_NAMESPACES);
    return (
      <Label label={t("story.colorinput_default")}>
        <ColorInput {...args} />
      </Label>
    );
  },
  args: {
    defaultValue: "#0052cc",
  },
}`,...h.parameters?.docs?.source}}},g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{
  render: function Render(args) {
    const { t } = useTranslation(ALL_NAMESPACES);
    return (
      <Label label={t("story.colorinput_icon")}>
        <ColorInput {...args} />
      </Label>
    );
  },
  args: {
    defaultValue: "#0052cc",
    leftIcon: "CheckIcon",
  },
}`,...g.parameters?.docs?.source}}},_.parameters={..._.parameters,docs:{..._.parameters?.docs,source:{originalSource:`{
  render: function Render(args) {
    const { t } = useTranslation(ALL_NAMESPACES);
    return (
      <div>
        <Label label={t("story.colorinput_states")} />
        <div style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
          <ColorInput
            {...args}
            intent="default"
            defaultValue="#10b981"
            leftIcon="CheckCircleIcon"
            aria-label={t("story.colorinput_states")}
          />
          <ColorInput
            {...args}
            intent="danger"
            defaultValue="#ef4444"
            leftIcon="AlertCircleIcon"
            aria-label={t("story.colorinput_states")}
          />
          <ColorInput
            {...args}
            disabled
            defaultValue="#6b7280"
            leftIcon="SettingsIcon"
            aria-label={t("story.colorinput_states")}
          />
        </div>
      </div>
    );
  },
}`,..._.parameters?.docs?.source}}},v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{originalSource:`{
  ...Default,
  args: { ...Default.args, variant: "ghost" },
}`,...v.parameters?.docs?.source}}}})))()}export{b as i,h as n,v as r,f as t};