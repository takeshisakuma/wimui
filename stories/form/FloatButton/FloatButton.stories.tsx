import type { Meta, StoryObj } from "@storybook/react-vite";

import React, { useState, useRef } from "react";
import { useTranslation } from "react-i18next";
import { ALL_NAMESPACES } from "../../i18nConstants";
import { Box, FloatButton, FloatButtonProps, Text } from "wimui";
import styles from "./float-button-realistic.module.scss";

const meta: Meta<typeof FloatButton> = {
  title: "Components/Navigation Utilities/FloatButton",
  component: FloatButton,
  tags: [],
  parameters: {
    layout: "centered",
  },
  argTypes: {
    size: {
      control: "radio",
      options: ["sm", "md", "lg"],
    },
    position: {
      control: "select",
      options: [
        "bottom-right",
        "bottom-left",
        "bottom-center",
        "top-right",
        "top-left",
        "static",
      ],
    },
    variant: {
      control: "radio",
      options: ["default", "primary"],
    },
    shape: {
      control: "radio",
      options: ["circle", "square"],
    },
  },
};

export default meta;
type Story = StoryObj<typeof FloatButton>;

export const Basic: Story = {
  render: function Render(args) {
    const { t } = useTranslation(ALL_NAMESPACES);
    return <FloatButton {...args} aria-label={t("story.floatbutton_create")} />;
  },
  args: {
    iconName: "CircleIcon",
    shape: "circle",
    size: "md",
    position: "inline",
  },
};

export const Extended: Story = {
  render: function Render(args) {
    const { t } = useTranslation(ALL_NAMESPACES);
    return <FloatButton {...args} label={t("story.floatbutton_send")} />;
  },
  args: {
    iconName: "CircleIcon",
    size: "md",
    position: "inline",
    shrink: false,
  },
};

export const LongLabel: Story = {
  render: function Render(args) {
    const { t } = useTranslation(ALL_NAMESPACES);
    return <FloatButton {...args} label={t("story.floatbutton_long_label")} />;
  },
  args: {
    iconName: "AlertTriangleIcon",
    size: "md",
    position: "inline",
  },
};

export const Sizes: Story = {
  render: function Render() {
    const { t } = useTranslation(ALL_NAMESPACES);
    const name = t("story.floatbutton_create");
    return (
      <div style={{ display: "flex", gap: "16px", alignItems: "center" }}>
        <FloatButton iconName="CircleIcon" size="sm" position="inline" aria-label={name} />
        <FloatButton iconName="CircleIcon" size="md" position="inline" aria-label={name} />
        <FloatButton iconName="CircleIcon" size="lg" position="inline" aria-label={name} />
      </div>
    );
  },
};

// T280: この値は VRT が撮るストーリーのどれにも描かれていなかった（Audit / ChatUI は撮影対象外）。
export const Variants: Story = {
  render: function Render() {
    const { t } = useTranslation(ALL_NAMESPACES);
    const name = t("story.floatbutton_create");
    return (
      <div style={{ display: "flex", gap: "var(--wim-spacing-lg)", alignItems: "center" }}>
        <FloatButton iconName="CircleIcon" position="inline" aria-label={name} />
        <FloatButton iconName="CircleIcon" variant="outline" position="inline" aria-label={name} />
        <FloatButton iconName="CircleIcon" variant="glass" position="inline" aria-label={name} />
      </div>
    );
  },
};

export const ExtendedSizes: Story = {
  render: () => {
    const { t } = useTranslation(ALL_NAMESPACES);
    return (
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          gap: "16px",
          alignItems: "flex-start",
        }}
      >
        <FloatButton
          iconName="CircleIcon"
          label={t("story.floatbutton_small")}
          size="sm"
          position="inline"
        />
        <FloatButton
          iconName="CircleIcon"
          label={t("story.floatbutton_medium")}
          size="md"
          position="inline"
        />
        <FloatButton
          iconName="CircleIcon"
          label={t("story.floatbutton_large")}
          size="lg"
          position="inline"
        />
      </div>
    );
  },
};

export const AutoShrink: Story = {
  render: function Render(args) {
    const { t } = useTranslation(ALL_NAMESPACES);
    return <AutoShrinkDemo {...args} label={t("story.floatbutton_shrink")} />;
  },
  args: {
    iconName: "CircleIcon",
    size: "md",
    position: "inline",
    shrink: false,
  },
};

export const Primary: Story = {
  render: function Render(args) {
    const { t } = useTranslation(ALL_NAMESPACES);
    return <FloatButton {...args} aria-label={t("story.floatbutton_refresh")} />;
  },
  args: {
    iconName: "LoadingIcon",
    shape: "circle",
    size: "md",
    position: "inline",
  },
};

