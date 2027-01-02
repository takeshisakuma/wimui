"use client";
import{n,r}from"./rolldown-runtime-Dxh6kD9_.js";import{An as e,Bn as l,Ir as i,Un as a,Vn as o,zn as s}from"./iframe-D8bTw1uu.js";import{n as c,t}from"./FieldError-DqJWrxHU.js";var u=r({Default:()=>p,ShortMessage:()=>m,__namedExportsOrder:()=>h,default:()=>f}),d,f,p,m,h;function g(){return(g=n((()=>{i(),o(),l(),c(),d=e(),f={title:`Components/Form Layout/FieldError`,component:t,argTypes:{content:{control:`text`}}},p={render:function(n){let{t:r}=a(s);return d.jsx(t,{...n,content:r(`story.fielderror_error`)})}},m={render:function(n){let{t:r}=a(s);return d.jsx(t,{...n,content:r(`story.fielderror_required`)})}},h=[`Default`,`ShortMessage`],p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
  render: function Render(args) {
    const { t } = useTranslation(ALL_NAMESPACES);
    return <FieldError {...args} content={t("story.fielderror_error")} />;
  },
}`,...p.parameters?.docs?.source}}},m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
  render: function Render(args) {
    const { t } = useTranslation(ALL_NAMESPACES);
    return <FieldError {...args} content={t("story.fielderror_required")} />;
  },
}`,...m.parameters?.docs?.source}}}})))()}export{g as i,u as n,m as r,p as t};