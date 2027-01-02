"use client";
import{a,n,r}from"./rolldown-runtime-Dxh6kD9_.js";import{An as u,Bn as i,Ir as e,Un as o,Vn as s,zn as c}from"./iframe-D8bTw1uu.js";import{n as l,t}from"./PromptInput-BPz5SsII.js";var d=r({Default:()=>g,Disabled:()=>y,Loading:()=>b,WithAttachment:()=>_,WithCharCount:()=>v,__namedExportsOrder:()=>x,default:()=>m}),f,p,m,h,g,_,v,y,b,x;function S(){return(S=n((()=>{f=a(e(),1),s(),i(),l(),p=u(),m={title:`Components/AI/PromptInput`,component:t,parameters:{layout:`padded`},argTypes:{disabled:{control:`boolean`},loading:{control:`boolean`},showAttach:{control:`boolean`},maxRows:{control:{type:`number`,min:2,max:20}},maxLength:{control:`number`},placeholder:{control:`text`}}},h=a=>{let{t:n}=o(c),[r,u]=f.useState([]),[i,e]=f.useState(null),s=f.useRef(null);return p.jsxs(`div`,{style:{width:`100%`,maxWidth:800,margin:`0 auto`,display:`flex`,flexDirection:`column`,gap:`var(--wim-spacing-md)`},children:[p.jsx(`input`,{type:`file`,ref:s,style:{display:`none`},onChange:a=>{let n=a.target.files?.[0];n&&e(n.name)}}),r.length>0&&p.jsxs(`div`,{style:{padding:`var(--wim-spacing-sm)`,background:`var(--wim-color-ghost-bg)`,borderRadius:`var(--wim-radius-md)`,fontSize:`var(--wim-font-size-sm)`,color:`var(--wim-color-text-secondary)`},children:[n(`story.promptinput_submitted`),r[r.length-1]]}),i&&p.jsxs(`div`,{style:{padding:`var(--wim-spacing-sm)`,background:`var(--wim-color-primary-subtle)`,border:`1px solid var(--wim-color-primary)`,borderRadius:`var(--wim-radius-md)`,fontSize:`var(--wim-font-size-sm)`,color:`var(--wim-color-text-accent)`,display:`flex`,justifyContent:`space-between`,alignItems:`center`},children:[p.jsxs(`span`,{children:[n(`story.promptinput_attached`),`: `,p.jsx(`strong`,{children:i})]}),p.jsx(`button`,{type:`button`,onClick:()=>e(null),style:{background:`transparent`,border:`none`,color:`inherit`,cursor:`pointer`,fontSize:`1.2em`,lineHeight:1},children:`×`})]}),p.jsx(t,{...a,onSubmit:a=>{u(n=>[...n,a]),e(null)},onAttach:()=>s.current?.click()})]})},g={render:function(a){let{t:n}=o(c);return p.jsx(h,{...a,placeholder:a.placeholder??n(`story.promptinput_placeholder`)})},args:{}},_={render:function(a){let{t:n}=o(c);return p.jsx(h,{...a,placeholder:a.placeholder??n(`story.promptinput_placeholder_attach`)})},args:{showAttach:!0}},v={render:function(a){let{t:n}=o(c);return p.jsx(h,{...a,placeholder:a.placeholder??n(`story.promptinput_placeholder_char`)})},args:{maxLength:500}},y={render:function(a){let{t:n}=o(c);return p.jsx(h,{...a,defaultValue:a.defaultValue??n(`story.promptinput_disabled_val`)})},args:{disabled:!0}},b={render:function(a){let{t:n}=o(c);return p.jsx(h,{...a,defaultValue:a.defaultValue??n(`story.promptinput_loading_val`)})},args:{loading:!0}},x=[`Default`,`WithAttachment`,`WithCharCount`,`Disabled`,`Loading`],g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{
  render: function Render(args) {
    const { t } = useTranslation(ALL_NAMESPACES);
    return <InteractiveDemo {...args} placeholder={args.placeholder ?? t("story.promptinput_placeholder")} />;
  },
  args: {},
}`,...g.parameters?.docs?.source}}},_.parameters={..._.parameters,docs:{..._.parameters?.docs,source:{originalSource:`{
  render: function Render(args) {
    const { t } = useTranslation(ALL_NAMESPACES);
    return <InteractiveDemo {...args} placeholder={args.placeholder ?? t("story.promptinput_placeholder_attach")} />;
  },
  args: {
    showAttach: true,
  },
}`,..._.parameters?.docs?.source}}},v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{originalSource:`{
  render: function Render(args) {
    const { t } = useTranslation(ALL_NAMESPACES);
    return <InteractiveDemo {...args} placeholder={args.placeholder ?? t("story.promptinput_placeholder_char")} />;
  },
  args: {
    maxLength: 500,
  },
}`,...v.parameters?.docs?.source}}},y.parameters={...y.parameters,docs:{...y.parameters?.docs,source:{originalSource:`{
  render: function Render(args) {
    const { t } = useTranslation(ALL_NAMESPACES);
    return <InteractiveDemo {...args} defaultValue={args.defaultValue ?? t("story.promptinput_disabled_val")} />;
  },
  args: {
    disabled: true,
  },
}`,...y.parameters?.docs?.source}}},b.parameters={...b.parameters,docs:{...b.parameters?.docs,source:{originalSource:`{
  render: function Render(args) {
    const { t } = useTranslation(ALL_NAMESPACES);
    return <InteractiveDemo {...args} defaultValue={args.defaultValue ?? t("story.promptinput_loading_val")} />;
  },
  args: {
    loading: true,
  },
}`,...b.parameters?.docs?.source}}}})))()}export{_ as a,d as i,y as n,v as o,b as r,S as s,g as t};