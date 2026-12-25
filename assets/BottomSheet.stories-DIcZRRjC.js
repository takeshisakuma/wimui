"use client";
import{n as e,r as t}from"./rolldown-runtime-Dxh6kD9_.js";import{Ln as n,On as r,Pr as i,Rn as a,Vn as o,zn as s}from"./iframe-CvmJBRe3.js";import{n as c,t as l}from"./Button-D-xQ7ihI.js";import{a as u,c as d,i as f,l as p,n as m,o as h,r as g,s as _,t as v,u as y}from"./BottomSheet-CDt8T7mZ.js";var b=t({Default:()=>C,Open:()=>T,SingleAction:()=>w,__namedExportsOrder:()=>E,default:()=>S}),x,S,C,w,T,E;function D(){return(D=e((()=>{i(),s(),a(),y(),c(),x=r(),S={title:`Components/Overlays/BottomSheet`,component:g,parameters:{layout:`centered`},argTypes:{open:{control:`boolean`,description:`Controlled open state of the bottom sheet.`},defaultOpen:{control:`boolean`,description:`Default open state when uncontrolled.`},onOpenChange:{action:`onOpenChange`,description:`Event handler called when the open state changes.`}}},C={render:e=>{let{t}=o(n);return x.jsxs(g,{...e,children:[x.jsx(p,{asChild:!0,children:x.jsx(l,{variant:`solid`,children:t(`story.bottomsheet_open`)})}),x.jsxs(f,{children:[x.jsxs(_,{children:[x.jsx(d,{children:t(`story.bottomsheet_title`)}),x.jsx(u,{children:t(`story.bottomsheet_desc`)})]}),x.jsx(v,{children:x.jsxs(`div`,{className:`space-y-4`,style:{display:`flex`,flexDirection:`column`,gap:`1rem`},children:[x.jsx(`p`,{children:t(`story.bottomsheet_body`)}),x.jsx(`div`,{style:{padding:`1rem`,backgroundColor:`var(--wim-color-surface-variant)`,borderRadius:`0.5rem`},children:x.jsx(`p`,{style:{fontSize:`0.875rem`},children:t(`story.bottomsheet_hint`)})}),Array.from({length:10}).map((e,n)=>x.jsxs(`p`,{children:[t(`story.bottomsheet_scroll_item`),` `,n+1]},n))]})}),x.jsxs(h,{children:[x.jsx(m,{asChild:!0,children:x.jsx(l,{variant:`outline`,children:t(`story.bottomsheet_cancel`)})}),x.jsx(l,{variant:`solid`,children:t(`story.bottomsheet_action`)})]})]})]})}},w={render:e=>{let{t}=o(n);return x.jsxs(g,{...e,children:[x.jsx(p,{asChild:!0,children:x.jsx(l,{variant:`outline`,children:t(`story.bottomsheet_quick_actions`)})}),x.jsxs(f,{children:[x.jsx(_,{children:x.jsx(d,{children:t(`story.bottomsheet_select_option`)})}),x.jsx(v,{children:x.jsxs(`div`,{style:{display:`flex`,flexDirection:`column`,gap:`0.5rem`},children:[x.jsx(`button`,{style:{width:`100%`,textAlign:`left`,padding:`0.75rem`,border:`none`,background:`none`,cursor:`pointer`,borderRadius:`0.375rem`},children:x.jsx(`span`,{children:t(`story.bottomsheet_share`)})}),x.jsx(`button`,{style:{width:`100%`,textAlign:`left`,padding:`0.75rem`,border:`none`,background:`none`,cursor:`pointer`,borderRadius:`0.375rem`},children:x.jsx(`span`,{children:t(`story.bottomsheet_favorite`)})}),x.jsx(`button`,{style:{width:`100%`,textAlign:`left`,padding:`0.75rem`,border:`none`,background:`none`,cursor:`pointer`,borderRadius:`0.375rem`,color:`var(--wim-color-danger)`},children:x.jsx(`span`,{children:t(`story.bottomsheet_delete`)})})]})})]})]})}},T={...C,tags:[`!autodocs`],parameters:{docs:{disable:!0}},args:{defaultOpen:!0}},E=[`Default`,`SingleAction`,`Open`],C.parameters={...C.parameters,docs:{...C.parameters?.docs,source:{originalSource:`{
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