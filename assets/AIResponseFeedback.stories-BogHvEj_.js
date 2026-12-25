"use client";
import{a as e,n as t,r as n}from"./rolldown-runtime-Dxh6kD9_.js";import{Ln as r,On as i,Pr as a,Rn as o,Vn as s,zn as c}from"./iframe-CvmJBRe3.js";import{n as l,t as u}from"./AIResponseFeedback-BU6LOLl_.js";var d=n({Default:()=>h,Disabled:()=>v,InContext:()=>y,PreselectedPositive:()=>_,WithRegenerate:()=>g,__namedExportsOrder:()=>b,default:()=>m}),f,p,m,h,g,_,v,y,b;function x(){return(x=t((()=>{f=e(a(),1),c(),o(),l(),p=i(),m={title:`Components/AI/AIResponseFeedback`,component:u,parameters:{layout:`centered`},argTypes:{feedback:{control:`select`,options:[void 0,`positive`,`negative`,null]},disabled:{control:`boolean`},showRegenerate:{control:`boolean`}}},h={args:{showRegenerate:!1}},g={args:{showRegenerate:!0}},_={args:{defaultFeedback:`positive`,showRegenerate:!0}},v={args:{disabled:!0,showRegenerate:!0}},y={render:()=>{let{t:e}=s(r),[t,n]=f.useState(null);return p.jsxs(`div`,{style:{display:`flex`,flexDirection:`column`,gap:`var(--wim-spacing-sm)`,maxWidth:480},children:[p.jsx(`p`,{style:{margin:0,fontSize:`var(--wim-font-size-sm)`,color:`var(--wim-color-text-primary)`},children:e(`story.aifeedback_sample_response`)}),p.jsxs(`div`,{style:{display:`flex`,alignItems:`center`,gap:`var(--wim-spacing-sm)`},children:[p.jsx(u,{feedback:t,onFeedback:n,showRegenerate:!0,onRegenerate:()=>alert(`Regenerate triggered`)}),t&&p.jsx(`span`,{style:{fontSize:`var(--wim-font-size-xs)`,color:`var(--wim-color-text-secondary)`},children:e(t===`positive`?`story.aifeedback_thanks_positive`:`story.aifeedback_thanks_negative`)})]})]})}},b=[`Default`,`WithRegenerate`,`PreselectedPositive`,`Disabled`,`InContext`],h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{
  args: { showRegenerate: false },
}`,...h.parameters?.docs?.source}}},g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{
  args: { showRegenerate: true },
}`,...g.parameters?.docs?.source}}},_.parameters={..._.parameters,docs:{..._.parameters?.docs,source:{originalSource:`{
  args: { defaultFeedback: "positive", showRegenerate: true },
}`,..._.parameters?.docs?.source}}},v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{originalSource:`{
  args: { disabled: true, showRegenerate: true },
}`,...v.parameters?.docs?.source}}},y.parameters={...y.parameters,docs:{...y.parameters?.docs,source:{originalSource:`{
  render: () => {
    const { t } = useTranslation(ALL_NAMESPACES);
    const [feedback, setFeedback] = React.useState<"positive" | "negative" | null>(null);
    return (
      <div style={{ display: "flex", flexDirection: "column", gap: "var(--wim-spacing-sm)", maxWidth: 480 }}>
        <p style={{ margin: 0, fontSize: "var(--wim-font-size-sm)", color: "var(--wim-color-text-primary)" }}>
          {t("story.aifeedback_sample_response")}
        </p>
        <div style={{ display: "flex", alignItems: "center", gap: "var(--wim-spacing-sm)" }}>
          <AIResponseFeedback
            feedback={feedback}
            onFeedback={setFeedback}
            showRegenerate
            onRegenerate={() => alert("Regenerate triggered")}
          />
          {feedback && (
            <span style={{ fontSize: "var(--wim-font-size-xs)", color: "var(--wim-color-text-secondary)" }}>
              {feedback === "positive" ? t("story.aifeedback_thanks_positive") : t("story.aifeedback_thanks_negative")}
            </span>
          )}
        </div>
      </div>
    );
  },
}`,...y.parameters?.docs?.source}}}})))()}export{_ as a,y as i,h as n,g as o,v as r,x as s,d as t};