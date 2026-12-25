"use client";
import{a as e,n as t,r as n}from"./rolldown-runtime-Dxh6kD9_.js";import{Ln as r,On as i,Pr as a,Rn as o,Vn as s,zn as c}from"./iframe-CvmJBRe3.js";import{n as l,t as u}from"./OverlayBase-DcBM5eIQ.js";import{n as d,t as f}from"./Button-D-xQ7ihI.js";var p,m,h,g;function _(){return(_=t((()=>{p=`_overlay_1drt3_2`,m=`_content_1drt3_9`,h=`_actions_1drt3_19`,g={overlay:p,content:m,actions:h}})))()}var v=n({Default:()=>S,__namedExportsOrder:()=>C,default:()=>x}),y,b,x,S,C;function w(){return(w=t((()=>{y=e(a(),1),c(),l(),d(),o(),_(),b=i(),x={title:`Components/Internal/OverlayBase`,component:u,parameters:{layout:`centered`}},S={render:function(){let{t:e}=s(r),[t,n]=y.useState(!1);return b.jsxs(b.Fragment,{children:[b.jsx(f,{onClick:()=>n(!0),children:e(`story.overlaybase_open`)}),b.jsxs(u,{open:t,onOpenChange:n,overlayClassName:g.overlay,contentClassName:g.content,children:[b.jsx(`h3`,{style:{margin:`0 0 var(--wim-spacing-sm) 0`},children:e(`story.overlaybase_title`)}),b.jsx(`p`,{style:{margin:0,color:`var(--wim-color-text-secondary)`},children:e(`story.overlaybase_desc`)}),b.jsx(`div`,{className:g.actions,children:b.jsx(f,{variant:`outline`,onClick:()=>n(!1),children:e(`story.iconbutton_close`)})})]})]})}},C=[`Default`],S.parameters={...S.parameters,docs:{...S.parameters?.docs,source:{originalSource:`{
  render: function Render() {
    const { t } = useTranslation(ALL_NAMESPACES);
    const [open, setOpen] = useState(false);

    return (
      <>
        <Button onClick={() => setOpen(true)}>{t("story.overlaybase_open")}</Button>
        <OverlayBase
          open={open}
          onOpenChange={setOpen}
          overlayClassName={demoStyles.overlay}
          contentClassName={demoStyles.content}
        >
          <h3 style={{ margin: "0 0 var(--wim-spacing-sm) 0" }}>
            {t("story.overlaybase_title")}
          </h3>
          <p style={{ margin: 0, color: "var(--wim-color-text-secondary)" }}>
            {t("story.overlaybase_desc")}
          </p>
          <div className={demoStyles.actions}>
            <Button variant="outline" onClick={() => setOpen(false)}>
              {t("story.iconbutton_close")}
            </Button>
          </div>
        </OverlayBase>
      </>
    );
  },
}`,...S.parameters?.docs?.source}}}})))()}export{v as n,w as r,S as t};