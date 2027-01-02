"use client";
import{n,r}from"./rolldown-runtime-Dxh6kD9_.js";import{An as e,Bn as l,Ir as i,Un as a,Vn as o,zn as s}from"./iframe-D8bTw1uu.js";import{n as c,t}from"./Radio-QWgoyv3g.js";var u=r({Checked:()=>m,Default:()=>p,Disabled:()=>h,DisabledChecked:()=>g,LongLabel:()=>_,__namedExportsOrder:()=>v,default:()=>f}),d,f,p,m,h,g,_,v;function y(){return(y=n((()=>{i(),o(),l(),c(),d=e(),f={title:`Components/Selection Controls/Radio`,component:t,argTypes:{checked:{control:`boolean`},disabled:{control:`boolean`}}},p={render:function(n){let{t:r}=a(s);return d.jsx(t,{...n,value:`standard`,children:r(`story.radio_ship_standard`)})}},m={render:function(n){let{t:r}=a(s);return d.jsx(t,{...n,value:`checked`,children:r(`story.radio_checked`)})},args:{checked:!0}},h={render:function(n){let{t:r}=a(s);return d.jsx(t,{...n,value:`disabled`,children:r(`story.radio_disabled`)})},args:{disabled:!0}},g={render:function(n){let{t:r}=a(s);return d.jsx(t,{...n,value:`disabled-checked`,children:r(`story.radio_dis_checked`)})},args:{disabled:!0,checked:!0}},_={render:function(n){let{t:r}=a(s);return d.jsx(t,{...n,value:`long`,children:r(`story.radio_long_label`)})}},v=[`Default`,`Checked`,`Disabled`,`DisabledChecked`,`LongLabel`],p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
  render: function Render(args) {
    const { t } = useTranslation(ALL_NAMESPACES);
    return <Radio {...args} value="standard">{t("story.radio_ship_standard")}</Radio>;
  },
}`,...p.parameters?.docs?.source}}},m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
  render: function Render(args) {
    const { t } = useTranslation(ALL_NAMESPACES);
    return (
      <Radio
        {...args}
        value="checked"
      >
        {t("story.radio_checked")}
      </Radio>
    );
  },
  args: {
    checked: true,
  },
}`,...m.parameters?.docs?.source}}},h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{
  render: function Render(args) {
    const { t } = useTranslation(ALL_NAMESPACES);
    return (
      <Radio
        {...args}
        value="disabled"
      >
        {t("story.radio_disabled")}
      </Radio>
    );
  },
  args: {
    disabled: true,
  },
}`,...h.parameters?.docs?.source}}},g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{
  render: function Render(args) {
    const { t } = useTranslation(ALL_NAMESPACES);
    return (
      <Radio
        {...args}
        value="disabled-checked"
      >
        {t("story.radio_dis_checked")}
      </Radio>
    );
  },
  args: {
    disabled: true,
    checked: true,
  },
}`,...g.parameters?.docs?.source}}},_.parameters={..._.parameters,docs:{..._.parameters?.docs,source:{originalSource:`{
  render: function Render(args) {
    const { t } = useTranslation(ALL_NAMESPACES);
    return <Radio {...args} value="long">{t("story.radio_long_label")}</Radio>;
  },
}`,..._.parameters?.docs?.source}}}})))()}export{y as a,u as i,p as n,h as r,m as t};