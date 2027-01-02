"use client";
import{n,r}from"./rolldown-runtime-Dxh6kD9_.js";import{An as e,Bn as c,Un as i,Vn as a,zn as o}from"./iframe-D8bTw1uu.js";import{n as s,t}from"./Link-BjVuojZT.js";var l=r({AsChild:()=>v,External:()=>p,Large:()=>b,Primary:()=>f,Secondary:()=>m,Small:()=>y,Tertiary:()=>h,WithIconLeft:()=>g,WithIconRight:()=>_,__namedExportsOrder:()=>x,default:()=>d}),u,d,f,p,m,h,g,_,v,y,b,x;function S(){return(S=n((()=>{a(),c(),s(),u=e(),d={title:`Components/Typography & Icons/Link`,component:t,parameters:{layout:`centered`},argTypes:{size:{control:`radio`,options:[`sm`,`md`,`lg`]},priority:{control:`select`,options:[`primary`,`secondary`,`tertiary`]},iconName:{control:`select`,options:[void 0,`CircleIcon`,`SquareIcon`,`LoadingIcon`,`ExternalLinkIcon`]},iconPosition:{control:`radio`,options:[`left`,`right`]},external:{control:`boolean`}}},f={args:{priority:`primary`,href:`#`},render:function(n){let{t:r}=i(o);return u.jsx(t,{...n,label:r(`story.link_primary`)})}},p={args:{external:!0,href:`https://storybook.js.org/`},render:function(n){let{t:r}=i(o);return u.jsx(t,{...n,label:r(`story.link_external`)})}},m={args:{priority:`secondary`,href:`#`},render:function(n){let{t:r}=i(o);return u.jsx(t,{...n,label:r(`story.link_secondary`)})}},h={args:{priority:`tertiary`,href:`#`},render:function(n){let{t:r}=i(o);return u.jsx(t,{...n,label:r(`story.link_tertiary`)})}},g={args:{iconName:`CircleIcon`,iconPosition:`left`,href:`#`},render:function(n){let{t:r}=i(o);return u.jsx(t,{...n,label:r(`story.link_with_icon`)})}},_={args:{iconName:`SquareIcon`,iconPosition:`right`,href:`#`},render:function(n){let{t:r}=i(o);return u.jsx(t,{...n,label:r(`story.link_with_icon`)})}},v={args:{asChild:!0,iconName:`CircleIcon`,iconPosition:`left`,external:!0},render:function(n){let{t:r}=i(o);return u.jsx(t,{...n,children:u.jsx(`a`,{href:`https://storybook.js.org/`,children:r(`story.link_as_child`)})})}},y={args:{size:`sm`,href:`#`},render:function(n){let{t:r}=i(o);return u.jsx(t,{...n,label:r(`story.link_small`)})}},b={args:{size:`lg`,href:`#`},render:function(n){let{t:r}=i(o);return u.jsx(t,{...n,label:r(`story.link_large`)})}},x=[`Primary`,`External`,`Secondary`,`Tertiary`,`WithIconLeft`,`WithIconRight`,`AsChild`,`Small`,`Large`],f.parameters={...f.parameters,docs:{...f.parameters?.docs,source:{originalSource:`{
  args: {
    priority: "primary",
    href: "#",
  },
  render: function Render(args) {
    const { t } = useTranslation(ALL_NAMESPACES);
    return <Link {...args} label={t("story.link_primary")} />;
  },
}`,...f.parameters?.docs?.source}}},p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
  args: {
    external: true,
    href: "https://storybook.js.org/",
  },
  render: function Render(args) {
    const { t } = useTranslation(ALL_NAMESPACES);
    return <Link {...args} label={t("story.link_external")} />;
  },
}`,...p.parameters?.docs?.source}}},m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
  args: {
    priority: "secondary",
    href: "#",
  },
  render: function Render(args) {
    const { t } = useTranslation(ALL_NAMESPACES);
    return <Link {...args} label={t("story.link_secondary")} />;
  },
}`,...m.parameters?.docs?.source}}},h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{
  args: {
    priority: "tertiary",
    href: "#",
  },
  render: function Render(args) {
    const { t } = useTranslation(ALL_NAMESPACES);
    return <Link {...args} label={t("story.link_tertiary")} />;
  },
}`,...h.parameters?.docs?.source}}},g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{
  args: {
    iconName: "CircleIcon",
    iconPosition: "left",
    href: "#",
  },
  render: function Render(args) {
    const { t } = useTranslation(ALL_NAMESPACES);
    return <Link {...args} label={t("story.link_with_icon")} />;
  },
}`,...g.parameters?.docs?.source}}},_.parameters={..._.parameters,docs:{..._.parameters?.docs,source:{originalSource:`{
  args: {
    iconName: "SquareIcon",
    iconPosition: "right",
    href: "#",
  },
  render: function Render(args) {
    const { t } = useTranslation(ALL_NAMESPACES);
    return <Link {...args} label={t("story.link_with_icon")} />;
  },
}`,..._.parameters?.docs?.source}}},v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{originalSource:`{
  args: {
    asChild: true,
    iconName: "CircleIcon",
    iconPosition: "left",
    external: true,
  },
  render: function Render(args) {
    const { t } = useTranslation(ALL_NAMESPACES);
    return (
      <Link {...args}>
        <a href="https://storybook.js.org/">{t("story.link_as_child")}</a>
      </Link>
    );
  },
}`,...v.parameters?.docs?.source}}},y.parameters={...y.parameters,docs:{...y.parameters?.docs,source:{originalSource:`{
  args: {
    size: "sm",
    href: "#",
  },
  render: function Render(args) {
    const { t } = useTranslation(ALL_NAMESPACES);
    return <Link {...args} label={t("story.link_small")} />;
  },
}`,...y.parameters?.docs?.source}}},b.parameters={...b.parameters,docs:{...b.parameters?.docs,source:{originalSource:`{
  args: {
    size: "lg",
    href: "#",
  },
  render: function Render(args) {
    const { t } = useTranslation(ALL_NAMESPACES);
    return <Link {...args} label={t("story.link_large")} />;
  },
}`,...b.parameters?.docs?.source}}}})))()}export{m as a,g as c,f as i,_ as l,b as n,y as o,l as r,h as s,v as t,S as u};