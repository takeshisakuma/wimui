"use client";
import{a,n,r}from"./rolldown-runtime-Dxh6kD9_.js";import{An as p,Bn as i,Ir as e,Jt as o,Un as s,Vn as c,a as l,ct as y,ft as d,zn as f}from"./iframe-D8bTw1uu.js";import{t}from"./classnames-CNnCuON2.js";import{n as m,t as h}from"./useWimTranslation-KoqX3-0w.js";import{n as g,t as _}from"./common-BD5aKCKy.js";import{r as v,u}from"./Drawer-BkoxbFVA.js";import{n as b,t as x}from"./Icon-DxgMlC1v.js";import{n as S,t as C}from"./Button-DQ0ARmtm.js";import{n as w,t as T}from"./form-BrKkLDto.js";import{n as E,t as D}from"./MarkdownRenderer-CC8DL4Hr.js";var O,k,A,j,M,N,P,F,I,L;function R(){return(R=n((()=>{O=`_content_v5my3_3`,k=`_fullscreen_v5my3_10`,A=`_header_v5my3_13`,j=`_titleArea_v5my3_20`,M=`_title_v5my3_20`,N=`_subtitle_v5my3_30`,P=`_actions_v5my3_35`,F=`_actionButton_v5my3_39`,I=`_body_v5my3_56`,L={content:O,fullscreen:k,header:A,titleArea:j,title:M,subtitle:N,actions:P,actionButton:F,body:I}})))()}var z,B,V,H;function U(){return(U=n((()=>{z=a(e(),1),u(),h(),g(),w(),b(),l(),B=a(t(),1),R(),V=p(),H=({open:a,onOpenChange:n,title:r,subtitle:p,children:i,showFullscreenToggle:e=!1,className:s})=>{let{t:c}=m([_,T]),[l,f]=z.useState(!1);return V.jsx(v,{open:a,onOpenChange:n,side:`right`,children:V.jsxs(v.Content,{className:(0,B.default)(`wim-artifacts-overlay`,L.content,l&&L.fullscreen,s),children:[V.jsxs(v.Header,{className:L.header,children:[V.jsxs(`div`,{className:L.titleArea,children:[V.jsx(v.Title,{className:L.title,children:r}),p&&V.jsx(v.Description,{className:L.subtitle,children:p})]}),V.jsxs(`div`,{className:L.actions,children:[e&&V.jsx(`button`,{type:`button`,className:L.actionButton,onClick:()=>f(!l),"aria-label":c(l?`form:artifact_overlay.minimize`:`form:artifact_overlay.maximize`),children:V.jsx(x,{component:l?y:d,size:`sm`})}),V.jsx(v.Close,{asChild:!0,children:V.jsx(`button`,{type:`button`,className:L.actionButton,"aria-label":c(`common:a11y.close`),children:V.jsx(x,{component:o,size:`sm`})})})]})]}),V.jsx(`div`,{className:L.body,children:i})]})})},H.displayName=`ArtifactsOverlay`})))()}var W=r({Default:()=>J,__namedExportsOrder:()=>Y,default:()=>q}),G,K,q,J,Y;function X(){return(X=n((()=>{G=a(e(),1),U(),E(),S(),c(),i(),K=p(),q={title:`Components/AI/ArtifactsOverlay`,component:H,parameters:{layout:`fullscreen`}},J={render:function(){let{t:a}=s(f),[n,r]=G.useState(!1);return K.jsxs(`div`,{style:{display:`grid`,placeItems:`center`,height:`100vh`},children:[K.jsx(C,{onClick:()=>r(!0),children:a(`story.artifacts_overlay_open_btn`)}),K.jsx(H,{open:n,onOpenChange:r,title:a(`story.artifacts_overlay_title`),subtitle:a(`story.artifacts_overlay_subtitle`),showFullscreenToggle:!0,children:K.jsx(D,{content:a(`story.artifacts_overlay_content`)})})]})}},Y=[`Default`],J.parameters={...J.parameters,docs:{...J.parameters?.docs,source:{originalSource:`{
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