"use client";
import{a,n as t,r}from"./rolldown-runtime-Dxh6kD9_.js";import{An as u,Bn as i,Ir as e,Un as o,Vn as s,zn as c}from"./iframe-D8bTw1uu.js";import{t as l}from"./classnames-CNnCuON2.js";import{n,t as d}from"./useResolvedColor-XGAPXgws.js";var f,p,m;function h(){return(h=t((()=>{f=`_wrapper_uwe63_2`,p=`_root_uwe63_7`,m={wrapper:f,root:p}})))()}var g,_,v,y;function b(){return(b=t((()=>{g=a(e(),1),_=a(l(),1),d(),h(),v=u(),y=a=>{let{content:t,image:r,width:u=125,height:i=64,rotate:e=-22,zIndex:o=9,opacity:s=.15,gap:c=[100,100],offset:l=[50,50],children:d,className:f}=a,[p,h]=c,[y,b]=l,x=Array.isArray(t)?t.join(`
`):t??``,S=g.useRef(null),C=n(S,`var(--wim-color-text-primary)`),[w,T]=g.useState(``),[E,D]=g.useState({w:u,h:i});return g.useEffect(()=>{if(!C)return;let t=document.createElement(`canvas`),o=t.getContext(`2d`);if(!o)return;let c=!1,l=(a,r)=>{c||(T(t.toDataURL()),D(t=>t.w===a&&t.h===r?t:{w:a,h:r}))},n=window.devicePixelRatio||1;if(r){let u=new Image;u.crossOrigin=`anonymous`,u.src=r,u.onload=()=>{let r=u.width/u.height,i=a.width,c=a.height;i===void 0&&c===void 0?(i=125,c=i/r):i!==void 0&&c===void 0?c=i/r:i===void 0&&c!==void 0?i=c*r:(i=i,c=c);let d=(p+i)*n,f=(h+c)*n;t.width=d,t.height=f,o.translate(y*n,b*n),o.rotate(e*Math.PI/180),o.globalAlpha=s,o.drawImage(u,0,0,i*n,c*n),l(i,c)}}else if(x){let a=u,r=i,c=(p+a)*n,d=(h+r)*n;t.width=c,t.height=d,o.translate(y*n,b*n),o.rotate(e*Math.PI/180),o.globalAlpha=s;let f=16*n;o.font=`${f}px sans-serif`,o.fillStyle=C,o.textBaseline=`top`,x.split(`
`).forEach((a,t)=>{o.fillText(a,0,t*f*1.5)}),setTimeout(()=>l(a,r),0)}else setTimeout(()=>{c||T(``)},0);return()=>{c=!0}},[x,r,a.width,a.height,e,s,p,h,y,b,u,i,C]),v.jsxs(`div`,{className:(0,_.default)(`wim-watermark`,m.wrapper,f),children:[d,v.jsx(`div`,{ref:S,className:m.root,"data-testid":`watermark`,style:{zIndex:o,backgroundImage:w?`url(${w})`:void 0,backgroundSize:`${p+E.w}px ${h+E.h}px`}})]})}})))()}var x=r({AutoRatio:()=>D,Image:()=>E,MultiLine:()=>T,Text:()=>w,__namedExportsOrder:()=>O,default:()=>C}),S,C,w,T,E,D,O;function k(){return(k=t((()=>{e(),s(),i(),b(),S=u(),C={title:`Components/Data Indicators/Watermark`,component:y,argTypes:{rotate:{control:{type:`range`,min:-180,max:180}},opacity:{control:{type:`range`,min:0,max:1,step:.1}}}},w={render:function(a){let{t}=o(c);return S.jsx(y,{...a,content:t(`story.watermark_text`),children:S.jsx(`div`,{style:{height:`400px`,background:`var(--wim-color-surface)`,padding:`20px`},children:S.jsx(`div`,{style:{height:`200px`,background:`var(--wim-color-surface-variant)`,display:`flex`,alignItems:`center`,justifyContent:`center`,marginTop:`24px`},children:t(`story.watermark_confidential_mark`)})})})}},T={render:function(a){let{t}=o(c);return S.jsx(y,{...a,content:[t(`story.watermark_wimui`),t(`story.watermark_confidential_mark`),t(`story.watermark_team`)],children:S.jsx(`div`,{style:{height:`400px`}})})},args:{gap:[120,120]}},E={args:{image:`./wimlogo.svg`,width:80,opacity:.1,children:S.jsx(`div`,{style:{height:`400px`}})}},D={args:{image:`./wimlogo.svg`,opacity:.1,children:S.jsx(`div`,{style:{height:`400px`}})}},O=[`Text`,`MultiLine`,`Image`,`AutoRatio`],w.parameters={...w.parameters,docs:{...w.parameters?.docs,source:{originalSource:`{
  render: function Render(args) {
    const { t } = useTranslation(ALL_NAMESPACES);
    return (
      <Watermark {...args} content={t("story.watermark_text")}>
        <div style={{ height: "400px", background: "var(--wim-color-surface)", padding: "20px" }}>
          <div
            style={{
              height: "200px",
              background: "var(--wim-color-surface-variant)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              marginTop: "24px",
            }}
          >
            {t("story.watermark_confidential_mark")}
          </div>
        </div>
      </Watermark>
    );
  },
}`,...w.parameters?.docs?.source}}},T.parameters={...T.parameters,docs:{...T.parameters?.docs,source:{originalSource:`{
  render: function Render(args) {
    const { t } = useTranslation(ALL_NAMESPACES);
    return (
      <Watermark
        {...args}
        content={[
          t("story.watermark_wimui"),
          t("story.watermark_confidential_mark"),
          t("story.watermark_team"),
        ]}
      >
        <div style={{ height: "400px" }} />
      </Watermark>
    );
  },
  args: {
    gap: [120, 120],
  },
}`,...T.parameters?.docs?.source}}},E.parameters={...E.parameters,docs:{...E.parameters?.docs,source:{originalSource:`{
  args: {
    image: "./wimlogo.svg",
    width: 80,
    opacity: 0.1,
    children: <div style={{ height: "400px" }} />,
  },
}`,...E.parameters?.docs?.source}}},D.parameters={...D.parameters,docs:{...D.parameters?.docs,source:{originalSource:`{
  args: {
    image: "./wimlogo.svg",
    opacity: 0.1,
    children: <div style={{ height: "400px" }} />,
  },
}`,...D.parameters?.docs?.source}}}})))()}export{x as a,w as i,E as n,k as o,T as r,D as t};