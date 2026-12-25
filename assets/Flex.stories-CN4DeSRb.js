"use client";
import{n as e,r as t}from"./rolldown-runtime-Dxh6kD9_.js";import{Ln as n,On as r,Pr as i,Rn as a,Vn as o,zn as s}from"./iframe-CvmJBRe3.js";import{n as c,t as l}from"./Flex-12umKpht.js";import{r as u,t as d}from"./DemoCell-BzQ4ppWZ.js";var f=t({AlignStartEnd:()=>y,Basic:()=>h,Column:()=>g,JustifyBetween:()=>_,Wrapped:()=>v,__namedExportsOrder:()=>b,default:()=>m}),p,m,h,g,_,v,y,b;function x(){return(x=e((()=>{i(),s(),a(),c(),u(),p=r(),m={title:`Components/Layout/Flex`,component:l,tags:[],argTypes:{direction:{control:`select`,options:[`row`,`row-reverse`,`column`,`column-reverse`]},align:{control:`select`,options:[`start`,`center`,`end`,`stretch`,`baseline`]},justify:{control:`select`,options:[`start`,`center`,`end`,`between`,`around`,`evenly`,`stretch`]},wrap:{control:`select`,options:[`nowrap`,`wrap`,`wrap-reverse`]},gap:{control:`text`},inline:{control:`boolean`}}},h={render:function(e){let{t}=o(n);return p.jsxs(l,{...e,children:[p.jsx(d,{intent:`primary`,style:{minWidth:60},children:t(`story.flex_item_1`,`Unassigned`)}),p.jsx(d,{intent:`success`,style:{minWidth:60},children:t(`story.flex_item_2`,`In review`)}),p.jsx(d,{intent:`warning`,style:{minWidth:60},children:t(`story.flex_item_3`,`Blocked`)})]})},args:{direction:`row`,gap:16}},g={render:function(e){let{t}=o(n);return p.jsxs(l,{...e,children:[p.jsx(d,{intent:`primary`,children:t(`story.flex_item_1`,`Unassigned`)}),p.jsx(d,{intent:`success`,children:t(`story.flex_item_2`,`In review`)}),p.jsx(d,{intent:`danger`,children:t(`story.flex_item_3`,`Blocked`)})]})},args:{direction:`column`,gap:`1rem`}},_={render:function(e){let{t}=o(n);return p.jsxs(l,{...e,children:[p.jsx(d,{intent:`primary`,children:t(`story.flex_left`)}),p.jsx(d,{intent:`neutral`,children:t(`story.flex_middle`)}),p.jsx(d,{intent:`neutral`,children:t(`story.flex_right`)})]})},args:{justify:`between`,gap:16,style:{width:`100%`,border:`1px solid var(--wim-color-border)`,padding:`10px`}}},v={render:function(e){let{t}=o(n);return p.jsxs(l,{...e,children:[p.jsx(d,{intent:`primary`,children:t(`story.flex_item_1`,`Unassigned`)}),p.jsx(d,{intent:`success`,children:t(`story.flex_item_2`,`In review`)}),p.jsx(d,{intent:`warning`,children:t(`story.flex_item_3`,`Blocked`)}),p.jsx(d,{intent:`danger`,children:t(`story.flex_item_4`,`Shipped`)}),p.jsx(d,{intent:`neutral`,children:t(`story.flex_item_5`,`Archived`)})]})},args:{wrap:`wrap`,gap:16,style:{width:`200px`,padding:`10px`,border:`1px solid var(--wim-color-border)`}}},y={render:function(e){let{t}=o(n);return p.jsx(l,{direction:`column`,gap:24,children:[`start`,`end`].map(n=>p.jsxs(l,{...e,align:n,children:[p.jsx(d,{intent:`primary`,children:t(`story.flex_item_1`,`Unassigned`)}),p.jsx(d,{intent:`success`,h:96,children:t(`story.flex_item_2`,`In review`)}),p.jsx(d,{intent:`warning`,children:t(`story.flex_item_3`,`Blocked`)})]},n))})},args:{gap:16}},b=[`Basic`,`Column`,`JustifyBetween`,`Wrapped`,`AlignStartEnd`],h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{
  render: function Render(args) {
    const { t } = useTranslation(ALL_NAMESPACES);
    return (
      <Flex {...args}>
        <DemoCell intent="primary" style={{ minWidth: 60 }}>{t("story.flex_item_1", "Unassigned")}</DemoCell>
        <DemoCell intent="success" style={{ minWidth: 60 }}>{t("story.flex_item_2", "In review")}</DemoCell>
        <DemoCell intent="warning" style={{ minWidth: 60 }}>{t("story.flex_item_3", "Blocked")}</DemoCell>
      </Flex>
    );
  },
  args: {
    direction: "row",
    gap: 16,
  },
}`,...h.parameters?.docs?.source}}},g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{
  render: function Render(args) {
    const { t } = useTranslation(ALL_NAMESPACES);
    return (
      <Flex {...args}>
        <DemoCell intent="primary">{t("story.flex_item_1", "Unassigned")}</DemoCell>
        <DemoCell intent="success">{t("story.flex_item_2", "In review")}</DemoCell>
        <DemoCell intent="danger">{t("story.flex_item_3", "Blocked")}</DemoCell>
      </Flex>
    );
  },
  args: {
    direction: "column",
    gap: "1rem",
  },
}`,...g.parameters?.docs?.source}}},_.parameters={..._.parameters,docs:{..._.parameters?.docs,source:{originalSource:`{
  render: function Render(args) {
    const { t } = useTranslation(ALL_NAMESPACES);
    return (
      <Flex {...args}>
        <DemoCell intent="primary">{t("story.flex_left")}</DemoCell>
        <DemoCell intent="neutral">{t("story.flex_middle")}</DemoCell>
        <DemoCell intent="neutral">{t("story.flex_right")}</DemoCell>
      </Flex>
    );
  },
  args: {
    justify: "between",
    gap: 16,
    style: { width: "100%", border: "1px solid var(--wim-color-border)", padding: "10px" },
  },
}`,..._.parameters?.docs?.source}}},v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{originalSource:`{
  render: function Render(args) {
    const { t } = useTranslation(ALL_NAMESPACES);
    return (
      <Flex {...args}>
        <DemoCell intent="primary">{t("story.flex_item_1", "Unassigned")}</DemoCell>
        <DemoCell intent="success">{t("story.flex_item_2", "In review")}</DemoCell>
        <DemoCell intent="warning">{t("story.flex_item_3", "Blocked")}</DemoCell>
        <DemoCell intent="danger">{t("story.flex_item_4", "Shipped")}</DemoCell>
        <DemoCell intent="neutral">{t("story.flex_item_5", "Archived")}</DemoCell>
      </Flex>
    );
  },
  args: {
    wrap: "wrap",
    gap: 16,
    style: { width: "200px", padding: "10px", border: "1px solid var(--wim-color-border)" },
  },
}`,...v.parameters?.docs?.source}}},y.parameters={...y.parameters,docs:{...y.parameters?.docs,source:{originalSource:`{
  render: function Render(args) {
    const { t } = useTranslation(ALL_NAMESPACES);
    return (
      <Flex direction="column" gap={24}>
        {(["start", "end"] as const).map((align) => (
          <Flex key={align} {...args} align={align}>
            <DemoCell intent="primary">{t("story.flex_item_1", "Unassigned")}</DemoCell>
            <DemoCell intent="success" h={96}>{t("story.flex_item_2", "In review")}</DemoCell>
            <DemoCell intent="warning">{t("story.flex_item_3", "Blocked")}</DemoCell>
          </Flex>
        ))}
      </Flex>
    );
  },
  args: {
    gap: 16,
  },
}`,...y.parameters?.docs?.source}}}})))()}export{v as a,_ as i,g as n,x as o,f as r,h as t};