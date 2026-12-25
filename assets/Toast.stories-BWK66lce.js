"use client";
import{a as e,n as t,r as n}from"./rolldown-runtime-Dxh6kD9_.js";import{Ln as r,On as i,Pr as a,Rn as o,Vn as s,zn as c}from"./iframe-CvmJBRe3.js";import{n as l,t as u}from"./Button-D-xQ7ihI.js";import{i as d,n as f,r as p,t as m}from"./Toast-D_93SyN4.js";var h=n({Danger:()=>E,Default:()=>x,Info:()=>C,Interactive:()=>O,LongContent:()=>T,Positions:()=>A,Success:()=>S,Warning:()=>w,__namedExportsOrder:()=>j,default:()=>b}),g,_,v,y,b,x,S,C,w,T,E,D,O,k,A,j;function M(){return(M=t((()=>{g=e(a(),1),c(),o(),l(),p(),_=i(),v=()=>typeof window<`u`&&!!window.__VRT__,y=()=>v()?{duration:0}:{},b={title:`Components/Alerts & Notifications/Toast`,component:m,tags:[`!autodocs`],args:{...y()},argTypes:{intent:{control:`select`,options:[`default`,`info`,`success`,`warning`,`danger`]}}},x={render:function(e){let{t}=s(r);return _.jsx(m,{...e,title:e.title||t(`story.toast_system_notif`),description:e.description||t(`story.toast_update_desc`)})},args:{intent:`default`}},S={render:function(e){let{t}=s(r);return _.jsx(m,{...e,title:e.title||t(`story.toast_success_title`),description:e.description||t(`story.toast_success_desc`)})},args:{intent:`success`}},C={render:function(e){let{t}=s(r);return _.jsx(m,{...e,title:e.title||t(`story.toast_update_title`),description:e.description||t(`story.toast_update_desc`)})},args:{intent:`info`}},w={render:function(e){let{t}=s(r);return _.jsx(m,{...e,title:e.title||t(`story.toast_connection_title`),description:e.description||t(`story.toast_connection_desc`)})},args:{intent:`warning`}},T={render:function(e){let{t}=s(r);return _.jsx(`div`,{style:{maxWidth:`420px`},children:_.jsx(m,{...e,title:e.title||t(`story.toast_long_title`),description:e.description||t(`story.toast_long_desc`)})})},args:{intent:`warning`}},E={render:function(e){let{t}=s(r);return _.jsx(m,{...e,title:e.title||t(`story.toast_upload_failed_title`),description:e.description||t(`story.toast_upload_failed_desc`)})},args:{intent:`danger`}},D=()=>{let{show:e}=d(),{t}=s(r);return _.jsxs(`div`,{style:{display:`flex`,gap:`10px`,flexWrap:`wrap`},children:[_.jsx(u,{variant:`solid`,onClick:()=>e({title:t(`story.toast_success_title`),description:t(`story.toast_success_desc`),intent:`success`}),children:t(`story.toast_show_success`)}),_.jsx(u,{variant:`outline`,onClick:()=>e({title:t(`story.notification_error_title`),description:t(`story.notification_error_desc`),intent:`danger`}),children:t(`story.toast_show_error`)}),_.jsx(u,{variant:`ghost`,onClick:()=>e({title:t(`story.toast_system_notif`),description:t(`story.toast_5s_desc`),intent:`info`,duration:5e3}),children:t(`story.toast_show_5s`)})]})},O={render:()=>_.jsx(f,{position:`bottom-right`,children:_.jsx(D,{})})},k=({title:e})=>{let{show:t}=d(),n=g.useRef(!1);return g.useEffect(()=>{n.current||(n.current=!0,t({title:e,duration:0}))},[t,e]),null},A={parameters:{layout:`fullscreen`},render:function(){let{t:e}=s(r);return _.jsxs(_.Fragment,{children:[_.jsx(f,{position:`top-left`,children:_.jsx(k,{title:e(`story.toast_saved_title`)})}),_.jsx(f,{position:`top-center`,children:_.jsx(k,{title:e(`story.toast_update_title`)})}),_.jsx(f,{position:`bottom-left`,children:_.jsx(k,{title:e(`story.toast_connection_title`)})}),_.jsx(f,{position:`bottom-center`,children:_.jsx(k,{title:e(`story.toast_upload_failed_title`)})})]})}},j=[`Default`,`Success`,`Info`,`Warning`,`LongContent`,`Danger`,`Interactive`,`Positions`],x.parameters={...x.parameters,docs:{...x.parameters?.docs,source:{originalSource:`{
  render: function Render(args) {
    const { t } = useTranslation(ALL_NAMESPACES);
    return (
      <Toast
        {...args}
        title={args.title || t("story.toast_system_notif")}
        description={args.description || t("story.toast_update_desc")}
      />
    );
  },
  args: {
    intent: "default",
  },
}`,...x.parameters?.docs?.source}}},S.parameters={...S.parameters,docs:{...S.parameters?.docs,source:{originalSource:`{
  render: function Render(args) {
    const { t } = useTranslation(ALL_NAMESPACES);
    return (
      <Toast
        {...args}
        title={args.title || t("story.toast_success_title")}
        description={args.description || t("story.toast_success_desc")}
      />
    );
  },
  args: {
    intent: "success",
  },
}`,...S.parameters?.docs?.source}}},C.parameters={...C.parameters,docs:{...C.parameters?.docs,source:{originalSource:`{
  render: function Render(args) {
    const { t } = useTranslation(ALL_NAMESPACES);
    return (
      <Toast
        {...args}
        title={args.title || t("story.toast_update_title")}
        description={args.description || t("story.toast_update_desc")}
      />
    );
  },
  args: {
    intent: "info",
  },
}`,...C.parameters?.docs?.source}}},w.parameters={...w.parameters,docs:{...w.parameters?.docs,source:{originalSource:`{
  render: function Render(args) {
    const { t } = useTranslation(ALL_NAMESPACES);
    return (
      <Toast
        {...args}
        title={args.title || t("story.toast_connection_title")}
        description={args.description || t("story.toast_connection_desc")}
      />
    );
  },
  args: {
    intent: "warning",
  },
}`,...w.parameters?.docs?.source}}},T.parameters={...T.parameters,docs:{...T.parameters?.docs,source:{originalSource:`{
  render: function Render(args) {
    const { t } = useTranslation(ALL_NAMESPACES);
    return (
      <div style={{ maxWidth: "420px" }}>
        <Toast
          {...args}
          title={args.title || t("story.toast_long_title")}
          description={args.description || t("story.toast_long_desc")}
        />
      </div>
    );
  },
  args: {
    intent: "warning",
  },
}`,...T.parameters?.docs?.source}}},E.parameters={...E.parameters,docs:{...E.parameters?.docs,source:{originalSource:`{
  render: function Render(args) {
    const { t } = useTranslation(ALL_NAMESPACES);
    return (
      <Toast
        {...args}
        title={args.title || t("story.toast_upload_failed_title")}
        description={args.description || t("story.toast_upload_failed_desc")}
      />
    );
  },
  args: {
    intent: "danger",
  },
}`,...E.parameters?.docs?.source}}},O.parameters={...O.parameters,docs:{...O.parameters?.docs,source:{originalSource:`{
  render: () => (
    <ToastProvider position="bottom-right">
      <ToastTrigger />
    </ToastProvider>
  ),
}`,...O.parameters?.docs?.source}}},A.parameters={...A.parameters,docs:{...A.parameters?.docs,source:{originalSource:`{
  parameters: { layout: "fullscreen" },
  render: function Render() {
    const { t } = useTranslation(ALL_NAMESPACES);
    return (
      <>
        <ToastProvider position="top-left">
          <ShowToastOnMount title={t("story.toast_saved_title")} />
        </ToastProvider>
        <ToastProvider position="top-center">
          <ShowToastOnMount title={t("story.toast_update_title")} />
        </ToastProvider>
        <ToastProvider position="bottom-left">
          <ShowToastOnMount title={t("story.toast_connection_title")} />
        </ToastProvider>
        <ToastProvider position="bottom-center">
          <ShowToastOnMount title={t("story.toast_upload_failed_title")} />
        </ToastProvider>
      </>
    );
  },
}`,...A.parameters?.docs?.source}}}})))()}export{M as a,w as i,S as n,h as r,E as t};