export const Square: Story = {
  render: function Render(args) {
    const { t } = useTranslation(ALL_NAMESPACES);
    return <FloatButton {...args} aria-label={t("story.floatbutton_stop")} />;
  },
  args: {
    iconName: "SquareIcon",
    variant: "outline",
    shape: "square",
    size: "md",
    position: "inline",
  },
};

export const WithBadge: Story = {
  render: function Render(args) {
    const { t } = useTranslation(ALL_NAMESPACES);
    return <FloatButton {...args} aria-label={t("story.floatbutton_notifications")} />;
  },
  args: {
    iconName: "CircleIcon",
    badge: 3,
    size: "md",
    position: "inline",
  },
};

export const FixedPosition: Story = {
  parameters: {
    layout: "fullscreen",
  },
  render: (args) => {
    const { t } = useTranslation(ALL_NAMESPACES);
    return (
      <div style={{ height: "150vh", padding: "20px" }}>
        <p>{t("story.floatbutton_look_bottom")}</p>
        <FloatButton
          {...args}
          iconName="ChevronUpIcon"
          shape="circle"
          size="md"
          position="bottom-right"
          aria-label={t("story.floatbutton_back_to_top")}
          description={t("story.floatbutton_click_me")}
        />
      </div>
    );
  },
};

export const CornerFab: Story = {
  parameters: {
    layout: "fullscreen",
  },
  render: function Render(args) {
    const { t } = useTranslation(ALL_NAMESPACES);
    return (
      <div className={styles.page}>
        <Box p="xl">
          <Text>{t("story.floatbutton_corner_page")}</Text>
        </Box>
        <FloatButton
          {...args}
          iconName="PlusIcon"
          position="bottom-right"
          label={t("story.floatbutton_corner_label")}
        />
      </div>
    );
  },
};

export const BackTop: Story = {
  parameters: {
    layout: "fullscreen",
  },
  render: (args) => {
    const { t } = useTranslation(ALL_NAMESPACES);
    return (
      <div style={{ height: "200vh", padding: "20px" }}>
        <p>{t("story.floatbutton_scroll_top_desc")}</p>
        <FloatButton
          {...args}
          backTop
          visibilityHeight={100}
          size="md"
          aria-label={t("story.floatbutton_back_to_top")}
        />
      </div>
    );
  },
};

// Demo component for auto-shrink
const AutoShrinkDemo = (args: FloatButtonProps) => {
  const [isShrunk, setIsShrunk] = useState(false);
  const scrollTimer = useRef<number | null>(null);
  const { t } = useTranslation(ALL_NAMESPACES);

  const handleScroll = () => {
    setIsShrunk(true);
    if (scrollTimer.current) {
      window.clearTimeout(scrollTimer.current);
    }
    scrollTimer.current = window.setTimeout(() => {
      setIsShrunk(false);
    }, 1000);
  };

  return (
    <div
      style={{
        height: "300px",
        width: "100%",
        maxWidth: "400px",
        overflow: "hidden",
        border: "1px solid var(--wim-color-border)",
        position: "relative",
        display: "flex",
        flexDirection: "column",
      }}
    >
      <div
        style={{ height: "100%", overflowY: "auto", padding: "20px" }}
        onScroll={handleScroll}
      >
        <div style={{ height: "1000px" }}>
          <p>{t("story.floatbutton_scroll_inside")}</p>
        </div>
      </div>
      <FloatButton
        {...args}
        shrink={isShrunk}
        style={{
          position: "absolute",
          bottom: "20px",
          right: "20px",
          ...args.style,
        }}
      />
    </div>
  );
};

// T467: ここで描く値は、どのストーリーにも写っていなかった（変えても VRT と a11y の CI が赤を出さない）。
// docs ページには載せない（撮るためのストーリー。`scripts/story-docs-baseline.json`）。
export const Positions: Story = {
  parameters: { layout: "fullscreen" },
  render: function Render() {
    const { t } = useTranslation(ALL_NAMESPACES);
    return (
      <>
        <FloatButton iconName="PlusIcon" position="top-left" aria-label={t("story.floatbutton_create")} />
        <FloatButton iconName="BellIcon" position="top-right" aria-label={t("story.floatbutton_notifications")} />
        <FloatButton iconName="SquareIcon" position="bottom-left" aria-label={t("story.floatbutton_stop")} />
        <FloatButton iconName="ChevronUpIcon" position="bottom-center" aria-label={t("story.floatbutton_back_to_top")} />
      </>
    );
  },
};
