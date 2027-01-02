"use client";
import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{An as c,Bn as s,Ir as T,Un as C,Vn as x,zn as o}from"./iframe-D8bTw1uu.js";import{n,t}from"./Box-BVsmZbhA.js";import{n as l,t as u}from"./InteractiveArea-CwXUEy1N.js";import{n as d,t as f}from"./Stack-DvKwdXtM.js";import{n as p,t as m}from"./Text-DakNlzSq.js";import{n as h,t as g}from"./Dropzone-C0GcXXF4.js";import{n as _,t as v}from"./SignaturePad-BQwBt0we.js";import{n as y,t as b}from"./ImageCropper-Bd5ezl4G.js";import{a,t as S}from"./ContextMenu-imXQVfjs.js";import{i,n as w,r,t as E}from"./AuditUtils-Ce0J9cEA.js";import{n as D,t as O}from"./RichTextEditor-BZKgb368.js";var k;function A(){return(A=e((()=>{k=`data:image/svg+xml,%3csvg%20xmlns='http://www.w3.org/2000/svg'%20viewBox='0%200%201200%20675'%20width='1200'%20height='675'%3e%3cdefs%3e%3clinearGradient%20id='sky'%20x1='0'%20y1='0'%20x2='0'%20y2='1'%3e%3cstop%20offset='0%25'%20stop-color='%238EC5E8'/%3e%3cstop%20offset='100%25'%20stop-color='%23D4E9F7'/%3e%3c/linearGradient%3e%3clinearGradient%20id='gr'%20x1='0'%20y1='0'%20x2='0'%20y2='1'%3e%3cstop%20offset='0%25'%20stop-color='%233E6B4F'/%3e%3cstop%20offset='100%25'%20stop-color='%2322422F'/%3e%3c/linearGradient%3e%3c/defs%3e%3crect%20width='1200'%20height='675'%20fill='url(%23sky)'/%3e%3ccircle%20cx='936'%20cy='176'%20r='68'%20fill='%23FFF3C4'%20fill-opacity='0.9'/%3e%3cpath%20d='M0%20459%20L312%20270%20L552%20446%20L792%20230%20L1200%20486%20L1200%20675%20L0%20675%20Z'%20fill='url(%23gr)'/%3e%3c/svg%3e`})))()}var j,M,N,P;function F(){return(F=e((()=>{T(),x(),s(),h(),_(),y(),a(),l(),d(),p(),n(),D(),j=c(),i(),A(),M={title:`Audit/InteractionFamily`,parameters:{layout:`fullscreen`}},N={render:()=>{let{t:e}=C([...o,`audit`]);return j.jsxs(E,{title:e(`audit:interaction_family_title`),children:[j.jsxs(w,{title:e(`audit:label_surface_comparison`),children:[j.jsx(r,{label:e(`audit:label_dropzone`),children:j.jsx(g,{})}),j.jsx(r,{label:e(`audit:label_signature_pad`),children:j.jsx(v,{width:800,height:300})}),j.jsx(r,{label:e(`audit:label_image_cropper`),children:j.jsx(t,{style:{height:`400px`,position:`relative`,background:`var(--wim-color-surface-subtle)`,borderRadius:`var(--wim-radius-md)`,overflow:`hidden`},children:j.jsx(b,{src:k,aspectRatio:16/9})})}),j.jsx(r,{label:e(`audit:label_rich_text_editor`),children:j.jsx(O,{placeholder:e(`audit:interaction_placeholder_project`),minHeight:200,fullWidth:!0})}),j.jsx(r,{label:e(`audit:label_context_menu`),children:j.jsx(S,{menu:j.jsxs(j.Fragment,{children:[j.jsx(S.Item,{children:`Action 1`}),j.jsx(S.Item,{children:`Action 2`}),j.jsx(S.Divider,{}),j.jsx(S.Item,{danger:!0,children:`Delete`})]}),children:j.jsx(t,{style:{height:`150px`,display:`flex`,alignItems:`center`,justifyContent:`center`,border:`2px dashed var(--wim-color-border)`,borderRadius:`var(--wim-radius-md)`,cursor:`context-menu`,background:`var(--wim-color-surface)`,width:`100%`},children:j.jsx(m,{color:`text-secondary`,children:e(`audit:interaction_context_trigger`)})})})})]}),j.jsxs(w,{title:e(`audit:label_surface_comparison`)+` (InteractiveArea)`,children:[j.jsx(r,{label:e(`audit:interaction_dashed_default`),children:j.jsx(u,{variant:`dashed`,description:e(`audit:interaction_dashed_surface`)})}),j.jsx(r,{label:e(`audit:interaction_solid_label`),children:j.jsx(u,{variant:`solid`,description:e(`audit:interaction_solid_surface`)})}),j.jsx(r,{label:e(`audit:interaction_muted_bg`),children:j.jsx(u,{variant:`dashed`,bgVariant:`muted`,description:e(`audit:interaction_muted_surface`)})}),j.jsx(r,{label:e(`audit:interaction_dragging`),children:j.jsx(u,{variant:`dashed`,isDragging:!0,description:e(`audit:interaction_dragging_desc`)})})]}),j.jsxs(t,{m:`lg`,children:[j.jsx(m,{color:`text-secondary`,size:`sm`,style:{marginBottom:`var(--wim-spacing-md)`},children:e(`audit:label_border_style_check`)}),j.jsx(f,{gap:`lg`,children:j.jsxs(f,{direction:`row`,gap:`md`,align:`start`,children:[j.jsxs(t,{p:`md`,radius:`md`,style:{border:`2px dashed var(--wim-color-primary)`,flex:1},children:[j.jsx(m,{size:`sm`,weight:`bold`,color:`primary`,children:e(`audit:interaction_dashed_title`)}),j.jsx(m,{size:`xs`,color:`text-secondary`,children:e(`audit:interaction_dashed_desc`)})]}),j.jsxs(t,{p:`md`,radius:`md`,style:{border:`1px solid var(--wim-color-border)`,flex:1},children:[j.jsx(m,{size:`sm`,weight:`bold`,children:e(`audit:interaction_solid_title`)}),j.jsx(m,{size:`xs`,color:`text-secondary`,children:e(`audit:interaction_solid_desc`)})]})]})})]})]})}},P=[`Overview`],N.parameters={...N.parameters,docs:{...N.parameters?.docs,source:{originalSource:`{
  render: () => {
    const { t } = useTranslation([...ALL_NAMESPACES, "audit"]);

    return (
      <AuditPage title={t("audit:interaction_family_title")}>
        {/* Surface Comparison */}
        <ComparisonGrid title={t("audit:label_surface_comparison")}>
          <ComponentGroup label={t("audit:label_dropzone")}>
            <Dropzone />
          </ComponentGroup>

          <ComponentGroup label={t("audit:label_signature_pad")}>
            <SignaturePad width={800} height={300} />
          </ComponentGroup>

          <ComponentGroup label={t("audit:label_image_cropper")}>
            <Box style={{ height: "400px", position: "relative", background: "var(--wim-color-surface-subtle)", borderRadius: "var(--wim-radius-md)", overflow: "hidden" }}>
               <ImageCropper
                src={sceneWide}
                aspectRatio={16 / 9}
              />
            </Box>
          </ComponentGroup>

          <ComponentGroup label={t("audit:label_rich_text_editor")}>
            <RichTextEditor placeholder={t("audit:interaction_placeholder_project")} minHeight={200} fullWidth />
          </ComponentGroup>

          <ComponentGroup label={t("audit:label_context_menu")}>
            <ContextMenu
              menu={
                <>
                  <ContextMenu.Item>Action 1</ContextMenu.Item>
                  <ContextMenu.Item>Action 2</ContextMenu.Item>
                  <ContextMenu.Divider />
                  <ContextMenu.Item danger>Delete</ContextMenu.Item>
                </>
              }
            >
              <Box
                style={{
                  height: "150px",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  border: "2px dashed var(--wim-color-border)",
                  borderRadius: "var(--wim-radius-md)",
                  cursor: "context-menu",
                  background: "var(--wim-color-surface)",
                  width: "100%",
                }}
              >
                <Text color="text-secondary">{t("audit:interaction_context_trigger")}</Text>
              </Box>
            </ContextMenu>
          </ComponentGroup>
        </ComparisonGrid>

        {/* Core Surface Comparison (InteractiveArea) */}
        <ComparisonGrid title={t("audit:label_surface_comparison") + " (InteractiveArea)"}>
          <ComponentGroup label={t("audit:interaction_dashed_default")}>
            <InteractiveArea variant="dashed" description={t("audit:interaction_dashed_surface")} />
          </ComponentGroup>
          <ComponentGroup label={t("audit:interaction_solid_label")}>
            <InteractiveArea variant="solid" description={t("audit:interaction_solid_surface")} />
          </ComponentGroup>
          <ComponentGroup label={t("audit:interaction_muted_bg")}>
            <InteractiveArea variant="dashed" bgVariant="muted" description={t("audit:interaction_muted_surface")} />
          </ComponentGroup>
          <ComponentGroup label={t("audit:interaction_dragging")}>
            <InteractiveArea variant="dashed" isDragging description={t("audit:interaction_dragging_desc")} />
          </ComponentGroup>
        </ComparisonGrid>

        {/* Border and Active States Audit */}
        <Box m="lg">
           <Text color="text-secondary" size="sm" style={{ marginBottom: "var(--wim-spacing-md)" }}>
            {t("audit:label_border_style_check")}
          </Text>
          <Stack gap="lg">
            <Stack direction="row" gap="md" align="start">
               <Box p="md" radius="md" style={{ border: "2px dashed var(--wim-color-primary)", flex: 1 }}>
                  <Text size="sm" weight="bold" color="primary">{t("audit:interaction_dashed_title")}</Text>
                  <Text size="xs" color="text-secondary">{t("audit:interaction_dashed_desc")}</Text>
               </Box>
               <Box p="md" radius="md" style={{ border: "1px solid var(--wim-color-border)", flex: 1 }}>
                  <Text size="sm" weight="bold">{t("audit:interaction_solid_title")}</Text>
                  <Text size="xs" color="text-secondary">{t("audit:interaction_solid_desc")}</Text>
               </Box>
            </Stack>
          </Stack>
        </Box>
      </AuditPage>
    );
  },
}`,...N.parameters?.docs?.source}}}})))()}F();export{N as Overview,P as __namedExportsOrder,M as default};