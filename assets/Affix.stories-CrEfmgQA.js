"use client";
import{a as e,n as t,r as n}from"./rolldown-runtime-Dxh6kD9_.js";import{Ln as r,On as i,Pr as a,Rn as o,Vn as s,zn as c}from"./iframe-BH5xGdKt.js";import{t as l}from"./classnames-CNnCuON2.js";import{n as u,t as d}from"./Button-BuF4krjw.js";import{n as f,t as p}from"./observeMove-BEcW-vcM.js";import{n as m}from"./mergeRefs-BUPibuhF.js";var h,g,_;function v(){return(v=t((()=>{h=`_root_2y1hd_2`,g=`_affixed_2y1hd_2`,_={root:h,affixed:g}})))()}var y,b,x,S;function C(){return(C=t((()=>{y=e(a(),1),b=e(l(),1),v(),p(),x=i(),S=y.forwardRef(function({offsetTop:e,offsetBottom:t,onChange:n,target:r=()=>window,children:i,className:a,style:o},s){let[c,l]=y.useState({isAffixed:!1}),u=y.useRef(null),d=y.useRef(null),p=y.useRef(null),h=y.useRef(!1),g=y.useCallback(()=>{if(!u.current)return;let i=r();if(!i)return;let a=u.current.getBoundingClientRect(),o=i===window||i instanceof Window?{top:0,bottom:window.innerHeight}:i.getBoundingClientRect(),s=!1,c,d;e!==void 0&&a.top<o.top+e?(s=!0,c={position:`fixed`,top:o.top+e,width:a.width,height:a.height,zIndex:1e3},d={width:a.width,height:a.height}):t!==void 0&&a.bottom>o.bottom-t&&(s=!0,c={position:`fixed`,bottom:window.innerHeight-o.bottom+t,width:a.width,height:a.height,zIndex:1e3},d={width:a.width,height:a.height}),s!==h.current&&(h.current=s,n?.(s)),l(e=>e.isAffixed===s&&JSON.stringify(e.affixStyle)===JSON.stringify(c)&&JSON.stringify(e.placeholderStyle)===JSON.stringify(d)?e:{isAffixed:s,affixStyle:c,placeholderStyle:d})},[e,t,r,n]);return y.useEffect(()=>{let e=r();if(!e)return;let t=()=>{p.current&&window.cancelAnimationFrame(p.current),p.current=window.requestAnimationFrame(g)};e.addEventListener(`scroll`,t),window.addEventListener(`resize`,t);let n=u.current?f(u.current,t):void 0;return g(),()=>{e.removeEventListener(`scroll`,t),window.removeEventListener(`resize`,t),n?.(),p.current&&window.cancelAnimationFrame(p.current)}},[r,g]),x.jsx(`div`,{ref:m(u,s),style:{...c.placeholderStyle,...o},className:(0,b.default)(a),children:x.jsx(`div`,{ref:d,className:(0,b.default)(`wim-affix`,_.root,c.isAffixed&&_.affixed),style:c.affixStyle,children:i})})}),S.displayName=`Affix`})))()}var w=n({Basic:()=>D,OffsetBottom:()=>O,__namedExportsOrder:()=>k,default:()=>E}),T,E,D,O,k;function A(){return(A=t((()=>{a(),c(),o(),C(),u(),T=i(),E={title:`Components/Navigation Utilities/Affix`,component:S,tags:[],parameters:{layout:`fullscreen`}},D={render:e=>{let{t}=s(r);return T.jsx(`div`,{id:`affix-container-top`,style:{height:`400px`,overflow:`auto`,padding:`20px`,border:`1px solid var(--wim-color-border)`,borderRadius:`var(--wim-radius-md)`},children:T.jsxs(`div`,{style:{height:`800px`},children:[T.jsx(`p`,{children:t(`story.affix_scroll_top`)}),T.jsxs(`div`,{style:{marginTop:`300px`},children:[T.jsx(`p`,{children:t(`story.affix_scroll_bottom_2`,`Scroll down here...`)}),T.jsx(S,{...e,offsetTop:20,target:()=>document.getElementById(`affix-container-top`),children:T.jsx(d,{size:`md`,children:t(`story.affix_top`)})})]})]})})}},O={render:e=>{let{t}=s(r);return T.jsx(`div`,{id:`affix-container-bottom`,style:{height:`400px`,overflow:`auto`,padding:`20px`,border:`1px solid var(--wim-color-border)`,borderRadius:`var(--wim-radius-md)`},children:T.jsxs(`div`,{style:{height:`800px`},children:[T.jsx(`p`,{children:t(`story.affix_scroll_bottom`)}),T.jsxs(`div`,{style:{marginTop:`400px`},children:[T.jsx(`p`,{children:t(`story.affix_scroll_bottom_2`,`Scroll down here...`)}),T.jsx(S,{...e,offsetBottom:20,target:()=>document.getElementById(`affix-container-bottom`),children:T.jsx(d,{size:`md`,children:t(`story.affix_bottom`)})}),T.jsx(`p`,{children:t(`story.affix_more`)})]})]})})}},k=[`Basic`,`OffsetBottom`],D.parameters={...D.parameters,docs:{...D.parameters?.docs,source:{originalSource:`{
  render: (args) => {
    const { t } = useTranslation(ALL_NAMESPACES);
    return (
      <div id="affix-container-top" style={{ height: "400px", overflow: "auto", padding: "20px", border: "1px solid var(--wim-color-border)", borderRadius: "var(--wim-radius-md)" }}>
        <div style={{ height: "800px" }}>
          <p>{t("story.affix_scroll_top")}</p>
          <div style={{ marginTop: "300px" }}>
            <p>{t("story.affix_scroll_bottom_2", "Scroll down here...")}</p>
            <Affix {...args} offsetTop={20} target={() => document.getElementById("affix-container-top")}>
              <Button size="md">{t("story.affix_top")}</Button>
            </Affix>
          </div>
        </div>
      </div>
    );
  },
}`,...D.parameters?.docs?.source}}},O.parameters={...O.parameters,docs:{...O.parameters?.docs,source:{originalSource:`{
  render: (args) => {
    const { t } = useTranslation(ALL_NAMESPACES);
    return (
      <div id="affix-container-bottom" style={{ height: "400px", overflow: "auto", padding: "20px", border: "1px solid var(--wim-color-border)", borderRadius: "var(--wim-radius-md)" }}>
        <div style={{ height: "800px" }}>
          <p>{t("story.affix_scroll_bottom")}</p>
          <div style={{ marginTop: "400px" }}>
            <p>{t("story.affix_scroll_bottom_2", "Scroll down here...")}</p>
            <Affix {...args} offsetBottom={20} target={() => document.getElementById("affix-container-bottom")}>
              <Button size="md">{t("story.affix_bottom")}</Button>
            </Affix>
            <p>{t("story.affix_more")}</p>
          </div>
        </div>
      </div>
    );
  },
}`,...O.parameters?.docs?.source}}}})))()}export{A as i,D as n,O as r,w as t};