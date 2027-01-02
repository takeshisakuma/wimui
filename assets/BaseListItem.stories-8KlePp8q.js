"use client";
import{n,r}from"./rolldown-runtime-Dxh6kD9_.js";import{An as e,Bn as l,Ir as i,Un as a,Vn as o,zn as s}from"./iframe-D8bTw1uu.js";import{n as c,t}from"./Icon-DxgMlC1v.js";import{n as u,t as d}from"./BaseListItem-BWz_B9UO.js";import{n as f,t as p}from"./Chip-DPHOsOA3.js";var m=r({Default:()=>_,States:()=>x,WithBadge:()=>b,WithIcon:()=>v,WithRightSection:()=>y,__namedExportsOrder:()=>S,default:()=>g}),h,g,_,v,y,b,x,S;function C(){return(C=n((()=>{i(),u(),o(),l(),f(),c(),h=e(),g={title:`Components/Data Structures/BaseListItem`,component:d,parameters:{layout:`centered`}},_={render:function(n){let{t:r}=a(s);return h.jsx(d,{...n,children:n.children||r(`standard_list_item`)})},args:{style:{width:`240px`}}},v={render:function(n){let{t:r}=a(s);return h.jsx(d,{...n,icon:h.jsx(t,{name:`EditIcon`}),children:r(`home`)})},args:{..._.args}},y={render:function(n){let{t:r}=a(s);return h.jsx(d,{...n,icon:h.jsx(t,{name:`SettingsIcon`}),rightSection:h.jsx(t,{name:`ChevronRightIcon`,size:`sm`}),children:r(`a11y.settings`)})},args:{..._.args}},b={render:function(n){let{t:r}=a(s);return h.jsx(d,{...n,icon:h.jsx(t,{name:`BellIcon`}),rightSection:h.jsx(p,{size:`sm`,children:r(`new`)}),children:r(`notifications`)})},args:{..._.args}},x={render:function(n){let{t:r}=a(s);return h.jsxs(`div`,{style:{width:`240px`,display:`flex`,flexDirection:`column`,gap:`4px`},children:[h.jsx(d,{...n,children:r(`home`)}),h.jsx(d,{...n,active:!0,children:r(`profile`)}),h.jsx(d,{...n,disabled:!0,children:r(`a11y.settings`)}),h.jsx(d,{...n,danger:!0,icon:h.jsx(t,{name:`TrashIcon`}),children:r(`a11y.delete`)})]})}},S=[`Default`,`WithIcon`,`WithRightSection`,`WithBadge`,`States`],_.parameters={..._.parameters,docs:{..._.parameters?.docs,source:{originalSource:`{
  render: function Render(args) {
    const { t } = useTranslation(ALL_NAMESPACES);
    return <BaseListItem {...args}>{args.children || t("standard_list_item")}</BaseListItem>;
  },
  args: {
    style: { width: "240px" },
  },
}`,..._.parameters?.docs?.source}}},v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{originalSource:`{
  render: function Render(args) {
    const { t } = useTranslation(ALL_NAMESPACES);
    return <BaseListItem {...args} icon={<Icon name="EditIcon" />}>{t("home")}</BaseListItem>;
  },
  args: {
    ...Default.args,
  },
}`,...v.parameters?.docs?.source}}},y.parameters={...y.parameters,docs:{...y.parameters?.docs,source:{originalSource:`{
  render: function Render(args) {
    const { t } = useTranslation(ALL_NAMESPACES);
    return (
      <BaseListItem 
        {...args} 
        icon={<Icon name="SettingsIcon" />} 
        rightSection={<Icon name="ChevronRightIcon" size="sm" />}
      >
        {t("a11y.settings")}
      </BaseListItem>
    );
  },
  args: {
    ...Default.args,
  },
}`,...y.parameters?.docs?.source}}},b.parameters={...b.parameters,docs:{...b.parameters?.docs,source:{originalSource:`{
  render: function Render(args) {
    const { t } = useTranslation(ALL_NAMESPACES);
    return (
      <BaseListItem 
        {...args} 
        icon={<Icon name="BellIcon" />} 
        rightSection={<Chip size="sm">{t("new")}</Chip>}
      >
        {t("notifications")}
      </BaseListItem>
    );
  },
  args: {
    ...Default.args,
  },
}`,...b.parameters?.docs?.source}}},x.parameters={...x.parameters,docs:{...x.parameters?.docs,source:{originalSource:`{
  render: function Render(args) {
    const { t } = useTranslation(ALL_NAMESPACES);
    return (
        <div style={{ width: "240px", display: "flex", flexDirection: "column", gap: "4px" }}>
            <BaseListItem {...args}>{t("home")}</BaseListItem>
            <BaseListItem {...args} active>{t("profile")}</BaseListItem>
            <BaseListItem {...args} disabled>{t("a11y.settings")}</BaseListItem>
            <BaseListItem {...args} danger icon={<Icon name="TrashIcon" />}>{t("a11y.delete")}</BaseListItem>
        </div>
    );
  }
}`,...x.parameters?.docs?.source}}}})))()}export{v as a,b as i,_ as n,y as o,x as r,C as s,m as t};