"use client";
import{n,r}from"./rolldown-runtime-Dxh6kD9_.js";import{An as e,Bn as c,Un as i,Vn as a,zn as o}from"./iframe-D8bTw1uu.js";import{n as s,t}from"./PieChart-Ca2Xd_Sk.js";var l=r({Default:()=>p,Donut:()=>m,__namedExportsOrder:()=>h,default:()=>d}),u,d,f,p,m,h;function g(){return(g=n((()=>{a(),c(),s(),u=e(),d={title:`Components/Visualization/PieChart`,component:t},f=[{name:`Direct`,value:400},{name:`Social`,value:300},{name:`Referral`,value:300},{name:`Organic`,value:200}],p={args:{data:f},render:function(n){let{t:r}=i(o);return u.jsx(t,{...n,title:r(`story.chart_traffic_sources`)})}},m={args:{data:f,donut:!0},render:function(n){let{t:r}=i(o);return u.jsx(t,{...n,title:r(`story.chart_traffic_sources_donut`)})}},h=[`Default`,`Donut`],p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
  args: {
    data,
  },
  render: function Render(args) {
    const { t } = useTranslation(ALL_NAMESPACES);
    return <PieChart {...args} title={t("story.chart_traffic_sources")} />;
  },
}`,...p.parameters?.docs?.source}}},m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
  args: {
    data,
    donut: true,
  },
  render: function Render(args) {
    const { t } = useTranslation(ALL_NAMESPACES);
    return <PieChart {...args} title={t("story.chart_traffic_sources_donut")} />;
  },
}`,...m.parameters?.docs?.source}}}})))()}export{g as n,l as t};