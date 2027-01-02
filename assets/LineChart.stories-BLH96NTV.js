"use client";
import{n,r}from"./rolldown-runtime-Dxh6kD9_.js";import{An as e,Bn as c,Un as i,Vn as a,zn as o}from"./iframe-D8bTw1uu.js";import{n as s,t}from"./LineChart-BWaXAEvv.js";var l=r({Default:()=>p,Smooth:()=>m,__namedExportsOrder:()=>h,default:()=>d}),u,d,f,p,m,h;function g(){return(g=n((()=>{a(),c(),s(),u=e(),d={title:`Components/Visualization/LineChart`,component:t},f=[{name:`Mon`,users:1500,active:800},{name:`Tue`,users:2300,active:1200},{name:`Wed`,users:1800,active:1100},{name:`Thu`,users:3200,active:1900},{name:`Fri`,users:2900,active:2100},{name:`Sat`,users:4100,active:2800},{name:`Sun`,users:3800,active:2500}],p={args:{data:f,xAxisKey:`name`,keys:[`users`,`active`]},render:function(n){let{t:r}=i(o);return u.jsx(t,{...n,title:r(`story.chart_daily_users`)})}},m={args:{data:f,xAxisKey:`name`,keys:[`users`,`active`],smooth:!0},render:function(n){let{t:r}=i(o);return u.jsx(t,{...n,title:r(`story.chart_daily_users_smooth`)})}},h=[`Default`,`Smooth`],p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
  args: {
    data,
    xAxisKey: "name",
    keys: ["users", "active"],
  },
  render: function Render(args) {
    const { t } = useTranslation(ALL_NAMESPACES);
    return <LineChart {...args} title={t("story.chart_daily_users")} />;
  },
}`,...p.parameters?.docs?.source}}},m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
  args: {
    data,
    xAxisKey: "name",
    keys: ["users", "active"],
    smooth: true,
  },
  render: function Render(args) {
    const { t } = useTranslation(ALL_NAMESPACES);
    return <LineChart {...args} title={t("story.chart_daily_users_smooth")} />;
  },
}`,...m.parameters?.docs?.source}}}})))()}export{g as n,l as t};