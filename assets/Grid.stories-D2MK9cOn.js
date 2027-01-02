"use client";
import{n,r}from"./rolldown-runtime-Dxh6kD9_.js";import{An as e,Bn as l,Ir as i,Un as a,Vn as o,zn as s}from"./iframe-D8bTw1uu.js";import{n as c,t}from"./Grid-B71jt78K.js";import{n as u,r as d,t as f}from"./DemoCell-BgnzMZrB.js";var p=r({AlignStretch:()=>y,Basic:()=>g,CustomColumns:()=>_,Responsive:()=>v,__namedExportsOrder:()=>b,default:()=>h}),m,h,g,_,v,y,b;function x(){return(x=n((()=>{i(),o(),l(),c(),d(),m=e(),h={title:`Components/Layout/Grid`,component:t,tags:[],argTypes:{cols:{control:`object`},rows:{control:`text`},gap:{control:`text`},align:{control:`select`,options:[`start`,`center`,`end`,`stretch`]},justify:{control:`select`,options:[`start`,`center`,`end`,`between`,`around`,`stretch`]},flow:{control:`select`,options:[`row`,`column`,`dense`,`row dense`,`column dense`]}}},g={render:function(n){let{t:r}=a(s);return m.jsxs(t,{...n,children:[m.jsx(f,{intent:`primary`,children:r(`story.grid_item`,`1`)}),m.jsx(f,{intent:`success`,children:r(`story.grid_item`,`2`)}),m.jsx(f,{intent:`warning`,children:r(`story.grid_item`,`3`)}),m.jsx(f,{intent:`danger`,children:r(`story.grid_item`,`4`)}),m.jsx(f,{intent:`neutral`,children:r(`story.grid_item`,`5`)}),m.jsx(f,{intent:`info`,children:r(`story.grid_item`,`6`)})]})},args:{cols:3,gap:16}},_={render:function(n){return m.jsxs(t,{...n,children:[m.jsx(f,{intent:`primary`,children:`1fr`}),m.jsx(f,{intent:`success`,children:`2fr`}),m.jsx(f,{intent:`warning`,children:`1fr`})]})},args:{cols:`1fr 2fr 1fr`,gap:`1rem`}},v={render:function(n){let{t:r}=a(s),e=Array.from({length:8},(n,r)=>u(r));return m.jsx(t,{...n,children:e.map((n,e)=>m.jsx(f,{intent:n,children:r(`story.grid_item`,String(e+1))},e))})},args:{cols:{base:1,sm:2,md:3,lg:4},gap:16}},y={render:function(n){let{t:r}=a(s);return m.jsxs(t,{...n,children:[m.jsx(f,{intent:`primary`,children:r(`story.grid_item`,`1`)}),m.jsx(f,{intent:`success`,h:96,children:r(`story.grid_item`,`2`)}),m.jsx(f,{intent:`warning`,children:r(`story.grid_item`,`3`)})]})},args:{cols:3,gap:16,align:`stretch`}},b=[`Basic`,`CustomColumns`,`Responsive`,`AlignStretch`],g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{
  render: function Render(args) {
    const { t } = useTranslation(ALL_NAMESPACES);
    return (
      <Grid {...args}>
        <DemoCell intent="primary">{t("story.grid_item", "1")}</DemoCell>
        <DemoCell intent="success">{t("story.grid_item", "2")}</DemoCell>
        <DemoCell intent="warning">{t("story.grid_item", "3")}</DemoCell>
        <DemoCell intent="danger">{t("story.grid_item", "4")}</DemoCell>
        <DemoCell intent="neutral">{t("story.grid_item", "5")}</DemoCell>
        <DemoCell intent="info">{t("story.grid_item", "6")}</DemoCell>
      </Grid>
    );
  },
  args: {
    cols: 3,
    gap: 16,
  },
}`,...g.parameters?.docs?.source}}},_.parameters={..._.parameters,docs:{..._.parameters?.docs,source:{originalSource:`{
  render: function Render(args) {
    return (
      <Grid {...args}>
        <DemoCell intent="primary">1fr</DemoCell>
        <DemoCell intent="success">2fr</DemoCell>
        <DemoCell intent="warning">1fr</DemoCell>
      </Grid>
    );
  },
  args: {
    cols: "1fr 2fr 1fr",
    gap: "1rem",
  },
}`,..._.parameters?.docs?.source}}},v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{originalSource:`{
  render: function Render(args) {
    const { t } = useTranslation(ALL_NAMESPACES);
    const intents: DemoCellIntent[] = Array.from({ length: 8 }, (_, i) => demoCellIntent(i));
    return (
      <Grid {...args}>
        {intents.map((intent, i) => (
          <DemoCell key={i} intent={intent}>{t("story.grid_item", String(i + 1))}</DemoCell>
        ))}
      </Grid>
    );
  },
  args: {
    cols: { base: 1, sm: 2, md: 3, lg: 4 },
    gap: 16,
  },
}`,...v.parameters?.docs?.source}}},y.parameters={...y.parameters,docs:{...y.parameters?.docs,source:{originalSource:`{
  render: function Render(args) {
    const { t } = useTranslation(ALL_NAMESPACES);
    return (
      <Grid {...args}>
        <DemoCell intent="primary">{t("story.grid_item", "1")}</DemoCell>
        <DemoCell intent="success" h={96}>{t("story.grid_item", "2")}</DemoCell>
        <DemoCell intent="warning">{t("story.grid_item", "3")}</DemoCell>
      </Grid>
    );
  },
  args: {
    cols: 3,
    gap: 16,
    align: "stretch",
  },
}`,...y.parameters?.docs?.source}}}})))()}export{x as a,v as i,_ as n,p as r,g as t};