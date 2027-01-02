"use client";
import{n,r}from"./rolldown-runtime-Dxh6kD9_.js";import{An as e,Bn as c,Un as i,Vn as a,zn as o}from"./iframe-D8bTw1uu.js";import{n as s,t}from"./AreaChart-BK3tdI9B.js";var l=r({Default:()=>p,Stacked:()=>m,__namedExportsOrder:()=>h,default:()=>d}),u,d,f,p,m,h;function g(){return(g=n((()=>{a(),c(),s(),u=e(),d={title:`Components/Visualization/AreaChart`,component:t},f=[{name:`Week 1`,value:100,secondary:50},{name:`Week 2`,value:300,secondary:250},{name:`Week 3`,value:200,secondary:150},{name:`Week 4`,value:450,secondary:300},{name:`Week 5`,value:400,secondary:350}],p={args:{data:f,xAxisKey:`name`,keys:[`value`,`secondary`]},render:function(n){let{t:r}=i(o);return u.jsx(t,{...n,title:r(`story.chart_performance_trends`)})}},m={args:{data:f,xAxisKey:`name`,keys:[`value`,`secondary`],stacked:!0},render:function(n){let{t:r}=i(o);return u.jsx(t,{...n,title:r(`story.chart_stacked_performance`)})}},h=[`Default`,`Stacked`],p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
  args: {
    data,
    xAxisKey: "name",
    keys: ["value", "secondary"],
  },
  render: function Render(args) {
    const { t } = useTranslation(ALL_NAMESPACES);
    return <AreaChart {...args} title={t("story.chart_performance_trends")} />;
  },
}`,...p.parameters?.docs?.source}}},m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
  args: {
    data,
    xAxisKey: "name",
    keys: ["value", "secondary"],
    stacked: true,
  },
  render: function Render(args) {
    const { t } = useTranslation(ALL_NAMESPACES);
    return <AreaChart {...args} title={t("story.chart_stacked_performance")} />;
  },
}`,...m.parameters?.docs?.source}}}})))()}export{g as n,l as t};