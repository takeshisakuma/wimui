"use client";
import{a as e,n as t,r as n}from"./rolldown-runtime-Dxh6kD9_.js";import{Ln as r,On as i,Pr as a,Rn as o,Vn as s,zn as c}from"./iframe-CvmJBRe3.js";import{n as l,t as u}from"./Icon-B54jEslf.js";import{n as d,t as f}from"./TabNavigation-D4ogLAMk.js";var p=n({Alignments:()=>S,Contained:()=>b,Default:()=>_,Pills:()=>y,Sizes:()=>v,WithIcons:()=>x,__namedExportsOrder:()=>C,default:()=>g}),m,h,g,_,v,y,b,x,S,C;function w(){return(w=t((()=>{m=e(a(),1),d(),l(),c(),o(),h=i(),g={title:`Components/Navigation Elements/TabNavigation`,component:f,parameters:{layout:`padded`},argTypes:{variant:{control:`select`,options:[`underline`,`pill`,`contained`]},align:{control:`select`,options:[`start`,`center`,`end`,`justify`]},size:{control:`radio`,options:[`sm`,`md`,`lg`]}}},_={render:e=>{let{t}=s(r),[n,i]=m.useState(`overview`);return h.jsxs(f,{...e,children:[h.jsx(f.Item,{active:n===`overview`,onClick:()=>i(`overview`),href:`#`,children:t(`story.tabnav_overview`)}),h.jsx(f.Item,{active:n===`integrations`,onClick:()=>i(`integrations`),href:`#`,children:t(`story.tabnav_integrations`)}),h.jsx(f.Item,{active:n===`activity`,onClick:()=>i(`activity`),href:`#`,children:t(`story.tabnav_activity`)}),h.jsx(f.Item,{active:n===`settings`,onClick:()=>i(`settings`),href:`#`,children:t(`story.tabnav_settings`)})]})}},v={render:function(e){let{t}=s(r);return h.jsx(`div`,{style:{display:`flex`,flexDirection:`column`,gap:`var(--wim-spacing-xl)`},children:[`sm`,`md`,`lg`].map(n=>h.jsxs(f,{...e,size:n,"aria-label":t(`story.tabnav_size_label`,{size:n}),children:[h.jsx(f.Item,{active:!0,href:`#`,children:t(`story.tabnav_overview`)}),h.jsx(f.Item,{href:`#`,children:t(`story.tabnav_integrations`)}),h.jsx(f.Item,{href:`#`,children:t(`story.tabnav_activity`)})]},n))})}},y={render:e=>{let{t}=s(r),[n,i]=m.useState(`all`);return h.jsxs(f,{...e,variant:`pill`,children:[h.jsx(f.Item,{active:n===`all`,onClick:()=>i(`all`),children:t(`story.tabnav_all`)}),h.jsx(f.Item,{active:n===`unread`,onClick:()=>i(`unread`),children:t(`story.tabnav_unread`)}),h.jsx(f.Item,{active:n===`archived`,onClick:()=>i(`archived`),children:t(`story.tabnav_archived`)})]})}},b={render:e=>{let{t}=s(r),[n,i]=m.useState(`daily`);return h.jsxs(f,{...e,variant:`contained`,children:[h.jsx(f.Item,{active:n===`daily`,onClick:()=>i(`daily`),children:t(`story.tabnav_daily`)}),h.jsx(f.Item,{active:n===`weekly`,onClick:()=>i(`weekly`),children:t(`story.tabnav_weekly`)}),h.jsx(f.Item,{active:n===`monthly`,onClick:()=>i(`monthly`),children:t(`story.tabnav_monthly`)})]})}},x={render:e=>{let{t}=s(r),[n,i]=m.useState(`code`);return h.jsxs(f,{...e,children:[h.jsx(f.Item,{active:n===`code`,onClick:()=>i(`code`),icon:h.jsx(u,{name:`ChevronRightIcon`}),children:t(`story.tabnav_code`)}),h.jsx(f.Item,{active:n===`issues`,onClick:()=>i(`issues`),icon:h.jsx(u,{name:`CircleIcon`}),children:t(`story.tabnav_issues`)}),h.jsx(f.Item,{active:n===`pulls`,onClick:()=>i(`pulls`),icon:h.jsx(u,{name:`CopyIcon`}),children:t(`story.tabnav_pull_requests`)})]})}},S={render:function(e){let{t}=s(r);return h.jsx(`div`,{style:{display:`flex`,flexDirection:`column`,gap:`var(--wim-spacing-xl)`},children:[`center`,`end`,`justify`].map(n=>h.jsxs(f,{...e,align:n,"aria-label":t(`story.tabnav_align_label`,{align:n}),children:[h.jsx(f.Item,{active:!0,href:`#`,children:t(`story.tabnav_overview`)}),h.jsx(f.Item,{href:`#`,children:t(`story.tabnav_integrations`)}),h.jsx(f.Item,{href:`#`,children:t(`story.tabnav_activity`)})]},n))})}},C=[`Default`,`Sizes`,`Pills`,`Contained`,`WithIcons`,`Alignments`],_.parameters={..._.parameters,docs:{..._.parameters?.docs,source:{originalSource:`{
  render: (args) => {
    const { t } = useTranslation(ALL_NAMESPACES);
    const [active, setActive] = React.useState("overview");
    return (
      <TabNavigation {...args}>
        <TabNavigation.Item
          active={active === "overview"}
          onClick={() => setActive("overview")}
          href="#"
        >
          {t("story.tabnav_overview")}
        </TabNavigation.Item>
        <TabNavigation.Item
          active={active === "integrations"}
          onClick={() => setActive("integrations")}
          href="#"
        >
          {t("story.tabnav_integrations")}
        </TabNavigation.Item>
        <TabNavigation.Item
          active={active === "activity"}
          onClick={() => setActive("activity")}
          href="#"
        >
          {t("story.tabnav_activity")}
        </TabNavigation.Item>
        <TabNavigation.Item
          active={active === "settings"}
          onClick={() => setActive("settings")}
          href="#"
        >
          {t("story.tabnav_settings")}
        </TabNavigation.Item>
      </TabNavigation>
    );
  },
}`,..._.parameters?.docs?.source}}},v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{originalSource:`{
  render: function Render(args) {
    const { t } = useTranslation(ALL_NAMESPACES);
    return (
      <div style={{ display: "flex", flexDirection: "column", gap: "var(--wim-spacing-xl)" }}>
        {(["sm", "md", "lg"] as const).map((size) => (
          <TabNavigation key={size} {...args} size={size} aria-label={t("story.tabnav_size_label", { size })}>
            <TabNavigation.Item active href="#">{t("story.tabnav_overview")}</TabNavigation.Item>
            <TabNavigation.Item href="#">{t("story.tabnav_integrations")}</TabNavigation.Item>
            <TabNavigation.Item href="#">{t("story.tabnav_activity")}</TabNavigation.Item>
          </TabNavigation>
        ))}
      </div>
    );
  },
}`,...v.parameters?.docs?.source}}},y.parameters={...y.parameters,docs:{...y.parameters?.docs,source:{originalSource:`{
  render: (args) => {
    const { t } = useTranslation(ALL_NAMESPACES);
    const [active, setActive] = React.useState("all");
    return (
      <TabNavigation {...args} variant="pill">
        <TabNavigation.Item
          active={active === "all"}
          onClick={() => setActive("all")}
        >
          {t("story.tabnav_all")}
        </TabNavigation.Item>
        <TabNavigation.Item
          active={active === "unread"}
          onClick={() => setActive("unread")}
        >
          {t("story.tabnav_unread")}
        </TabNavigation.Item>
        <TabNavigation.Item
          active={active === "archived"}
          onClick={() => setActive("archived")}
        >
          {t("story.tabnav_archived")}
        </TabNavigation.Item>
      </TabNavigation>
    );
  },
}`,...y.parameters?.docs?.source}}},b.parameters={...b.parameters,docs:{...b.parameters?.docs,source:{originalSource:`{
  render: (args) => {
    const { t } = useTranslation(ALL_NAMESPACES);
    const [active, setActive] = React.useState("daily");
    return (
      <TabNavigation {...args} variant="contained">
        <TabNavigation.Item
          active={active === "daily"}
          onClick={() => setActive("daily")}
        >
          {t("story.tabnav_daily")}
        </TabNavigation.Item>
        <TabNavigation.Item
          active={active === "weekly"}
          onClick={() => setActive("weekly")}
        >
          {t("story.tabnav_weekly")}
        </TabNavigation.Item>
        <TabNavigation.Item
          active={active === "monthly"}
          onClick={() => setActive("monthly")}
        >
          {t("story.tabnav_monthly")}
        </TabNavigation.Item>
      </TabNavigation>
    );
  },
}`,...b.parameters?.docs?.source}}},x.parameters={...x.parameters,docs:{...x.parameters?.docs,source:{originalSource:`{
  render: (args) => {
    const { t } = useTranslation(ALL_NAMESPACES);
    const [active, setActive] = React.useState("code");
    return (
      <TabNavigation {...args}>
        <TabNavigation.Item
          active={active === "code"}
          onClick={() => setActive("code")}
          icon={<Icon name="ChevronRightIcon" />}
        >
          {t("story.tabnav_code")}
        </TabNavigation.Item>
        <TabNavigation.Item
          active={active === "issues"}
          onClick={() => setActive("issues")}
          icon={<Icon name="CircleIcon" />}
        >
          {t("story.tabnav_issues")}
        </TabNavigation.Item>
        <TabNavigation.Item
          active={active === "pulls"}
          onClick={() => setActive("pulls")}
          icon={<Icon name="CopyIcon" />}
        >
          {t("story.tabnav_pull_requests")}
        </TabNavigation.Item>
      </TabNavigation>
    );
  },
}`,...x.parameters?.docs?.source}}},S.parameters={...S.parameters,docs:{...S.parameters?.docs,source:{originalSource:`{
  render: function Render(args) {
    const { t } = useTranslation(ALL_NAMESPACES);
    return (
      <div style={{ display: "flex", flexDirection: "column", gap: "var(--wim-spacing-xl)" }}>
        {(["center", "end", "justify"] as const).map((align) => (
          <TabNavigation key={align} {...args} align={align} aria-label={t("story.tabnav_align_label", { align })}>
            <TabNavigation.Item active href="#">{t("story.tabnav_overview")}</TabNavigation.Item>
            <TabNavigation.Item href="#">{t("story.tabnav_integrations")}</TabNavigation.Item>
            <TabNavigation.Item href="#">{t("story.tabnav_activity")}</TabNavigation.Item>
          </TabNavigation>
        ))}
      </div>
    );
  },
}`,...S.parameters?.docs?.source}}}})))()}export{p as a,v as i,_ as n,x as o,y as r,w as s,b as t};