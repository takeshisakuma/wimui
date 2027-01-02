"use client";
import{a,n,r}from"./rolldown-runtime-Dxh6kD9_.js";import{An as l,Bn as i,Ir as e,Un as o,Vn as s,zn as c}from"./iframe-D8bTw1uu.js";import{t}from"./classnames-CNnCuON2.js";import{r as u}from"./mergeRefs-DzHpCO1V.js";import{n as d,t as f}from"./Button-DQ0ARmtm.js";import{n as p,t as m}from"./observeMove-DMKhd9ZD.js";var h,g,_;function v(){return(v=n((()=>{h=`_root_2y1hd_2`,g=`_affixed_2y1hd_2`,_={root:h,affixed:g}})))()}var y,b,x,S;function C(){return(C=n((()=>{y=a(e(),1),b=a(t(),1),v(),m(),x=l(),S=y.forwardRef(function({offsetTop:a,offsetBottom:n,onChange:r,target:l=()=>window,children:i,className:e,style:o},s){let[c,t]=y.useState({isAffixed:!1}),d=y.useRef(null),f=y.useRef(null),m=y.useRef(null),h=y.useRef(!1),g=y.useCallback((i=!1)=>{if(!d.current)return;let e=l();if(!e)return;let o=d.current,s=f.current,c=i&&h.current&&s?[o.style.cssText,s.style.cssText]:null;c&&s&&(o.style.width=o.style.height=``,s.style.cssText=``);let u=o.getBoundingClientRect();c&&s&&([o.style.cssText,s.style.cssText]=c);let p=e===window||e instanceof Window?{top:0,bottom:window.innerHeight}:e.getBoundingClientRect(),m=!1,g,_;a!==void 0&&u.top<p.top+a?(m=!0,g={position:`fixed`,top:p.top+a,width:u.width,height:u.height,zIndex:1e3},_={width:u.width,height:u.height}):n!==void 0&&u.bottom>p.bottom-n&&(m=!0,g={position:`fixed`,bottom:window.innerHeight-p.bottom+n,width:u.width,height:u.height,zIndex:1e3},_={width:u.width,height:u.height}),m!==h.current&&(h.current=m,r?.(m)),t(a=>a.isAffixed===m&&JSON.stringify(a.affixStyle)===JSON.stringify(g)&&JSON.stringify(a.placeholderStyle)===JSON.stringify(_)?a:{isAffixed:m,affixStyle:g,placeholderStyle:_})},[a,n,l,r]);return y.useEffect(()=>{let a=l();if(!a)return;let n=()=>{m.current&&window.cancelAnimationFrame(m.current),m.current=window.requestAnimationFrame(()=>g())},r=()=>{m.current&&window.cancelAnimationFrame(m.current),m.current=window.requestAnimationFrame(()=>g(!0))};a.addEventListener(`scroll`,n),window.addEventListener(`resize`,r);let i=d.current?p(d.current,n):void 0;return g(),()=>{a.removeEventListener(`scroll`,n),window.removeEventListener(`resize`,r),i?.(),m.current&&window.cancelAnimationFrame(m.current)}},[l,g]),x.jsx(`div`,{ref:u(d,s),style:{...c.placeholderStyle,...o},className:(0,b.default)(e),children:x.jsx(`div`,{ref:f,className:(0,b.default)(`wim-affix`,_.root,c.isAffixed&&_.affixed),style:c.affixStyle,children:i})})}),S.displayName=`Affix`})))()}var w=r({Basic:()=>D,OffsetBottom:()=>O,__namedExportsOrder:()=>k,default:()=>E}),T,E,D,O,k;function A(){return(A=n((()=>{e(),s(),i(),C(),d(),T=l(),E={title:`Components/Navigation Utilities/Affix`,component:S,tags:[],parameters:{layout:`fullscreen`}},D={render:a=>{let{t:n}=o(c);return T.jsx(`div`,{id:`affix-container-top`,style:{height:`400px`,overflow:`auto`,padding:`20px`,border:`1px solid var(--wim-color-border)`,borderRadius:`var(--wim-radius-md)`},children:T.jsxs(`div`,{style:{height:`800px`},children:[T.jsx(`p`,{children:n(`story.affix_scroll_top`)}),T.jsxs(`div`,{style:{marginTop:`300px`},children:[T.jsx(`p`,{children:n(`story.affix_scroll_bottom_2`,`Scroll down here...`)}),T.jsx(S,{...a,offsetTop:20,target:()=>document.getElementById(`affix-container-top`),children:T.jsx(f,{size:`md`,children:n(`story.affix_top`)})})]})]})})}},O={render:a=>{let{t:n}=o(c);return T.jsx(`div`,{id:`affix-container-bottom`,style:{height:`400px`,overflow:`auto`,padding:`20px`,border:`1px solid var(--wim-color-border)`,borderRadius:`var(--wim-radius-md)`},children:T.jsxs(`div`,{style:{height:`800px`},children:[T.jsx(`p`,{children:n(`story.affix_scroll_bottom`)}),T.jsxs(`div`,{style:{marginTop:`400px`},children:[T.jsx(`p`,{children:n(`story.affix_scroll_bottom_2`,`Scroll down here...`)}),T.jsx(S,{...a,offsetBottom:20,target:()=>document.getElementById(`affix-container-bottom`),children:T.jsx(f,{size:`md`,children:n(`story.affix_bottom`)})}),T.jsx(`p`,{children:n(`story.affix_more`)})]})]})})}},k=[`Basic`,`OffsetBottom`],D.parameters={...D.parameters,docs:{...D.parameters?.docs,source:{originalSource:`{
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