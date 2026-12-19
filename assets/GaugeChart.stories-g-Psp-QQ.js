"use client";
import{n as e,r as t}from"./rolldown-runtime-Dxh6kD9_.js";import{Ln as n,On as r,Rn as i,Vn as a,zn as o}from"./iframe-BH5xGdKt.js";import{n as s,t as c}from"./GaugeChart-CWRZHnIM.js";var l=t({CustomColor:()=>p,Default:()=>f,__namedExportsOrder:()=>m,default:()=>d}),u,d,f,p,m;function h(){return(h=e((()=>{o(),i(),s(),u=r(),d={title:`Components/Visualization/GaugeChart`,component:c},f={args:{value:75,label:`75%`},render:function(e){let{t}=a(n);return u.jsx(c,{...e,title:t(`story.chart_system_load`)})}},p={args:{value:92,label:`DANGER`,color:`var(--wim-color-danger)`},render:function(e){let{t}=a(n);return u.jsx(c,{...e,title:t(`story.chart_critical_level`)})}},m=[`Default`,`CustomColor`],f.parameters={...f.parameters,docs:{...f.parameters?.docs,source:{originalSource:`{
  args: {
    value: 75,
    label: "75%",
  },
  render: function Render(args) {
    const { t } = useTranslation(ALL_NAMESPACES);
    return <GaugeChart {...args} title={t("story.chart_system_load")} />;
  },
}`,...f.parameters?.docs?.source}}},p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
  args: {
    value: 92,
    label: "DANGER",
    color: "var(--wim-color-danger)",
  },
  render: function Render(args) {
    const { t } = useTranslation(ALL_NAMESPACES);
    return <GaugeChart {...args} title={t("story.chart_critical_level")} />;
  },
}`,...p.parameters?.docs?.source}}}})))()}export{h as n,l as t};