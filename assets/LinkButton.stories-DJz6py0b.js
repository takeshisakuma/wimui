"use client";
import{n,r}from"./rolldown-runtime-Dxh6kD9_.js";import{An as e,Bn as l,Ir as i,Un as a,Vn as o,zn as s}from"./iframe-D8bTw1uu.js";import{n as c,t}from"./LinkButton-BlBvTBaw.js";var u=r({Default:()=>p,Sizes:()=>h,Variants:()=>m,__namedExportsOrder:()=>g,default:()=>f}),d,f,p,m,h,g;function _(){return(_=n((()=>{i(),o(),l(),c(),d=e(),f={title:`Components/Buttons/LinkButton`,component:t,tags:[]},p={render:function(n){let{t:r}=a(s);return d.jsx(t,{...n,href:`https://google.com`,target:`_blank`,icon:`ExternalLinkIcon`,iconPosition:`right`,children:r(`story.linkbutton_google`)})}},m={render:function(n){let{t:r}=a(s);return d.jsx(`div`,{style:{display:`flex`,flexWrap:`wrap`,gap:`var(--wim-spacing-md)`,alignItems:`center`},children:[`solid`,`outline`,`ghost`].map(e=>d.jsx(t,{...n,variant:e,href:`https://google.com`,target:`_blank`,icon:`ExternalLinkIcon`,iconPosition:`right`,children:r(`story.linkbutton_google`)},e))})}},h={render:function(n){let{t:r}=a(s);return d.jsx(`div`,{style:{display:`flex`,flexWrap:`wrap`,gap:`var(--wim-spacing-md)`,alignItems:`center`},children:[`sm`,`md`,`lg`].map(e=>d.jsx(t,{...n,size:e,href:`https://google.com`,target:`_blank`,icon:`ExternalLinkIcon`,iconPosition:`right`,children:r(`story.linkbutton_google`)},e))})}},g=[`Default`,`Variants`,`Sizes`],p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
  render: function Render(args) {
    const { t } = useTranslation(ALL_NAMESPACES);
    return (
      <LinkButton {...args} href="https://google.com"
        target="_blank"
        icon="ExternalLinkIcon"
        iconPosition="right">{t("story.linkbutton_google")}</LinkButton>
    );
  },
}`,...p.parameters?.docs?.source}}},m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
  render: function Render(args) {
    const { t } = useTranslation(ALL_NAMESPACES);
    return (
      <div style={{ display: "flex", flexWrap: "wrap", gap: "var(--wim-spacing-md)", alignItems: "center" }}>
        {(["solid", "outline", "ghost"] as const).map((variant) => (
          <LinkButton key={variant} {...args} variant={variant} href="https://google.com" target="_blank" icon="ExternalLinkIcon" iconPosition="right">
            {t("story.linkbutton_google")}
          </LinkButton>
        ))}
      </div>
    );
  },
}`,...m.parameters?.docs?.source}}},h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{
  render: function Render(args) {
    const { t } = useTranslation(ALL_NAMESPACES);
    return (
      <div style={{ display: "flex", flexWrap: "wrap", gap: "var(--wim-spacing-md)", alignItems: "center" }}>
        {(["sm", "md", "lg"] as const).map((size) => (
          <LinkButton key={size} {...args} size={size} href="https://google.com" target="_blank" icon="ExternalLinkIcon" iconPosition="right">
            {t("story.linkbutton_google")}
          </LinkButton>
        ))}
      </div>
    );
  },
}`,...h.parameters?.docs?.source}}}})))()}export{_ as a,m as i,u as n,h as r,p as t};