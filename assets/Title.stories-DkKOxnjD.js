"use client";
import{n,r}from"./rolldown-runtime-Dxh6kD9_.js";import{An as e,Bn as c,Un as i,Vn as a,zn as o}from"./iframe-D8bTw1uu.js";import{n as s,t}from"./Title-B3awPmsv.js";var l=r({AlignRight:()=>x,H1Title:()=>f,H2Title:()=>p,H3Title:()=>m,H4Title:()=>h,H5Title:()=>g,H6Title:()=>_,HighlightTitle:()=>y,UnderlineTitle:()=>v,Wrapping:()=>b,__namedExportsOrder:()=>S,default:()=>d}),u,d,f,p,m,h,g,_,v,y,b,x,S;function C(){return(C=n((()=>{a(),c(),s(),u=e(),d={title:`Components/Typography & Icons/Title`,component:t,parameters:{layout:`padded`},argTypes:{tag:{control:`select`,options:[`h1`,`h2`,`h3`,`h4`,`h5`,`h6`]},size:{control:`radio`,options:[`xs`,`sm`,`md`,`lg`,`xl`,`2xl`,`3xl`,`4xl`]},color:{control:`select`,options:[`black`,`deepgray`,`gray`,`lightgray`,`white`,`danger`,`primary`,`success`,`warning`,`info`]},align:{control:`radio`,options:[`left`,`center`,`right`]}}},f={render:n=>{let{t:r}=i(o);return u.jsx(t,{...n,children:r(`story.heading_text`)})},args:{tag:`h1`,size:`2xl`,align:`left`}},p={render:n=>{let{t:r}=i(o);return u.jsx(t,{...n,children:r(`story.heading_text`)})},args:{tag:`h2`,size:`xl`,align:`left`}},m={render:n=>{let{t:r}=i(o);return u.jsx(t,{...n,children:r(`story.heading_text`)})},args:{tag:`h3`,size:`lg`,align:`left`}},h={render:n=>{let{t:r}=i(o);return u.jsx(t,{...n,children:r(`story.heading_text`)})},args:{tag:`h4`,size:`md`,align:`left`}},g={render:n=>{let{t:r}=i(o);return u.jsx(t,{...n,children:r(`story.heading_text`)})},args:{tag:`h5`,size:`sm`,align:`left`}},_={render:n=>{let{t:r}=i(o);return u.jsx(t,{...n,children:r(`story.heading_text`)})},args:{tag:`h6`,size:`xs`,align:`left`}},v={render:n=>{let{t:r}=i(o);return u.jsx(t,{...n,children:r(`story.heading_underline`)})},args:{tag:`h2`,size:`xl`,decoration:`underline`}},y={render:n=>{let{t:r}=i(o);return u.jsx(t,{...n,children:r(`story.heading_highlight`)})},args:{tag:`h2`,size:`xl`,decoration:`highlight`}},b={render:n=>{let{t:r}=i(o);return u.jsx(`div`,{style:{maxWidth:`20rem`},children:u.jsx(t,{...n,children:r(`story.heading_wrapping`)})})},args:{tag:`h2`,size:`lg`}},x={...p,args:{...p.args,align:`right`}},S=[`H1Title`,`H2Title`,`H3Title`,`H4Title`,`H5Title`,`H6Title`,`UnderlineTitle`,`HighlightTitle`,`Wrapping`,`AlignRight`],f.parameters={...f.parameters,docs:{...f.parameters?.docs,source:{originalSource:`{
  render: (args) => {
    const { t } = useTranslation(ALL_NAMESPACES);
    return <Title {...args}>{t("story.heading_text")}</Title>;
  },
  args: {
    tag: "h1",
    size: "2xl",
    align: "left",
  },
}`,...f.parameters?.docs?.source}}},p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
  render: (args) => {
    const { t } = useTranslation(ALL_NAMESPACES);
    return <Title {...args}>{t("story.heading_text")}</Title>;
  },
  args: {
    tag: "h2",
    size: "xl",
    align: "left",
  },
}`,...p.parameters?.docs?.source}}},m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
  render: (args) => {
    const { t } = useTranslation(ALL_NAMESPACES);
    return <Title {...args}>{t("story.heading_text")}</Title>;
  },
  args: {
    tag: "h3",
    size: "lg",
    align: "left",
  },
}`,...m.parameters?.docs?.source}}},h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{
  render: (args) => {
    const { t } = useTranslation(ALL_NAMESPACES);
    return <Title {...args}>{t("story.heading_text")}</Title>;
  },
  args: {
    tag: "h4",
    size: "md",
    align: "left",
  },
}`,...h.parameters?.docs?.source}}},g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{
  render: (args) => {
    const { t } = useTranslation(ALL_NAMESPACES);
    return <Title {...args}>{t("story.heading_text")}</Title>;
  },
  args: {
    tag: "h5",
    size: "sm",
    align: "left",
  },
}`,...g.parameters?.docs?.source}}},_.parameters={..._.parameters,docs:{..._.parameters?.docs,source:{originalSource:`{
  render: (args) => {
    const { t } = useTranslation(ALL_NAMESPACES);
    return <Title {...args}>{t("story.heading_text")}</Title>;
  },
  args: {
    tag: "h6",
    size: "xs",
    align: "left",
  },
}`,..._.parameters?.docs?.source}}},v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{originalSource:`{
  render: (args) => {
    const { t } = useTranslation(ALL_NAMESPACES);
    return <Title {...args}>{t("story.heading_underline")}</Title>;
  },
  args: {
    tag: "h2",
    size: "xl",
    decoration: "underline",
  },
}`,...v.parameters?.docs?.source}}},y.parameters={...y.parameters,docs:{...y.parameters?.docs,source:{originalSource:`{
  render: (args) => {
    const { t } = useTranslation(ALL_NAMESPACES);
    return <Title {...args}>{t("story.heading_highlight")}</Title>;
  },
  args: {
    tag: "h2",
    size: "xl",
    decoration: "highlight",
  },
}`,...y.parameters?.docs?.source}}},b.parameters={...b.parameters,docs:{...b.parameters?.docs,source:{originalSource:`{
  render: (args) => {
    const { t } = useTranslation(ALL_NAMESPACES);
    return (
      <div style={{ maxWidth: "20rem" }}>
        <Title {...args}>{t("story.heading_wrapping")}</Title>
      </div>
    );
  },
  args: {
    tag: "h2",
    size: "lg",
  },
}`,...b.parameters?.docs?.source},description:{story:`折り返す見出し。行の長さがそろい、日本語は文節で区切れる（T476）。`,...b.parameters?.docs?.description}}},x.parameters={...x.parameters,docs:{...x.parameters?.docs,source:{originalSource:`{
  ...H2Title,
  args: {
    ...H2Title.args,
    align: "right",
  },
}`,...x.parameters?.docs?.source}}}})))()}export{g as a,b as c,h as i,C as l,p as n,_ as o,m as r,l as s,f as t};