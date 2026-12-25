"use client";
import{a as e,n as t,r as n}from"./rolldown-runtime-Dxh6kD9_.js";import{Ln as r,On as i,Pr as a,Rn as o,Vn as s,zn as c}from"./iframe-CvmJBRe3.js";import{n as l,t as u}from"./Icon-B54jEslf.js";import{n as d,t as f}from"./Button-D-xQ7ihI.js";import{n as p,t as m}from"./Chip-CqY_oO35.js";import{a as h,i as g,l as _,n as v,o as y,r as b,s as x,t as S}from"./Dialog-CWudtUq1.js";import{n as C,t as w}from"./Avatar-mnHkyenH.js";var T=n({Clickable:()=>A,ClickableAndDeletable:()=>M,Default:()=>k,Deletable:()=>j,Selected:()=>F,Sizes:()=>L,Variants:()=>I,WithAvatar:()=>N,WithIcon:()=>P,__namedExportsOrder:()=>R,default:()=>O}),E,D,O,k,A,j,M,N,P,F,I,L,R;function z(){return(z=t((()=>{E=e(a(),1),c(),o(),C(),p(),l(),_(),d(),D=i(),O={parameters:{docs:{description:{component:`Selection Controls/Chip Component`}}},title:`Components/Selection Controls/Chip`,component:m,tags:[],argTypes:{disabled:{control:`boolean`},intent:{control:`select`,options:[`primary`,`secondary`,`success`,`warning`,`danger`,`info`,`neutral`]},variant:{control:`select`,options:[`solid`,`outline`]},size:{control:`radio`,options:[`sm`,`md`,`lg`]},onClick:{control:!1},onDelete:{control:!1}}},k={render:function(e){let{t}=s(r);return D.jsx(m,{...e,children:t(`docs_stories_display:story.chip_default`)})}},A={render:function(e){let{t}=s(r);return D.jsx(m,{...e,onClick:e=>console.log(`Chip clicked`,e),children:t(`docs_stories_display:story.chip_clickable`)})}},j={render:function(e){let{t}=s(r),[n,i]=E.useState(!1);return D.jsxs(D.Fragment,{children:[D.jsx(m,{...e,onDelete:()=>i(!0),children:t(`docs_stories_display:story.chip_deletable`)}),D.jsx(v,{open:n,onOpenChange:i,children:D.jsxs(b,{children:[D.jsxs(y,{children:[D.jsx(x,{children:t(`docs_stories_display:story.dialog_confirm_title`)}),D.jsx(g,{children:t(`docs_stories_display:story.dialog_confirm_desc`)})]}),D.jsxs(h,{style:{flexDirection:`row`,justifyContent:`flex-end`,gap:`8px`},children:[D.jsx(S,{asChild:!0,children:D.jsx(f,{variant:`outline`,children:t(`docs_stories_display:story.dialog_cancel`)})}),D.jsx(f,{variant:`solid`,intent:`danger`,onClick:()=>i(!1),children:t(`docs_stories_display:story.dialog_confirm`)})]})]})})]})}},M={render:function(e){let{t}=s(r);return D.jsx(`div`,{style:{display:`flex`,gap:`var(--wim-spacing-md)`,alignItems:`center`},children:[`sm`,`md`,`lg`].map(n=>D.jsx(m,{...e,size:n,onClick:()=>{},onDelete:()=>{},children:t(`docs_stories_display:story.chip_clickable`)},n))})}},N={render:function(e){let{t}=s(r);return D.jsx(m,{...e,avatar:D.jsx(w,{initials:`HI`,size:`sm`}),children:t(`story.chip_sample_name`)})}},P={render:function(e){let{t}=s(r);return D.jsx(m,{...e,icon:D.jsx(u,{name:`CircleIcon`,size:`sm`}),children:t(`docs_stories_inputs:story.select_opt4`)})}},F={render:function(e){let{t}=s(r);return D.jsx(m,{...e,selected:!0,onClick:()=>{},children:t(`docs_stories_display:story.chip_selected`)})}},I={render:function(e){let{t}=s(r);return D.jsxs(`div`,{style:{display:`flex`,gap:`10px`},children:[D.jsx(m,{...e,variant:`solid`,onClick:()=>{},children:t(`docs_stories_display:story.chip_solid`)}),D.jsx(m,{...e,variant:`outline`,onClick:()=>{},children:t(`docs_stories_display:story.chip_outline`)}),D.jsx(m,{...e,variant:`subtle`,onClick:()=>{},children:t(`docs_stories_display:story.chip_subtle`)}),D.jsx(m,{...e,variant:`outline`,selected:!0,onClick:()=>{},children:t(`docs_stories_display:story.chip_selected_label`)})]})}},L={render:function(e){let{t}=s(r);return D.jsx(`div`,{style:{display:`flex`,gap:`var(--wim-spacing-md)`,alignItems:`center`},children:[`sm`,`md`,`lg`].map(n=>D.jsx(m,{...e,size:n,children:t(`docs_stories_display:story.chip_default`)},n))})}},R=[`Default`,`Clickable`,`Deletable`,`ClickableAndDeletable`,`WithAvatar`,`WithIcon`,`Selected`,`Variants`,`Sizes`],k.parameters={...k.parameters,docs:{...k.parameters?.docs,source:{originalSource:`{
  render: function Render(args) {
    const { t } = useTranslation(ALL_NAMESPACES);
    return <Chip {...args}>{t("docs_stories_display:story.chip_default")}</Chip>;
  },
}`,...k.parameters?.docs?.source}}},A.parameters={...A.parameters,docs:{...A.parameters?.docs,source:{originalSource:`{
  render: function Render(args) {
    const { t } = useTranslation(ALL_NAMESPACES);
    return (
      <Chip
        {...args}
        onClick={(e: React.MouseEvent) => console.log("Chip clicked", e)}
      >
        {t("docs_stories_display:story.chip_clickable")}
      </Chip>
    );
  },
}`,...A.parameters?.docs?.source}}},j.parameters={...j.parameters,docs:{...j.parameters?.docs,source:{originalSource:`{
  render: function Render(args) {
    const { t } = useTranslation(ALL_NAMESPACES);
    const [open, setOpen] = useState(false);

    return (
      <>
        <Chip
          {...args}
          onDelete={() => setOpen(true)}
        >
          {t("docs_stories_display:story.chip_deletable")}
        </Chip>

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
      </>
    );
  },
}`,...j.parameters?.docs?.source}}},M.parameters={...M.parameters,docs:{...M.parameters?.docs,source:{originalSource:`{
  render: function Render(args) {
    const { t } = useTranslation(ALL_NAMESPACES);
    return (
      <div style={{ display: "flex", gap: "var(--wim-spacing-md)", alignItems: "center" }}>
        {(["sm", "md", "lg"] as const).map((size) => (
          <Chip key={size} {...args} size={size} onClick={() => {}} onDelete={() => {}}>
            {t("docs_stories_display:story.chip_clickable")}
          </Chip>
        ))}
      </div>
    );
  },
}`,...M.parameters?.docs?.source}}},N.parameters={...N.parameters,docs:{...N.parameters?.docs,source:{originalSource:`{
  render: function Render(args) {
    const { t } = useTranslation(ALL_NAMESPACES);
    return <Chip {...args} avatar={<Avatar initials="HI" size="sm" />}>{t("story.chip_sample_name")}</Chip>;
  },
}`,...N.parameters?.docs?.source}}},P.parameters={...P.parameters,docs:{...P.parameters?.docs,source:{originalSource:`{
  render: function Render(args) {
    const { t } = useTranslation(ALL_NAMESPACES);
    return (
      <Chip
        {...args}
        icon={<Icon name="CircleIcon" size="sm" />}
      >
        {t("docs_stories_inputs:story.select_opt4")}
      </Chip>
    );
  },
}`,...P.parameters?.docs?.source}}},F.parameters={...F.parameters,docs:{...F.parameters?.docs,source:{originalSource:`{
  render: function Render(args) {
    const { t } = useTranslation(ALL_NAMESPACES);
    return <Chip {...args} selected={true} onClick={() => {}}>{t("docs_stories_display:story.chip_selected")}</Chip>;
  },
}`,...F.parameters?.docs?.source}}},I.parameters={...I.parameters,docs:{...I.parameters?.docs,source:{originalSource:`{
  render: function Render(args) {
    const { t } = useTranslation(ALL_NAMESPACES);
    return (
      <div style={{ display: "flex", gap: "10px" }}>
        <Chip {...args} variant="solid" onClick={() => {}}>{t("docs_stories_display:story.chip_solid")}</Chip>
        <Chip {...args} variant="outline" onClick={() => {}}>{t("docs_stories_display:story.chip_outline")}</Chip>
        {/* subtle は 3 つの variant のうちここだけ**どのストーリーにも出ていなかった**。
            Badge と Tag は写っているので、subtle を変えたとき Chip だけ VRT が
            何も言わない状態だった。 */}
        <Chip {...args} variant="subtle" onClick={() => {}}>{t("docs_stories_display:story.chip_subtle")}</Chip>
        <Chip
          {...args}
          variant="outline"
          selected
          onClick={() => {}}
        >
          {t("docs_stories_display:story.chip_selected_label")}
        </Chip>
      </div>
    );
  },
}`,...I.parameters?.docs?.source}}},L.parameters={...L.parameters,docs:{...L.parameters?.docs,source:{originalSource:`{
  render: function Render(args) {
    const { t } = useTranslation(ALL_NAMESPACES);
    return (
      <div style={{ display: "flex", gap: "var(--wim-spacing-md)", alignItems: "center" }}>
        {(["sm", "md", "lg"] as const).map((size) => (
          <Chip key={size} {...args} size={size}>{t("docs_stories_display:story.chip_default")}</Chip>
        ))}
      </div>
    );
  },
}`,...L.parameters?.docs?.source}}}})))()}export{j as a,I as c,k as i,N as l,A as n,F as o,M as r,L as s,T as t,z as u};