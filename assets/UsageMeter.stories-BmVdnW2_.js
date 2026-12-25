"use client";
import{n as e,r as t}from"./rolldown-runtime-Dxh6kD9_.js";import{Ln as n,On as r,Pr as i,Rn as a,Vn as o,zn as s}from"./iframe-CvmJBRe3.js";import{n as c,t as l}from"./UsageMeter-zJdOdWzi.js";var u=t({CounterOnly:()=>_,Default:()=>m,Percentage:()=>g,Sizes:()=>v,Thresholds:()=>h,__namedExportsOrder:()=>y,default:()=>f}),d,f,p,m,h,g,_,v,y;function b(){return(b=e((()=>{i(),c(),s(),a(),d=r(),f={title:`Components/AI/UsageMeter`,component:l,parameters:{layout:`padded`},args:{used:3200,max:8e3,size:`md`}},p=()=>{let{t:e}=o(n);return typeof window<`u`&&window.__VRT__?{label:`Tokens`,unit:`tokens`}:{label:e(`story.usagemeter_label`),unit:e(`story.usagemeter_unit`)}},m={render:e=>d.jsx(l,{...e,labels:p()})},h={render:e=>{let t=p();return d.jsxs(`div`,{style:{display:`flex`,flexDirection:`column`,gap:`20px`,width:`320px`},children:[d.jsx(l,{...e,used:2e3,labels:t}),d.jsx(l,{...e,used:6400,labels:t}),d.jsx(l,{...e,used:7600,labels:t})]})}},g={render:e=>d.jsx(l,{...e,showPercentage:!0,labels:p()})},_={render:()=>d.jsx(l,{used:4200,labels:p()})},v={render:e=>{let t=p();return d.jsxs(`div`,{style:{display:`flex`,flexDirection:`column`,gap:`20px`,width:`320px`},children:[d.jsx(l,{...e,size:`sm`,labels:t}),d.jsx(l,{...e,size:`md`,labels:t}),d.jsx(l,{...e,size:`lg`,labels:t})]})}},y=[`Default`,`Thresholds`,`Percentage`,`CounterOnly`,`Sizes`],m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
  render: (args) => <UsageMeter {...args} labels={useLabels()} />,
}`,...m.parameters?.docs?.source}}},h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{
  render: (args) => {
    const labels = useLabels();
    return (
      <div style={{ display: "flex", flexDirection: "column", gap: "20px", width: "320px" }}>
        <UsageMeter {...args} used={2000} labels={labels} />
        <UsageMeter {...args} used={6400} labels={labels} />
        <UsageMeter {...args} used={7600} labels={labels} />
      </div>
    );
  },
}`,...h.parameters?.docs?.source}}},g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{
  render: (args) => <UsageMeter {...args} showPercentage labels={useLabels()} />,
}`,...g.parameters?.docs?.source}}},_.parameters={..._.parameters,docs:{..._.parameters?.docs,source:{originalSource:`{
  render: () => <UsageMeter used={4200} labels={useLabels()} />,
}`,..._.parameters?.docs?.source}}},v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{originalSource:`{
  render: (args) => {
    const labels = useLabels();
    return (
      <div style={{ display: "flex", flexDirection: "column", gap: "20px", width: "320px" }}>
        <UsageMeter {...args} size="sm" labels={labels} />
        <UsageMeter {...args} size="md" labels={labels} />
        <UsageMeter {...args} size="lg" labels={labels} />
      </div>
    );
  },
}`,...v.parameters?.docs?.source}}}})))()}export{h as a,v as i,m as n,u as o,g as r,b as s,_ as t};