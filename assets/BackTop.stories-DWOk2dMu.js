"use client";
import{a as e,n,r}from"./rolldown-runtime-Dxh6kD9_.js";import{An as d,Bn as i,Ir as c,Un as o,Vn as s,a,en as l,zn as u}from"./iframe-D8bTw1uu.js";import{t}from"./classnames-CNnCuON2.js";import{n as f,r as p,t as m}from"./dist-E6DxkhrO.js";import{n as h,t as g}from"./useWimTranslation-KoqX3-0w.js";import{n as _,t as v}from"./common-BD5aKCKy.js";import{n as y,t as b}from"./Icon-DxgMlC1v.js";import{n as x,t as S}from"./scrollBehavior-BQatBUEB.js";var C,w,T,E,D;function O(){return(O=n((()=>{C=`_root_7zqgw_3`,w=`_hidden_7zqgw_15`,T=`_content_7zqgw_21`,E=`_icon_7zqgw_37`,D={root:C,hidden:w,content:T,icon:E}})))()}var k,A,j,M;function N(){return(N=n((()=>{k=e(c(),1),A=e(t(),1),p(),y(),g(),_(),S(),O(),a(),j=d(),M=k.forwardRef(({target:e=()=>window,visibilityHeight:n=400,onClick:r,children:d,className:i,style:c,"aria-label":o,"aria-labelledby":s,"aria-describedby":a,asChild:u=!1},t)=>{let{t:p}=h(v),[g,_]=k.useState(!1),y=k.useCallback(e=>e===window||e instanceof Window?window.pageYOffset||document.documentElement.scrollTop:e instanceof Document?document.documentElement.scrollTop:e.scrollTop,[]),S=k.useCallback(()=>{let r=e();if(!r)return;let d=y(r);_(d>n)},[e,n,y]);k.useEffect(()=>{let n=e();if(n)return requestAnimationFrame(S),n.addEventListener(`scroll`,S),()=>{n.removeEventListener(`scroll`,S)}},[e,S]);let C=n=>{let d=e();d&&(d===window||d instanceof Window?window.scrollTo({top:0,behavior:x()}):d instanceof Document?document.documentElement.scrollTo({top:0,behavior:x()}):d.scrollTo({top:0,behavior:x()}),r?.(n))},w=j.jsx(`div`,{className:D.content,children:j.jsx(b,{component:l,className:D.icon})});return j.jsx(u?m:`div`,{ref:t,className:(0,A.default)(`wim-back-top`,D.root,!g&&D.hidden,i),style:c,onClick:C,role:`button`,tabIndex:0,"aria-label":s?void 0:o??p(`a11y.back_to_top`),"aria-labelledby":s,"aria-describedby":a,onKeyDown:e=>{(e.key===`Enter`||e.key===` `)&&(e.preventDefault(),e.currentTarget.click())},children:j.jsx(f,{children:d||w})})}),M.displayName=`BackTop`})))()}var P=r({Basic:()=>R,CustomElement:()=>z,SpecificTarget:()=>V,__namedExportsOrder:()=>H,default:()=>L}),F,I,L,R,z,B,V,H;function U(){return(U=n((()=>{N(),F=e(c(),1),s(),i(),I=d(),L={title:`Components/Navigation Utilities/BackTop`,component:M,parameters:{layout:`fullscreen`}},R={render:e=>{let{t:n}=o(u);return I.jsxs(`div`,{style:{height:`200vh`,padding:`20px`},children:[I.jsx(`p`,{children:n(`story.backtop_scroll`)}),I.jsx(`p`,{children:n(`story.backtop_visible_400`)}),I.jsx(M,{...e,visibilityHeight:400})]})}},z={render:e=>{let{t:n}=o(u);return I.jsxs(`div`,{style:{height:`200vh`,padding:`20px`},children:[I.jsx(`p`,{children:n(`story.backtop_custom_scroll`)}),I.jsx(`p`,{children:n(`story.backtop_visible_200`)}),I.jsx(M,{...e,visibilityHeight:200,children:I.jsx(`div`,{style:{height:40,width:40,display:`flex`,alignItems:`center`,justifyContent:`center`,borderRadius:4,backgroundColor:`var(--wim-color-primary)`,color:`var(--wim-color-text-on-primary)`,fontSize:14},children:n(`story.backtop_up`)})})]})}},B=()=>{let[e,n]=F.useState(null),{t:r}=o(u);return I.jsxs(`div`,{style:{padding:`20px`},children:[I.jsx(`p`,{children:r(`story.backtop_target_msg`)}),I.jsx(`div`,{ref:e=>n(e),tabIndex:0,style:{height:`300px`,overflowY:`scroll`,border:`1px solid var(--wim-color-primary)`,padding:`20px`,position:`relative`},children:I.jsxs(`div`,{style:{height:`1000px`},children:[I.jsx(`p`,{children:r(`story.backtop_inside_box`)}),I.jsx(M,{target:()=>e,visibilityHeight:100,style:{position:`absolute`,right:20,bottom:20}})]})})]})},V={render:()=>I.jsx(B,{})},H=[`Basic`,`CustomElement`,`SpecificTarget`],R.parameters={...R.parameters,docs:{...R.parameters?.docs,source:{originalSource:`{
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
}`,...R.parameters?.docs?.source}}},z.parameters={...z.parameters,docs:{...z.parameters?.docs,source:{originalSource:`{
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
}`,...z.parameters?.docs?.source}}},V.parameters={...V.parameters,docs:{...V.parameters?.docs,source:{originalSource:`{
  render: () => <SpecificTargetStory />,
}`,...V.parameters?.docs?.source}}}})))()}export{U as a,V as i,R as n,z as r,P as t};