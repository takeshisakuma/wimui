"use client";
import{a as e,n as t,r as n}from"./rolldown-runtime-Dxh6kD9_.js";import{Ln as r,On as i,Pr as a,Rn as o,Vn as s,zn as c}from"./iframe-CvmJBRe3.js";import{t as l}from"./classnames-CNnCuON2.js";import{n as u,t as d}from"./Group-pHKWxQy3.js";import{n as f,t as p}from"./Badge-DUZF5b3E.js";var m,h,g,_,v,y,b;function x(){return(x=t((()=>{m=`_root_10z6t_3`,h=`_content_10z6t_10`,g=`_scroll_10z6t_54`,_=`_reverse_10z6t_30`,v=`_vertical_10z6t_33`,y=`_scrollVertical_10z6t_54`,b={root:m,content:h,scroll:g,reverse:_,vertical:v,scrollVertical:y}})))()}var S,C,w,T;function E(){return(E=t((()=>{S=e(a(),1),C=e(l(),1),x(),w=i(),T=({duration:e=20,reverse:t=!1,pauseOnHover:n=!0,vertical:r=!1,repeat:i=2,className:a,children:o,style:s,...c})=>{let l=e=>w.jsx(`div`,{className:(0,C.default)(b.content,{[b.reverse]:t,[b.vertical]:r}),"aria-hidden":e||void 0,inert:e||void 0,children:o});return w.jsx(`div`,{className:(0,C.default)(`wim-marquee`,b.root,a),style:{"--duration":`${e}s`,"--pause-on-hover":n?`paused`:`running`,...s},...c,children:Array.from({length:i}).map((e,t)=>w.jsx(S.Fragment,{children:l(t>0)},t))})}})))()}var D=n({Default:()=>A,Fast:()=>j,Reverse:()=>N,Slow:()=>M,Vertical:()=>P,__namedExportsOrder:()=>F,default:()=>k}),O,k,A,j,M,N,P,F;function I(){return(I=t((()=>{a(),c(),o(),f(),u(),E(),O=i(),k={title:`Components/Utilities/Marquee`,component:T},A={render:e=>{let{t}=s(r);return O.jsx(T,{...e,children:O.jsxs(d,{gap:`xl`,children:[O.jsx(p,{intent:`primary`,variant:`subtle`,children:t(`story.marquee_new_feature`)}),O.jsx(`span`,{style:{fontSize:`1.2rem`,fontWeight:`bold`},children:t(`story.marquee_welcome`)}),O.jsx(p,{intent:`neutral`,variant:`subtle`,children:t(`story.marquee_update`)}),O.jsx(`span`,{style:{fontSize:`1.2rem`,fontWeight:`bold`},children:t(`story.marquee_check_out`)})]})})}},j={args:{duration:5},render:e=>{let{t}=s(r);return O.jsx(T,{...e,children:O.jsxs(d,{gap:`xl`,children:[O.jsx(p,{intent:`primary`,variant:`subtle`,children:t(`story.marquee_new_feature`)}),O.jsx(`span`,{style:{fontSize:`1.2rem`,fontWeight:`bold`},children:t(`story.marquee_welcome`)}),O.jsx(p,{intent:`neutral`,variant:`subtle`,children:t(`story.marquee_update`)}),O.jsx(`span`,{style:{fontSize:`1.2rem`,fontWeight:`bold`},children:t(`story.marquee_check_out`)})]})})}},M={args:{duration:40},render:e=>{let{t}=s(r);return O.jsx(T,{...e,children:O.jsxs(d,{gap:`xl`,children:[O.jsx(p,{intent:`primary`,variant:`subtle`,children:t(`story.marquee_new_feature`)}),O.jsx(`span`,{style:{fontSize:`1.2rem`,fontWeight:`bold`},children:t(`story.marquee_welcome`)}),O.jsx(p,{intent:`neutral`,variant:`subtle`,children:t(`story.marquee_update`)}),O.jsx(`span`,{style:{fontSize:`1.2rem`,fontWeight:`bold`},children:t(`story.marquee_check_out`)})]})})}},N={args:{reverse:!0},render:e=>{let{t}=s(r);return O.jsx(T,{...e,children:O.jsxs(d,{gap:`xl`,children:[O.jsx(p,{intent:`primary`,variant:`subtle`,children:t(`story.marquee_new_feature`)}),O.jsx(`span`,{style:{fontSize:`1.2rem`,fontWeight:`bold`},children:t(`story.marquee_welcome`)}),O.jsx(p,{intent:`neutral`,variant:`subtle`,children:t(`story.marquee_update`)}),O.jsx(`span`,{style:{fontSize:`1.2rem`,fontWeight:`bold`},children:t(`story.marquee_check_out`)})]})})}},P={render:e=>{let{t}=s(r);return O.jsx(`div`,{style:{height:`200px`,border:`1px solid var(--wim-color-border)`},children:O.jsxs(T,{...e,vertical:!0,duration:5,children:[O.jsx(`div`,{style:{padding:`10px`,textAlign:`center`,fontWeight:`bold`},children:t(`story.marquee_notice_lift`)}),O.jsx(`div`,{style:{padding:`10px`,textAlign:`center`,fontWeight:`bold`},children:t(`story.marquee_notice_recycling`)}),O.jsx(`div`,{style:{padding:`10px`,textAlign:`center`,fontWeight:`bold`},children:t(`story.marquee_notice_door`)})]})})}},F=[`Default`,`Fast`,`Slow`,`Reverse`,`Vertical`],A.parameters={...A.parameters,docs:{...A.parameters?.docs,source:{originalSource:`{
  render: (args) => {
    const { t } = useTranslation(ALL_NAMESPACES);
    return (
      <Marquee {...args}>
        <Group gap="xl">
          <Badge intent="primary" variant="subtle">{t("story.marquee_new_feature")}</Badge>
          <span style={{ fontSize: "1.2rem", fontWeight: "bold" }}>
            {t("story.marquee_welcome")}
          </span>
          <Badge intent="neutral" variant="subtle">{t("story.marquee_update")}</Badge>
          <span style={{ fontSize: "1.2rem", fontWeight: "bold" }}>
            {t("story.marquee_check_out")}
          </span>
        </Group>
      </Marquee>
    );
  },
}`,...A.parameters?.docs?.source}}},j.parameters={...j.parameters,docs:{...j.parameters?.docs,source:{originalSource:`{
  args: {
    duration: 5,
  },
  render: (args) => {
    const { t } = useTranslation(ALL_NAMESPACES);
    return (
      <Marquee {...args}>
        <Group gap="xl">
          <Badge intent="primary" variant="subtle">{t("story.marquee_new_feature")}</Badge>
          <span style={{ fontSize: "1.2rem", fontWeight: "bold" }}>
            {t("story.marquee_welcome")}
          </span>
          <Badge intent="neutral" variant="subtle">{t("story.marquee_update")}</Badge>
          <span style={{ fontSize: "1.2rem", fontWeight: "bold" }}>
            {t("story.marquee_check_out")}
          </span>
        </Group>
      </Marquee>
    );
  },
}`,...j.parameters?.docs?.source}}},M.parameters={...M.parameters,docs:{...M.parameters?.docs,source:{originalSource:`{
  args: {
    duration: 40,
  },
  render: (args) => {
    const { t } = useTranslation(ALL_NAMESPACES);
    return (
      <Marquee {...args}>
        <Group gap="xl">
          <Badge intent="primary" variant="subtle">{t("story.marquee_new_feature")}</Badge>
          <span style={{ fontSize: "1.2rem", fontWeight: "bold" }}>
            {t("story.marquee_welcome")}
          </span>
          <Badge intent="neutral" variant="subtle">{t("story.marquee_update")}</Badge>
          <span style={{ fontSize: "1.2rem", fontWeight: "bold" }}>
            {t("story.marquee_check_out")}
          </span>
        </Group>
      </Marquee>
    );
  },
}`,...M.parameters?.docs?.source}}},N.parameters={...N.parameters,docs:{...N.parameters?.docs,source:{originalSource:`{
  args: {
    reverse: true,
  },
  render: (args) => {
    const { t } = useTranslation(ALL_NAMESPACES);
    return (
      <Marquee {...args}>
        <Group gap="xl">
          <Badge intent="primary" variant="subtle">{t("story.marquee_new_feature")}</Badge>
          <span style={{ fontSize: "1.2rem", fontWeight: "bold" }}>
            {t("story.marquee_welcome")}
          </span>
          <Badge intent="neutral" variant="subtle">{t("story.marquee_update")}</Badge>
          <span style={{ fontSize: "1.2rem", fontWeight: "bold" }}>
            {t("story.marquee_check_out")}
          </span>
        </Group>
      </Marquee>
    );
  },
}`,...N.parameters?.docs?.source}}},P.parameters={...P.parameters,docs:{...P.parameters?.docs,source:{originalSource:`{
  render: (args) => {
    const { t } = useTranslation(ALL_NAMESPACES);
    return (
      <div style={{ height: "200px", border: "1px solid var(--wim-color-border)" }}>
        <Marquee {...args} vertical duration={5}>
          <div
            style={{ padding: "10px", textAlign: "center", fontWeight: "bold" }}
          >
            {t("story.marquee_notice_lift")}
          </div>
          <div
            style={{ padding: "10px", textAlign: "center", fontWeight: "bold" }}
          >
            {t("story.marquee_notice_recycling")}
          </div>
          <div
            style={{ padding: "10px", textAlign: "center", fontWeight: "bold" }}
          >
            {t("story.marquee_notice_door")}
          </div>
        </Marquee>
      </div>
    );
  },
}`,...P.parameters?.docs?.source}}}})))()}export{D as n,I as r,A as t};