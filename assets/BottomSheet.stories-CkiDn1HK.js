"use client";
import{n,r}from"./rolldown-runtime-Dxh6kD9_.js";import{An as e,Bn as p,Ir as f,Un as y,Vn as h,zn as _}from"./iframe-D8bTw1uu.js";import{n as d,t}from"./Button-DQ0ARmtm.js";import{a,c,i,l,n as m,o,r as g,s,t as v,u}from"./BottomSheet-Bj2F7zzg.js";var b=r({Default:()=>C,Open:()=>T,SingleAction:()=>w,__namedExportsOrder:()=>E,default:()=>S}),x,S,C,w,T,E;function D(){return(D=n((()=>{f(),h(),p(),u(),d(),x=e(),S={title:`Components/Overlays/BottomSheet`,component:g,parameters:{layout:`centered`},argTypes:{open:{control:`boolean`,description:`Controlled open state of the bottom sheet.`},defaultOpen:{control:`boolean`,description:`Default open state when uncontrolled.`},onOpenChange:{action:`onOpenChange`,description:`Event handler called when the open state changes.`}}},C={render:n=>{let{t:r}=y(_);return x.jsxs(g,{...n,children:[x.jsx(l,{asChild:!0,children:x.jsx(t,{variant:`solid`,children:r(`story.bottomsheet_open`)})}),x.jsxs(i,{children:[x.jsxs(s,{children:[x.jsx(c,{children:r(`story.bottomsheet_title`)}),x.jsx(a,{children:r(`story.bottomsheet_desc`)})]}),x.jsx(v,{children:x.jsxs(`div`,{className:`space-y-4`,style:{display:`flex`,flexDirection:`column`,gap:`1rem`},children:[x.jsx(`p`,{children:r(`story.bottomsheet_body`)}),x.jsx(`div`,{style:{padding:`1rem`,backgroundColor:`var(--wim-color-surface-variant)`,borderRadius:`0.5rem`},children:x.jsx(`p`,{style:{fontSize:`0.875rem`},children:r(`story.bottomsheet_hint`)})}),Array.from({length:10}).map((n,e)=>x.jsxs(`p`,{children:[r(`story.bottomsheet_scroll_item`),` `,e+1]},e))]})}),x.jsxs(o,{children:[x.jsx(m,{asChild:!0,children:x.jsx(t,{variant:`outline`,children:r(`story.bottomsheet_cancel`)})}),x.jsx(t,{variant:`solid`,children:r(`story.bottomsheet_action`)})]})]})]})}},w={render:n=>{let{t:r}=y(_);return x.jsxs(g,{...n,children:[x.jsx(l,{asChild:!0,children:x.jsx(t,{variant:`outline`,children:r(`story.bottomsheet_quick_actions`)})}),x.jsxs(i,{children:[x.jsx(s,{children:x.jsx(c,{children:r(`story.bottomsheet_select_option`)})}),x.jsx(v,{children:x.jsxs(`div`,{style:{display:`flex`,flexDirection:`column`,gap:`0.5rem`},children:[x.jsx(`button`,{style:{width:`100%`,textAlign:`left`,padding:`0.75rem`,border:`none`,background:`none`,cursor:`pointer`,borderRadius:`0.375rem`},children:x.jsx(`span`,{children:r(`story.bottomsheet_share`)})}),x.jsx(`button`,{style:{width:`100%`,textAlign:`left`,padding:`0.75rem`,border:`none`,background:`none`,cursor:`pointer`,borderRadius:`0.375rem`},children:x.jsx(`span`,{children:r(`story.bottomsheet_favorite`)})}),x.jsx(`button`,{style:{width:`100%`,textAlign:`left`,padding:`0.75rem`,border:`none`,background:`none`,cursor:`pointer`,borderRadius:`0.375rem`,color:`var(--wim-color-danger)`},children:x.jsx(`span`,{children:r(`story.bottomsheet_delete`)})})]})})]})]})}},T={...C,tags:[`!autodocs`],parameters:{docs:{disable:!0}},args:{defaultOpen:!0}},E=[`Default`,`SingleAction`,`Open`],C.parameters={...C.parameters,docs:{...C.parameters?.docs,source:{originalSource:`{
  render: (args) => {
    const { t } = useTranslation(ALL_NAMESPACES);
    return (
      <BottomSheet {...args}>
        <BottomSheetTrigger asChild>
          <Button variant="solid">{t("story.bottomsheet_open")}</Button>
        </BottomSheetTrigger>
        <BottomSheetContent>
          <BottomSheetHeader>
            <BottomSheetTitle>{t("story.bottomsheet_title")}</BottomSheetTitle>
            <BottomSheetDescription>
              {t("story.bottomsheet_desc")}
            </BottomSheetDescription>
          </BottomSheetHeader>
          <BottomSheetBody>
            <div
              className="space-y-4"
              style={{ display: "flex", flexDirection: "column", gap: "1rem" }}
            >
              <p>{t("story.bottomsheet_body")}</p>
              <div
                style={{
                  padding: "1rem",
                  backgroundColor: "var(--wim-color-surface-variant)",
                  borderRadius: "0.5rem",
                }}
              >
                <p style={{ fontSize: "0.875rem" }}>
                  {t("story.bottomsheet_hint")}
                </p>
              </div>
              {Array.from({ length: 10 }).map((_, i) => (
                <p key={i}>
                  {t("story.bottomsheet_scroll_item")} {i + 1}
                </p>
              ))}
            </div>
          </BottomSheetBody>
          <BottomSheetFooter>
            <BottomSheetClose asChild>
              <Button variant="outline">{t("story.bottomsheet_cancel")}</Button>
            </BottomSheetClose>
            <Button variant="solid">{t("story.bottomsheet_action")}</Button>
          </BottomSheetFooter>
        </BottomSheetContent>
      </BottomSheet>
    );
  },
}`,...C.parameters?.docs?.source}}},w.parameters={...w.parameters,docs:{...w.parameters?.docs,source:{originalSource:`{
  render: (args) => {
    const { t } = useTranslation(ALL_NAMESPACES);
    return (
      <BottomSheet {...args}>
        <BottomSheetTrigger asChild>
          <Button variant="outline">{t("story.bottomsheet_quick_actions")}</Button>
        </BottomSheetTrigger>
        <BottomSheetContent>
          <BottomSheetHeader>
            <BottomSheetTitle>{t("story.bottomsheet_select_option")}</BottomSheetTitle>
          </BottomSheetHeader>
          <BottomSheetBody>
            <div
              style={{ display: "flex", flexDirection: "column", gap: "0.5rem" }}
            >
              <button
                style={{
                  width: "100%",
                  textAlign: "left",
                  padding: "0.75rem",
                  border: "none",
                  background: "none",
                  cursor: "pointer",
                  borderRadius: "0.375rem",
                }}
              >
                <span>{t("story.bottomsheet_share")}</span>
              </button>
              <button
                style={{
                  width: "100%",
                  textAlign: "left",
                  padding: "0.75rem",
                  border: "none",
                  background: "none",
                  cursor: "pointer",
                  borderRadius: "0.375rem",
                }}
              >
                <span>{t("story.bottomsheet_favorite")}</span>
              </button>
              <button
                style={{
                  width: "100%",
                  textAlign: "left",
                  padding: "0.75rem",
                  border: "none",
                  background: "none",
                  cursor: "pointer",
                  borderRadius: "0.375rem",
                  color: "var(--wim-color-danger)",
                }}
              >
                <span>{t("story.bottomsheet_delete")}</span>
              </button>
            </div>
          </BottomSheetBody>
        </BottomSheetContent>
      </BottomSheet>
    );
  },
}`,...w.parameters?.docs?.source}}},T.parameters={...T.parameters,docs:{...T.parameters?.docs,source:{originalSource:`{
  ...Default,
  // docs ページは <Stories /> で全ストーリーを並べる。載せると、ページを開いた瞬間に開いてしまう。
  // MDX の docs ページでは \`!autodocs\` の印は効かない（自動生成の docs ページ用）ので、docs.disable で外す
  tags: ["!autodocs"],
  parameters: { docs: { disable: true } },
  args: {
    defaultOpen: true,
  },
}`,...T.parameters?.docs?.source}}}})))()}export{D as n,b as t};