"use client";
import{n,r}from"./rolldown-runtime-Dxh6kD9_.js";import{An as e,Bn as l,Ir as i,Un as a,Vn as o,zn as s}from"./iframe-D8bTw1uu.js";import{n as c,t}from"./IconButton-Bq_W5p-k.js";var u=r({Close:()=>m,Default:()=>p,Sizes:()=>g,Variants:()=>h,__namedExportsOrder:()=>_,default:()=>f}),d,f,p,m,h,g,_;function v(){return(v=n((()=>{i(),o(),l(),c(),d=e(),f={title:`Components/Buttons/IconButton`,component:t,tags:[],argTypes:{disabled:{control:`boolean`},variant:{control:`select`,options:[`solid`,`outline`,`ghost`]}}},p={render:function(n){let{t:r}=a(s);return d.jsx(t,{...n,iconName:`SearchIcon`,"aria-label":r(`story.iconbutton_search`)})}},m={render:function(n){let{t:r}=a(s);return d.jsx(t,{...n,iconName:`CloseIcon`,"aria-label":r(`story.iconbutton_close`)})},args:{variant:`ghost`}},h={render:function(n){let{t:r}=a(s);return d.jsx(`div`,{style:{display:`flex`,gap:`var(--wim-spacing-md)`,alignItems:`center`},children:[`solid`,`outline`,`ghost`].map(e=>d.jsx(t,{...n,variant:e,iconName:`SearchIcon`,"aria-label":r(`story.iconbutton_search`)},e))})}},g={render:function(n){let{t:r}=a(s);return d.jsx(`div`,{style:{display:`flex`,gap:`var(--wim-spacing-md)`,alignItems:`center`},children:[`sm`,`md`,`lg`].map(e=>d.jsx(t,{...n,size:e,iconName:`SearchIcon`,"aria-label":r(`story.iconbutton_search`)},e))})}},_=[`Default`,`Close`,`Variants`,`Sizes`],p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
  render: function Render(args) {
    const { t } = useTranslation(ALL_NAMESPACES);
    return <IconButton {...args} iconName="SearchIcon" aria-label={t("story.iconbutton_search")} />;
  },
}`,...p.parameters?.docs?.source}}},m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
  render: function Render(args) {
    const { t } = useTranslation(ALL_NAMESPACES);
    return (
      <IconButton
        {...args}
        iconName="CloseIcon"
        aria-label={t("story.iconbutton_close")}
      />
    );
  },
  args: {
    variant: "ghost",
  },
}`,...m.parameters?.docs?.source}}},h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{
  render: function Render(args) {
    const { t } = useTranslation(ALL_NAMESPACES);
    return (
      <div style={{ display: "flex", gap: "var(--wim-spacing-md)", alignItems: "center" }}>
        {(["solid", "outline", "ghost"] as const).map((variant) => (
          <IconButton key={variant} {...args} variant={variant} iconName="SearchIcon" aria-label={t("story.iconbutton_search")} />
        ))}
      </div>
    );
  },
}`,...h.parameters?.docs?.source}}},g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{
  render: function Render(args) {
    const { t } = useTranslation(ALL_NAMESPACES);
    return (
      <div style={{ display: "flex", gap: "var(--wim-spacing-md)", alignItems: "center" }}>
        {(["sm", "md", "lg"] as const).map((size) => (
          <IconButton key={size} {...args} size={size} iconName="SearchIcon" aria-label={t("story.iconbutton_search")} />
        ))}
      </div>
    );
  },
}`,...g.parameters?.docs?.source}}}})))()}export{v as a,h as i,u as n,g as r,p as t};