"use client";
import{a,n,r}from"./rolldown-runtime-Dxh6kD9_.js";import{An as s,Ir as i,Lr as e,Rr as o}from"./iframe-D8bTw1uu.js";import{t}from"./classnames-CNnCuON2.js";import{n as c,t as l}from"./CodeDiffViewer-B1IKjFFO.js";function u(a,n){try{return JSON.stringify(a,null,n)??`null`}catch{return String(a)}}var d,f,p,m;function h(){return(h=n((()=>{d=a(i(),1),f=a(t(),1),c(),p=s(),m=d.forwardRef(({before:a,after:n,indent:r=2,...s},i)=>{let e=d.useMemo(()=>u(a,r),[a,r]),o=d.useMemo(()=>u(n,r),[n,r]);return p.jsx(l,{ref:i,before:e,after:o,language:`json`,...s,className:(0,f.default)(`wim-json-diff-viewer`,s.className)})}),m.displayName=`JsonDiffViewer`})))()}var g=r({ArrayDiff:()=>C,Default:()=>y,NullToObject:()=>S,UnifiedView:()=>x,WithActions:()=>b,__namedExportsOrder:()=>w,default:()=>v}),_,v,y,b,x,S,C,w;function T(){return(T=n((()=>{e(),h(),o(),{fn:_}=__STORYBOOK_MODULE_TEST__,v={title:`Components/Data Indicators/JsonDiffViewer`,component:m,parameters:{layout:`padded`},args:{before:{id:`user_123`,name:`Sofia Rossi`,age:30,role:`member`,preferences:{theme:`light`,notifications:!0}},after:{id:`user_123`,name:`Sofia Rossi`,age:31,role:`admin`,preferences:{theme:`dark`,notifications:!0,language:`ja`}}}},y={},b={args:{onApply:_(),onReject:_()}},x={args:{view:`unified`,onApply:_(),onReject:_()}},S={args:{before:null,after:{status:`active`,createdAt:`2026-01-01`},onApply:_()}},C={args:{before:{tags:[`react`,`typescript`],count:2},after:{tags:[`react`,`typescript`,`vite`],count:3},onApply:_(),onReject:_()}},w=[`Default`,`WithActions`,`UnifiedView`,`NullToObject`,`ArrayDiff`],y.parameters={...y.parameters,docs:{...y.parameters?.docs,source:{originalSource:`{}`,...y.parameters?.docs?.source}}},b.parameters={...b.parameters,docs:{...b.parameters?.docs,source:{originalSource:`{
  args: {
    onApply: fn(),
    onReject: fn(),
  },
}`,...b.parameters?.docs?.source}}},x.parameters={...x.parameters,docs:{...x.parameters?.docs,source:{originalSource:`{
  args: {
    view: "unified",
    onApply: fn(),
    onReject: fn(),
  },
}`,...x.parameters?.docs?.source}}},S.parameters={...S.parameters,docs:{...S.parameters?.docs,source:{originalSource:`{
  args: {
    before: null,
    after: { status: "active", createdAt: "2026-01-01" },
    onApply: fn(),
  },
}`,...S.parameters?.docs?.source}}},C.parameters={...C.parameters,docs:{...C.parameters?.docs,source:{originalSource:`{
  args: {
    before: { tags: ["react", "typescript"], count: 2 },
    after: { tags: ["react", "typescript", "vite"], count: 3 },
    onApply: fn(),
    onReject: fn(),
  },
}`,...C.parameters?.docs?.source}}}})))()}export{x as a,S as i,y as n,b as o,g as r,T as s,C as t};