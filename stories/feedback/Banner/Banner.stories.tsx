import React from "react";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { useTranslation } from "react-i18next";
import { ALL_NAMESPACES } from "../../i18nConstants";
import { Banner, Button } from "wimui";


const meta: Meta<typeof Banner> = {
  title: "Components/Alerts & Notifications/Banner",
  component: Banner,
  tags: [],
  argTypes: {
    onClose: { action: "closed" },
    icon: { control: "boolean" },
    intent: {
      control: "select",
      options: ["default", "info", "success", "warning", "danger"],
    },
  },
  parameters: {
    layout: "fullscreen",
  },
};

export default meta;
type Story = StoryObj<typeof Banner>;

export const Default: Story = {
  render: function Render(args) {
    const { t } = useTranslation(ALL_NAMESPACES);
    return (
      <Banner
        {...args}
        title={args.title || t("story.banner_cookie_title")}
        description={args.description || t("story.banner_cookie_desc")}
      />
    );
  },
  args: {
    intent: "default",
  },
};

export const Info: Story = {
  render: function Render(args) {
    const { t } = useTranslation(ALL_NAMESPACES);
    return (
      <Banner
        {...args}
        title={args.title || t("story.banner_update_title")}
        description={args.description || t("story.banner_update_desc")}
      />
    );
  },
  args: {
    intent: "info",
  },
};

export const Success: Story = {
  render: function Render(args) {
    const { t } = useTranslation(ALL_NAMESPACES);
    return (
      <Banner
        {...args}
        title={args.title || t("story.alert_success_title")}
        description={args.description || t("story.banner_update_desc")}
      />
    );
  },
  args: {
    intent: "success",
  },
};

export const Warning: Story = {
  render: function Render(args) {
    const { t } = useTranslation(ALL_NAMESPACES);
    return (
      <Banner
        {...args}
        title={args.title || t("story.banner_maint_title")}
        description={args.description || t("story.banner_maint_desc")}
      />
    );
  },
  args: {
    intent: "warning",
  },
};

export const Danger: Story = {
  render: function Render(args) {
    const { t } = useTranslation(ALL_NAMESPACES);
    return (
      <Banner
        {...args}
        title={args.title || t("story.banner_conn_error_title")}
        description={args.description || t("story.banner_conn_error_desc")}
        onClose={args.onClose ?? (() => {})}
      />
    );
  },
  args: {
    intent: "danger",
  },
};

export const WithAction: Story = {
  render: function Render(args) {
    const { t } = useTranslation(ALL_NAMESPACES);
    return (
      <Banner
        {...args}
        title={args.title || t("story.banner_cookie_title")}
        description={args.description || t("story.banner_cookie_desc")}
        extra={
          <Button size="sm"
            variant="outline">{t("story.banner_btn_accept")}</Button>
        }
      />
    );
  },
  args: {
    intent: "info",
  },
};

export const WithCloseAndAction: Story = {
  render: function Render(args) {
    const { t } = useTranslation(ALL_NAMESPACES);
    return (
      <Banner
        {...args}
        title={args.title || t("story.banner_trial_title")}
        description={args.description || t("story.banner_trial_desc")}
        extra={
          <Button size="sm"
            variant="solid">{t("story.banner_btn_upgrade")}</Button>
        }
        onClose={args.onClose ?? (() => {})}
      />
    );
  },
  args: {
    intent: "warning",
  },
};

export const DescriptionOnly: Story = {
  render: function Render(args) {
    const { t } = useTranslation(ALL_NAMESPACES);
    return (
      <Banner
        {...args}
        description={args.description || t("story.banner_no_title_desc")}
      />
    );
  },
  args: {
    intent: "info",
  },
};

// T90: アイコンが「1 行目」ではなく「テキスト塊の中央」に落ちる欠陥は、
// **内容が折り返して初めて出る**。既存ストーリーはどれも 1 行に収まるため、
// 実測しても 2〜3px の差しか出ず見逃していた（Alert も同じ理由で LongContent を
// 足してから直している）。判定は目視ではなく座標で行うこと。
export const LongContent: Story = {
  render: function Render(args) {
    const { t } = useTranslation(ALL_NAMESPACES);
    return (
      <Banner
        {...args}
        title={args.title || t("story.banner_maint_title")}
        description={args.description || t("story.banner_long_desc")}
      />
    );
  },
  args: {
    intent: "warning",
  },
};

export const NoIcon: Story = {
  render: function Render(args) {
    const { t } = useTranslation(ALL_NAMESPACES);
    return (
      <Banner
        {...args}
        title={args.title || t("story.banner_simple_title")}
        description={args.description || t("story.banner_simple_desc")}
        icon={false}
      />
    );
  },
  args: {
    intent: "info",
  },
};

/** 狭い幅。区切りの代わりに、題と説明を段で分ける */
export const Narrow: Story = {
  ...WithCloseAndAction,
  decorators: [
    (Story) => (
      <div style={{ maxWidth: 390 }}>
        <Story />
      </div>
    ),
  ],
};
