"use client";
import{n as e,r as t}from"./rolldown-runtime-Dxh6kD9_.js";import{Fr as n,Ir as r}from"./iframe-BH5xGdKt.js";import{n as i,t as a}from"./Terminal-ZR1GwhCy.js";var o=t({AgentSession:()=>m,Default:()=>f,GrowWithContent:()=>h,WithError:()=>p,__namedExportsOrder:()=>g,default:()=>d}),s,c,l,u,d,f,p,m,h,g;function _(){return(_=e((()=>{n(),i(),r(),{fn:s}=__STORYBOOK_MODULE_TEST__,c=[{id:`1`,type:`input`,content:`npm run build`},{id:`2`,type:`output`,content:`> wimui@1.0.0 build`},{id:`3`,type:`output`,content:`> vite build`},{id:`4`,type:`output`,content:``},{id:`5`,type:`output`,content:`\x1B[32m✓\x1B[0m 42 modules transformed.`},{id:`6`,type:`output`,content:`\x1B[32m✓\x1B[0m built in 1.23s`}],l=[{id:`1`,type:`input`,content:`node server.js`},{id:`2`,type:`output`,content:`Starting server on port 3000...`},{id:`3`,type:`error`,content:`Error: EADDRINUSE: address already in use :::3000`},{id:`4`,type:`info`,content:"Tip: run `lsof -i :3000` to find the conflicting process"}],u=[{id:`1`,type:`input`,content:`cat src/App.tsx`},{id:`2`,type:`output`,content:`import React from 'react';`},{id:`3`,type:`output`,content:`export default function App() {`},{id:`4`,type:`output`,content:`  return <div>Hello</div>;`},{id:`5`,type:`output`,content:`}`},{id:`6`,type:`input`,content:`npm test`},{id:`7`,type:`output`,content:`\x1B[33mRUNNING\x1B[0m App.test.tsx`},{id:`8`,type:`output`,content:`\x1B[32mPASS\x1B[0m  3 tests completed`}],d={title:`Components/AI/Terminal`,component:a,parameters:{layout:`padded`},args:{lines:c,title:`zsh`,height:280}},f={},p={args:{lines:l,title:`node`,height:200}},m={args:{lines:u,title:`agent — bash`,height:320,onClear:s()}},h={args:{height:void 0,lines:c}},g=[`Default`,`WithError`,`AgentSession`,`GrowWithContent`],f.parameters={...f.parameters,docs:{...f.parameters?.docs,source:{originalSource:`{}`,...f.parameters?.docs?.source}}},p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
  args: {
    lines: errorLines,
    title: "node",
    height: 200,
  },
}`,...p.parameters?.docs?.source}}},m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
  args: {
    lines: agentLines,
    title: "agent — bash",
    height: 320,
    onClear: fn(),
  },
}`,...m.parameters?.docs?.source}}},h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{
  args: {
    height: undefined,
    lines: buildLines,
  },
}`,...h.parameters?.docs?.source}}}})))()}export{p as a,o as i,f as n,_ as o,h as r,m as t};