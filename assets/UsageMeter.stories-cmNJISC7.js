"use client";
import{n,r}from"./rolldown-runtime-Dxh6kD9_.js";import{An as e,Bn as l,Ir as i,Un as a,Vn as o,zn as s}from"./iframe-D8bTw1uu.js";import{n as c,t}from"./UsageMeter-CV4RLVKn.js";var u=r({CounterOnly:()=>_,Default:()=>m,Percentage:()=>g,Sizes:()=>v,Thresholds:()=>h,__namedExportsOrder:()=>y,default:()=>f}),d,f,p,m,h,g,_,v,y;function b(){return(b=n((()=>{i(),c(),o(),l(),d=e(),f={title:`Components/AI/UsageMeter`,component:t,parameters:{layout:`padded`},args:{used:3200,max:8e3,size:`md`}},p=()=>{let{t:n}=a(s);return typeof window<`u`&&window.__VRT__?{label:`Tokens`,unit:`tokens`}:{label:n(`story.usagemeter_label`),unit:n(`story.usagemeter_unit`)}},m={render:n=>d.jsx(t,{...n,labels:p()})},h={render:n=>{let r=p();return d.jsxs(`div`,{style:{display:`flex`,flexDirection:`column`,gap:`20px`,width:`320px`},children:[d.jsx(t,{...n,used:2e3,labels:r}),d.jsx(t,{...n,used:6400,labels:r}),d.jsx(t,{...n,used:7600,labels:r})]})}},g={render:n=>d.jsx(t,{...n,showPercentage:!0,labels:p()})},_={render:()=>d.jsx(t,{used:4200,labels:p()})},v={render:n=>{let r=p();return d.jsxs(`div`,{style:{display:`flex`,flexDirection:`column`,gap:`20px`,width:`320px`},children:[d.jsx(t,{...n,size:`sm`,labels:r}),d.jsx(t,{...n,size:`md`,labels:r}),d.jsx(t,{...n,size:`lg`,labels:r})]})}},y=[`Default`,`Thresholds`,`Percentage`,`CounterOnly`,`Sizes`],m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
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