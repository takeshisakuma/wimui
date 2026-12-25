"use client";
import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{Ln as t,On as n,Pr as r,Rn as i,Vn as a,zn as o}from"./iframe-CvmJBRe3.js";import{n as s,t as c}from"./Box-CavVxTkV.js";import{n as l,t as u}from"./Grid-BujuGDO6.js";import{i as d,n as f,r as p,t as m}from"./AuditUtils-ShzDF1sM.js";import{n as h,r as g}from"./AI.stories-DwMGv1T9.js";import{i as _,n as v,t as y}from"./Marketing.stories-BLKMjWdf.js";var b,x,S,C;function w(){return(w=e((()=>{r(),o(),i(),s(),l(),d(),g(),_(),b=n(),x={title:`Audit/PatternFamily`,parameters:{layout:`fullscreen`}},S={render:()=>{let{t:e}=a([...t,`audit`]);return b.jsxs(m,{title:e(`audit:pattern_family_title`),children:[b.jsx(f,{title:e(`audit:label_artifacts_canvas`),children:b.jsx(p,{label:e(`audit:pattern_artifacts_layout`),noStack:!0,children:b.jsx(c,{style:{height:`100vh`,overflow:`hidden`},children:b.jsx(h.render,{})})})}),b.jsx(f,{title:e(`audit:pattern_comparison_std_title`),children:b.jsx(p,{label:e(`audit:pattern_comparison_std_label`),noStack:!0,children:b.jsx(c,{children:b.jsx(y.render,{})})})}),b.jsx(f,{title:e(`audit:label_feature_comparison`),children:b.jsx(p,{label:e(`audit:pattern_feature_comp_label`),noStack:!0,children:b.jsx(c,{children:b.jsx(v.render,{})})})}),b.jsx(f,{title:e(`audit:pattern_responsive_title`),children:b.jsxs(u,{cols:{base:1,lg:2},gap:`xl`,children:[b.jsx(p,{label:e(`audit:pattern_mobile_artifacts`),noStack:!0,children:b.jsx(c,{style:{width:`100%`,maxWidth:`375px`,height:`400px`,overflow:`hidden`,margin:`0 auto`},children:b.jsx(h.render,{isMobile:!0})})}),b.jsx(p,{label:e(`audit:pattern_mobile_comparison`),noStack:!0,children:b.jsx(c,{style:{width:`100%`,maxWidth:`375px`,margin:`0 auto`},children:b.jsx(y.render,{})})})]})})]})}},C=[`Overview`],S.parameters={...S.parameters,docs:{...S.parameters?.docs,source:{originalSource:`{
  render: () => {
    const { t } = useTranslation([...ALL_NAMESPACES, "audit"]);

    return (
      <AuditPage title={t("audit:pattern_family_title")}>
        {/* ArtifactsCanvas Audit */}
        <ComparisonGrid title={t("audit:label_artifacts_canvas")}>
          <ComponentGroup label={t("audit:pattern_artifacts_layout")} noStack>
             {/* 高さは、中の画面と同じ 100vh にする（CI-18）。以前は 600px で切っていたので、中の画面
                 （高さ 100vh）の下が隠れ、隠れた部分の箱が次の節のラベルに重なっていた。見た目では
                 切り取られているが、axe は箱の位置で重なりを見るので、ラベルのコントラストを測らなかった。 */}
             <Box style={{ height: "100vh", overflow: "hidden" }}>
                {/* @ts-expect-error - Storybook render function */}
                <ArtifactsStories.ArtifactsCanvas.render />
             </Box>
          </ComponentGroup>
        </ComparisonGrid>

        {/* ComparisonTable (Original) Audit */}
        <ComparisonGrid title={t("audit:pattern_comparison_std_title")}>
          <ComponentGroup label={t("audit:pattern_comparison_std_label")} noStack>
             <Box>
                {/* @ts-expect-error - Storybook render function */}
                <FeatureStories.ComparisonTable.render />
             </Box>
          </ComponentGroup>
        </ComparisonGrid>

        {/* FeatureComparison (Advanced) Audit */}
        <ComparisonGrid title={t("audit:label_feature_comparison")}>
          <ComponentGroup label={t("audit:pattern_feature_comp_label")} noStack>
             <Box>
                {/* @ts-expect-error - Storybook render function */}
                <FeatureStories.FeatureComparison.render />
             </Box>
          </ComponentGroup>
        </ComparisonGrid>

        {/* Responsive Check */}
        <ComparisonGrid title={t("audit:pattern_responsive_title")}>
           <Grid cols={{ base: 1, lg: 2 }} gap="xl">
              <ComponentGroup label={t("audit:pattern_mobile_artifacts")} noStack>
                 <Box style={{ width: "100%", maxWidth: "375px", height: "400px", overflow: "hidden", margin: "0 auto" }}>
                    {/* @ts-expect-error - Storybook render function */}
                    <ArtifactsStories.ArtifactsCanvas.render isMobile={true} />
                 </Box>
              </ComponentGroup>
              <ComponentGroup label={t("audit:pattern_mobile_comparison")} noStack>
                 <Box style={{ width: "100%", maxWidth: "375px", margin: "0 auto" }}>
                    {/* @ts-expect-error - Storybook render function */}
                    <FeatureStories.ComparisonTable.render />
                 </Box>
              </ComponentGroup>
           </Grid>
        </ComparisonGrid>
      </AuditPage>
    );
  },
}`,...S.parameters?.docs?.source}}}})))()}w();export{S as Overview,C as __namedExportsOrder,x as default};