"use client";
import{a as e,n as t,r as n}from"./rolldown-runtime-Dxh6kD9_.js";import{Ln as r,On as i,Pr as a,Rn as o,Vn as s,a as c,en as l,zn as u}from"./iframe-BH5xGdKt.js";import{t as d}from"./classnames-CNnCuON2.js";import{n as f,r as p,t as m}from"./dist-Bopi_bAv.js";import{n as h,t as g}from"./useWimTranslation--A6DGKVM.js";import{n as _,t as v}from"./common-DqOVU_Fh.js";import{n as y,t as b}from"./Icon-wGs-ZwRN.js";var x,S,C,w,T;function E(){return(E=t((()=>{x=`_root_139hf_3`,S=`_hidden_139hf_13`,C=`_content_139hf_18`,w=`_icon_139hf_34`,T={root:x,hidden:S,content:C,icon:w}})))()}var D,O,k,A;function j(){return(j=t((()=>{D=e(a(),1),O=e(d(),1),p(),y(),g(),_(),E(),c(),k=i(),A=D.forwardRef(({target:e=()=>window,visibilityHeight:t=400,onClick:n,children:r,className:i,style:a,"aria-label":o,"aria-labelledby":s,"aria-describedby":c,asChild:u=!1},d)=>{let{t:p}=h(v),[g,_]=D.useState(!1),y=D.useCallback(e=>e===window||e instanceof Window?window.pageYOffset||document.documentElement.scrollTop:e instanceof Document?document.documentElement.scrollTop:e.scrollTop,[]),x=D.useCallback(()=>{let n=e();if(!n)return;let r=y(n);_(r>t)},[e,t,y]);D.useEffect(()=>{let t=e();if(t)return requestAnimationFrame(x),t.addEventListener(`scroll`,x),()=>{t.removeEventListener(`scroll`,x)}},[e,x]);let S=t=>{let r=e();r&&(r===window||r instanceof Window?window.scrollTo({top:0,behavior:`smooth`}):r instanceof Document?document.documentElement.scrollTo({top:0,behavior:`smooth`}):r.scrollTo({top:0,behavior:`smooth`}),n?.(t))},C=k.jsx(`div`,{className:T.content,children:k.jsx(b,{component:l,className:T.icon})});return k.jsx(u?m:`div`,{ref:d,className:(0,O.default)(`wim-back-top`,T.root,!g&&T.hidden,i),style:a,onClick:S,role:`button`,tabIndex:0,"aria-label":s?void 0:o??p(`a11y.back_to_top`),"aria-labelledby":s,"aria-describedby":c,onKeyDown:e=>{(e.key===`Enter`||e.key===` `)&&e.currentTarget.click()},children:k.jsx(f,{children:r||C})})}),A.displayName=`BackTop`})))()}var M=n({Basic:()=>I,CustomElement:()=>L,SpecificTarget:()=>z,__namedExportsOrder:()=>B,default:()=>F}),N,P,F,I,L,R,z,B;function V(){return(V=t((()=>{j(),N=e(a(),1),u(),o(),P=i(),F={title:`Components/Navigation Utilities/BackTop`,component:A,parameters:{layout:`fullscreen`}},I={render:e=>{let{t}=s(r);return P.jsxs(`div`,{style:{height:`200vh`,padding:`20px`},children:[P.jsx(`p`,{children:t(`story.backtop_scroll`)}),P.jsx(`p`,{children:t(`story.backtop_visible_400`)}),P.jsx(A,{...e,visibilityHeight:400})]})}},L={render:e=>{let{t}=s(r);return P.jsxs(`div`,{style:{height:`200vh`,padding:`20px`},children:[P.jsx(`p`,{children:t(`story.backtop_custom_scroll`)}),P.jsx(`p`,{children:t(`story.backtop_visible_200`)}),P.jsx(A,{...e,visibilityHeight:200,children:P.jsx(`div`,{style:{height:40,width:40,display:`flex`,alignItems:`center`,justifyContent:`center`,borderRadius:4,backgroundColor:`var(--wim-color-primary)`,color:`var(--wim-color-text-on-primary)`,fontSize:14},children:t(`story.backtop_up`)})})]})}},R=()=>{let[e,t]=N.useState(null),{t:n}=s(r);return P.jsxs(`div`,{style:{padding:`20px`},children:[P.jsx(`p`,{children:n(`story.backtop_target_msg`)}),P.jsx(`div`,{ref:e=>t(e),tabIndex:0,style:{height:`300px`,overflowY:`scroll`,border:`1px solid var(--wim-color-primary)`,padding:`20px`,position:`relative`},children:P.jsxs(`div`,{style:{height:`1000px`},children:[P.jsx(`p`,{children:n(`story.backtop_inside_box`)}),P.jsx(A,{target:()=>e,visibilityHeight:100,style:{position:`absolute`,right:20,bottom:20}})]})})]})},z={render:()=>P.jsx(R,{})},B=[`Basic`,`CustomElement`,`SpecificTarget`],I.parameters={...I.parameters,docs:{...I.parameters?.docs,source:{originalSource:`{
  render: (args) => {
    const { t } = useTranslation(ALL_NAMESPACES);
    return (
      <div style={{ height: "200vh", padding: "20px" }}>
        <p>{t("story.backtop_scroll")}</p>
        <p>{t("story.backtop_visible_400")}</p>
        <BackTop {...args} visibilityHeight={400} />
      </div>
    );
  },
}`,...I.parameters?.docs?.source}}},L.parameters={...L.parameters,docs:{...L.parameters?.docs,source:{originalSource:`{
  render: (args) => {
    const { t } = useTranslation(ALL_NAMESPACES);
    return (
      <div style={{ height: "200vh", padding: "20px" }}>
        <p>{t("story.backtop_custom_scroll")}</p>
        <p>{t("story.backtop_visible_200")}</p>
        <BackTop {...args} visibilityHeight={200}>
          <div
            style={{
              height: 40,
              width: 40,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              borderRadius: 4,
              backgroundColor: "var(--wim-color-primary)",
              color: "var(--wim-color-text-on-primary)",
              fontSize: 14,
            }}
          >
            {t("story.backtop_up")}
          </div>
        </BackTop>
      </div>
    );
  },
}`,...L.parameters?.docs?.source}}},z.parameters={...z.parameters,docs:{...z.parameters?.docs,source:{originalSource:`{
  render: () => <SpecificTargetStory />,
}`,...z.parameters?.docs?.source}}}})))()}export{V as a,z as i,I as n,L as r,M as t};