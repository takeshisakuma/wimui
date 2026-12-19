"use client";
import{n as e,r as t}from"./rolldown-runtime-Dxh6kD9_.js";import{Ln as n,On as r,Pr as i,Rn as a,Vn as o,zn as s}from"./iframe-BH5xGdKt.js";import{n as c,t as l}from"./Icon-wGs-ZwRN.js";import{n as u,t as d}from"./Button-BuF4krjw.js";import{n as f,t as p}from"./EmptyState-DQumhone.js";var m=t({Centered:()=>v,CustomAction:()=>b,Default:()=>_,NoFiles:()=>C,NoMessages:()=>x,NoVideos:()=>S,WithoutDescription:()=>y,__namedExportsOrder:()=>w,default:()=>g}),h,g,_,v,y,b,x,S,C,w;function T(){return(T=e((()=>{i(),s(),a(),u(),f(),c(),h=r(),g={title:`Components/Data Indicators/EmptyState`,component:p,tags:[],parameters:{layout:`centered`}},_={render:function(e){let{t}=o(n);return h.jsx(p,{...e,title:t(`story.emptystate_nodata_title`),description:t(`story.emptystate_nodata_desc`),icon:h.jsx(l,{name:`SearchIcon`,size:`lg`}),extra:h.jsx(d,{children:t(`story.emptystate_clear_search`)})})}},v={args:{align:`center`},render:function(e){let{t}=o(n);return h.jsx(p,{...e,title:t(`story.emptystate_nodata_title`),description:t(`story.emptystate_nodata_desc`),icon:h.jsx(l,{name:`SearchIcon`,size:`lg`}),extra:h.jsx(d,{children:t(`story.emptystate_clear_search`)})})}},y={render:function(e){let{t}=o(n);return h.jsx(p,{...e,title:t(`story.emptystate_empty_list`),icon:h.jsx(l,{name:`CircleIcon`,size:`lg`})})}},b={render:function(e){let{t}=o(n);return h.jsx(p,{...e,title:t(`story.emptystate_ready_title`),description:t(`story.emptystate_ready_desc`),icon:h.jsx(l,{name:`PlusIcon`,size:`lg`}),extra:h.jsxs(h.Fragment,{children:[h.jsx(d,{variant:`outline`,children:t(`story.emptystate_browse_templates`)}),h.jsx(d,{variant:`solid`,children:t(`story.emptystate_create_project`)})]})})}},x={render:function(e){let{t}=o(n);return h.jsx(p,{...e,title:t(`story.emptystate_noemails_title`),description:t(`story.emptystate_noemails_desc`),icon:h.jsx(l,{name:`EmailIcon`,size:`lg`})})}},S={render:function(e){let{t}=o(n);return h.jsx(p,{...e,title:t(`story.emptystate_novideos_title`),description:t(`story.emptystate_novideos_desc`),icon:h.jsx(l,{name:`VideoIcon`,size:`lg`}),extra:h.jsx(d,{variant:`solid`,children:t(`story.emptystate_upload_video`)})})}},C={render:function(e){let{t}=o(n);return h.jsx(p,{...e,title:t(`story.emptystate_nofiles_title`),description:t(`story.emptystate_nofiles_desc`),icon:h.jsx(l,{name:`DocumentIcon`,size:`lg`})})}},w=[`Default`,`Centered`,`WithoutDescription`,`CustomAction`,`NoMessages`,`NoVideos`,`NoFiles`],_.parameters={..._.parameters,docs:{..._.parameters?.docs,source:{originalSource:`{
  render: function Render(args) {
    const { t } = useTranslation(ALL_NAMESPACES);
    return (
      <EmptyState
        {...args}
        title={t("story.emptystate_nodata_title")}
        description={t("story.emptystate_nodata_desc")}
        icon={<Icon name="SearchIcon" size="lg" />}
        extra={<Button >{t("story.emptystate_clear_search")}</Button>}
      />
    );
  },
}`,..._.parameters?.docs?.source}}},v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{originalSource:`{
  args: { align: "center" },
  render: function Render(args) {
    const { t } = useTranslation(ALL_NAMESPACES);
    return (
      <EmptyState
        {...args}
        title={t("story.emptystate_nodata_title")}
        description={t("story.emptystate_nodata_desc")}
        icon={<Icon name="SearchIcon" size="lg" />}
        extra={<Button>{t("story.emptystate_clear_search")}</Button>}
      />
    );
  },
}`,...v.parameters?.docs?.source}}},y.parameters={...y.parameters,docs:{...y.parameters?.docs,source:{originalSource:`{
  render: function Render(args) {
    const { t } = useTranslation(ALL_NAMESPACES);
    return (
      <EmptyState
        {...args}
        title={t("story.emptystate_empty_list")}
        icon={<Icon name="CircleIcon" size="lg" />}
      />
    );
  },
}`,...y.parameters?.docs?.source}}},b.parameters={...b.parameters,docs:{...b.parameters?.docs,source:{originalSource:`{
  render: function Render(args) {
    const { t } = useTranslation(ALL_NAMESPACES);
    return (
      <EmptyState
        {...args}
        title={t("story.emptystate_ready_title")}
        description={t("story.emptystate_ready_desc")}
        icon={<Icon name="PlusIcon" size="lg" />}
        extra={
          <>
            <Button variant="outline">{t("story.emptystate_browse_templates")}</Button>
            <Button variant="solid">{t("story.emptystate_create_project")}</Button>
          </>
        }
      />
    );
  },
}`,...b.parameters?.docs?.source}}},x.parameters={...x.parameters,docs:{...x.parameters?.docs,source:{originalSource:`{
  render: function Render(args) {
    const { t } = useTranslation(ALL_NAMESPACES);
    return (
      <EmptyState
        {...args}
        title={t("story.emptystate_noemails_title")}
        description={t("story.emptystate_noemails_desc")}
        icon={<Icon name="EmailIcon" size="lg" />}
      />
    );
  },
}`,...x.parameters?.docs?.source}}},S.parameters={...S.parameters,docs:{...S.parameters?.docs,source:{originalSource:`{
  render: function Render(args) {
    const { t } = useTranslation(ALL_NAMESPACES);
    return (
      <EmptyState
        {...args}
        title={t("story.emptystate_novideos_title")}
        description={t("story.emptystate_novideos_desc")}
        icon={<Icon name="VideoIcon" size="lg" />}
        extra={<Button variant="solid">{t("story.emptystate_upload_video")}</Button>}
      />
    );
  },
}`,...S.parameters?.docs?.source}}},C.parameters={...C.parameters,docs:{...C.parameters?.docs,source:{originalSource:`{
  render: function Render(args) {
    const { t } = useTranslation(ALL_NAMESPACES);
    return (
      <EmptyState
        {...args}
        title={t("story.emptystate_nofiles_title")}
        description={t("story.emptystate_nofiles_desc")}
        icon={<Icon name="DocumentIcon" size="lg" />}
      />
    );
  },
}`,...C.parameters?.docs?.source}}}})))()}export{T as a,m as i,b as n,_ as r,v as t};