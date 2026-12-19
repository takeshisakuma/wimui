"use client";
import{a as e,n as t,r as n}from"./rolldown-runtime-Dxh6kD9_.js";import{Jt as r,Ln as i,On as a,Pr as o,Rn as s,Vn as c,a as l,ot as u,ut as d,zn as f}from"./iframe-BH5xGdKt.js";import{t as p}from"./classnames-CNnCuON2.js";import{n as m,t as h}from"./useWimTranslation--A6DGKVM.js";import{n as g,t as _}from"./common-DqOVU_Fh.js";import{r as v,u as y}from"./Drawer-DxVSkOi7.js";import{n as b,t as x}from"./Icon-wGs-ZwRN.js";import{n as S,t as C}from"./Button-BuF4krjw.js";import{n as w,t as T}from"./form-ChCzw6GZ.js";import{n as E,t as D}from"./MarkdownRenderer-2a5ZKrWP.js";var O,k,A,j,M,N,P,F,I,L;function R(){return(R=t((()=>{O=`_content_v5my3_3`,k=`_fullscreen_v5my3_10`,A=`_header_v5my3_13`,j=`_titleArea_v5my3_20`,M=`_title_v5my3_20`,N=`_subtitle_v5my3_30`,P=`_actions_v5my3_35`,F=`_actionButton_v5my3_39`,I=`_body_v5my3_56`,L={content:O,fullscreen:k,header:A,titleArea:j,title:M,subtitle:N,actions:P,actionButton:F,body:I}})))()}var z,B,V,H;function U(){return(U=t((()=>{z=e(o(),1),y(),h(),g(),w(),b(),l(),B=e(p(),1),R(),V=a(),H=({open:e,onOpenChange:t,title:n,subtitle:i,children:a,showFullscreenToggle:o=!1,className:s})=>{let{t:c}=m([_,T]),[l,f]=z.useState(!1);return V.jsx(v,{open:e,onOpenChange:t,side:`right`,children:V.jsxs(v.Content,{className:(0,B.default)(`wim-artifacts-overlay`,L.content,l&&L.fullscreen,s),children:[V.jsxs(v.Header,{className:L.header,children:[V.jsxs(`div`,{className:L.titleArea,children:[V.jsx(v.Title,{className:L.title,children:n}),i&&V.jsx(v.Description,{className:L.subtitle,children:i})]}),V.jsxs(`div`,{className:L.actions,children:[o&&V.jsx(`button`,{type:`button`,className:L.actionButton,onClick:()=>f(!l),"aria-label":c(l?`form:artifact_overlay.minimize`:`form:artifact_overlay.maximize`),children:V.jsx(x,{component:l?u:d,size:`sm`})}),V.jsx(v.Close,{asChild:!0,children:V.jsx(`button`,{type:`button`,className:L.actionButton,"aria-label":c(`common:a11y.close`),children:V.jsx(x,{component:r,size:`sm`})})})]})]}),V.jsx(`div`,{className:L.body,children:a})]})})},H.displayName=`ArtifactsOverlay`})))()}var W=n({Default:()=>J,__namedExportsOrder:()=>Y,default:()=>q}),G,K,q,J,Y;function X(){return(X=t((()=>{G=e(o(),1),U(),E(),S(),f(),s(),K=a(),q={title:`Components/AI/ArtifactsOverlay`,component:H,parameters:{layout:`fullscreen`}},J={render:function(){let{t:e}=c(i),[t,n]=G.useState(!1);return K.jsxs(`div`,{style:{display:`grid`,placeItems:`center`,height:`100vh`},children:[K.jsx(C,{onClick:()=>n(!0),children:e(`story.artifacts_overlay_open_btn`)}),K.jsx(H,{open:t,onOpenChange:n,title:e(`story.artifacts_overlay_title`),subtitle:e(`story.artifacts_overlay_subtitle`),showFullscreenToggle:!0,children:K.jsx(D,{content:e(`story.artifacts_overlay_content`)})})]})}},Y=[`Default`],J.parameters={...J.parameters,docs:{...J.parameters?.docs,source:{originalSource:`{
  render: function Render() {
    const { t } = useTranslation(ALL_NAMESPACES);
    const [open, setOpen] = useState(false);

    return (
      <div style={{ display: "grid", placeItems: "center", height: "100vh" }}>
        <Button onClick={() => setOpen(true)}>{t("story.artifacts_overlay_open_btn")}</Button>
        <ArtifactsOverlay
          open={open}
          onOpenChange={setOpen}
          title={t("story.artifacts_overlay_title")}
          subtitle={t("story.artifacts_overlay_subtitle")}
          showFullscreenToggle
        >
          <MarkdownRenderer content={t("story.artifacts_overlay_content")} />
        </ArtifactsOverlay>
      </div>
    );
  },
}`,...J.parameters?.docs?.source}}}})))()}export{J as n,X as r,W as t};