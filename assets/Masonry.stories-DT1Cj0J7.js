"use client";
import{a,n,r}from"./rolldown-runtime-Dxh6kD9_.js";import{An as e,Ir as i}from"./iframe-D8bTw1uu.js";import{t}from"./classnames-CNnCuON2.js";import{c,s}from"./style-utils-po89USgT.js";import{n as o,r as l,t as u}from"./DemoCell-BgnzMZrB.js";var d,f,p;function m(){return(m=n((()=>{d=`_root_km0v8_2`,f=`_item_km0v8_6`,p={root:d,item:f}})))()}var h,g,_,v;function y(){return(y=n((()=>{h=a(i(),1),g=a(t(),1),c(),m(),_=e(),v=h.forwardRef(({columns:a=3,spacing:n=`2xl`,className:r,style:e,children:i,...t},c)=>{let o={columnCount:a,columnGap:s(n),...e},l={breakInside:`avoid`,marginBottom:s(n)};return _.jsx(`div`,{ref:c,className:(0,g.default)(`wim-masonry`,p.root,r),style:o,...t,children:h.Children.map(i,a=>{if(h.isValidElement(a)){let n=a.props,r=n.style||{};return h.cloneElement(a,{style:{...l,...r},className:(0,g.default)(p.item,n.className),"data-testid":`masonry-item`})}return a})})}),v.displayName=`Masonry`})))()}var b=r({Default:()=>T,LargeSpacing:()=>D,ManyColumns:()=>E,__namedExportsOrder:()=>O,default:()=>S}),x,S,C,w,T,E,D,O;function k(){return(k=n((()=>{i(),y(),l(),x=e(),S={title:`Components/Layout/Masonry`,component:v,tags:[],argTypes:{columns:{control:{type:`number`,min:1,max:10}},spacing:{control:`number`}}},C=[150,200,100,250,180,220,120,300,140,190],w=a=>x.jsx(v,{...a,children:C.map((a,n)=>x.jsx(u,{intent:o(n),h:a,style:{fontSize:`var(--wim-font-size-2xl)`},children:n+1},n))}),T={render:a=>x.jsx(w,{...a}),args:{columns:3,spacing:16}},E={render:a=>x.jsx(w,{...a}),args:{...T.args,columns:5,spacing:10}},D={render:a=>x.jsx(w,{...a}),args:{...T.args,columns:3,spacing:40}},O=[`Default`,`ManyColumns`,`LargeSpacing`],T.parameters={...T.parameters,docs:{...T.parameters?.docs,source:{originalSource:`{
  render: (args) => <MasonryDemo {...args} />,
  args: {
    columns: 3,
    spacing: 16,
  },
}`,...T.parameters?.docs?.source}}},E.parameters={...E.parameters,docs:{...E.parameters?.docs,source:{originalSource:`{
  render: (args) => <MasonryDemo {...args} />,
  args: {
    ...Default.args,
    columns: 5,
    spacing: 10,
  },
}`,...E.parameters?.docs?.source}}},D.parameters={...D.parameters,docs:{...D.parameters?.docs,source:{originalSource:`{
  render: (args) => <MasonryDemo {...args} />,
  args: {
    ...Default.args,
    columns: 3,
    spacing: 40,
  },
}`,...D.parameters?.docs?.source}}}})))()}export{k as a,b as i,D as n,E as r,T as t};