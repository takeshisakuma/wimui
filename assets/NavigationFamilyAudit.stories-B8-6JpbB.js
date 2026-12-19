"use client";
import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{Ln as t,On as n,Pr as r,Rn as i,Vn as a,zn as o}from"./iframe-BH5xGdKt.js";import{n as s,t as c}from"./SkipLink-Dl4JsbGH.js";import{n as l,t as u}from"./Box-CUnYNGuS.js";import{n as d,t as f}from"./Stack-D_NgbIL9.js";import{n as p,t as m}from"./Text-B5iCcMP8.js";import{n as h,t as g}from"./Progress-DOwC3LTq.js";import{n as _,t as v}from"./Breadcrumb-DelVHXIJ.js";import{n as y,t as b}from"./Pagination-BlXTObBU.js";import{n as x,t as S}from"./Stepper-OVw-Ikco.js";import{a as C,i as w,n as T,r as E,t as D}from"./Tabs-Bevr9Dfk.js";import{n as O,t as k}from"./Menubar-DZnDx_qE.js";import{i as A,n as j,r as M,t as N}from"./AuditUtils-CvaUr9Md.js";var P,F,I,L;function R(){return(R=e((()=>{r(),o(),i(),_(),s(),x(),O(),y(),C(),h(),d(),p(),l(),P=n(),A(),F={title:`Audit/NavigationFamily`,parameters:{layout:`fullscreen`}},I={render:()=>{let{t:e}=a([...t,`audit`]);return P.jsxs(N,{title:e(`audit:navigation_family_title`),children:[P.jsxs(j,{title:e(`audit:state_expression_check`),children:[P.jsx(M,{label:e(`audit:label_stepper`),children:P.jsx(S,{current:1,steps:[{title:e(`audit:label_step_completed`),intent:`finish`},{title:e(`audit:label_step_current`),intent:`process`},{title:e(`audit:label_step_pending`),intent:`wait`}]})}),P.jsx(M,{label:e(`audit:label_progress`),children:P.jsxs(f,{gap:`md`,children:[P.jsx(g,{value:100,intent:`success`,label:e(`audit:label_progress_success`),showValue:!0}),P.jsx(g,{value:60,intent:`primary`,label:e(`audit:label_progress_primary`),showValue:!0}),P.jsx(g,{value:30,intent:`warning`,label:e(`audit:label_progress_warning`),showValue:!0}),P.jsx(g,{value:70,intent:`danger`,label:e(`audit:label_progress_error`),showValue:!0})]})})]}),P.jsxs(j,{title:`${e(`audit:active_contrast_check`)} & ${e(`audit:clickable_area_check`)}`,children:[P.jsx(M,{label:e(`audit:label_tabs`),children:P.jsxs(E,{defaultValue:`1`,children:[P.jsxs(T,{children:[P.jsx(w,{value:`1`,children:e(`audit:nav_tab_active`)}),P.jsx(w,{value:`2`,children:e(`audit:nav_tab_default`)}),P.jsx(w,{value:`3`,disabled:!0,children:e(`audit:nav_tab_disabled`)})]}),P.jsx(D,{value:`1`,children:P.jsx(u,{p:`md`,children:P.jsx(m,{children:e(`audit:nav_active_content`)})})}),P.jsx(D,{value:`2`,children:P.jsx(u,{p:`md`,children:P.jsx(m,{children:e(`audit:nav_default_content`)})})})]})}),P.jsx(M,{label:e(`audit:label_pagination`),children:P.jsx(b,{total:100,current:1,showSizeChanger:!0,showQuickJumper:!0,showTotal:e=>`Total ${e} items`})}),P.jsx(M,{label:e(`audit:label_menubar`),align:`start`,children:P.jsxs(k,{"aria-label":e(`audit:sample_menubar_label`),children:[P.jsxs(k.Menu,{value:`file`,children:[P.jsx(k.Trigger,{children:e(`audit:sample_menubar_file`)}),P.jsxs(k.Content,{children:[P.jsx(k.Item,{children:e(`audit:sample_menubar_new`)}),P.jsx(k.Item,{children:e(`audit:sample_menubar_open`)})]})]}),P.jsxs(k.Menu,{value:`edit`,children:[P.jsx(k.Trigger,{children:e(`action.edit`)}),P.jsxs(k.Content,{children:[P.jsx(k.Item,{children:e(`action.copy`)}),P.jsx(k.Item,{children:e(`action.delete`)})]})]})]})}),P.jsx(M,{label:e(`audit:label_skiplink`),children:P.jsx(c,{href:`#audit-nav-breadcrumbs`})}),P.jsx(M,{label:e(`audit:label_breadcrumbs`),children:P.jsx(`div`,{id:`audit-nav-breadcrumbs`,children:P.jsx(v,{items:[{label:`Home`,href:`/`},{label:`Category`,href:`/category`},{label:e(`audit:nav_current_page`)}]})})})]})]})}},L=[`Overview`],I.parameters={...I.parameters,docs:{...I.parameters?.docs,source:{originalSource:`{
  render: () => {
    const { t } = useTranslation([...ALL_NAMESPACES, "audit"]);

    return (
      <AuditPage title={t("audit:navigation_family_title")}>
        {/* State Expression Audit */}
        <ComparisonGrid title={t("audit:state_expression_check")}>
          <ComponentGroup label={t("audit:label_stepper")}>
            <Stepper
              current={1}
              steps={[
                { title: t("audit:label_step_completed"), intent: "finish" },
                { title: t("audit:label_step_current"), intent: "process" },
                { title: t("audit:label_step_pending"), intent: "wait" },
              ]}
            />
          </ComponentGroup>

          <ComponentGroup label={t("audit:label_progress")}>
            <Stack gap="md">
              <Progress value={100} intent="success" label={t("audit:label_progress_success")} showValue />
              <Progress value={60} intent="primary" label={t("audit:label_progress_primary")} showValue />
              <Progress value={30} intent="warning" label={t("audit:label_progress_warning")} showValue />
              <Progress value={70} intent="danger" label={t("audit:label_progress_error")} showValue />
            </Stack>
          </ComponentGroup>
        </ComparisonGrid>

        {/* Active Contrast & Clickable Area Audit */}
        <ComparisonGrid title={\`\${t("audit:active_contrast_check")} & \${t("audit:clickable_area_check")}\`}>
          <ComponentGroup label={t("audit:label_tabs")}>
            <Tabs defaultValue="1">
              <TabsList>
                <TabsTrigger value="1">{t("audit:nav_tab_active")}</TabsTrigger>
                <TabsTrigger value="2">{t("audit:nav_tab_default")}</TabsTrigger>
                <TabsTrigger value="3" disabled>{t("audit:nav_tab_disabled")}</TabsTrigger>
              </TabsList>
              <TabsContent value="1">
                <Box p="md"><Text>{t("audit:nav_active_content")}</Text></Box>
              </TabsContent>
              <TabsContent value="2">
                <Box p="md"><Text>{t("audit:nav_default_content")}</Text></Box>
              </TabsContent>
            </Tabs>
          </ComponentGroup>

          <ComponentGroup label={t("audit:label_pagination")}>
            <Pagination
              total={100}
              current={1}
              showSizeChanger
              showQuickJumper
              showTotal={(total) => \`Total \${total} items\`}
            />
          </ComponentGroup>

          <ComponentGroup label={t("audit:label_menubar")} align="start">
            <Menubar aria-label={t("audit:sample_menubar_label")}>
              <Menubar.Menu value="file">
                <Menubar.Trigger>{t("audit:sample_menubar_file")}</Menubar.Trigger>
                <Menubar.Content>
                  <Menubar.Item>{t("audit:sample_menubar_new")}</Menubar.Item>
                  <Menubar.Item>{t("audit:sample_menubar_open")}</Menubar.Item>
                </Menubar.Content>
              </Menubar.Menu>
              <Menubar.Menu value="edit">
                <Menubar.Trigger>{t("action.edit")}</Menubar.Trigger>
                <Menubar.Content>
                  <Menubar.Item>{t("action.copy")}</Menubar.Item>
                  <Menubar.Item>{t("action.delete")}</Menubar.Item>
                </Menubar.Content>
              </Menubar.Menu>
            </Menubar>
          </ComponentGroup>

          <ComponentGroup label={t("audit:label_skiplink")}>
            <SkipLink href="#audit-nav-breadcrumbs" />
          </ComponentGroup>

          <ComponentGroup label={t("audit:label_breadcrumbs")}>
            <div id="audit-nav-breadcrumbs">
              <Breadcrumb
                items={[
                  { label: "Home", href: "/" },
                  { label: "Category", href: "/category" },
                  { label: t("audit:nav_current_page") },
                ]}
              />
            </div>
          </ComponentGroup>
        </ComparisonGrid>
      </AuditPage>
    );
  },
}`,...I.parameters?.docs?.source}}}})))()}R();export{I as Overview,L as __namedExportsOrder,F as default};