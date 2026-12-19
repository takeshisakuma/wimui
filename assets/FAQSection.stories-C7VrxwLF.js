"use client";
import{a as e,n as t,r as n}from"./rolldown-runtime-Dxh6kD9_.js";import{On as r,Pr as i}from"./iframe-BH5xGdKt.js";import{n as a,t as o}from"./T-ClJBVhwR.js";import{t as s}from"./classnames-CNnCuON2.js";import{n as c,t as l}from"./Title-BjfI3FKL.js";import{n as u,t as d}from"./Text-B5iCcMP8.js";import{n as f,t as p}from"./Accordion-KObOunUz.js";var m,h,g,_,v,y,b;function x(){return(x=t((()=>{m=`_root_gh5d4_4`,h=`_layout_gh5d4_11`,g=`_header_gh5d4_21`,_=`_content_gh5d4_27`,v=`_title_gh5d4_34`,y=`_description_gh5d4_37`,b={root:m,layout:h,"layout-left":`_layout-left_gh5d4_17`,header:g,content:_,title:v,description:y}})))()}var S,C,w;function T(){return(T=t((()=>{i(),S=e(s(),1),f(),c(),u(),x(),C=r(),w=({items:e,title:t,description:n,layout:r=`top`,accordionProps:i,className:a,"aria-label":o,"aria-labelledby":s})=>{let c=!!(t||n);return C.jsx(`section`,{className:(0,S.default)(`wim-faq-section`,b.root,b[`layout-${r}`],a),"aria-label":s?void 0:o,"aria-labelledby":s,children:C.jsxs(`div`,{className:b.layout,children:[c&&C.jsxs(`div`,{className:b.header,children:[t&&C.jsx(l,{tag:`h2`,size:`xl`,className:b.title,children:t}),n&&C.jsx(d,{content:n,color:`text-secondary`,className:b.description})]}),C.jsx(`div`,{className:b.content,children:C.jsx(p,{type:`multiple`,collapsible:!0,...i,className:i?.className,children:e.map((e,t)=>C.jsxs(p.Item,{value:`faq-item-${t}`,children:[C.jsx(p.Trigger,{children:e.question}),C.jsx(p.Content,{children:e.answer})]},t))})})]})})}})))()}var E=n({CustomAccordionProps:()=>N,Default:()=>A,LayoutLeft:()=>j,WithoutHeader:()=>M,__namedExportsOrder:()=>P,default:()=>O}),D,O,k,A,j,M,N,P;function F(){return(F=t((()=>{T(),a(),D=r(),O={title:`Components/Data Containers/FAQSection`,component:w,parameters:{layout:`padded`}},k=[{question:D.jsx(o,{k:`docs_layout:faq.q1`}),answer:D.jsx(o,{k:`docs_layout:faq.a1`})},{question:D.jsx(o,{k:`docs_layout:faq.q2`}),answer:D.jsx(o,{k:`docs_layout:faq.a2`})},{question:D.jsx(o,{k:`docs_layout:faq.q3`}),answer:D.jsx(o,{k:`docs_layout:faq.a3`})},{question:D.jsx(o,{k:`docs_layout:faq.q4`}),answer:D.jsx(o,{k:`docs_layout:faq.a4`})}],A={args:{title:D.jsx(o,{k:`docs_layout:faq.section_default_title`}),description:D.jsx(o,{k:`docs_layout:faq.section_default_desc`}),items:k,layout:`top`}},j={args:{...A.args,layout:`left`}},M={args:{items:k}},N={args:{...A.args,accordionProps:{type:`single`}}},P=[`Default`,`LayoutLeft`,`WithoutHeader`,`CustomAccordionProps`],A.parameters={...A.parameters,docs:{...A.parameters?.docs,source:{originalSource:`{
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