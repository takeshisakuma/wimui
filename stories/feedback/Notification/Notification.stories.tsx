import React, { useState } from "react";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { useTranslation } from "react-i18next";
import { ALL_NAMESPACES } from "../../i18nConstants";
import { Notification, NotificationProvider, Button, useNotification } from "wimui";


const meta: Meta<typeof Notification> = {
  title: "Components/Alerts & Notifications/Notification",
  component: Notification,
  tags: [],
  argTypes: {
    onClose: { action: "closed" },
    intent: {
      control: "select",
      options: ["default", "info", "success", "warning", "danger"],
    },
  },
};

export default meta;
type Story = StoryObj<typeof Notification>;

export const Default: Story = {
  render: function Render(args) {
    const { t } = useTranslation(ALL_NAMESPACES);
    return (
      <Notification
        {...args}
        title={args.title || t("story.notification_title")}
        description={args.description || t("story.notification_desc")}
      />
    );
  },
  args: {
    intent: "default",
  },
};

export const Success: Story = {
  render: function Render(args) {
    const { t } = useTranslation(ALL_NAMESPACES);
    return (
      <Notification
        {...args}
        title={args.title || t("story.notification_success_title")}
        description={args.description || t("story.notification_success_desc")}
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
      <Notification
        {...args}
        title={args.title || t("story.notification_warning_title")}
        description={args.description || t("story.notification_warning_desc")}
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
      <Notification
        {...args}
        title={args.title || t("story.notification_error_title")}
        description={args.description || t("story.notification_error_desc")}
      />
    );
  },
  args: {
    intent: "danger",
  },
};

export const Info: Story = {
  render: function Render(args) {
    const { t } = useTranslation(ALL_NAMESPACES);
    return (
      <Notification
        {...args}
        title={args.title || t("story.notification_info_title")}
        description={args.description || t("story.notification_info_desc")}
      />
    );
  },
  args: {
    intent: "info",
  },
};

// T90: Banner と同じ理由で追加。既存の `Default` は**アイコンを描いていない**
// （`showIcon` は intent が success / warning / danger / info のときだけ真になる）ので、
// アイコンの位置を測る対象になっていなかった。
export const LongContent: Story = {
  render: function Render(args) {
    const { t } = useTranslation(ALL_NAMESPACES);
    return (
      <Notification
        {...args}
        title={args.title || t("story.notification_error_title")}
        description={args.description || t("story.notification_desc")}
      />
    );
  },
  args: {
    intent: "danger",
  },
};

export const Trigger: Story = {
  render: function Render() {
    const [visible, setVisible] = useState(false);
    const { t } = useTranslation(ALL_NAMESPACES);
    return (
      <div style={{ padding: "24px" }}>
        <Button onClick={() => setVisible(true)}>{t("story.notification_show")}</Button>
        {visible && (
          <div style={{ marginTop: "24px" }}>
            <Notification
              intent="success"
              title={t("story.notification_success_title")}
              description={t("story.notification_triggered_desc")}
              onClose={() => setVisible(false)}
            />
          </div>
        )}
      </div>
    );
  },
};

// T467: ここで描く値は、どのストーリーにも写っていなかった（変えても VRT と a11y の CI が赤を出さない）。
// docs ページには載せない（撮るためのストーリー。`scripts/story-docs-baseline.json`）。
const ShowNotificationOnMount = ({ title, description }: { title: string; description: string }) => {
  const { show } = useNotification();
  const shown = React.useRef(false);
  React.useEffect(() => {
    if (shown.current) return;
    shown.current = true;
    show({ title, description });
  }, [show, title, description]);
  return null;
};

export const Placements: Story = {
  parameters: { layout: "fullscreen" },
  render: function Render() {
    const { t } = useTranslation(ALL_NAMESPACES);
    return (
      <>
        <NotificationProvider placement="topLeft">
          <ShowNotificationOnMount
            title={t("story.notification_success_title")}
            description={t("story.notification_success_desc")}
          />
        </NotificationProvider>
        <NotificationProvider placement="bottomLeft">
          <ShowNotificationOnMount
            title={t("story.notification_warning_title")}
            description={t("story.notification_warning_desc")}
          />
        </NotificationProvider>
        <NotificationProvider placement="bottomRight">
          <ShowNotificationOnMount
            title={t("story.notification_info_title")}
            description={t("story.notification_info_desc")}
          />
        </NotificationProvider>
      </>
    );
  },
};
