"use client";
import{a,n,r}from"./rolldown-runtime-Dxh6kD9_.js";import{An as o,Ir as i}from"./iframe-D8bTw1uu.js";import{n as e,t}from"./T-BXLsDS-i.js";import{t as s}from"./classnames-CNnCuON2.js";import{n as c,t as l}from"./Title-B3awPmsv.js";import{n as u,t as d}from"./Text-DakNlzSq.js";import{n as f,t as p}from"./Accordion-D4oVRtoT.js";var m,h,g,_,v,y,b;function x(){return(x=n((()=>{m=`_root_cr5zy_7`,h=`_layout_cr5zy_14`,g=`_header_cr5zy_24`,_=`_content_cr5zy_30`,v=`_title_cr5zy_37`,y=`_description_cr5zy_40`,b={root:m,layout:h,"layout-left":`_layout-left_cr5zy_20`,header:g,content:_,title:v,description:y}})))()}var S,C,w;function T(){return(T=n((()=>{i(),S=a(s(),1),f(),c(),u(),x(),C=o(),w=({items:a,title:n,description:r,layout:o=`top`,accordionProps:i,className:e,"aria-label":t,"aria-labelledby":s})=>{let c=!!(n||r);return C.jsx(`section`,{className:(0,S.default)(`wim-faq-section`,b.root,b[`layout-${o}`],e),"aria-label":s?void 0:t,"aria-labelledby":s,children:C.jsxs(`div`,{className:b.layout,children:[c&&C.jsxs(`div`,{className:b.header,children:[n&&C.jsx(l,{tag:`h2`,size:`xl`,className:b.title,children:n}),r&&C.jsx(d,{content:r,color:`text-secondary`,className:b.description})]}),C.jsx(`div`,{className:b.content,children:C.jsx(p,{type:`multiple`,collapsible:!0,...i,className:i?.className,children:a.map((a,n)=>C.jsxs(p.Item,{value:`faq-item-${n}`,children:[C.jsx(p.Trigger,{children:a.question}),C.jsx(p.Content,{children:a.answer})]},n))})})]})})}})))()}var E=r({CustomAccordionProps:()=>N,Default:()=>A,LayoutLeft:()=>j,WithoutHeader:()=>M,__namedExportsOrder:()=>P,default:()=>O}),D,O,k,A,j,M,N,P;function F(){return(F=n((()=>{T(),e(),D=o(),O={title:`Components/Data Containers/FAQSection`,component:w,parameters:{layout:`padded`}},k=[{question:D.jsx(t,{k:`docs_layout:faq.q1`}),answer:D.jsx(t,{k:`docs_layout:faq.a1`})},{question:D.jsx(t,{k:`docs_layout:faq.q2`}),answer:D.jsx(t,{k:`docs_layout:faq.a2`})},{question:D.jsx(t,{k:`docs_layout:faq.q3`}),answer:D.jsx(t,{k:`docs_layout:faq.a3`})},{question:D.jsx(t,{k:`docs_layout:faq.q4`}),answer:D.jsx(t,{k:`docs_layout:faq.a4`})}],A={args:{title:D.jsx(t,{k:`docs_layout:faq.section_default_title`}),description:D.jsx(t,{k:`docs_layout:faq.section_default_desc`}),items:k,layout:`top`}},j={args:{...A.args,layout:`left`}},M={args:{items:k}},N={args:{...A.args,accordionProps:{type:`single`}}},P=[`Default`,`LayoutLeft`,`WithoutHeader`,`CustomAccordionProps`],A.parameters={...A.parameters,docs:{...A.parameters?.docs,source:{originalSource:`{
  args: {
    title: <T k="docs_layout:faq.section_default_title" />,
    description: <T k="docs_layout:faq.section_default_desc" />,
    items: mockItems,
    layout: "top",
  },
}`,...A.parameters?.docs?.source}}},j.parameters={...j.parameters,docs:{...j.parameters?.docs,source:{originalSource:`{
  args: {
    ...Default.args,
    layout: "left",
  },
}`,...j.parameters?.docs?.source}}},M.parameters={...M.parameters,docs:{...M.parameters?.docs,source:{originalSource:`{
  args: {
    items: mockItems,
  },
}`,...M.parameters?.docs?.source}}},N.parameters={...N.parameters,docs:{...N.parameters?.docs,source:{originalSource:`{
  args: {
    ...Default.args,
    accordionProps: {
      type: "single",
    },
  },
}`,...N.parameters?.docs?.source}}}})))()}export{F as i,E as n,j as r,A as t};