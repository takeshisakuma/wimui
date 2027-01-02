"use client";
import{a,n as t,r}from"./rolldown-runtime-Dxh6kD9_.js";import{An as u,Bn as i,Ir as e,Un as o,Vn as s,zn as c}from"./iframe-D8bTw1uu.js";import{t as l}from"./classnames-CNnCuON2.js";import{n,t as d}from"./Group-ClMzt99r.js";import{n as f,t as p}from"./Badge-G7Cd6rks.js";var m,h,g,_,v,y,b;function x(){return(x=t((()=>{m=`_root_qe01f_3`,h=`_vertical_qe01f_12`,g=`_content_qe01f_16`,_=`_scroll_qe01f_61`,v=`_reverse_qe01f_36`,y=`_scrollVertical_qe01f_61`,b={root:m,vertical:h,content:g,scroll:_,reverse:v,scrollVertical:y}})))()}var S,C,w,T;function E(){return(E=t((()=>{S=a(e(),1),C=a(l(),1),x(),w=u(),T=({duration:a=20,reverse:t=!1,pauseOnHover:r=!0,vertical:u=!1,repeat:i=2,className:e,children:o,style:s,...c})=>w.jsx(`div`,{className:(0,C.default)(`wim-marquee`,b.root,u&&b.vertical,e),style:{"--duration":`${a}s`,"--pause-on-hover":r?`paused`:`running`,...s},...c,children:Array.from({length:i}).map((a,r)=>w.jsx(S.Fragment,{children:(a=>w.jsx(`div`,{className:(0,C.default)(b.content,{[b.reverse]:t,[b.vertical]:u}),"aria-hidden":a||void 0,inert:a||void 0,children:o}))(r>0)},r))})})))()}var D=r({Default:()=>A,Fast:()=>j,Reverse:()=>N,Slow:()=>M,Vertical:()=>P,__namedExportsOrder:()=>F,default:()=>k}),O,k,A,j,M,N,P,F;function I(){return(I=t((()=>{e(),s(),i(),f(),n(),E(),O=u(),k={title:`Components/Utilities/Marquee`,component:T},A={render:a=>{let{t}=o(c);return O.jsx(T,{...a,children:O.jsxs(d,{gap:`xl`,children:[O.jsx(p,{intent:`primary`,variant:`subtle`,children:t(`story.marquee_new_feature`)}),O.jsx(`span`,{style:{fontSize:`1.2rem`,fontWeight:`bold`},children:t(`story.marquee_welcome`)}),O.jsx(p,{intent:`neutral`,variant:`subtle`,children:t(`story.marquee_update`)}),O.jsx(`span`,{style:{fontSize:`1.2rem`,fontWeight:`bold`},children:t(`story.marquee_check_out`)})]})})}},j={args:{duration:5},render:a=>{let{t}=o(c);return O.jsx(T,{...a,children:O.jsxs(d,{gap:`xl`,children:[O.jsx(p,{intent:`primary`,variant:`subtle`,children:t(`story.marquee_new_feature`)}),O.jsx(`span`,{style:{fontSize:`1.2rem`,fontWeight:`bold`},children:t(`story.marquee_welcome`)}),O.jsx(p,{intent:`neutral`,variant:`subtle`,children:t(`story.marquee_update`)}),O.jsx(`span`,{style:{fontSize:`1.2rem`,fontWeight:`bold`},children:t(`story.marquee_check_out`)})]})})}},M={args:{duration:40},render:a=>{let{t}=o(c);return O.jsx(T,{...a,children:O.jsxs(d,{gap:`xl`,children:[O.jsx(p,{intent:`primary`,variant:`subtle`,children:t(`story.marquee_new_feature`)}),O.jsx(`span`,{style:{fontSize:`1.2rem`,fontWeight:`bold`},children:t(`story.marquee_welcome`)}),O.jsx(p,{intent:`neutral`,variant:`subtle`,children:t(`story.marquee_update`)}),O.jsx(`span`,{style:{fontSize:`1.2rem`,fontWeight:`bold`},children:t(`story.marquee_check_out`)})]})})}},N={args:{reverse:!0},render:a=>{let{t}=o(c);return O.jsx(T,{...a,children:O.jsxs(d,{gap:`xl`,children:[O.jsx(p,{intent:`primary`,variant:`subtle`,children:t(`story.marquee_new_feature`)}),O.jsx(`span`,{style:{fontSize:`1.2rem`,fontWeight:`bold`},children:t(`story.marquee_welcome`)}),O.jsx(p,{intent:`neutral`,variant:`subtle`,children:t(`story.marquee_update`)}),O.jsx(`span`,{style:{fontSize:`1.2rem`,fontWeight:`bold`},children:t(`story.marquee_check_out`)})]})})}},P={render:a=>{let{t}=o(c);return O.jsx(`div`,{style:{height:`200px`,border:`1px solid var(--wim-color-border)`},children:O.jsxs(T,{...a,vertical:!0,duration:5,children:[O.jsx(`div`,{style:{padding:`10px`,textAlign:`center`,fontWeight:`bold`},children:t(`story.marquee_notice_lift`)}),O.jsx(`div`,{style:{padding:`10px`,textAlign:`center`,fontWeight:`bold`},children:t(`story.marquee_notice_recycling`)}),O.jsx(`div`,{style:{padding:`10px`,textAlign:`center`,fontWeight:`bold`},children:t(`story.marquee_notice_door`)})]})})}},F=[`Default`,`Fast`,`Slow`,`Reverse`,`Vertical`],A.parameters={...A.parameters,docs:{...A.parameters?.docs,source:{originalSource:`{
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