"use client";
import{n,r}from"./rolldown-runtime-Dxh6kD9_.js";import{An as e,Bn as c,Un as i,Vn as a,zn as o}from"./iframe-D8bTw1uu.js";import{n as s,t}from"./Group-ClMzt99r.js";import{n as l,t as u}from"./ProgressRing-Dl_x_YLE.js";var d=r({Default:()=>m,Indeterminate:()=>v,Intents:()=>g,Sizes:()=>h,WithoutValue:()=>_,__namedExportsOrder:()=>y,default:()=>p}),f,p,m,h,g,_,v,y;function b(){return(b=n((()=>{a(),c(),s(),l(),f=e(),p={title:`Components/Loading States/ProgressRing`,component:u,tags:[],argTypes:{intent:{control:`select`,options:[`primary`,`secondary`,`success`,`warning`,`danger`,`neutral`,`info`]},size:{control:`radio`,options:[`sm`,`md`,`lg`]}}},m={args:{value:50,showValue:!0},render:function(n){let{t:r}=i(o);return f.jsx(u,{...n,label:r(`story.progress_label_processing`)})}},h={render:function(n){let{t:r}=i(o);return f.jsxs(t,{gap:`2xl`,align:`center`,children:[f.jsx(u,{...n,size:`sm`,value:25,showValue:!0,label:r(`story.progress_label_uploading`)}),f.jsx(u,{...n,size:`md`,value:60,showValue:!0,label:r(`story.progress_label_uploading`)}),f.jsx(u,{...n,size:`lg`,value:90,showValue:!0,label:r(`story.progress_label_uploading`)})]})}},g={render:function(n){let{t:r}=i(o),e=r(`story.progress_label_processing`);return f.jsxs(t,{gap:`2xl`,align:`center`,children:[f.jsx(u,{...n,intent:`primary`,value:70,showValue:!0,label:e}),f.jsx(u,{...n,intent:`success`,value:100,showValue:!0,label:e}),f.jsx(u,{...n,intent:`warning`,value:45,showValue:!0,label:e}),f.jsx(u,{...n,intent:`danger`,value:15,showValue:!0,label:e}),f.jsx(u,{...n,intent:`neutral`,value:60,showValue:!0,label:e})]})}},_={args:{value:35},render:function(n){let{t:r}=i(o);return f.jsx(u,{...n,label:r(`story.progress_label_uploading`)})}},v={args:{indeterminate:!0},render:function(n){let{t:r}=i(o);return f.jsx(u,{...n,label:r(`story.progress_label_processing`)})}},y=[`Default`,`Sizes`,`Intents`,`WithoutValue`,`Indeterminate`],m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
  args: {
    value: 50,
    showValue: true,
  },
  render: function Render(args) {
    const { t } = useTranslation(ALL_NAMESPACES);
    return <ProgressRing {...args} label={t("story.progress_label_processing")} />;
  },
}`,...m.parameters?.docs?.source}}},h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{
  render: function Render(args) {
    const { t } = useTranslation(ALL_NAMESPACES);
    return (
      <Group gap="2xl" align="center">
        <ProgressRing {...args} size="sm" value={25} showValue label={t("story.progress_label_uploading")} />
        <ProgressRing {...args} size="md" value={60} showValue label={t("story.progress_label_uploading")} />
        <ProgressRing
          {...args}
          size="lg"
          value={90}
          showValue
          label={t("story.progress_label_uploading")}
        />
      </Group>
    );
  },
}`,...h.parameters?.docs?.source}}},g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{
  render: function Render(args) {
    const { t } = useTranslation(ALL_NAMESPACES);
    const label = t("story.progress_label_processing");
    return (
      <Group gap="2xl" align="center">
        <ProgressRing {...args} intent="primary" value={70} showValue label={label} />
        <ProgressRing {...args} intent="success" value={100} showValue label={label} />
        <ProgressRing {...args} intent="warning" value={45} showValue label={label} />
        <ProgressRing {...args} intent="danger" value={15} showValue label={label} />
        <ProgressRing {...args} intent="neutral" value={60} showValue label={label} />
      </Group>
    );
  },
}`,...g.parameters?.docs?.source}}},_.parameters={..._.parameters,docs:{..._.parameters?.docs,source:{originalSource:`{
  args: {
    value: 35,
  },
  render: function Render(args) {
    const { t } = useTranslation(ALL_NAMESPACES);
    return <ProgressRing {...args} label={t("story.progress_label_uploading")} />;
  },
}`,..._.parameters?.docs?.source}}},v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{originalSource:`{
  args: {
    indeterminate: true,
  },
  render: function Render(args) {
    const { t } = useTranslation(ALL_NAMESPACES);
    return <ProgressRing {...args} label={t("story.progress_label_processing")} />;
  },
}`,...v.parameters?.docs?.source}}}})))()}export{d as n,b as r,m as t};