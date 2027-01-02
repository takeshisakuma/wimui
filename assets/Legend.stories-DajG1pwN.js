"use client";
import{n,r}from"./rolldown-runtime-Dxh6kD9_.js";import{An as e,Bn as l,Ir as i,Un as a,Vn as o,zn as s}from"./iframe-D8bTw1uu.js";import{n as c,t}from"./Legend-BZE0I8OK.js";var u=r({Default:()=>p,LongText:()=>m,__namedExportsOrder:()=>h,default:()=>f}),d,f,p,m,h;function g(){return(g=n((()=>{i(),o(),l(),c(),d=e(),f={title:`Components/Form Layout/Legend`,component:t,parameters:{layout:`padded`}},p={render:function(n){let{t:r}=a(s);return d.jsx(t,{...n,children:r(`story.legend_title`)})}},m={render:function(n){let{t:r}=a(s);return d.jsx(t,{...n,children:r(`story.legend_long`)})}},h=[`Default`,`LongText`],p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
  render: function Render(args) {
    const { t } = useTranslation(ALL_NAMESPACES);
    return <Legend {...args}>{t("story.legend_title")}</Legend>;
  },
}`,...p.parameters?.docs?.source}}},m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
  render: function Render(args) {
    const { t } = useTranslation(ALL_NAMESPACES);
    return <Legend {...args}>{t("story.legend_long")}</Legend>;
  },
}`,...m.parameters?.docs?.source}}}})))()}export{g as i,u as n,m as r,p as t};