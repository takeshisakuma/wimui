import React from "react";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { useTranslation } from "react-i18next";
import { ALL_NAMESPACES } from "../i18nConstants";
import { Box } from "../../src";
import { AuditPage, ComparisonGrid, ComponentGroup } from "./AuditUtils";

// 見比べる画面は、ストーリーから名前で読み込む。`import * as` で読むと、下の `@ts-expect-error` が
// 「そのストーリーはもう無い」という型エラーまで隠し、開いて初めて壊れていると分かる（2027-01-01 に起きた）
import { ArtifactsCanvas } from "../Patterns/AI/AI.stories";
import { FeatureComparison } from "../Patterns/Marketing/Marketing.stories";

const meta: Meta = {
  title: "Audit/PatternFamily",
  parameters: {
    layout: "fullscreen",
  },
};

export default meta;

export const Overview: StoryObj = {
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
};
