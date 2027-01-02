"use client";
import{n,r}from"./rolldown-runtime-Dxh6kD9_.js";import{An as e,Bn as c,Un as i,Vn as a,zn as o}from"./iframe-D8bTw1uu.js";import{n as s,t}from"./Heatmap-CuPZuTsY.js";var l=r({Default:()=>g,__namedExportsOrder:()=>_,default:()=>d}),u,d,f,p,m,h,g,_;function v(){return(v=n((()=>{a(),c(),s(),u=e(),d={title:`Components/Visualization/Heatmap`,component:t},f=[`Mon`,`Tue`,`Wed`,`Thu`,`Fri`,`Sat`,`Sun`],p=[`Am`,`Pm`,`Night`],m=[],h=0;for(let n of f)for(let r of p)m.push({x:n,y:r,value:h*13%100}),h++;g={args:{data:m,xAxisKey:f,yAxisKey:p},render:function(n){let{t:r}=i(o);return u.jsx(t,{...n,title:r(`story.chart_activity_heatmap`)})}},_=[`Default`],g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{
  args: {
    data,
    xAxisKey,
    yAxisKey,
  },
  render: function Render(args) {
    const { t } = useTranslation(ALL_NAMESPACES);
    return <Heatmap {...args} title={t("story.chart_activity_heatmap")} />;
  },
}`,...g.parameters?.docs?.source}}}})))()}export{v as n,l as t};