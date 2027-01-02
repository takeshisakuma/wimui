"use client";
import{a as e,n as t,r}from"./rolldown-runtime-Dxh6kD9_.js";import{An as h,Bn as m,Ir as p,Un as _,Vn as y,zn as c}from"./iframe-D8bTw1uu.js";import{n,t as u}from"./Icon-DxgMlC1v.js";import{n as d,t as f}from"./Button-DQ0ARmtm.js";import{a,i,l,n as g,o,r as v,s,t as b}from"./Dialog-BY5hmmpi.js";import{n as x,t as S}from"./Tag-C0AptWTK.js";var C=r({Colors:()=>k,Default:()=>D,Deletable:()=>N,Sizes:()=>j,SubtleIntents:()=>A,Variants:()=>O,WithIcon:()=>M,__namedExportsOrder:()=>P,default:()=>E}),w,T,E,D,O,k,A,j,M,N,P;function F(){return(F=t((()=>{w=e(p(),1),y(),m(),n(),x(),l(),d(),T=h(),E={parameters:{docs:{description:{component:`Data Indicators/Tag Component`}}},title:`Components/Data Indicators/Tag`,component:S,tags:[],argTypes:{intent:{control:`select`,options:[`primary`,`secondary`,`success`,`warning`,`danger`,`info`,`neutral`]},variant:{control:`select`,options:[`solid`,`outline`,`subtle`]},size:{control:`radio`,options:[`sm`,`md`,`lg`]}}},D={render:function(e){let{t}=_(c);return T.jsx(S,{...e,children:t(`docs_stories_display:story.tag_content`)})},args:{intent:`primary`,variant:`solid`,size:`md`}},O={render:function(e){let{t}=_(c);return T.jsxs(`div`,{style:{display:`flex`,gap:`10px`},children:[T.jsx(S,{...e,variant:`solid`,children:t(`docs_stories_display:story.tag_solid`)}),T.jsx(S,{...e,variant:`outline`,children:t(`docs_stories_display:story.tag_outline`)}),T.jsx(S,{...e,variant:`subtle`,children:t(`docs_stories_display:story.tag_subtle`)})]})}},k={render:function(e){let{t}=_(c);return T.jsxs(`div`,{style:{display:`flex`,flexWrap:`wrap`,gap:`10px`},children:[T.jsx(S,{...e,intent:`primary`,children:t(`docs_stories_display:story.tag_primary`)}),T.jsx(S,{...e,intent:`success`,children:t(`docs_stories_display:story.tag_success`)}),T.jsx(S,{...e,intent:`warning`,children:t(`docs_stories_display:story.tag_warning`)}),T.jsx(S,{...e,intent:`danger`,children:t(`docs_stories_display:story.tag_error`)}),T.jsx(S,{...e,intent:`neutral`,children:t(`docs_stories_display:story.tag_neutral`)}),T.jsx(S,{...e,intent:`info`,children:t(`docs_stories_display:story.tag_info`)})]})}},A={render:function(e){let{t}=_(c);return T.jsx(`div`,{style:{display:`flex`,flexWrap:`wrap`,gap:`10px`},children:[[`primary`,`story.tag_primary`],[`success`,`story.tag_success`],[`warning`,`story.tag_warning`],[`danger`,`story.tag_error`],[`neutral`,`story.tag_neutral`],[`info`,`story.tag_info`]].map(([r,h])=>w.createElement(S,{...e,key:r,intent:r,variant:`subtle`},t(`docs_stories_display:${h}`)))})}},j={render:function(e){let{t}=_(c);return T.jsxs(`div`,{style:{display:`flex`,alignItems:`center`,gap:`10px`},children:[T.jsx(S,{...e,size:`sm`,children:t(`docs_stories_display:story.tag_small`)}),T.jsx(S,{...e,size:`md`,children:t(`docs_stories_display:story.tag_medium`)}),T.jsx(S,{...e,size:`lg`,children:t(`docs_stories_display:story.tag_large`)})]})}},M={render:function(e){let{t}=_(c);return T.jsx(S,{...e,icon:T.jsx(u,{name:`CircleIcon`,size:`sm`}),children:t(`docs_stories_display:story.tag_with_icon`)})}},N={render:function(e){let{t}=_(c),[r,h]=w.useState(!1),[m,p]=w.useState(``);return T.jsxs(`div`,{style:{display:`flex`,flexDirection:`column`,gap:`20px`},children:[T.jsxs(`div`,{style:{display:`flex`,gap:`10px`},children:[T.jsx(S,{...e,onDelete:()=>{h(!0),p(`Solid Tag`)},children:t(`docs_stories_display:story.tag_deletable`)}),T.jsx(S,{...e,variant:`outline`,onDelete:()=>{h(!0),p(`Outline Tag`)},children:t(`docs_stories_display:story.tag_deletable`)}),T.jsx(S,{...e,variant:`subtle`,onDelete:()=>{h(!0),p(`Subtle Tag`)},children:t(`docs_stories_display:story.tag_deletable`)})]}),m&&T.jsxs(`p`,{style:{fontSize:`14px`,color:`var(--wim-color-text-secondary)`},children:[`Last action: `,m,` delete requested.`]}),T.jsx(g,{open:r,onOpenChange:h,children:T.jsxs(v,{children:[T.jsxs(o,{children:[T.jsx(s,{children:t(`docs_stories_display:story.dialog_confirm_title`)}),T.jsx(i,{children:t(`docs_stories_display:story.dialog_confirm_desc`)})]}),T.jsxs(a,{style:{flexDirection:`row`,justifyContent:`flex-end`,gap:`8px`},children:[T.jsx(b,{asChild:!0,children:T.jsx(f,{variant:`outline`,children:t(`docs_stories_display:story.dialog_cancel`)})}),T.jsx(f,{variant:`solid`,intent:`danger`,onClick:()=>h(!1),children:t(`docs_stories_display:story.dialog_confirm`)})]})]})})]})}},P=[`Default`,`Variants`,`Colors`,`SubtleIntents`,`Sizes`,`WithIcon`,`Deletable`],D.parameters={...D.parameters,docs:{...D.parameters?.docs,source:{originalSource:`{
  render: function Render(args) {
    const { t } = useTranslation(ALL_NAMESPACES);
    return <Tag {...args}>{t("docs_stories_display:story.tag_content")}</Tag>;
  },
  args: {
    intent: "primary",
    variant: "solid",
    size: "md",
  },
}`,...D.parameters?.docs?.source}}},O.parameters={...O.parameters,docs:{...O.parameters?.docs,source:{originalSource:`{
  render: function Render(args) {
    const { t } = useTranslation(ALL_NAMESPACES);
    return (
      <div style={{ display: "flex", gap: "10px" }}>
        <Tag {...args} variant="solid">
          {t("docs_stories_display:story.tag_solid")}
        </Tag>
        <Tag {...args} variant="outline">
          {t("docs_stories_display:story.tag_outline")}
        </Tag>
        <Tag {...args} variant="subtle">
          {t("docs_stories_display:story.tag_subtle")}
        </Tag>
      </div>
    );
  },
}`,...O.parameters?.docs?.source}}},k.parameters={...k.parameters,docs:{...k.parameters?.docs,source:{originalSource:`{
  render: function Render(args) {
    const { t } = useTranslation(ALL_NAMESPACES);
    return (
      <div style={{ display: "flex", flexWrap: "wrap", gap: "10px" }}>
        <Tag {...args} intent="primary">
          {t("docs_stories_display:story.tag_primary")}
        </Tag>
        <Tag {...args} intent="success">
          {t("docs_stories_display:story.tag_success")}
        </Tag>
        <Tag {...args} intent="warning">
          {t("docs_stories_display:story.tag_warning")}
        </Tag>
        <Tag {...args} intent="danger">
          {t("docs_stories_display:story.tag_error")}
        </Tag>
        <Tag {...args} intent="neutral">
          {t("docs_stories_display:story.tag_neutral")}
        </Tag>
        <Tag {...args} intent="info">
          {t("docs_stories_display:story.tag_info")}
        </Tag>
      </div>
    );
  },
}`,...k.parameters?.docs?.source}}},A.parameters={...A.parameters,docs:{...A.parameters?.docs,source:{originalSource:`{
  render: function Render(args) {
    const { t } = useTranslation(ALL_NAMESPACES);
    const intents = [
      ["primary", "story.tag_primary"],
      ["success", "story.tag_success"],
      ["warning", "story.tag_warning"],
      ["danger", "story.tag_error"],
      ["neutral", "story.tag_neutral"],
      ["info", "story.tag_info"],
    ] as const;
    return (
      <div style={{ display: "flex", flexWrap: "wrap", gap: "10px" }}>
        {intents.map(([intent, key]) => (
          <Tag {...args} key={intent} intent={intent} variant="subtle">
            {t(\`docs_stories_display:\${key}\`)}
          </Tag>
        ))}
      </div>
    );
  },
}`,...A.parameters?.docs?.source}}},j.parameters={...j.parameters,docs:{...j.parameters?.docs,source:{originalSource:`{
  render: function Render(args) {
    const { t } = useTranslation(ALL_NAMESPACES);
    return (
      <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
        <Tag {...args} size="sm">
          {t("docs_stories_display:story.tag_small")}
        </Tag>
        <Tag {...args} size="md">
          {t("docs_stories_display:story.tag_medium")}
        </Tag>
        <Tag {...args} size="lg">
          {t("docs_stories_display:story.tag_large")}
        </Tag>
      </div>
    );
  },
}`,...j.parameters?.docs?.source}}},M.parameters={...M.parameters,docs:{...M.parameters?.docs,source:{originalSource:`{
  render: function Render(args) {
    const { t } = useTranslation(ALL_NAMESPACES);
    return (
      <Tag {...args} icon={<Icon name="CircleIcon" size="sm" />}>
        {t("docs_stories_display:story.tag_with_icon")}
      </Tag>
    );
  },
}`,...M.parameters?.docs?.source}}},N.parameters={...N.parameters,docs:{...N.parameters?.docs,source:{originalSource:`{
  render: function Render(args) {
    const { t } = useTranslation(ALL_NAMESPACES);
    const [open, setOpen] = useState(false);
    const [lastAction, setLastAction] = useState("");

    return (
      <div style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
        <div style={{ display: "flex", gap: "10px" }}>
          <Tag {...args} onDelete={() => { setOpen(true); setLastAction("Solid Tag"); }}>
            {t("docs_stories_display:story.tag_deletable")}
          </Tag>
          <Tag {...args} variant="outline" onDelete={() => { setOpen(true); setLastAction("Outline Tag"); }}>
            {t("docs_stories_display:story.tag_deletable")}
          </Tag>
          <Tag {...args} variant="subtle" onDelete={() => { setOpen(true); setLastAction("Subtle Tag"); }}>
            {t("docs_stories_display:story.tag_deletable")}
          </Tag>
        </div>

        {lastAction && (
          <p style={{ fontSize: "14px", color: "var(--wim-color-text-secondary)" }}>
            Last action: {lastAction} delete requested.
          </p>
        )}

        <Dialog open={open} onOpenChange={setOpen}>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>{t("docs_stories_display:story.dialog_confirm_title")}</DialogTitle>
              <DialogDescription>
                {t("docs_stories_display:story.dialog_confirm_desc")}
              </DialogDescription>
            </DialogHeader>
            <DialogFooter style={{ flexDirection: "row", justifyContent: "flex-end", gap: "8px" }}>
              <DialogClose asChild>
                <Button variant="outline">{t("docs_stories_display:story.dialog_cancel")}</Button>
              </DialogClose>
              <Button variant="solid" intent="danger" onClick={() => setOpen(false)}>
                {t("docs_stories_display:story.dialog_confirm")}
              </Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </div>
    );
  },
}`,...N.parameters?.docs?.source}}}})))()}export{C as a,F as c,j as i,D as n,O as o,N as r,M as s,k as t};