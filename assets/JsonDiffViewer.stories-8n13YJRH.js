"use client";
import{a as e,n as t,r as n}from"./rolldown-runtime-Dxh6kD9_.js";import{Fr as r,Ir as i,On as a,Pr as o}from"./iframe-CvmJBRe3.js";import{t as s}from"./classnames-CNnCuON2.js";import{n as c,t as l}from"./CodeDiffViewer-B004Z58-.js";function u(e,t){try{return JSON.stringify(e,null,t)??`null`}catch{return String(e)}}var d,f,p,m;function h(){return(h=t((()=>{d=e(o(),1),f=e(s(),1),c(),p=a(),m=d.forwardRef(({before:e,after:t,indent:n=2,...r},i)=>{let a=d.useMemo(()=>u(e,n),[e,n]),o=d.useMemo(()=>u(t,n),[t,n]);return p.jsx(l,{ref:i,before:a,after:o,language:`json`,...r,className:(0,f.default)(`wim-json-diff-viewer`,r.className)})}),m.displayName=`JsonDiffViewer`})))()}var g=n({ArrayDiff:()=>C,Default:()=>y,NullToObject:()=>S,UnifiedView:()=>x,WithActions:()=>b,__namedExportsOrder:()=>w,default:()=>v}),_,v,y,b,x,S,C,w;function T(){return(T=t((()=>{r(),h(),i(),{fn:_}=__STORYBOOK_MODULE_TEST__,v={title:`Components/Data Indicators/JsonDiffViewer`,component:m,parameters:{layout:`padded`},args:{before:{id:`user_123`,name:`Sofia Rossi`,age:30,role:`member`,preferences:{theme:`light`,notifications:!0}},after:{id:`user_123`,name:`Sofia Rossi`,age:31,role:`admin`,preferences:{theme:`dark`,notifications:!0,language:`ja`}}}},y={},b={args:{onApply:_(),onReject:_()}},x={args:{view:`unified`,onApply:_(),onReject:_()}},S={args:{before:null,after:{status:`active`,createdAt:`2026-01-01`},onApply:_()}},C={args:{before:{tags:[`react`,`typescript`],count:2},after:{tags:[`react`,`typescript`,`vite`],count:3},onApply:_(),onReject:_()}},w=[`Default`,`WithActions`,`UnifiedView`,`NullToObject`,`ArrayDiff`],y.parameters={...y.parameters,docs:{...y.parameters?.docs,source:{originalSource:`{}`,...y.parameters?.docs?.source}}},b.parameters={...b.parameters,docs:{...b.parameters?.docs,source:{originalSource:`{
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