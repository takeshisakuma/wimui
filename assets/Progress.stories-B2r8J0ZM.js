"use client";
import{n,r}from"./rolldown-runtime-Dxh6kD9_.js";import{An as e,Bn as c,Un as i,Vn as a,zn as o}from"./iframe-D8bTw1uu.js";import{n as s,t}from"./Progress-dk_ytwaV.js";var l=r({Colors:()=>p,Default:()=>f,Indeterminate:()=>h,Sizes:()=>m,__namedExportsOrder:()=>g,default:()=>d}),u,d,f,p,m,h,g;function _(){return(_=n((()=>{a(),c(),s(),u=e(),d={title:`Components/Loading States/Progress`,component:t,tags:[],argTypes:{intent:{control:`select`,options:[`primary`,`secondary`,`success`,`warning`,`danger`,`neutral`,`info`]},size:{control:`radio`,options:[`sm`,`md`,`lg`]}}},f={args:{value:50,showValue:!0},render:function(n){let{t:r}=i(o);return u.jsx(t,{...n,label:r(`story.progress_label_processing`)})}},p={render:function(n){let{t:r}=i(o);return u.jsxs(`div`,{style:{display:`flex`,flexDirection:`column`,gap:`16px`,width:`100%`},children:[u.jsx(t,{...n,intent:`primary`,value:20,label:r(`common.primary`)}),u.jsx(t,{...n,intent:`neutral`,value:40,label:r(`common.secondary`)}),u.jsx(t,{...n,intent:`success`,value:60,label:r(`common.success`)}),u.jsx(t,{...n,intent:`warning`,value:80,label:r(`common.warning`)}),u.jsx(t,{...n,intent:`danger`,value:90,label:r(`common.error`)}),u.jsx(t,{...n,intent:`neutral`,value:50,label:r(`common.neutral`)})]})}},m={render:function(n){let{t:r}=i(o);return u.jsxs(`div`,{style:{display:`flex`,flexDirection:`column`,gap:`16px`,width:`100%`},children:[u.jsx(t,{...n,size:`sm`,value:50,label:r(`common.small`)}),u.jsx(t,{...n,size:`md`,value:50,label:r(`common.medium`)}),u.jsx(t,{...n,size:`lg`,value:50,label:r(`common.large`)})]})}},h={args:{indeterminate:!0},render:function(n){let{t:r}=i(o);return u.jsx(t,{...n,label:r(`story.progress_label_uploading`)})}},g=[`Default`,`Colors`,`Sizes`,`Indeterminate`],f.parameters={...f.parameters,docs:{...f.parameters?.docs,source:{originalSource:`{
  args: {
    value: 50,
    showValue: true,
  },
  render: function Render(args) {
    const { t } = useTranslation(ALL_NAMESPACES);
    return <Progress {...args} label={t("story.progress_label_processing")} />;
  },
}`,...f.parameters?.docs?.source}}},p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
  render: function Render(args) {
    const { t } = useTranslation(ALL_NAMESPACES);
    return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        gap: "16px",
        width: "100%",
      }}
    >
      <Progress {...args} intent="primary" value={20} label={t("common.primary")} />
      <Progress {...args} intent="neutral" value={40} label={t("common.secondary")} />
      <Progress {...args} intent="success" value={60} label={t("common.success")} />
      <Progress {...args} intent="warning" value={80} label={t("common.warning")} />
      <Progress {...args} intent="danger" value={90} label={t("common.error")} />
      <Progress {...args} intent="neutral" value={50} label={t("common.neutral")} />
    </div>
    );
  },
}`,...p.parameters?.docs?.source}}},m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
  render: function Render(args) {
    const { t } = useTranslation(ALL_NAMESPACES);
    return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        gap: "16px",
        width: "100%",
      }}
    >
      <Progress {...args} size="sm" value={50} label={t("common.small")} />
      <Progress {...args} size="md" value={50} label={t("common.medium")} />
      <Progress {...args} size="lg" value={50} label={t("common.large")} />
    </div>
    );
  },
}`,...m.parameters?.docs?.source}}},h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{
  args: {
    indeterminate: true,
  },
  render: function Render(args) {
    const { t } = useTranslation(ALL_NAMESPACES);
    return <Progress {...args} label={t("story.progress_label_uploading")} />;
  },
}`,...h.parameters?.docs?.source}}}})))()}export{m as a,l as i,f as n,_ as o,h as r,p as t};