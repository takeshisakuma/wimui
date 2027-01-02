"use client";
import{a as e,n}from"./rolldown-runtime-Dxh6kD9_.js";import{An as l,Bn as P,Ir as M,Un as a,Vn as o,zn as s}from"./iframe-D8bTw1uu.js";import{n as c,t}from"./Box-BVsmZbhA.js";import{n as u,t as d}from"./Flex-C-_ntv1j.js";import{n as f,t as p}from"./Grid-B71jt78K.js";import{n as m,t as h}from"./Group-ClMzt99r.js";import{n as g,t as _}from"./Header-BoJmxHkJ.js";import{n as v,t as y}from"./Stack-DvKwdXtM.js";import{n as b,t as x}from"./Button-DQ0ARmtm.js";import{n as S,t as C}from"./Card-DFtHEr78.js";import{n as w,t as T}from"./Title-B3awPmsv.js";import{n as E,t as D}from"./Text-DakNlzSq.js";import{n as O,t as k}from"./Skeleton-BlBTpJEK.js";import{n as A,t as j}from"./Avatar-NYrouexf.js";import{i,n as N,r,t as F}from"./AuditUtils-Ce0J9cEA.js";var I,L,R,z,B,V;function H(){return(H=n((()=>{I=e(M(),1),o(),P(),S(),O(),v(),c(),E(),w(),f(),g(),b(),A(),m(),u(),i(),L=l(),R={title:`Audit/AestheticsFamily`,parameters:{layout:`fullscreen`}},z=({transition:e})=>{let[n,l]=I.useState(!1);return I.useEffect(()=>{let e=window.setInterval(()=>l(e=>!e),1500);return()=>window.clearInterval(e)},[]),L.jsx(t,{className:`motion-track`,children:L.jsx(t,{className:`motion-ball`,style:{left:n?`var(--motion-travel)`:0,transition:e}})})},B={render:()=>{let{t:e}=a([...s,`audit`]);return L.jsxs(F,{title:e(`audit:aesthetics_family_title`),children:[L.jsxs(N,{title:e(`audit:glass_tokenization_variants`),children:[L.jsx(r,{label:e(`audit:glass_levels_label`),align:`stretch`,children:L.jsx(t,{style:{backgroundImage:`linear-gradient(45deg, #f3f4f6 25%, transparent 25%, transparent 75%, #f3f4f6 75%, #f3f4f6), linear-gradient(45deg, #f3f4f6 25%, #fff 25%, #fff 75%, #f3f4f6 75%, #f3f4f6)`,backgroundSize:`20px 20px`,backgroundPosition:`0 0, 10px 10px`,padding:`2rem`,borderRadius:`var(--wim-radius-lg)`},children:L.jsxs(y,{gap:`xl`,children:[L.jsxs(C,{className:`glass-sm`,padding:`md`,children:[L.jsx(T,{tag:`h4`,size:`md`,children:`Glass Sm`}),L.jsx(D,{size:`sm`,children:e(`audit:aesthetics_glass_sm_desc`)})]}),L.jsxs(C,{className:`glass-md`,padding:`md`,children:[L.jsx(T,{tag:`h4`,size:`md`,children:`Glass Md`}),L.jsx(D,{size:`sm`,children:e(`audit:aesthetics_glass_md_desc`)})]}),L.jsxs(C,{className:`glass-lg`,padding:`md`,children:[L.jsx(T,{tag:`h4`,size:`md`,children:`Glass Lg`}),L.jsx(D,{size:`sm`,children:e(`audit:aesthetics_glass_lg_desc`)})]})]})})}),L.jsx(r,{label:e(`audit:interactive_glass_label`),align:`stretch`,children:L.jsxs(p,{cols:2,gap:`md`,children:[L.jsxs(C,{variant:`glass`,interactive:!0,padding:`md`,children:[L.jsx(D,{weight:`bold`,children:e(`audit:aesthetics_hover_me`)}),L.jsx(D,{size:`xs`,children:e(`audit:aesthetics_hover_me_desc`)})]}),L.jsxs(C,{variant:`glass`,interactive:!0,padding:`md`,children:[L.jsx(D,{weight:`bold`,children:e(`audit:aesthetics_tap_me`)}),L.jsx(D,{size:`xs`,children:e(`audit:aesthetics_tap_me_desc`)})]})]})})]}),L.jsxs(N,{title:e(`audit:refined_skeleton_motion`),children:[L.jsx(r,{label:e(`audit:skeleton_shimmer_refinement`),align:`stretch`,children:L.jsx(C,{padding:`md`,children:L.jsxs(y,{gap:`md`,children:[L.jsxs(h,{gap:`md`,children:[L.jsx(k,{variant:`circle`,width:48,height:48,animation:`wave`}),L.jsxs(y,{gap:`xs`,style:{flex:1},children:[L.jsx(k,{variant:`text`,width:`60%`,height:20,animation:`wave`}),L.jsx(k,{variant:`text`,width:`40%`,height:16,animation:`wave`})]})]}),L.jsx(k,{variant:`rect`,height:120,animation:`wave`}),L.jsx(k,{variant:`text`,height:16,animation:`wave`}),L.jsx(k,{variant:`text`,height:16,animation:`wave`}),L.jsx(k,{variant:`text`,width:`80%`,height:16,animation:`wave`})]})})}),L.jsx(r,{label:e(`audit:motion_easing_emphasized`),align:`stretch`,children:L.jsxs(y,{gap:`md`,children:[L.jsxs(t,{children:[L.jsx(D,{size:`xs`,style:{marginBottom:`var(--wim-spacing-xs)`},children:e(`audit:aesthetics_motion_entrance`)}),L.jsx(z,{transition:`var(--wim-transition-entrance)`})]}),L.jsxs(t,{children:[L.jsx(D,{size:`xs`,style:{marginBottom:`var(--wim-spacing-xs)`},children:e(`audit:aesthetics_motion_exit`)}),L.jsx(z,{transition:`var(--wim-transition-exit)`})]}),L.jsxs(t,{children:[L.jsx(D,{size:`xs`,style:{marginBottom:`var(--wim-spacing-xs)`},children:e(`audit:aesthetics_motion_layout`)}),L.jsx(z,{transition:`var(--wim-layout-transition)`})]}),L.jsx(`style`,{children:`
                  .motion-track {
                    --motion-travel: 12.5rem; /* 移動距離 200px（PC とスマホで同じ） */
                    height: 8px;
                    width: 17.5rem; /* 280px ＝ 移動 200px ＋ 玉 40px ＋ 行き過ぎの余白 40px */
                    max-width: 100%;
                    background: var(--wim-color-surface-variant);
                    border-radius: 4px;
                    position: relative;
                    overflow: hidden;
                  }
                  .motion-ball {
                    position: absolute;
                    height: 100%;
                    width: 40px;
                    background: var(--wim-color-primary);
                    border-radius: 4px;
                  }
                `})]})})]}),L.jsx(N,{title:e(`audit:aesthetics_oklch_shadows_title`),children:L.jsxs(r,{label:e(`audit:aesthetics_standard_shadows_label`),direction:`row`,wrap:!0,gap:`xl`,children:[L.jsx(t,{p:`lg`,radius:`md`,style:{background:`var(--wim-color-surface)`,boxShadow:`var(--wim-shadow-sm)`},children:L.jsx(D,{size:`xs`,children:`Shadow SM`})}),L.jsx(t,{p:`lg`,radius:`md`,style:{background:`var(--wim-color-surface)`,boxShadow:`var(--wim-shadow-md)`},children:L.jsx(D,{size:`xs`,children:`Shadow MD`})}),L.jsx(t,{p:`lg`,radius:`md`,style:{background:`var(--wim-color-surface)`,boxShadow:`var(--wim-shadow-lg)`},children:L.jsx(D,{size:`xs`,children:`Shadow LG`})})]})}),L.jsx(N,{title:e(`audit:integrated_application_label`),children:L.jsx(r,{label:e(`audit:glass_header_skeleton_content`),align:`stretch`,children:L.jsxs(t,{style:{height:`400px`,border:`1px solid var(--wim-color-border)`,borderRadius:`var(--wim-radius-lg)`,overflow:`hidden`,position:`relative`,background:`url(./images/sample-landscape.png) center / cover no-repeat`},children:[L.jsx(_,{glass:!0,fixed:!1,style:{position:`absolute`,top:0},children:L.jsxs(d,{align:`center`,justify:`between`,style:{height:`100%`,paddingLeft:`var(--wim-spacing-md)`,paddingRight:`var(--wim-spacing-md)`,width:`100%`},children:[L.jsx(T,{tag:`h4`,size:`md`,children:`WIM UI`}),L.jsx(j,{size:`sm`,initials:`WU`})]})}),L.jsx(t,{p:`xl`,pt:`80px`,children:L.jsxs(y,{gap:`lg`,children:[L.jsx(C,{variant:`glass`,padding:`md`,children:L.jsxs(y,{gap:`sm`,children:[L.jsx(k,{variant:`text`,width:`30%`,height:24,animation:`wave`}),L.jsx(k,{variant:`text`,width:`100%`,height:16,animation:`wave`}),L.jsx(k,{variant:`text`,width:`100%`,height:16,animation:`wave`}),L.jsx(k,{variant:`text`,width:`60%`,height:16,animation:`wave`}),L.jsx(x,{size:`sm`,variant:`solid`,style:{alignSelf:`flex-start`,marginTop:`1rem`},children:e(`audit:aesthetics_action_button`)})]})}),L.jsxs(p,{cols:2,gap:`md`,children:[L.jsx(C,{variant:`glass`,padding:`sm`,children:L.jsx(k,{variant:`rect`,height:60,animation:`wave`})}),L.jsx(C,{variant:`glass`,padding:`sm`,children:L.jsx(k,{variant:`rect`,height:60,animation:`wave`})})]})]})})]})})})]})}},V=[`Overview`],B.parameters={...B.parameters,docs:{...B.parameters?.docs,source:{originalSource:`{
  render: () => {
    const { t } = useTranslation([...ALL_NAMESPACES, "audit"]);

    return (
      <AuditPage title={t("audit:aesthetics_family_title")}>
        {/* Glassmorphism Levels */}
        <ComparisonGrid title={t("audit:glass_tokenization_variants")}>
          <ComponentGroup label={t("audit:glass_levels_label")} align="stretch">
            <Box style={{ 
              backgroundImage: "linear-gradient(45deg, #f3f4f6 25%, transparent 25%, transparent 75%, #f3f4f6 75%, #f3f4f6), linear-gradient(45deg, #f3f4f6 25%, #fff 25%, #fff 75%, #f3f4f6 75%, #f3f4f6)",
              backgroundSize: "20px 20px",
              backgroundPosition: "0 0, 10px 10px",
              padding: "2rem",
              borderRadius: "var(--wim-radius-lg)"
            }}>
              <Stack gap="xl">
                {/* i18n-ignore-start — Glass/Shadow はトークン名の表示のため英語のまま */}
                <Card className="glass-sm" padding="md">
                  <Title tag="h4" size="md">Glass Sm</Title>
                  <Text size="sm">{t("audit:aesthetics_glass_sm_desc")}</Text>
                </Card>
                <Card className="glass-md" padding="md">
                  <Title tag="h4" size="md">Glass Md</Title>
                  <Text size="sm">{t("audit:aesthetics_glass_md_desc")}</Text>
                </Card>
                <Card className="glass-lg" padding="md">
                  <Title tag="h4" size="md">Glass Lg</Title>
                  <Text size="sm">{t("audit:aesthetics_glass_lg_desc")}</Text>
                </Card>
                {/* i18n-ignore-end */}
              </Stack>
            </Box>
          </ComponentGroup>

          <ComponentGroup label={t("audit:interactive_glass_label")} align="stretch">
             <Grid cols={2} gap="md">
                <Card variant="glass" interactive padding="md">
                   <Text weight="bold">{t("audit:aesthetics_hover_me")}</Text>
                   <Text size="xs">{t("audit:aesthetics_hover_me_desc")}</Text>
                </Card>
                <Card variant="glass" interactive padding="md">
                   <Text weight="bold">{t("audit:aesthetics_tap_me")}</Text>
                   <Text size="xs">{t("audit:aesthetics_tap_me_desc")}</Text>
                </Card>
             </Grid>
          </ComponentGroup>
        </ComparisonGrid>

        {/* Skeleton & Motion */}
        <ComparisonGrid title={t("audit:refined_skeleton_motion")}>
          <ComponentGroup label={t("audit:skeleton_shimmer_refinement")} align="stretch">
            <Card padding="md">
              <Stack gap="md">
                <Group gap="md">
                  <Skeleton variant="circle" width={48} height={48} animation="wave" />
                  <Stack gap="xs" style={{ flex: 1 }}>
                    <Skeleton variant="text" width="60%" height={20} animation="wave" />
                    <Skeleton variant="text" width="40%" height={16} animation="wave" />
                  </Stack>
                </Group>
                <Skeleton variant="rect" height={120} animation="wave" />
                <Skeleton variant="text" height={16} animation="wave" />
                <Skeleton variant="text" height={16} animation="wave" />
                <Skeleton variant="text" width="80%" height={16} animation="wave" />
              </Stack>
            </Card>
          </ComponentGroup>

          <ComponentGroup label={t("audit:motion_easing_emphasized")} align="stretch">
             <Stack gap="md">
                <Box>
                  <Text size="xs" style={{ marginBottom: "var(--wim-spacing-xs)" }}>{t("audit:aesthetics_motion_entrance")}</Text>
                  <MotionTokenDemo transition="var(--wim-transition-entrance)" />
                </Box>
                
                <Box>
                  <Text size="xs" style={{ marginBottom: "var(--wim-spacing-xs)" }}>{t("audit:aesthetics_motion_exit")}</Text>
                  <MotionTokenDemo transition="var(--wim-transition-exit)" />
                </Box>

                <Box>
                  <Text size="xs" style={{ marginBottom: "var(--wim-spacing-xs)" }}>{t("audit:aesthetics_motion_layout")}</Text>
                  <MotionTokenDemo transition="var(--wim-layout-transition)" />
                </Box>

                <style>{\`
                  .motion-track {
                    --motion-travel: 12.5rem; /* 移動距離 200px（PC とスマホで同じ） */
                    height: 8px;
                    width: 17.5rem; /* 280px ＝ 移動 200px ＋ 玉 40px ＋ 行き過ぎの余白 40px */
                    max-width: 100%;
                    background: var(--wim-color-surface-variant);
                    border-radius: 4px;
                    position: relative;
                    overflow: hidden;
                  }
                  .motion-ball {
                    position: absolute;
                    height: 100%;
                    width: 40px;
                    background: var(--wim-color-primary);
                    border-radius: 4px;
                  }
                \`}</style>
             </Stack>
          </ComponentGroup>
        </ComparisonGrid>

        {/* Dynamic Shadows */}
        <ComparisonGrid title={t("audit:aesthetics_oklch_shadows_title")}>
          <ComponentGroup label={t("audit:aesthetics_standard_shadows_label")} direction="row" wrap gap="xl">
            {/* i18n-ignore-start — Shadow はトークン名の表示のため英語のまま */}
            <Box p="lg" radius="md" style={{ background: "var(--wim-color-surface)", boxShadow: "var(--wim-shadow-sm)" }}>
              <Text size="xs">Shadow SM</Text>
            </Box>
            <Box p="lg" radius="md" style={{ background: "var(--wim-color-surface)", boxShadow: "var(--wim-shadow-md)" }}>
              <Text size="xs">Shadow MD</Text>
            </Box>
            <Box p="lg" radius="md" style={{ background: "var(--wim-color-surface)", boxShadow: "var(--wim-shadow-lg)" }}>
              <Text size="xs">Shadow LG</Text>
            </Box>
            {/* i18n-ignore-end */}
          </ComponentGroup>
        </ComparisonGrid>

        {/* Real World Example */}
        <ComparisonGrid title={t("audit:integrated_application_label")}>
          <ComponentGroup label={t("audit:glass_header_skeleton_content")} align="stretch">
            <Box style={{ 
              height: "400px", 
              border: "1px solid var(--wim-color-border)", 
              borderRadius: "var(--wim-radius-lg)",
              overflow: "hidden",
              position: "relative",
              background: "url(./images/sample-landscape.png) center / cover no-repeat",
            }}>
              <Header glass fixed={false} style={{ position: "absolute", top: 0 }}>
                <Flex align="center" justify="between" style={{ height: "100%", paddingLeft: "var(--wim-spacing-md)", paddingRight: "var(--wim-spacing-md)", width: "100%" }}>
                   {/* T205: \`text-on-primary\`（白）を置いていたが、light の
                       \`--wim-color-glass-bg\` は rgba(255,255,255,.7) ＝ **白の上に白**。
                       axe は fg #ffffff / bg #ffffff / 1:1 と測ったうえで
                       incomplete（＝要目視）に落としていたので、violations だけを
                       見ていた CI では 4 か月見えないままだった。ガラスの面は
                       テーマで明暗が反転するので、意味トークンに任せる。 */}
                   {/* i18n-ignore-next-line — ブランド名 */}
                   <Title tag="h4" size="md">WIM UI</Title>
                   <Avatar size="sm" initials="WU" />
                </Flex>
              </Header>
              <Box p="xl" pt="80px">
                 <Stack gap="lg">
                    <Card variant="glass" padding="md">
                       <Stack gap="sm">
                          <Skeleton variant="text" width="30%" height={24} animation="wave" />
                          <Skeleton variant="text" width="100%" height={16} animation="wave" />
                          <Skeleton variant="text" width="100%" height={16} animation="wave" />
                          <Skeleton variant="text" width="60%" height={16} animation="wave" />
                          <Button size="sm" variant="solid" style={{ alignSelf: "flex-start", marginTop: "1rem" }}>
                             {t("audit:aesthetics_action_button")}
                          </Button>
                       </Stack>
                    </Card>
                    <Grid cols={2} gap="md">
                       <Card variant="glass" padding="sm">
                          <Skeleton variant="rect" height={60} animation="wave" />
                       </Card>
                       <Card variant="glass" padding="sm">
                          <Skeleton variant="rect" height={60} animation="wave" />
                       </Card>
                    </Grid>
                 </Stack>
              </Box>
            </Box>
          </ComponentGroup>
        </ComparisonGrid>
      </AuditPage>
    );
  },
}`,...B.parameters?.docs?.source}}}})))()}H();export{B as Overview,V as __namedExportsOrder,R as default};