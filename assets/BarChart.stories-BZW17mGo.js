"use client";
import{n,r}from"./rolldown-runtime-Dxh6kD9_.js";import{An as e,Bn as c,Un as i,Vn as a,zn as o}from"./iframe-D8bTw1uu.js";import{n as s,t}from"./BarChart-BHA9rQgy.js";var l=r({Default:()=>p,Stacked:()=>m,__namedExportsOrder:()=>h,default:()=>d}),u,d,f,p,m,h;function g(){return(g=n((()=>{a(),c(),s(),u=e(),d={title:`Components/Visualization/BarChart`,component:t},f=[{name:`Jan`,sales:4e3,profit:2400},{name:`Feb`,sales:3e3,profit:1398},{name:`Mar`,sales:2e3,profit:9800},{name:`Apr`,sales:2780,profit:3908},{name:`May`,sales:1890,profit:4800},{name:`Jun`,sales:2390,profit:3800}],p={args:{data:f,xAxisKey:`name`,keys:[`sales`,`profit`]},render:function(n){let{t:r}=i(o);return u.jsx(t,{...n,title:r(`story.chart_monthly_sales`)})}},m={args:{data:f,xAxisKey:`name`,keys:[`sales`,`profit`],stacked:!0},render:function(n){let{t:r}=i(o);return u.jsx(t,{...n,title:r(`story.chart_monthly_sales_stacked`)})}},h=[`Default`,`Stacked`],p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
  args: {
    data,
    xAxisKey: "name",
    keys: ["sales", "profit"],
  },
  render: function Render(args) {
    const { t } = useTranslation(ALL_NAMESPACES);
    return <BarChart {...args} title={t("story.chart_monthly_sales")} />;
  },
}`,...p.parameters?.docs?.source}}},m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
  args: {
    data,
    xAxisKey: "name",
    keys: ["sales", "profit"],
    stacked: true,
  },
  render: function Render(args) {
    const { t } = useTranslation(ALL_NAMESPACES);
    return <BarChart {...args} title={t("story.chart_monthly_sales_stacked")} />;
  },
}`,...m.parameters?.docs?.source}}}})))()}export{m as n,g as r,l as t};