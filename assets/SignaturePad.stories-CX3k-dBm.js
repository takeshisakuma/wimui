"use client";
import{n,r}from"./rolldown-runtime-Dxh6kD9_.js";import{An as e,Bn as l,Ir as i,Un as a,Vn as o,zn as s}from"./iframe-D8bTw1uu.js";import{n as c,t}from"./Label-DWx_wDdq.js";import{n as u,t as d}from"./SignaturePad-BQwBt0we.js";var f=r({CustomColors:()=>g,Default:()=>h,Disabled:()=>_,InWideField:()=>y,Large:()=>v,__namedExportsOrder:()=>b,default:()=>m}),p,m,h,g,_,v,y,b;function x(){return(x=n((()=>{i(),u(),o(),l(),c(),p=e(),m={title:`Components/Advanced Inputs/SignaturePad`,component:d,parameters:{layout:`centered`}},h={render:function(n){let{t:r}=a(s);return p.jsx(t,{label:r(`story.signaturepad_default`),children:p.jsx(d,{...n})})},args:{width:400,height:200}},g={render:function(n){let{t:r}=a(s);return p.jsx(t,{label:r(`story.signaturepad_colors`),children:p.jsx(d,{...n})})},args:{penColor:`#ff4d4f`,penWidth:4,width:400,height:200}},_={render:function(n){let{t:r}=a(s);return p.jsx(t,{label:r(`story.signaturepad_disabled`),children:p.jsx(d,{...n,disabled:!0})})},args:{width:400,height:200}},v={render:function(n){let{t:r}=a(s);return p.jsx(t,{label:r(`story.signaturepad_large`),children:p.jsx(d,{...n})})},args:{width:600,height:300}},y={parameters:{layout:`fullscreen`},render:function(n){let{t:r}=a(s);return p.jsx(`div`,{style:{padding:`var(--wim-spacing-lg)`,width:`100%`},children:p.jsx(d,{...n,label:r(`story.signaturepad_wide_field`)})})},args:{width:400,height:200}},b=[`Default`,`CustomColors`,`Disabled`,`Large`,`InWideField`],h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{
  render: function Render(args) {
    const { t } = useTranslation(ALL_NAMESPACES);
    return (
      <Label label={t("story.signaturepad_default")}>
        <SignaturePad {...args} />
      </Label>
    );
  },
  args: {
    width: 400,
    height: 200,
  },
}`,...h.parameters?.docs?.source}}},g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{
  render: function Render(args) {
    const { t } = useTranslation(ALL_NAMESPACES);
    return (
      <Label label={t("story.signaturepad_colors")}>
        <SignaturePad {...args} />
      </Label>
    );
  },
  args: {
    penColor: "#ff4d4f",
    penWidth: 4,
    width: 400,
    height: 200,
  },
}`,...g.parameters?.docs?.source}}},_.parameters={..._.parameters,docs:{..._.parameters?.docs,source:{originalSource:`{
  render: function Render(args) {
    const { t } = useTranslation(ALL_NAMESPACES);
    return (
      <Label label={t("story.signaturepad_disabled")}>
        <SignaturePad {...args} disabled={true} />
      </Label>
    );
  },
  args: {
    width: 400,
    height: 200,
  },
}`,..._.parameters?.docs?.source}}},v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{originalSource:`{
  render: function Render(args) {
    const { t } = useTranslation(ALL_NAMESPACES);
    return (
      <Label label={t("story.signaturepad_large")}>
        <SignaturePad {...args} />
      </Label>
    );
  },
  args: {
    width: 600,
    height: 300,
  },
}`,...v.parameters?.docs?.source}}},y.parameters={...y.parameters,docs:{...y.parameters?.docs,source:{originalSource:`{
  parameters: { layout: "fullscreen" },
  render: function Render(args) {
    const { t } = useTranslation(ALL_NAMESPACES);
    return (
      <div style={{ padding: "var(--wim-spacing-lg)", width: "100%" }}>
        <SignaturePad {...args} label={t("story.signaturepad_wide_field")} />
      </div>
    );
  },
  args: {
    width: 400,
    height: 200,
  },
}`,...y.parameters?.docs?.source},description:{story:'T125: `SignaturePad` の根は `FieldTemplate` の `.content`（flex 縦並び・\n`align-items: stretch`）の子なので、**親いっぱいに引き伸ばされる**。\n`.root { display: inline-flex }`（＝内容幅に縮む意図）は flex アイテムでは\n`flex` へ blockify されて黙って捨てられるため効かない。\n\n他のストーリーは `layout: "centered"` で枠が 432px しかなく、canvas とほぼ\n同じ幅なので**この欠陥が永久に出ない**。広い親に置いて初めて、`Clear` が\ncanvas の右端から離れて座るのが見える。',...y.parameters?.docs?.description}}}})))()}export{f as a,v as i,h as n,x as o,_ as r,g as t};