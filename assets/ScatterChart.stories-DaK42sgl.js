"use client";
import{n,r}from"./rolldown-runtime-Dxh6kD9_.js";import{An as e,Bn as c,Un as i,Vn as a,zn as o}from"./iframe-D8bTw1uu.js";import{n as s,t}from"./ScatterChart-B9enWIlQ.js";var l=r({Default:()=>p,__namedExportsOrder:()=>m,default:()=>d}),u,d,f,p,m;function h(){return(h=n((()=>{a(),c(),s(),u=e(),d={title:`Components/Visualization/ScatterChart`,component:t},f=[{x:10,y:30,z:200,name:`A`},{x:20,y:50,z:260,name:`B`},{x:45,y:20,z:400,name:`C`},{x:65,y:90,z:280,name:`D`},{x:80,y:40,z:500,name:`E`},{x:95,y:85,z:300,name:`F`}],p={args:{data:f},render:function(n){let{t:r}=i(o);return u.jsx(t,{...n,title:r(`story.chart_price_vs_quantity`),xAxisName:r(`story.chart_price_axis`),yAxisName:r(`story.chart_quantity_axis`)})}},m=[`Default`],p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
  args: {
    data,
  },
  render: function Render(args) {
    const { t } = useTranslation(ALL_NAMESPACES);
    return (
      <ScatterChart
        {...args}
        title={t("story.chart_price_vs_quantity")}
        xAxisName={t("story.chart_price_axis")}
        yAxisName={t("story.chart_quantity_axis")}
      />
    );
  },
}`,...p.parameters?.docs?.source}}}})))()}export{h as n,l as t};