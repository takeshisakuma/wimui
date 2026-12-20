import React from "react";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { useTranslation } from "react-i18next";
import { ALL_NAMESPACES } from "../../i18nConstants";
import { Input, Label, MultiSelect, Select, Stack, TagInput } from "wimui";

const meta: Meta<typeof Label> = {
  title: "Components/Form Layout/Label",
  component: Label,
  parameters: {
    layout: "centered",
  },
  decorators: [
    (Story) => (
      <div style={{ maxWidth: "90vw", width: "100%", boxSizing: "border-box" }}>
        <Story />
      </div>
    ),
  ],
};

export default meta;
type Story = StoryObj<typeof Label>;

export const Default: Story = {
  args: {
    label: "Username",
    children: <Input placeholder="johndoe" />,
  },
};

export const Required: Story = {
  args: {
    required: true,
    children: <Input type="email" placeholder="email@example.com" />,
  },
  render: function Render(args) {
    const { t } = useTranslation(ALL_NAMESPACES);
    return <Label {...args} label={t("story.label_email_address")} />;
  },
};

export const Optional: Story = {
  args: {
    showOptional: true,
    children: <Input type="tel" placeholder="000-0000-0000" />,
  },
  render: function Render(args) {
    const { t } = useTranslation(ALL_NAMESPACES);
    return <Label {...args} label={t("story.label_phone_number")} />;
  },
};

/**
 * 中にボタンを持つ欄。ラベルの文字を押したとき、ブラウザは中の最初のボタンを対象に選ぶので、
 * 消去や項目の削除が押されていた（T459）。E2E（vrt/label-click.e2e.spec.ts）がこの画面で確かめる。
 */
export const AroundCompositeFields: Story = {
  render: function Render() {
    const { t } = useTranslation(ALL_NAMESPACES);
    return (
      <Stack gap="lg">
        <Label label={t("story.label_notify_about")}>
          <Select
            allowClear
            defaultValue="opt1"
            options={[
              { label: t("story.select_opt1"), value: "opt1" },
              { label: t("story.select_opt2"), value: "opt2" },
            ]}
          />
        </Label>
        <Label label={t("story.multiselect_favorites")}>
          <MultiSelect
            defaultValue={["apple", "orange"]}
            options={[
              { label: t("story.multiselect_apple"), value: "apple" },
              { label: t("story.multiselect_orange"), value: "orange" },
            ]}
          />
        </Label>
        <Label label={t("story.label_topics")}>
          {/* タグの値は見本のデータ */}
          <TagInput defaultValue={["React", "SCSS"]} />
        </Label>
      </Stack>
    );
  },
};
