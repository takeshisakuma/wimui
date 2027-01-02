"use client";
import{a,n,r}from"./rolldown-runtime-Dxh6kD9_.js";import{An as u,Bn as i,Ir as e,Un as o,Vn as s,zn as c}from"./iframe-D8bTw1uu.js";import{n as l,t}from"./Icon-DxgMlC1v.js";import{n as d,t as f}from"./TabBar-Pzmpe9pd.js";var p=r({Default:()=>_,Fixed:()=>y,WithoutLabels:()=>v,__namedExportsOrder:()=>b,default:()=>g}),m,h,g,_,v,y,b;function x(){return(x=n((()=>{m=a(e(),1),d(),l(),s(),i(),h=u(),g={title:`Components/Application Shell/TabBar`,component:f,parameters:{layout:`fullscreen`},argTypes:{fixed:{control:`boolean`},bordered:{control:`boolean`},glass:{control:`boolean`}},globals:{viewport:{value:`mobile1`}}},_={render:a=>{let{t:n}=o(c),[r,u]=m.useState(`home`);return h.jsxs(`div`,{style:{height:`100vh`,background:`var(--wim-color-surface-variant)`,position:`relative`},children:[h.jsxs(`div`,{style:{padding:`20px`},children:[n(`story.tabbar_content_prefix`),` `,r,` `,n(`story.tabbar_tab`)]}),h.jsxs(f,{...a,style:{},children:[h.jsx(f.Item,{active:r===`home`,onClick:()=>u(`home`),icon:h.jsx(t,{name:`CircleIcon`}),label:n(`story.common_home`)}),h.jsx(f.Item,{active:r===`search`,onClick:()=>u(`search`),icon:h.jsx(t,{name:`SearchIcon`}),label:n(`story.common_search`)}),h.jsx(f.Item,{active:r===`notifications`,onClick:()=>u(`notifications`),icon:h.jsx(t,{name:`StarIcon`}),label:n(`story.common_alerts`),badge:`3`}),h.jsx(f.Item,{active:r===`profile`,onClick:()=>u(`profile`),icon:h.jsx(t,{name:`SquareIcon`}),label:n(`story.common_profile`)})]})]})}},v={render:a=>{let{t:n}=o(c),[r,u]=m.useState(`home`);return h.jsx(`div`,{style:{height:`100vh`,background:`var(--wim-color-surface-variant)`,position:`relative`},children:h.jsxs(f,{...a,style:{},children:[h.jsx(f.Item,{active:r===`home`,onClick:()=>u(`home`),icon:h.jsx(t,{name:`CircleIcon`}),"aria-label":n(`story.tabbar_aria_home`)}),h.jsx(f.Item,{active:r===`grid`,onClick:()=>u(`grid`),icon:h.jsx(t,{name:`MaximizeIcon`}),"aria-label":n(`story.tabbar_aria_grid`)}),h.jsx(f.Item,{active:r===`search`,onClick:()=>u(`search`),icon:h.jsx(t,{name:`SearchIcon`}),"aria-label":n(`action.search`)})]})})}},y={render:a=>{let{t:n}=o(c),[r,u]=m.useState(`home`);return h.jsxs(`div`,{style:{background:`var(--wim-color-surface-variant)`,minHeight:`100vh`},children:[h.jsxs(`div`,{style:{padding:`20px`,paddingBottom:`100px`},children:[h.jsx(`h2`,{children:n(`story.tabbar_fixed_title`)}),h.jsx(`p`,{children:n(`story.tabbar_fixed_desc`)}),Array.from({length:20}).map((a,r)=>h.jsxs(`p`,{children:[n(`story.tabbar_line`),` `,r+1,` `,n(`story.tabbar_long_content`)]},r))]}),h.jsxs(f,{...a,fixed:!0,children:[h.jsx(f.Item,{active:r===`home`,onClick:()=>u(`home`),icon:h.jsx(t,{name:`HomeIcon`}),label:n(`story.common_home`)}),h.jsx(f.Item,{active:r===`search`,onClick:()=>u(`search`),icon:h.jsx(t,{name:`SearchIcon`}),label:n(`story.common_search`)}),h.jsx(f.Item,{active:r===`profile`,onClick:()=>u(`profile`),icon:h.jsx(t,{name:`UserIcon`}),label:n(`story.common_profile`)})]})]})}},b=[`Default`,`WithoutLabels`,`Fixed`],_.parameters={..._.parameters,docs:{..._.parameters?.docs,source:{originalSource:`{
  render: (args) => {
    const { t } = useTranslation(ALL_NAMESPACES);
    const [activeTab, setActiveTab] = React.useState("home");
    return (
      <div
        style={{ height: "100vh", background: "var(--wim-color-surface-variant)", position: "relative" }}
      >
        <div style={{ padding: "20px" }}>
          {t("story.tabbar_content_prefix")} {activeTab} {t("story.tabbar_tab")}
        </div>
        <TabBar {...args} style={{}}>
          <TabBar.Item
            active={activeTab === "home"}
            onClick={() => setActiveTab("home")}
            icon={<Icon name="CircleIcon" />}
            label={t("story.common_home")}
          />
          <TabBar.Item
            active={activeTab === "search"}
            onClick={() => setActiveTab("search")}
            icon={<Icon name="SearchIcon" />}
            label={t("story.common_search")}
          />
          <TabBar.Item
            active={activeTab === "notifications"}
            onClick={() => setActiveTab("notifications")}
            icon={<Icon name="StarIcon" />}
            label={t("story.common_alerts")}
            badge="3"
          />
          <TabBar.Item
            active={activeTab === "profile"}
            onClick={() => setActiveTab("profile")}
            icon={<Icon name="SquareIcon" />}
            label={t("story.common_profile")}
          />
        </TabBar>
      </div>
    );
  },
}`,..._.parameters?.docs?.source}}},v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{originalSource:`{
  render: (args) => {
    const { t } = useTranslation(ALL_NAMESPACES);
    const [activeTab, setActiveTab] = React.useState("home");
    return (
      <div
        style={{ height: "100vh", background: "var(--wim-color-surface-variant)", position: "relative" }}
      >
        <TabBar {...args} style={{}}>
          <TabBar.Item
            active={activeTab === "home"}
            onClick={() => setActiveTab("home")}
            icon={<Icon name="CircleIcon" />}
            aria-label={t("story.tabbar_aria_home")}
          />
          <TabBar.Item
            active={activeTab === "grid"}
            onClick={() => setActiveTab("grid")}
            icon={<Icon name="MaximizeIcon" />}
            aria-label={t("story.tabbar_aria_grid")}
          />
          <TabBar.Item
            active={activeTab === "search"}
            onClick={() => setActiveTab("search")}
            icon={<Icon name="SearchIcon" />}
            aria-label={t("action.search")}
          />
        </TabBar>
      </div>
    );
  },
}`,...v.parameters?.docs?.source}}},y.parameters={...y.parameters,docs:{...y.parameters?.docs,source:{originalSource:`{
  render: (args) => {
    const { t } = useTranslation(ALL_NAMESPACES);
    const [activeTab, setActiveTab] = React.useState("home");
    return (
      <div style={{ background: "var(--wim-color-surface-variant)", minHeight: "100vh" }}>
        <div style={{ padding: "20px", paddingBottom: "100px" }}>
          <h2>{t("story.tabbar_fixed_title")}</h2>
          <p>{t("story.tabbar_fixed_desc")}</p>
          {Array.from({ length: 20 }).map((_, i) => (
            <p key={i}>
              {t("story.tabbar_line")} {i + 1} {t("story.tabbar_long_content")}
            </p>
          ))}
        </div>
        <TabBar {...args} fixed>
          <TabBar.Item
            active={activeTab === "home"}
            onClick={() => setActiveTab("home")}
            icon={<Icon name="HomeIcon" />}
            label={t("story.common_home")}
          />
          <TabBar.Item
            active={activeTab === "search"}
            onClick={() => setActiveTab("search")}
            icon={<Icon name="SearchIcon" />}
            label={t("story.common_search")}
          />
          <TabBar.Item
            active={activeTab === "profile"}
            onClick={() => setActiveTab("profile")}
            icon={<Icon name="UserIcon" />}
            label={t("story.common_profile")}
          />
        </TabBar>
      </div>
    );
  },
}`,...y.parameters?.docs?.source}}}})))()}export{x as i,p as n,v as r,_ as t};