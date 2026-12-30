import React from "react";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { useTranslation } from "react-i18next";
import { ALL_NAMESPACES } from "../../i18nConstants";
import { DatePicker, Label } from "wimui";
import { openFirstPopup } from "../../playOpen";


const meta: Meta<typeof DatePicker> = {
  title: "Components/Pickers & Sliders/DatePicker",
  component: DatePicker,
  parameters: {
    layout: "centered",
  },
  argTypes: {
    intent: {
      control: "select",
      options: ["default", "danger"],
    },
    variant: {
      control: "select",
      options: ["outline", "ghost"],
    },
  },
};

export default meta;
type Story = StoryObj<typeof DatePicker>;

export const Default: Story = {
  render: function Render(args) {
    const { t } = useTranslation(ALL_NAMESPACES);
    return (
      <Label label={t("story.datepicker_select")}>
        <DatePicker {...args} placeholder="2026-07-04" />
      </Label>
    );
  },
  args: {},
};

export const Outline: Story = {
  render: function Render(args) {
    const { t } = useTranslation(ALL_NAMESPACES);
    return (
      <Label label={t("story.datepicker_outline")}>
        <DatePicker {...args} variant="outline" placeholder="2026-07-04" />
      </Label>
    );
  },
  args: {},
};

export const Ghost: Story = {
  render: function Render(args) {
    const { t } = useTranslation(ALL_NAMESPACES);
    return (
      <Label label={t("story.datepicker_ghost")}>
        <DatePicker {...args} variant="ghost" placeholder="2026-07-04" />
      </Label>
    );
  },
  args: {},
};

export const Danger: Story = {
  render: function Render(args) {
    const { t } = useTranslation(ALL_NAMESPACES);
    return (
      <Label label={t("story.picker_error")}>
        <DatePicker {...args} intent="danger" placeholder="2026-07-04" />
      </Label>
    );
  },
  args: {},
};

export const Disabled: Story = {
  render: function Render(args) {
    const { t } = useTranslation(ALL_NAMESPACES);
    return (
      <Label label={t("story.picker_disabled")}>
        <DatePicker {...args} disabled placeholder="2026-07-04" />
      </Label>
    );
  },
  args: {},
};

export const ReadOnly: Story = {
  render: function Render(args) {
    const { t } = useTranslation(ALL_NAMESPACES);
    return (
      <Label label={t("story.datepicker_select")}>
        <DatePicker {...args} defaultValue={new Date(2026, 6, 4)} />
      </Label>
    );
  },
  args: {
    readOnly: true,
  },
};

export const FullWidth: Story = {
  render: function Render(args) {
    const { t } = useTranslation(ALL_NAMESPACES);
    return (
      <Label label={t("story.picker_fullwidth")} style={{ width: "100%" }}>
        <DatePicker {...args} fullWidth placeholder="2026-07-04" />
      </Label>
    );
  },
  args: {},
  parameters: {
    layout: "padded",
  },
};

// 開いた姿。ほかのストーリーは閉じたまま撮られるので、開いた中身を変えても VRT と a11y の CI が
// 動かなかった。docs ページでは play が走らず閉じた姿になるので、載せても意味がない。
export const Open: Story = {
  ...Default,
  play: openFirstPopup,
};
