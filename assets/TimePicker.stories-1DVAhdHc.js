"use client";
import{n,r}from"./rolldown-runtime-Dxh6kD9_.js";import{An as e,Bn as l,Ir as i,Un as a,Vn as o,zn as s}from"./iframe-D8bTw1uu.js";import{n as c,t}from"./Label-DWx_wDdq.js";import{n as u,t as d}from"./TimePicker-DNz5hgE9.js";var f=r({Danger:()=>v,Default:()=>h,Disabled:()=>y,FullWidth:()=>b,Ghost:()=>_,Outline:()=>g,__namedExportsOrder:()=>x,default:()=>m}),p,m,h,g,_,v,y,b,x;function S(){return(S=n((()=>{i(),o(),l(),c(),u(),p=e(),m={title:`Components/Pickers & Sliders/TimePicker`,component:d,parameters:{layout:`centered`},argTypes:{intent:{control:`select`,options:[`default`,`danger`]},variant:{control:`select`,options:[`outline`,`ghost`]}}},h={render:function(n){let{t:r}=a(s);return p.jsx(t,{label:r(`story.timepicker_select`),children:p.jsx(d,{...n})})},args:{}},g={render:function(n){let{t:r}=a(s);return p.jsx(t,{label:r(`story.timepicker_outline`),children:p.jsx(d,{...n,variant:`outline`})})},args:{}},_={render:function(n){let{t:r}=a(s);return p.jsx(t,{label:r(`story.timepicker_ghost`),children:p.jsx(d,{...n,variant:`ghost`})})},args:{}},v={render:function(n){let{t:r}=a(s);return p.jsx(t,{label:r(`story.picker_error`),children:p.jsx(d,{...n,intent:`danger`})})},args:{}},y={render:function(n){let{t:r}=a(s);return p.jsx(t,{label:r(`story.picker_disabled`),children:p.jsx(d,{...n,disabled:!0,defaultValue:`14:30`})})},args:{}},b={render:function(n){let{t:r}=a(s);return p.jsx(t,{label:r(`story.picker_fullwidth`),style:{width:`100%`},children:p.jsx(d,{...n,fullWidth:!0})})},args:{},parameters:{layout:`padded`}},x=[`Default`,`Outline`,`Ghost`,`Danger`,`Disabled`,`FullWidth`],h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{
  render: function Render(args) {
    const { t } = useTranslation(ALL_NAMESPACES);
    return (
      <Label label={t("story.timepicker_select")}>
        <TimePicker {...args} />
      </Label>
    );
  },
  args: {},
}`,...h.parameters?.docs?.source}}},g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{
  render: function Render(args) {
    const { t } = useTranslation(ALL_NAMESPACES);
    return (
      <Label label={t("story.timepicker_outline")}>
        <TimePicker {...args} variant="outline" />
      </Label>
    );
  },
  args: {},
}`,...g.parameters?.docs?.source}}},_.parameters={..._.parameters,docs:{..._.parameters?.docs,source:{originalSource:`{
  render: function Render(args) {
    const { t } = useTranslation(ALL_NAMESPACES);
    return (
      <Label label={t("story.timepicker_ghost")}>
        <TimePicker {...args} variant="ghost" />
      </Label>
    );
  },
  args: {},
}`,..._.parameters?.docs?.source}}},v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{originalSource:`{
  render: function Render(args) {
    const { t } = useTranslation(ALL_NAMESPACES);
    return (
      <Label label={t("story.picker_error")}>
        <TimePicker {...args} intent="danger" />
      </Label>
    );
  },
  args: {},
}`,...v.parameters?.docs?.source}}},y.parameters={...y.parameters,docs:{...y.parameters?.docs,source:{originalSource:`{
  render: function Render(args) {
    const { t } = useTranslation(ALL_NAMESPACES);
    return (
      <Label label={t("story.picker_disabled")}>
        <TimePicker {...args} disabled defaultValue="14:30" />
      </Label>
    );
  },
  args: {},
}`,...y.parameters?.docs?.source}}},b.parameters={...b.parameters,docs:{...b.parameters?.docs,source:{originalSource:`{
  render: function Render(args) {
    const { t } = useTranslation(ALL_NAMESPACES);
    return (
      <Label label={t("story.picker_fullwidth")} style={{ width: "100%" }}>
        <TimePicker {...args} fullWidth />
      </Label>
    );
  },
  args: {},
  parameters: {
    layout: "padded",
  },
}`,...b.parameters?.docs?.source}}}})))()}export{_ as a,S as c,b as i,h as n,g as o,y as r,f as s,v as t};