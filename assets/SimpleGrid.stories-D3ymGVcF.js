"use client";
import{n,r}from"./rolldown-runtime-Dxh6kD9_.js";import{An as e,Bn as l,Ir as i,Un as a,Vn as o,zn as s}from"./iframe-D8bTw1uu.js";import{n as c,t}from"./SimpleGrid-CP32heWH.js";import{n as u,r as d,t as f}from"./DemoCell-BgnzMZrB.js";var p=r({FixedColumns:()=>g,ResponsiveAuto:()=>_,ResponsiveBreakpoints:()=>v,__namedExportsOrder:()=>y,default:()=>h}),m,h,g,_,v,y;function b(){return(b=n((()=>{i(),o(),l(),c(),d(),m=e(),h={title:`Components/Layout/SimpleGrid`,component:t,tags:[],argTypes:{cols:{control:`object`},spacing:{control:`text`},minChildWidth:{control:`text`}}},g={render:function(n){let{t:r}=a(s);return m.jsx(t,{...n,children:Array.from({length:5},(n,e)=>m.jsx(f,{intent:u(e),children:r(`story.grid_item`,String(e+1))},e))})},args:{cols:3,spacing:`md`}},_={render:function(n){let{t:r}=a(s);return m.jsx(t,{...n,children:Array.from({length:5},(n,e)=>m.jsx(f,{intent:u(e),children:r(`story.grid_min_width`)},e))})},args:{minChildWidth:200,spacing:16}},v={render:function(n){let{t:r}=a(s);return m.jsx(t,{...n,children:Array.from({length:8},(n,e)=>m.jsx(f,{intent:u(e),children:r(`story.grid_item`,String(e+1))},e))})},args:{cols:{base:1,sm:2,md:3,lg:4},spacing:16}},y=[`FixedColumns`,`ResponsiveAuto`,`ResponsiveBreakpoints`],g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{
  render: function Render(args) {
    const { t } = useTranslation(ALL_NAMESPACES);
    return (
      <SimpleGrid {...args}>
        {Array.from({ length: 5 }, (_, i) => (
          <DemoCell key={i} intent={demoCellIntent(i)}>
            {t("story.grid_item", String(i + 1))}
          </DemoCell>
        ))}
      </SimpleGrid>
    );
  },
  args: {
    cols: 3,
    spacing: "md",
  },
}`,...g.parameters?.docs?.source}}},_.parameters={..._.parameters,docs:{..._.parameters?.docs,source:{originalSource:`{
  render: function Render(args) {
    const { t } = useTranslation(ALL_NAMESPACES);
    return (
      <SimpleGrid {...args}>
        {Array.from({ length: 5 }, (_, i) => (
          <DemoCell key={i} intent={demoCellIntent(i)}>
            {t("story.grid_min_width")}
          </DemoCell>
        ))}
      </SimpleGrid>
    );
  },
  args: {
    minChildWidth: 200,
    spacing: 16,
  },
}`,..._.parameters?.docs?.source}}},v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{originalSource:`{
  render: function Render(args) {
    const { t } = useTranslation(ALL_NAMESPACES);
    return (
      <SimpleGrid {...args}>
        {Array.from({ length: 8 }, (_, i) => (
          <DemoCell key={i} intent={demoCellIntent(i)}>
            {t("story.grid_item", String(i + 1))}
          </DemoCell>
        ))}
      </SimpleGrid>
    );
  },
  args: {
    cols: { base: 1, sm: 2, md: 3, lg: 4 },
    spacing: 16,
  },
}`,...v.parameters?.docs?.source}}}})))()}export{b as a,p as i,_ as n,v as r,g as t};