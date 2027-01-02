"use client";
import{n,r}from"./rolldown-runtime-Dxh6kD9_.js";import{An as e,Bn as c,Un as i,Vn as a,zn as o}from"./iframe-D8bTw1uu.js";import{n as s,t}from"./GaugeChart-CAiyehir.js";var l=r({CustomColor:()=>p,Default:()=>f,__namedExportsOrder:()=>m,default:()=>d}),u,d,f,p,m;function h(){return(h=n((()=>{a(),c(),s(),u=e(),d={title:`Components/Visualization/GaugeChart`,component:t},f={args:{value:75,label:`75%`},render:function(n){let{t:r}=i(o);return u.jsx(t,{...n,title:r(`story.chart_system_load`)})}},p={args:{value:92,label:`DANGER`,color:`var(--wim-color-danger)`},render:function(n){let{t:r}=i(o);return u.jsx(t,{...n,title:r(`story.chart_critical_level`)})}},m=[`Default`,`CustomColor`],f.parameters={...f.parameters,docs:{...f.parameters?.docs,source:{originalSource:`{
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