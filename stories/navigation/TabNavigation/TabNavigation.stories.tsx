import React from "react";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { TabNavigation } from "wimui";
import { useTranslation } from "react-i18next";
import { ALL_NAMESPACES } from "../../i18nConstants";
import { Icon } from "wimui";


const meta: Meta<typeof TabNavigation> = {
  title: "Components/Navigation Elements/TabNavigation",
  component: TabNavigation,
  parameters: {
    layout: "padded",
  },

  argTypes: {
    variant: { control: "select", options: ["underline", "pill", "contained"] },
    align: {
      control: "select",
      options: ["start", "center", "end", "justify"],
    },
    size: { control: "radio", options: ["sm", "md", "lg"] },
  },
};

export default meta;
type Story = StoryObj<typeof TabNavigation>;

export const Default: Story = {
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
};

// T280: この値はどのストーリーにも描かれていなかった（変えても VRT が赤を出さない）。
export const Sizes: Story = {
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
};

export const Pills: Story = {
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
};

export const Contained: Story = {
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
};

export const WithIcons: Story = {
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
};

// T467: ここで描く値は、どのストーリーにも写っていなかった（変えても VRT と a11y の CI が赤を出さない）。
// docs ページには載せない（撮るためのストーリー。`scripts/story-docs-baseline.json`）。
export const Alignments: Story = {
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
};
