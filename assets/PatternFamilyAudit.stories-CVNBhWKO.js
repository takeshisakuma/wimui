"use client";
import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{An as c,Bn as e,Ir as d,Un as l,Vn as a,zn as o}from"./iframe-D8bTw1uu.js";import{n as s,t}from"./Box-BVsmZbhA.js";import{i,n as u,r,t as f}from"./AuditUtils-Ce0J9cEA.js";import{n as p,r as m}from"./AI.stories-BqaKIiEV.js";import{r as h,t as g}from"./Marketing.stories-B7x1gFra.js";var _,v,y,b;function x(){return(x=n((()=>{d(),a(),e(),s(),i(),m(),h(),_=c(),v={title:`Audit/PatternFamily`,parameters:{layout:`fullscreen`}},y={render:()=>{let{t:n}=l([...o,`audit`]);return _.jsxs(f,{title:n(`audit:pattern_family_title`),children:[_.jsx(u,{title:n(`audit:label_artifacts_canvas`),children:_.jsx(r,{label:n(`audit:pattern_artifacts_layout`),noStack:!0,children:_.jsx(t,{style:{height:`100vh`,overflow:`hidden`},children:_.jsx(p.render,{})})})}),_.jsx(u,{title:n(`audit:label_feature_comparison`),children:_.jsx(r,{label:n(`audit:pattern_feature_comp_label`),noStack:!0,children:_.jsx(t,{children:_.jsx(g.render,{})})})}),_.jsx(u,{title:n(`audit:pattern_responsive_title`),children:_.jsx(r,{label:n(`audit:pattern_mobile_artifacts`),noStack:!0,children:_.jsx(t,{style:{width:`100%`,maxWidth:`375px`,height:`400px`,overflow:`hidden`,margin:`0 auto`},children:_.jsx(p.render,{isMobile:!0})})})})]})}},b=[`Overview`],y.parameters={...y.parameters,docs:{...y.parameters?.docs,source:{originalSource:`{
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
                <ArtifactsCanvas.render />
             </Box>
          </ComponentGroup>
        </ComparisonGrid>

        {/* FeatureComparison (Advanced) Audit */}
        <ComparisonGrid title={t("audit:label_feature_comparison")}>
          <ComponentGroup label={t("audit:pattern_feature_comp_label")} noStack>
             <Box>
                {/* @ts-expect-error - Storybook render function */}
                <FeatureComparison.render />
             </Box>
          </ComponentGroup>
        </ComparisonGrid>

        {/* Responsive Check */}
        <ComparisonGrid title={t("audit:pattern_responsive_title")}>
          <ComponentGroup label={t("audit:pattern_mobile_artifacts")} noStack>
             <Box style={{ width: "100%", maxWidth: "375px", height: "400px", overflow: "hidden", margin: "0 auto" }}>
                {/* @ts-expect-error - Storybook render function */}
                <ArtifactsCanvas.render isMobile={true} />
             </Box>
          </ComponentGroup>
        </ComparisonGrid>
      </AuditPage>
    );
  },
}`,...y.parameters?.docs?.source}}}})))()}x();export{y as Overview,b as __namedExportsOrder,v as default};