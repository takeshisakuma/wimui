"use client";
import{a,n,r}from"./rolldown-runtime-Dxh6kD9_.js";import{An as u,Bn as i,Ir as e,Un as o,Vn as s,zn as c}from"./iframe-D8bTw1uu.js";import{n as l,t}from"./OverlayBase-CYnZxWLV.js";import{n as d,t as f}from"./Button-DQ0ARmtm.js";var p,m,h,g;function _(){return(_=n((()=>{p=`_overlay_1drt3_2`,m=`_content_1drt3_9`,h=`_actions_1drt3_19`,g={overlay:p,content:m,actions:h}})))()}var v=r({Default:()=>S,__namedExportsOrder:()=>C,default:()=>x}),y,b,x,S,C;function w(){return(w=n((()=>{y=a(e(),1),s(),l(),d(),i(),_(),b=u(),x={title:`Components/Internal/OverlayBase`,component:t,parameters:{layout:`centered`}},S={render:function(){let{t:a}=o(c),[n,r]=y.useState(!1);return b.jsxs(b.Fragment,{children:[b.jsx(f,{onClick:()=>r(!0),children:a(`story.overlaybase_open`)}),b.jsxs(t,{open:n,onOpenChange:r,overlayClassName:g.overlay,contentClassName:g.content,children:[b.jsx(`h3`,{style:{margin:`0 0 var(--wim-spacing-sm) 0`},children:a(`story.overlaybase_title`)}),b.jsx(`p`,{style:{margin:0,color:`var(--wim-color-text-secondary)`},children:a(`story.overlaybase_desc`)}),b.jsx(`div`,{className:g.actions,children:b.jsx(f,{variant:`outline`,onClick:()=>r(!1),children:a(`story.iconbutton_close`)})})]})]})}},C=[`Default`],S.parameters={...S.parameters,docs:{...S.parameters?.docs,source:{originalSource:`{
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