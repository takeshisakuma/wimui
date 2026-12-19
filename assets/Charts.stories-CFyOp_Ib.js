"use client";
import{n as e,r as t}from"./rolldown-runtime-Dxh6kD9_.js";import{Ln as n,On as r,Pr as i,Rn as a,Vn as o,zn as s}from"./iframe-BH5xGdKt.js";import{n as c,t as l}from"./Stack-D_NgbIL9.js";import{n as u,t as d}from"./Title-BjfI3FKL.js";import{n as f,t as p}from"./BarChart-CmFLOp-O.js";import{n as m,t as h}from"./LineChart-tvoXtvvU.js";import{n as g,t as _}from"./PieChart-BOEARdrY.js";var v=t({Dashboard:()=>S,__namedExportsOrder:()=>C,default:()=>b}),y,b,x,S,C;function w(){return(w=e((()=>{i(),c(),u(),f(),m(),g(),s(),a(),y=r(),b={title:`Components/Visualization/Charts`},x=[{name:`Jan`,sales:4e3,profit:2400},{name:`Feb`,sales:3e3,profit:1398},{name:`Mar`,sales:2e3,profit:9800}],S={render:function(){let{t:e}=o(n);return y.jsxs(l,{gap:`lg`,children:[y.jsx(d,{tag:`h3`,size:`lg`,children:e(`story.charts_overview_title`)}),y.jsxs(`div`,{style:{display:`grid`,gridTemplateColumns:`repeat(auto-fit, minmax(300px, 1fr))`,gap:`20px`},children:[y.jsx(p,{title:e(`story.charts_sales_by_month`),data:x,xAxisKey:`name`,keys:[`sales`]}),y.jsx(h,{title:e(`story.charts_profit_trend`),data:x,xAxisKey:`name`,keys:[`profit`]}),y.jsx(_,{title:e(`story.charts_market_share`),data:x.map(e=>({name:e.name,value:e.sales}))})]})]})}},C=[`Dashboard`],S.parameters={...S.parameters,docs:{...S.parameters?.docs,source:{originalSource:`{
  render: function Render() {
    const { t } = useTranslation(ALL_NAMESPACES);
    return (
    <Stack gap="lg">
      <Title tag="h3" size="lg">{t("story.charts_overview_title")}</Title>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '20px' }}>
        <BarChart title={t("story.charts_sales_by_month")} data={data} xAxisKey="name" keys={["sales"]} />
        <LineChart title={t("story.charts_profit_trend")} data={data} xAxisKey="name" keys={["profit"]} />
        <PieChart title={t("story.charts_market_share")} data={data.map(d => ({ name: d.name, value: d.sales }))} />
      </div>
    </Stack>
    );
  }
}`,...S.parameters?.docs?.source}}}})))()}export{S as n,w as r,v as t};