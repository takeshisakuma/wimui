"use client";
import{n,r}from"./rolldown-runtime-Dxh6kD9_.js";import{An as e,Bn as l,Ir as i,Un as a,Vn as o,zn as s}from"./iframe-D8bTw1uu.js";import{n as c,t}from"./Label-DWx_wDdq.js";import{n as u,t as d}from"./CounterTextarea-BekrDtGC.js";var f=r({Danger:()=>_,Default:()=>h,Variants:()=>g,__namedExportsOrder:()=>v,default:()=>m}),p,m,h,g,_,v;function y(){return(y=n((()=>{i(),o(),l(),u(),c(),p=e(),m={title:`Components/Basic Inputs/CounterTextarea`,component:d,parameters:{layout:`padded`}},h={render:function(n){let{t:r}=a(s);return p.jsx(`div`,{style:{width:`100%`,maxWidth:800,margin:`0 auto`},children:p.jsx(t,{label:r(`story.counter_textarea_label`),children:p.jsx(d,{...n,placeholder:r(`story.counter_textarea_placeholder`),maxLength:100})})})}},g={render:function(n){let{t:r}=a(s);return p.jsx(`div`,{style:{display:`flex`,flexDirection:`column`,gap:`var(--wim-spacing-lg)`,width:`100%`,maxWidth:800,margin:`0 auto`},children:[`outline`,`ghost`].map(e=>p.jsx(t,{label:r(`story.counter_textarea_label`),children:p.jsx(d,{...n,variant:e,placeholder:r(`story.counter_textarea_placeholder`),maxLength:100})},e))})}},_={render:function(n){let{t:r}=a(s);return p.jsx(`div`,{style:{width:`100%`,maxWidth:800,margin:`0 auto`},children:p.jsx(d,{...n,label:r(`story.counter_textarea_label`),error:r(`story.textarea_error_10chars`),defaultValue:r(`story.counter_textarea_placeholder`),maxLength:10})})}},v=[`Default`,`Variants`,`Danger`],h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{
  render: function Render(args) {
    const { t } = useTranslation(ALL_NAMESPACES);
    return (
      <div style={{ width: "100%", maxWidth: 800, margin: "0 auto" }}>
        <Label label={t("story.counter_textarea_label")}>
          <CounterTextarea
            {...args}
            placeholder={t("story.counter_textarea_placeholder")}
            maxLength={100}
          />
        </Label>
      </div>
    );
  },
}`,...h.parameters?.docs?.source}}},g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{
  render: function Render(args) {
    const { t } = useTranslation(ALL_NAMESPACES);
    return (
      <div style={{ display: "flex", flexDirection: "column", gap: "var(--wim-spacing-lg)", width: "100%", maxWidth: 800, margin: "0 auto" }}>
        {(["outline", "ghost"] as const).map((variant) => (
          <Label key={variant} label={t("story.counter_textarea_label")}>
            <CounterTextarea {...args} variant={variant} placeholder={t("story.counter_textarea_placeholder")} maxLength={100} />
          </Label>
        ))}
      </div>
    );
  },
}`,...g.parameters?.docs?.source}}},_.parameters={..._.parameters,docs:{..._.parameters?.docs,source:{originalSource:`{
  render: function Render(args) {
    const { t } = useTranslation(ALL_NAMESPACES);
    return (
      <div style={{ width: "100%", maxWidth: 800, margin: "0 auto" }}>
        <CounterTextarea
          {...args}
          label={t("story.counter_textarea_label")}
          error={t("story.textarea_error_10chars")}
          defaultValue={t("story.counter_textarea_placeholder")}
          maxLength={10}
        />
      </div>
    );
  },
}`,..._.parameters?.docs?.source}}}})))()}export{y as i,_ as n,g as r,f as t};