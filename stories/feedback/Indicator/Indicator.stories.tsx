import type { Meta, StoryObj } from "@storybook/react-vite";
import { useTranslation } from "react-i18next";
import React from "react";
import { ALL_NAMESPACES } from "../../i18nConstants";
import { Avatar, Icon, Indicator } from "wimui";


const meta: Meta<typeof Indicator> = {
  title: "Components/Data Indicators/Indicator",
  component: Indicator,
  argTypes: {
    color: {
      control: "select",
      options: ["primary", "secondary", "success", "warning", "danger", "info", "neutral"],
    },
    size: {
      control: "radio",
      options: ["sm", "md", "lg"],
    },
    position: {
      control: "select",
      options: ["top-right", "top-left", "bottom-right", "bottom-left"],
    },
  },
};

export default meta;
type Story = StoryObj<typeof Indicator>;

export const Default: Story = {
  args: {
    children: <Avatar initials="JD" />,
    color: "primary",
    position: "bottom-right",
  },
};

export const Colors: Story = {
  render: (args) => (
    <div style={{ display: "flex", gap: "20px" }}>
      <Indicator {...args} color="primary">
        <Avatar initials="P" />
      </Indicator>
      <Indicator {...args} color="success">
        <Avatar initials="S" />
      </Indicator>
      <Indicator {...args} color="warning">
        <Avatar initials="W" />
      </Indicator>
      <Indicator {...args} color="danger">
        <Avatar initials="E" />
      </Indicator>
      <Indicator {...args} color="neutral">
        <Avatar initials="N" />
      </Indicator>
    </div>
  ),
};

export const Pulse: Story = {
  args: {
    children: <Avatar initials="AL" />,
    color: "success",
    pulse: true,
    position: "bottom-right",
  },
};

export const Inline: Story = {
  render: function Render(args) {
    const { t } = useTranslation(ALL_NAMESPACES);
    return (
      <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
        <Indicator {...args} color="success" inline />
        <span>{t("story.indicator_online")}</span>
      </div>
    );
  },
};

export const Sizes: Story = {
  render: (args) => (
    <div style={{ display: "flex", alignItems: "center", gap: "20px" }}>
      <Indicator {...args} size="sm" inline />
      <Indicator {...args} size="md" inline />
      <Indicator {...args} size="lg" inline />
    </div>
  ),
};

export const WithIcons: Story = {
  render: (args) => (
    <div style={{ display: "flex", gap: "20px" }}>
      <Indicator {...args} color="danger">
        <div
          style={{ padding: "8px", background: "var(--wim-color-surface-variant)", borderRadius: "8px" }}
        >
          <Icon name="BellIcon" />
        </div>
      </Indicator>
    </div>
  ),
};

// T467: ここで描く値は、どのストーリーにも写っていなかった（変えても VRT と a11y の CI が赤を出さない）。
// docs ページには載せない（撮るためのストーリー。`scripts/story-docs-baseline.json`）。
export const Positions: Story = {
  render: (args) => (
    <div style={{ display: "flex", gap: "20px" }}>
      <Indicator {...args} color="danger" position="top-left">
        <Avatar initials="TL" />
      </Indicator>
      <Indicator {...args} color="danger" position="bottom-left">
        <Avatar initials="BL" />
      </Indicator>
    </div>
  ),
};
