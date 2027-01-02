"use client";
import{a as e,n,r}from"./rolldown-runtime-Dxh6kD9_.js";import{An as u,Bn as i,Ir as a,Un as o,Vn as s,zn as c}from"./iframe-D8bTw1uu.js";import{n as l,t}from"./Button-DQ0ARmtm.js";import{n as d,t as f}from"./PageHeader-wAoC92By.js";import{n as p,t as m}from"./Badge-G7Cd6rks.js";import{n as h,t as g}from"./Breadcrumb-Dw58952Y.js";import{n as _,t as v}from"./TabNavigation-CmTvPb6W.js";var y=r({Default:()=>w,LongTitle:()=>E,TitleOnly:()=>D,WithStatusAndTabs:()=>T,__namedExportsOrder:()=>O,default:()=>C});function b(){let{t:e}=o(c);return S.jsx(g,{size:`sm`,items:[{label:e(`story.page_header_crumb_expenses`),href:`#`},{label:e(`story.page_header_crumb_reports`)}]})}var x,S,C,w,T,E,D,O;function k(){return(k=n((()=>{x=e(a(),1),s(),i(),d(),h(),_(),l(),p(),S=u(),C={title:`Components/Layout/PageHeader`,component:f,parameters:{layout:`padded`}},w={render:function(){let{t:e}=o(c);return S.jsx(f,{breadcrumb:b(),title:e(`story.page_header_title`),description:e(`story.page_header_desc`),actions:S.jsxs(S.Fragment,{children:[S.jsx(t,{variant:`outline`,children:e(`story.page_header_action_export`)}),S.jsx(t,{variant:`solid`,children:e(`story.page_header_action_new`)})]})})}},T={render:function(){let{t:e}=o(c),[n,r]=x.useState(`submitted`);return S.jsx(f,{breadcrumb:b(),title:e(`story.page_header_title`),status:S.jsx(m,{content:e(`story.page_header_status`),intent:`warning`,variant:`subtle`,size:`sm`}),description:e(`story.page_header_desc`),actions:S.jsx(t,{variant:`solid`,children:e(`story.page_header_action_new`)}),tabs:S.jsx(v,{children:[[`submitted`,`story.page_header_tab_submitted`],[`drafts`,`story.page_header_tab_drafts`],[`returned`,`story.page_header_tab_returned`]].map(([u,i])=>S.jsx(v.Item,{href:`#`,active:n===u,onClick:e=>{e.preventDefault(),r(u)},children:e(i)},u))})})}},E={render:function(){let{t:e}=o(c);return S.jsx(f,{breadcrumb:b(),title:e(`story.page_header_title_long`),status:S.jsx(m,{content:e(`story.page_header_status`),intent:`warning`,variant:`subtle`,size:`sm`}),actions:S.jsxs(S.Fragment,{children:[S.jsx(t,{variant:`ghost`,children:e(`story.page_header_action_policy`)}),S.jsx(t,{variant:`outline`,children:e(`story.page_header_action_export`)}),S.jsx(t,{variant:`solid`,children:e(`story.page_header_action_new`)})]})})}},D={render:function(){let{t:e}=o(c);return S.jsx(f,{title:e(`story.page_header_title`)})}},O=[`Default`,`WithStatusAndTabs`,`LongTitle`,`TitleOnly`],w.parameters={...w.parameters,docs:{...w.parameters?.docs,source:{originalSource:`{
  render: function Render() {
    const { t } = useTranslation(ALL_NAMESPACES);
    return (
      <PageHeader
        breadcrumb={useCrumbs()}
        title={t("story.page_header_title")}
        description={t("story.page_header_desc")}
        actions={
          <>
            <Button variant="outline">{t("story.page_header_action_export")}</Button>
            <Button variant="solid">{t("story.page_header_action_new")}</Button>
          </>
        }
      />
    );
  },
}`,...w.parameters?.docs?.source},description:{story:`一覧画面の頭。パンくず・題・要約・操作。primary の面は「新しい申請」の 1 つだけにする。`,...w.parameters?.docs?.description}}},T.parameters={...T.parameters,docs:{...T.parameters?.docs,source:{originalSource:`{
  render: function Render() {
    const { t } = useTranslation(ALL_NAMESPACES);
    const [view, setView] = React.useState("submitted");
    const tabs = [
      ["submitted", "story.page_header_tab_submitted"],
      ["drafts", "story.page_header_tab_drafts"],
      ["returned", "story.page_header_tab_returned"],
    ] as const;
    return (
      <PageHeader
        breadcrumb={useCrumbs()}
        title={t("story.page_header_title")}
        status={<Badge content={t("story.page_header_status")} intent="warning" variant="subtle" size="sm" />}
        description={t("story.page_header_desc")}
        actions={<Button variant="solid">{t("story.page_header_action_new")}</Button>}
        tabs={
          <TabNavigation>
            {tabs.map(([id, key]) => (
              <TabNavigation.Item
                key={id}
                href="#"
                active={view === id}
                onClick={(e: React.MouseEvent) => {
                  e.preventDefault();
                  setView(id);
                }}
              >
                {t(key)}
              </TabNavigation.Item>
            ))}
          </TabNavigation>
        }
      />
    );
  },
}`,...T.parameters?.docs?.source},description:{story:`題の隣に状態、いちばん下にページの中の切り替え。`,...T.parameters?.docs?.description}}},E.parameters={...E.parameters,docs:{...E.parameters?.docs,source:{originalSource:`{
  render: function Render() {
    const { t } = useTranslation(ALL_NAMESPACES);
    return (
      <PageHeader
        breadcrumb={useCrumbs()}
        title={t("story.page_header_title_long")}
        status={<Badge content={t("story.page_header_status")} intent="warning" variant="subtle" size="sm" />}
        actions={
          <>
            <Button variant="ghost">{t("story.page_header_action_policy")}</Button>
            <Button variant="outline">{t("story.page_header_action_export")}</Button>
            <Button variant="solid">{t("story.page_header_action_new")}</Button>
          </>
        }
      />
    );
  },
}`,...E.parameters?.docs?.source},description:{story:`長い題は省略せず折り返す。操作は題の右に入りきらないので、次の行へ回る。`,...E.parameters?.docs?.description}}},D.parameters={...D.parameters,docs:{...D.parameters?.docs,source:{originalSource:`{
  render: function Render() {
    const { t } = useTranslation(ALL_NAMESPACES);
    return <PageHeader title={t("story.page_header_title")} />;
  },
}`,...D.parameters?.docs?.source},description:{story:`題だけ。パンくずも操作も無いページ（設定の 1 ページなど）。`,...D.parameters?.docs?.description}}}})))()}export{T as a,D as i,E as n,k as o,y as r,w as t};