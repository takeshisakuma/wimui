import React, { useState } from "react";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { useTranslation } from "react-i18next";
import { ALL_NAMESPACES } from "../../i18nConstants";
import { openWith } from "../../playOpen";
import {
  Box,
  Button,
  Group,
  SearchInput,
  Stack,
  Stats,
  Tour,
} from "wimui";

const meta: Meta<typeof Tour> = {
  title: "Components/Overlays/Tour",
  component: Tour,
};

export default meta;
type Story = StoryObj<typeof Tour>;

// `only` は撮影用に 1 手順だけにする。"left" は T354（右端のヘルプのボタンを左向きで指す）、
// "missing" は指す相手が画面に無い手順。
const renderTour = (only?: "left" | "missing") =>
  function Render(args: React.ComponentProps<typeof Tour>) {
    const { t } = useTranslation(ALL_NAMESPACES);
    const [open, setOpen] = useState(false);
    const allSteps = [
      {
        target: "#tour-step-1",
        title: t("story.tour_welcome_title"),
        description: t("story.tour_welcome_desc"),
        placement: "bottom" as const,
      },
      {
        target: "#tour-step-2",
        title: t("story.tour_feature_title"),
        description: t("story.tour_feature_desc"),
        placement: "right" as const,
      },
      {
        target: "#tour-step-3",
        title: t("story.tour_help_title"),
        description: t("story.tour_help_desc"),
        placement: "top" as const,
      },
    ];
    const steps =
      only === "left"
        ? [{ ...allSteps[2], placement: "left" as const }]
        : only === "missing"
          ? [{ ...allSteps[0], target: "#tour-step-missing" }]
          : allSteps;

    return (
      <Box p="5xl">
        <Stack gap="5xl">
          <Group justify="between" align="center" wrap="wrap" gap="md">
            <div id="tour-step-1">
              {/* placeholder は入力例、aria-label は欄の説明。同じキーを流用すると
                  スクリーンリーダーに「Q3 ロードマップ」という欄名が読まれてしまう。 */}
              <SearchInput
                width="md"
                placeholder={t("story.tour_search_placeholder")}
                aria-label={t("story.tour_search_label")}
              />
            </div>
            <Button onClick={() => setOpen(true)}>{t("story.tour_start")}</Button>
          </Group>

          <Box id="tour-step-2" w="var(--wim-width-sm)">
            <Stats>
              <Stats.Label>{t("story.tour_stats_label")}</Stats.Label>
              <Stats.Value>4,281</Stats.Value>
              <Stats.Description>{t("story.tour_stats_caption")}</Stats.Description>
            </Stats>
          </Box>

          <Group justify="end">
            <div id="tour-step-3">
              <Button variant="ghost" size="sm" icon="HelpCircleIcon">
                {t("story.tour_help_action")}
              </Button>
            </div>
          </Group>
        </Stack>

        <Tour
          {...args}
          open={open}
          steps={steps}
          onClose={() => setOpen(false)}
        />
      </Box>
    );
  };

export const Default: Story = {
  render: renderTour(),
};

// 開いた姿。ほかのストーリーは閉じたまま撮られるので、開いた中身を変えても VRT と a11y の CI が
// 動かなかった（T293）。docs ページには載せない（play は docs では走らず、defaultOpen はページを開いた瞬間に開く）。
export const Open: Story = {
  ...Default,
  // 開始のボタンは、ツアーの対象（#tour-step-*）の外にある最初のボタン。
  play: openWith("click", 'button:not([id^="tour-step"] button)', ".wim-tour"),
};

// T354: この値はどのストーリーにも描かれていなかった（変えても VRT と a11y の CI が赤を出さない）。
// docs ページには載せない（撮るためのストーリー。`scripts/story-docs-baseline.json`）。
export const OpenLeft: Story = {
  render: renderTour("left"),
  play: openWith("click", 'button:not([id^="tour-step"] button)', ".wim-tour"),
};

// 指す相手が画面に無いとき。以前は暗くなるだけで、説明も進むボタンも出なかった。
// docs ページには載せない（撮るためのストーリー。`scripts/story-docs-baseline.json`）。
export const OpenMissingTarget: Story = {
  render: renderTour("missing"),
  play: openWith("click", 'button:not([id^="tour-step"] button)', ".wim-tour"),
};
