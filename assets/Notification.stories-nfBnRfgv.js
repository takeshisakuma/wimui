"use client";
import{a as e,n as t,r as n}from"./rolldown-runtime-Dxh6kD9_.js";import{Ln as r,On as i,Pr as a,Rn as o,Vn as s,zn as c}from"./iframe-CvmJBRe3.js";import{n as l,t as u}from"./Button-D-xQ7ihI.js";import{i as d,n as f,r as p,t as m}from"./Notification-Dawx1cWQ.js";var h=n({Danger:()=>S,Default:()=>y,Info:()=>C,LongContent:()=>w,Placements:()=>D,Success:()=>b,Trigger:()=>T,Warning:()=>x,__namedExportsOrder:()=>O,default:()=>v}),g,_,v,y,b,x,S,C,w,T,E,D,O;function k(){return(k=t((()=>{g=e(a(),1),c(),o(),p(),l(),_=i(),v={title:`Components/Alerts & Notifications/Notification`,component:m,tags:[],argTypes:{onClose:{action:`closed`},intent:{control:`select`,options:[`default`,`info`,`success`,`warning`,`danger`]}}},y={render:function(e){let{t}=s(r);return _.jsx(m,{...e,title:e.title||t(`story.notification_title`),description:e.description||t(`story.notification_desc`)})},args:{intent:`default`}},b={render:function(e){let{t}=s(r);return _.jsx(m,{...e,title:e.title||t(`story.notification_success_title`),description:e.description||t(`story.notification_success_desc`)})},args:{intent:`success`}},x={render:function(e){let{t}=s(r);return _.jsx(m,{...e,title:e.title||t(`story.notification_warning_title`),description:e.description||t(`story.notification_warning_desc`)})},args:{intent:`warning`}},S={render:function(e){let{t}=s(r);return _.jsx(m,{...e,title:e.title||t(`story.notification_error_title`),description:e.description||t(`story.notification_error_desc`)})},args:{intent:`danger`}},C={render:function(e){let{t}=s(r);return _.jsx(m,{...e,title:e.title||t(`story.notification_info_title`),description:e.description||t(`story.notification_info_desc`)})},args:{intent:`info`}},w={render:function(e){let{t}=s(r);return _.jsx(m,{...e,title:e.title||t(`story.notification_error_title`),description:e.description||t(`story.notification_desc`)})},args:{intent:`danger`}},T={render:function(){let[e,t]=g.useState(!1),{t:n}=s(r);return _.jsxs(`div`,{style:{padding:`24px`},children:[_.jsx(u,{onClick:()=>t(!0),children:n(`story.notification_show`)}),e&&_.jsx(`div`,{style:{marginTop:`24px`},children:_.jsx(m,{intent:`success`,title:n(`story.notification_success_title`),description:n(`story.notification_triggered_desc`),onClose:()=>t(!1)})})]})}},E=({title:e,description:t})=>{let{show:n}=d(),r=g.useRef(!1);return g.useEffect(()=>{r.current||(r.current=!0,n({title:e,description:t}))},[n,e,t]),null},D={parameters:{layout:`fullscreen`},render:function(){let{t:e}=s(r);return _.jsxs(_.Fragment,{children:[_.jsx(f,{placement:`topLeft`,children:_.jsx(E,{title:e(`story.notification_success_title`),description:e(`story.notification_success_desc`)})}),_.jsx(f,{placement:`bottomLeft`,children:_.jsx(E,{title:e(`story.notification_warning_title`),description:e(`story.notification_warning_desc`)})}),_.jsx(f,{placement:`bottomRight`,children:_.jsx(E,{title:e(`story.notification_info_title`),description:e(`story.notification_info_desc`)})})]})}},O=[`Default`,`Success`,`Warning`,`Danger`,`Info`,`LongContent`,`Trigger`,`Placements`],y.parameters={...y.parameters,docs:{...y.parameters?.docs,source:{originalSource:`{
  render: function Render(args) {
    const { t } = useTranslation(ALL_NAMESPACES);
    return (
      <Notification
        {...args}
        title={args.title || t("story.notification_title")}
        description={args.description || t("story.notification_desc")}
      />
    );
  },
  args: {
    intent: "default",
  },
}`,...y.parameters?.docs?.source}}},b.parameters={...b.parameters,docs:{...b.parameters?.docs,source:{originalSource:`{
  render: function Render(args) {
    const { t } = useTranslation(ALL_NAMESPACES);
    return (
      <Notification
        {...args}
        title={args.title || t("story.notification_success_title")}
        description={args.description || t("story.notification_success_desc")}
      />
    );
  },
  args: {
    intent: "success",
  },
}`,...b.parameters?.docs?.source}}},x.parameters={...x.parameters,docs:{...x.parameters?.docs,source:{originalSource:`{
  render: function Render(args) {
    const { t } = useTranslation(ALL_NAMESPACES);
    return (
      <Notification
        {...args}
        title={args.title || t("story.notification_warning_title")}
        description={args.description || t("story.notification_warning_desc")}
      />
    );
  },
  args: {
    intent: "warning",
  },
}`,...x.parameters?.docs?.source}}},S.parameters={...S.parameters,docs:{...S.parameters?.docs,source:{originalSource:`{
  render: function Render(args) {
    const { t } = useTranslation(ALL_NAMESPACES);
    return (
      <Notification
        {...args}
        title={args.title || t("story.notification_error_title")}
        description={args.description || t("story.notification_error_desc")}
      />
    );
  },
  args: {
    intent: "danger",
  },
}`,...S.parameters?.docs?.source}}},C.parameters={...C.parameters,docs:{...C.parameters?.docs,source:{originalSource:`{
  render: function Render(args) {
    const { t } = useTranslation(ALL_NAMESPACES);
    return (
      <Notification
        {...args}
        title={args.title || t("story.notification_info_title")}
        description={args.description || t("story.notification_info_desc")}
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
      <Notification
        {...args}
        title={args.title || t("story.notification_error_title")}
        description={args.description || t("story.notification_desc")}
      />
    );
  },
  args: {
    intent: "danger",
  },
}`,...w.parameters?.docs?.source}}},T.parameters={...T.parameters,docs:{...T.parameters?.docs,source:{originalSource:`{
  render: function Render() {
    const [visible, setVisible] = useState(false);
    const { t } = useTranslation(ALL_NAMESPACES);
    return (
      <div style={{ padding: "24px" }}>
        <Button onClick={() => setVisible(true)}>{t("story.notification_show")}</Button>
        {visible && (
          <div style={{ marginTop: "24px" }}>
            <Notification
              intent="success"
              title={t("story.notification_success_title")}
              description={t("story.notification_triggered_desc")}
              onClose={() => setVisible(false)}
            />
          </div>
        )}
      </div>
    );
  },
}`,...T.parameters?.docs?.source}}},D.parameters={...D.parameters,docs:{...D.parameters?.docs,source:{originalSource:`{
  parameters: { layout: "fullscreen" },
  render: function Render() {
    const { t } = useTranslation(ALL_NAMESPACES);
    return (
      <>
        <NotificationProvider placement="topLeft">
          <ShowNotificationOnMount
            title={t("story.notification_success_title")}
            description={t("story.notification_success_desc")}
          />
        </NotificationProvider>
        <NotificationProvider placement="bottomLeft">
          <ShowNotificationOnMount
            title={t("story.notification_warning_title")}
            description={t("story.notification_warning_desc")}
          />
        </NotificationProvider>
        <NotificationProvider placement="bottomRight">
          <ShowNotificationOnMount
            title={t("story.notification_info_title")}
            description={t("story.notification_info_desc")}
          />
        </NotificationProvider>
      </>
    );
  },
}`,...D.parameters?.docs?.source}}}})))()}export{x as a,b as i,C as n,k as o,h as r,S as t};