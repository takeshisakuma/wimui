"use client";
import{a,n as t,r}from"./rolldown-runtime-Dxh6kD9_.js";import{An as u,Bn as i,Ir as e,Un as o,Vn as s,zn as c}from"./iframe-D8bTw1uu.js";import{t as l}from"./classnames-CNnCuON2.js";import{n,t as d}from"./useWimTranslation-KoqX3-0w.js";import{n as f,t as p}from"./common-BD5aKCKy.js";var m,h,g,_,v,y,b,x,S;function C(){return(C=t((()=>{m=`_root_l4lxm_3`,h=`_bar_l4lxm_12`,g=`_primary_l4lxm_22`,_=`_success_l4lxm_25`,v=`_warning_l4lxm_28`,y=`_danger_l4lxm_31`,b=`_info_l4lxm_34`,x=`_neutral_l4lxm_37`,S={root:m,bar:h,primary:g,success:_,warning:v,danger:y,info:b,neutral:x}})))()}var w,T,E,D;function O(){return(O=t((()=>{w=a(e(),1),T=a(l(),1),d(),f(),C(),E=u(),D=({intent:a=`primary`,target:t,className:r,"aria-label":u,...i})=>{let{t:e}=n(p),[o,s]=w.useState(0);return w.useEffect(()=>{let a=()=>{let a=0;if(t&&t.current){let r=t.current,u=r.scrollHeight-r.clientHeight;u>0&&(a=r.scrollTop/u*100)}else{let t=document.documentElement.scrollHeight-window.innerHeight;t>0&&(a=window.scrollY/t*100)}s(a)},r=t&&t.current?t.current:window;r.addEventListener(`scroll`,a),a(),window.addEventListener(`resize`,a);let u=t&&t.current?t.current:document.body,i=typeof ResizeObserver<`u`?new ResizeObserver(a):null,e=()=>{i?.disconnect(),i?.observe(u);for(let a of Array.from(u.children))i?.observe(a);a()},o=typeof MutationObserver<`u`?new MutationObserver(e):null;return o?.observe(u,{childList:!0}),e(),()=>{r.removeEventListener(`scroll`,a),window.removeEventListener(`resize`,a),i?.disconnect(),o?.disconnect()}},[t]),E.jsx(`div`,{className:(0,T.default)(`wim-scroll-progress`,S.root,S[a],r),role:`progressbar`,"aria-valuenow":Math.round(o),"aria-valuemin":0,"aria-valuemax":100,"aria-label":u??e(`a11y.scroll_progress`),...i,children:E.jsx(`div`,{className:S.bar,style:{width:`${o}%`}})})}})))()}var k=r({CustomContainer:()=>P,Default:()=>N,__namedExportsOrder:()=>F,default:()=>M}),A,j,M,N,P,F;function I(){return(I=t((()=>{A=a(e(),1),s(),i(),O(),j=u(),M={title:`Components/Utilities/ScrollProgress`,component:D,parameters:{layout:`fullscreen`}},N={render:a=>{let{t}=o(c);return j.jsxs(`div`,{style:{height:`200vh`,padding:`20px`},children:[j.jsx(D,{...a}),j.jsx(`h1`,{children:t(`story.scrollprogress_h1`)}),j.jsx(`div`,{style:{marginTop:`100vh`},children:j.jsx(`p`,{children:t(`story.scrollprogress_middle`)})}),j.jsx(`div`,{style:{marginTop:`100vh`},children:j.jsx(`p`,{children:t(`story.scrollprogress_end`)})})]})}},P={render:a=>{let t=A.useRef(null),{t:r}=o(c);return j.jsx(`div`,{style:{padding:`20px`},children:j.jsxs(`div`,{ref:t,tabIndex:0,style:{height:`300px`,overflowY:`auto`,border:`1px solid var(--wim-color-border)`,position:`relative`},children:[j.jsx(D,{...a,target:t,style:{position:`sticky`,top:0}}),j.jsx(`div`,{style:{height:`1000px`,padding:`10px`},children:j.jsx(`p`,{children:r(`story.scrollprogress_inside`)})})]})})}},F=[`Default`,`CustomContainer`],N.parameters={...N.parameters,docs:{...N.parameters?.docs,source:{originalSource:`{
  render: (args) => {
    const { t } = useTranslation(ALL_NAMESPACES);
    return (
      <div style={{ height: "200vh", padding: "20px" }}>
        <ScrollProgress {...args} />
        <h1>{t("story.scrollprogress_h1")}</h1>
        <div style={{ marginTop: "100vh" }}>
          <p>{t("story.scrollprogress_middle")}</p>
        </div>
        <div style={{ marginTop: "100vh" }}>
          <p>{t("story.scrollprogress_end")}</p>
        </div>
      </div>
    );
  },
}`,...N.parameters?.docs?.source}}},P.parameters={...P.parameters,docs:{...P.parameters?.docs,source:{originalSource:`{
  render: (args) => {
    const containerRef = React.useRef<HTMLDivElement>(null);
    const { t } = useTranslation(ALL_NAMESPACES);
    return (
      <div style={{ padding: "20px" }}>
        <div
          ref={containerRef}
          tabIndex={0}
          style={{
            height: "300px",
            overflowY: "auto",
            border: "1px solid var(--wim-color-border)",
            position: "relative",
          }}
        >
          <ScrollProgress
            {...args}
            target={containerRef}
            style={{ position: "sticky", top: 0 }}
          />
          <div style={{ height: "1000px", padding: "10px" }}>
            <p>{t("story.scrollprogress_inside")}</p>
          </div>
        </div>
      </div>
    );
  },
}`,...P.parameters?.docs?.source}}}})))()}export{k as n,I as r,N as t};