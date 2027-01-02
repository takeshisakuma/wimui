"use client";
import{a,n,r}from"./rolldown-runtime-Dxh6kD9_.js";import{An as o,Ir as i}from"./iframe-D8bTw1uu.js";import{n as e,t}from"./HamburgerMenu-CWOAPlXM.js";import{n as s,t as c}from"./playOpen-B0Bs2tUK.js";var l=r({Colored:()=>_,Default:()=>m,Large:()=>g,Open:()=>v,Small:()=>h,__namedExportsOrder:()=>y,default:()=>f}),u,d,f,p,m,h,g,_,v,y;function b(){return(b=n((()=>{u=a(i(),1),e(),c(),d=o(),f={title:`Components/Navigation Elements/HamburgerMenu`,component:t,parameters:{layout:`centered`},tags:[],argTypes:{open:{control:`boolean`,description:`State of the menu (open/closed)`},size:{control:`radio`,options:[`sm`,`md`,`lg`],description:`Size of the hamburger menu`},color:{control:`color`,description:`Color of the bars`},onClick:{action:`clicked`}}},p=a=>{let[n,r]=u.useState(a.open||!1),[o,i]=u.useState(a.open);return o!==a.open&&(i(a.open),r(a.open||!1)),d.jsx(t,{...a,open:n,onOpenChange:r})},m={args:{open:!1,size:`md`},render:p},h={args:{size:`sm`},render:p},g={args:{size:`lg`},render:p},_={args:{color:`var(--wim-color-danger)`},render:p},v={...m,play:s},y=[`Default`,`Small`,`Large`,`Colored`,`Open`],m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
  args: {
    open: false,
    size: "md",
  },
  render: renderWithState,
}`,...m.parameters?.docs?.source}}},h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{
  args: {
    size: "sm",
  },
  render: renderWithState,
}`,...h.parameters?.docs?.source}}},g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{
  args: {
    size: "lg",
  },
  render: renderWithState,
}`,...g.parameters?.docs?.source}}},_.parameters={..._.parameters,docs:{..._.parameters?.docs,source:{originalSource:`{
  args: {
    color: "var(--wim-color-danger)",
  },
  render: renderWithState,
}`,..._.parameters?.docs?.source}}},v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{originalSource:`{
  ...Default,
  play: openFirstPopup,
}`,...v.parameters?.docs?.source}}}})))()}export{l as n,b as r,m as t};