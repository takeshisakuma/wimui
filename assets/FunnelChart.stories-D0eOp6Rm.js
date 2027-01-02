"use client";
import{n,r}from"./rolldown-runtime-Dxh6kD9_.js";import{An as e,Bn as c,Un as i,Vn as a,zn as o}from"./iframe-D8bTw1uu.js";import{n as s,t}from"./FunnelChart-D489kF1r.js";var l=r({Default:()=>p,__namedExportsOrder:()=>m,default:()=>d}),u,d,f,p,m;function h(){return(h=n((()=>{a(),c(),s(),u=e(),d={title:`Components/Visualization/FunnelChart`,component:t},f=[{value:100,name:`Impressions`},{value:80,name:`Clicks`},{value:50,name:`Cart`},{value:40,name:`Checkout`},{value:26,name:`Purchased`}],p={args:{data:f,dataKey:`value`,nameKey:`name`},render:function(n){let{t:r}=i(o);return u.jsx(t,{...n,title:r(`story.chart_sales_funnel`)})}},m=[`Default`],p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
  args: {
    data,
    dataKey: "value",
    nameKey: "name",
  },
  render: function Render(args) {
    const { t } = useTranslation(ALL_NAMESPACES);
    return <FunnelChart {...args} title={t("story.chart_sales_funnel")} />;
  },
}`,...p.parameters?.docs?.source}}}})))()}export{h as n,l as t};