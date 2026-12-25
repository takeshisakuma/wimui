"use client";
import{n as e,r as t}from"./rolldown-runtime-Dxh6kD9_.js";import{Ln as n,On as r,Pr as i,Rn as a,Vn as o,zn as s}from"./iframe-CvmJBRe3.js";import{n as c,t as l}from"./Group-pHKWxQy3.js";import{n as u,t as d}from"./Button-D-xQ7ihI.js";import{r as f,t as p}from"./DemoCell-BzQ4ppWZ.js";var m=t({AlignEnd:()=>y,AlignStretch:()=>b,Basic:()=>_,Grow:()=>v,__namedExportsOrder:()=>x,default:()=>g}),h,g,_,v,y,b,x;function S(){return(S=e((()=>{i(),s(),a(),u(),c(),f(),h=r(),g={title:`Components/Layout/Group`,component:l,tags:[],argTypes:{align:{control:`select`,options:[`start`,`center`,`end`,`stretch`,`baseline`]},justify:{control:`select`,options:[`start`,`center`,`end`,`between`,`around`,`evenly`]},gap:{control:`text`},wrap:{control:`select`,options:[`nowrap`,`wrap`,`wrap-reverse`]},grow:{control:`boolean`}}},_={render:function(e){let{t}=o(n);return h.jsxs(l,{...e,children:[h.jsx(d,{variant:`solid`,children:t(`story.group_first`,`First`)}),h.jsx(d,{variant:`outline`,children:t(`story.group_second`,`Second`)}),h.jsx(d,{variant:`ghost`,children:t(`story.group_third`,`Third`)})]})},args:{gap:16}},v={render:function(e){let{t}=o(n);return h.jsxs(l,{...e,children:[h.jsx(d,{variant:`solid`,children:t(`story.group_first`,`First`)}),h.jsx(d,{variant:`outline`,children:t(`story.group_second`,`Second`)})]})},args:{grow:!0,gap:16}},y={args:{align:`end`,children:h.jsxs(h.Fragment,{children:[h.jsx(p,{intent:`primary`,p:0,w:40,h:40}),h.jsx(p,{intent:`success`,p:0,w:40,h:80}),h.jsx(p,{intent:`danger`,p:0,w:40,h:60})]}),gap:16}},b={args:{align:`stretch`,children:h.jsxs(h.Fragment,{children:[h.jsx(p,{intent:`primary`,p:0,w:40}),h.jsx(p,{intent:`success`,p:0,w:40,h:80}),h.jsx(p,{intent:`danger`,p:0,w:40})]}),gap:16}},x=[`Basic`,`Grow`,`AlignEnd`,`AlignStretch`],_.parameters={..._.parameters,docs:{..._.parameters?.docs,source:{originalSource:`{
  render: function Render(args) {
    const { t } = useTranslation(ALL_NAMESPACES);
    return (
      <Group {...args}>
        <Button variant="solid">{t("story.group_first", "First")}</Button>
        <Button variant="outline">{t("story.group_second", "Second")}</Button>
        <Button variant="ghost">{t("story.group_third", "Third")}</Button>
      </Group>
    );
  },
  args: {
    gap: 16,
  },
}`,..._.parameters?.docs?.source}}},v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{originalSource:`{
  render: function Render(args) {
    const { t } = useTranslation(ALL_NAMESPACES);
    return (
      <Group {...args}>
        <Button variant="solid">{t("story.group_first", "First")}</Button>
        <Button variant="outline">{t("story.group_second", "Second")}</Button>
      </Group>
    );
  },
  args: {
    grow: true,
    gap: 16,
  },
}`,...v.parameters?.docs?.source}}},y.parameters={...y.parameters,docs:{...y.parameters?.docs,source:{originalSource:`{
  args: {
    align: "end",
    children: (
      <>
        <DemoCell intent="primary" p={0} w={40} h={40} />
        <DemoCell intent="success" p={0} w={40} h={80} />
        <DemoCell intent="danger" p={0} w={40} h={60} />
      </>
    ),
    gap: 16,
  },
}`,...y.parameters?.docs?.source}}},b.parameters={...b.parameters,docs:{...b.parameters?.docs,source:{originalSource:`{
  args: {
    align: "stretch",
    children: (
      <>
        <DemoCell intent="primary" p={0} w={40} />
        <DemoCell intent="success" p={0} w={40} h={80} />
        <DemoCell intent="danger" p={0} w={40} />
      </>
    ),
    gap: 16,
  },
}`,...b.parameters?.docs?.source}}}})))()}export{S as a,v as i,_ as n,m as r,y as t};