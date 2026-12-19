"use client";
import{n as e,r as t}from"./rolldown-runtime-Dxh6kD9_.js";import{Ln as n,On as r,Rn as i,Vn as a,zn as o}from"./iframe-BH5xGdKt.js";import{n as s,t as c}from"./Icon-wGs-ZwRN.js";import{n as l,t as u}from"./Menubar-DZnDx_qE.js";import{n as d,t as f}from"./playOpen-xhJmC7VL.js";var p=t({Default:()=>g,Open:()=>_,__namedExportsOrder:()=>v,default:()=>h}),m,h,g,_,v;function y(){return(y=e((()=>{o(),l(),s(),i(),f(),m=r(),h={title:`Components/Navigation Elements/Menubar`,component:u,parameters:{layout:`centered`},argTypes:{asChild:{control:`boolean`}}},g={render:e=>{let{t}=a(n);return m.jsxs(u,{...e,"aria-label":t(`story.menubar_application`),children:[m.jsxs(u.Menu,{value:`file`,children:[m.jsx(u.Trigger,{children:t(`story.menubar_file`)}),m.jsxs(u.Content,{children:[m.jsx(u.Item,{icon:m.jsx(c,{name:`DocumentIcon`,size:`sm`}),children:t(`story.menubar_new`)}),m.jsx(u.Item,{icon:m.jsx(c,{name:`ProjectIcon`,size:`sm`}),children:t(`story.menubar_open`)}),m.jsx(u.Separator,{}),m.jsx(u.Item,{children:t(`story.ks_save`)}),m.jsx(u.Item,{disabled:!0,children:t(`story.menubar_save_as`)})]})]}),m.jsxs(u.Menu,{value:`edit`,children:[m.jsx(u.Trigger,{children:t(`story.dropdown_edit`)}),m.jsxs(u.Content,{children:[m.jsx(u.Item,{children:t(`story.ks_undo`)}),m.jsx(u.Item,{children:t(`story.ks_redo`)}),m.jsx(u.Separator,{}),m.jsx(u.Item,{icon:m.jsx(c,{name:`CopyIcon`,size:`sm`}),children:t(`story.toolbar_copy`)}),m.jsx(u.Item,{children:t(`story.menubar_paste`)})]})]}),m.jsxs(u.Menu,{value:`view`,children:[m.jsx(u.Trigger,{children:t(`story.toolbar_view`)}),m.jsxs(u.Content,{align:`end`,children:[m.jsx(u.Item,{children:t(`story.menubar_zoom_in`)}),m.jsx(u.Item,{children:t(`story.menubar_zoom_out`)}),m.jsx(u.Separator,{}),m.jsx(u.Item,{children:t(`story.menubar_fullscreen`)})]})]}),m.jsxs(u.Menu,{value:`help`,disabled:!0,children:[m.jsx(u.Trigger,{disabled:!0,children:t(`story.menubar_help`)}),m.jsx(u.Content,{children:m.jsx(u.Item,{children:t(`story.menubar_docs`)})})]})]})}},_={...g,play:d},v=[`Default`,`Open`],g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{
  render: (args) => {
    const { t } = useTranslation(ALL_NAMESPACES);
    return (
      <Menubar {...args} aria-label={t("story.menubar_application")}>
        <Menubar.Menu value="file">
          <Menubar.Trigger>{t("story.menubar_file")}</Menubar.Trigger>
          <Menubar.Content>
            <Menubar.Item icon={<Icon name="DocumentIcon" size="sm" />}>
              {t("story.menubar_new")}
            </Menubar.Item>
            <Menubar.Item icon={<Icon name="ProjectIcon" size="sm" />}>
              {t("story.menubar_open")}
            </Menubar.Item>
            <Menubar.Separator />
            <Menubar.Item>{t("story.ks_save")}</Menubar.Item>
            <Menubar.Item disabled>{t("story.menubar_save_as")}</Menubar.Item>
          </Menubar.Content>
        </Menubar.Menu>
        <Menubar.Menu value="edit">
          <Menubar.Trigger>{t("story.dropdown_edit")}</Menubar.Trigger>
          <Menubar.Content>
            <Menubar.Item>{t("story.ks_undo")}</Menubar.Item>
            <Menubar.Item>{t("story.ks_redo")}</Menubar.Item>
            <Menubar.Separator />
            <Menubar.Item icon={<Icon name="CopyIcon" size="sm" />}>
              {t("story.toolbar_copy")}
            </Menubar.Item>
            <Menubar.Item>{t("story.menubar_paste")}</Menubar.Item>
          </Menubar.Content>
        </Menubar.Menu>
        <Menubar.Menu value="view">
          <Menubar.Trigger>{t("story.toolbar_view")}</Menubar.Trigger>
          <Menubar.Content align="end">
            <Menubar.Item>{t("story.menubar_zoom_in")}</Menubar.Item>
            <Menubar.Item>{t("story.menubar_zoom_out")}</Menubar.Item>
            <Menubar.Separator />
            <Menubar.Item>{t("story.menubar_fullscreen")}</Menubar.Item>
          </Menubar.Content>
        </Menubar.Menu>
        <Menubar.Menu value="help" disabled>
          <Menubar.Trigger disabled>{t("story.menubar_help")}</Menubar.Trigger>
          <Menubar.Content>
            <Menubar.Item>{t("story.menubar_docs")}</Menubar.Item>
          </Menubar.Content>
        </Menubar.Menu>
      </Menubar>
    );
  },
}`,...g.parameters?.docs?.source}}},_.parameters={..._.parameters,docs:{..._.parameters?.docs,source:{originalSource:`{
  ...Default,
  play: openFirstPopup,
}`,..._.parameters?.docs?.source}}}})))()}export{p as n,y as r,g as t};