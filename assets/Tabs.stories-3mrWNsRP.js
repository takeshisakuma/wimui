"use client";
import{n as e,r as t}from"./rolldown-runtime-Dxh6kD9_.js";import{Ln as n,On as r,Pr as i,Rn as a,Vn as o,zn as s}from"./iframe-BH5xGdKt.js";import{a as c,r as l}from"./Tabs-Bevr9Dfk.js";var u=t({Default:()=>p,Scrolling:()=>h,Vertical:()=>m,__namedExportsOrder:()=>g,default:()=>f}),d,f,p,m,h,g;function _(){return(_=e((()=>{i(),c(),s(),a(),d=r(),f={title:`Components/Navigation Elements/Tabs`,component:l},p={render:function(){let{t:e}=o(n);return d.jsxs(l,{defaultValue:`1`,children:[d.jsxs(l.List,{children:[d.jsx(l.Trigger,{value:`1`,children:e(`story.tabs_gen_settings`)}),d.jsx(l.Trigger,{value:`2`,children:e(`story.tabs_user_profile`)}),d.jsx(l.Trigger,{value:`3`,children:e(`story.tabs_notif_center`)}),d.jsx(l.Trigger,{value:`4`,children:e(`story.tabs_sec_privacy`)}),d.jsx(l.Trigger,{value:`5`,children:e(`story.tabs_app_integ`)})]}),d.jsx(l.Content,{value:`1`,children:e(`story.tabs_gen_desc`)}),d.jsx(l.Content,{value:`2`,children:e(`story.tabs_user_desc`)}),d.jsx(l.Content,{value:`3`,children:e(`story.tabs_notif_desc`)}),d.jsx(l.Content,{value:`4`,children:e(`story.tabs_sec_desc`)}),d.jsx(l.Content,{value:`5`,children:e(`story.tabs_app_desc`)})]})}},m={render:function(){let{t:e}=o(n);return d.jsxs(l,{defaultValue:`1`,orientation:`vertical`,style:{minHeight:`200px`},children:[d.jsxs(l.List,{children:[d.jsx(l.Trigger,{value:`1`,children:e(`story.tabs_dash_v`)}),d.jsx(l.Trigger,{value:`2`,children:e(`story.tabs_ana_v`)}),d.jsx(l.Trigger,{value:`3`,children:e(`story.tabs_sys_logs`)}),d.jsx(l.Trigger,{value:`4`,children:e(`story.tabs_help_doc`)})]}),d.jsxs(l.Content,{value:`1`,children:[d.jsx(`h3`,{style:{marginTop:0},children:e(`story.tabs_dash_title`)}),d.jsx(`p`,{children:e(`story.tabs_dash_desc`)})]}),d.jsx(l.Content,{value:`2`,children:e(`story.tabs_ana_desc`)}),d.jsx(l.Content,{value:`3`,children:e(`story.tabs_sys_desc`)}),d.jsx(l.Content,{value:`4`,children:e(`story.tabs_help_desc`)})]})}},h={render:function(){let{t:e}=o(n);return d.jsxs(l,{defaultValue:`1`,style:{width:`min(800px, 100%)`},children:[d.jsxs(l.List,{children:[d.jsx(l.Trigger,{value:`1`,children:e(`story.tabs_scroll_profile`)}),d.jsx(l.Trigger,{value:`2`,children:e(`story.tabs_scroll_notifications`)}),d.jsx(l.Trigger,{value:`3`,children:e(`story.tabs_scroll_security`)}),d.jsx(l.Trigger,{value:`4`,children:e(`story.tabs_scroll_apps`)}),d.jsx(l.Trigger,{value:`5`,children:e(`story.tabs_scroll_billing`)})]}),d.jsx(l.Content,{value:`1`,children:e(`story.tabs_scroll_profile_desc`)}),d.jsx(l.Content,{value:`2`,children:e(`story.tabs_scroll_notifications_desc`)}),d.jsx(l.Content,{value:`3`,children:e(`story.tabs_scroll_security_desc`)}),d.jsx(l.Content,{value:`4`,children:e(`story.tabs_scroll_apps_desc`)}),d.jsx(l.Content,{value:`5`,children:e(`story.tabs_scroll_billing_desc`)})]})}},g=[`Default`,`Vertical`,`Scrolling`],p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
  render: function Render() {
    const { t } = useTranslation(ALL_NAMESPACES);
    return (
      <Tabs defaultValue="1">
        <Tabs.List>
          <Tabs.Trigger value="1">{t("story.tabs_gen_settings")}</Tabs.Trigger>
          <Tabs.Trigger value="2">{t("story.tabs_user_profile")}</Tabs.Trigger>
          <Tabs.Trigger value="3">{t("story.tabs_notif_center")}</Tabs.Trigger>
          <Tabs.Trigger value="4">{t("story.tabs_sec_privacy")}</Tabs.Trigger>
          <Tabs.Trigger value="5">{t("story.tabs_app_integ")}</Tabs.Trigger>
        </Tabs.List>
        <Tabs.Content value="1">{t("story.tabs_gen_desc")}</Tabs.Content>
        <Tabs.Content value="2">{t("story.tabs_user_desc")}</Tabs.Content>
        <Tabs.Content value="3">{t("story.tabs_notif_desc")}</Tabs.Content>
        <Tabs.Content value="4">{t("story.tabs_sec_desc")}</Tabs.Content>
        <Tabs.Content value="5">{t("story.tabs_app_desc")}</Tabs.Content>
      </Tabs>
    );
  },
}`,...p.parameters?.docs?.source}}},m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
  render: function Render() {
    const { t } = useTranslation(ALL_NAMESPACES);
    return (
      <Tabs
        defaultValue="1"
        orientation="vertical"
        style={{ minHeight: "200px" }}
      >
        <Tabs.List>
          <Tabs.Trigger value="1">{t("story.tabs_dash_v")}</Tabs.Trigger>
          <Tabs.Trigger value="2">{t("story.tabs_ana_v")}</Tabs.Trigger>
          <Tabs.Trigger value="3">{t("story.tabs_sys_logs")}</Tabs.Trigger>
          <Tabs.Trigger value="4">{t("story.tabs_help_doc")}</Tabs.Trigger>
        </Tabs.List>
        <Tabs.Content value="1">
          <h3 style={{ marginTop: 0 }}>{t("story.tabs_dash_title")}</h3>
          <p>{t("story.tabs_dash_desc")}</p>
        </Tabs.Content>
        <Tabs.Content value="2">{t("story.tabs_ana_desc")}</Tabs.Content>
        <Tabs.Content value="3">{t("story.tabs_sys_desc")}</Tabs.Content>
        <Tabs.Content value="4">{t("story.tabs_help_desc")}</Tabs.Content>
      </Tabs>
    );
  },
}`,...m.parameters?.docs?.source}}},h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{
  render: function Render() {
    const { t } = useTranslation(ALL_NAMESPACES);
    return (
      <Tabs defaultValue="1" style={{ width: "min(800px, 100%)" }}>
        <Tabs.List>
          <Tabs.Trigger value="1">{t("story.tabs_scroll_profile")}</Tabs.Trigger>
          <Tabs.Trigger value="2">{t("story.tabs_scroll_notifications")}</Tabs.Trigger>
          <Tabs.Trigger value="3">{t("story.tabs_scroll_security")}</Tabs.Trigger>
          <Tabs.Trigger value="4">{t("story.tabs_scroll_apps")}</Tabs.Trigger>
          <Tabs.Trigger value="5">{t("story.tabs_scroll_billing")}</Tabs.Trigger>
        </Tabs.List>
        <Tabs.Content value="1">{t("story.tabs_scroll_profile_desc")}</Tabs.Content>
        <Tabs.Content value="2">{t("story.tabs_scroll_notifications_desc")}</Tabs.Content>
        <Tabs.Content value="3">{t("story.tabs_scroll_security_desc")}</Tabs.Content>
        <Tabs.Content value="4">{t("story.tabs_scroll_apps_desc")}</Tabs.Content>
        <Tabs.Content value="5">{t("story.tabs_scroll_billing_desc")}</Tabs.Content>
      </Tabs>
    );
  },
}`,...h.parameters?.docs?.source}}}})))()}export{_ as a,m as i,h as n,u as r,p as t};