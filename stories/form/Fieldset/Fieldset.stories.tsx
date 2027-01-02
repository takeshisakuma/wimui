import type { Meta, StoryObj } from "@storybook/react-vite";
import React from "react";
import { useTranslation } from "react-i18next";
import { ALL_NAMESPACES } from "../../i18nConstants";
import { Checkbox, CheckboxGroup, Fieldset, Input, Label, Legend, Radio, Switch } from "wimui";


const meta: Meta<typeof Fieldset> = {
  title: "Components/Form Layout/Fieldset",
  component: Fieldset,
  parameters: {
    layout: "padded",
  },
};

export default meta;
type Story = StoryObj<typeof Fieldset>;

export const Default: Story = {
  render: function Render(args) {
    const { t } = useTranslation(ALL_NAMESPACES);
    return (
      <Fieldset {...args}>
        <Legend label={t("story.fieldset_basic")} />
        <Label label={t("story.fieldset_name")}>
          <Input placeholder={t("story.fieldset_name_placeholder")} />
        </Label>
        <Label label={t("story.header_contact")}>
          <Input type="email" placeholder="example@wim.ui" />
        </Label>
      </Fieldset>
    );
  },
};

// T280: この値はどのストーリーにも描かれていなかった（変えても VRT が赤を出さない）。
export const FullWidth: Story = {
  render: function Render(args) {
    const { t } = useTranslation(ALL_NAMESPACES);
    return (
      <Fieldset {...args}>
        <Legend label={t("story.fieldset_basic")} />
        <Label label={t("story.fieldset_name")}>
          <Input placeholder={t("story.fieldset_name_placeholder")} />
        </Label>
        <Label label={t("story.header_contact")}>
          <Input type="email" placeholder="example@wim.ui" />
        </Label>
      </Fieldset>
    );
  },
  args: {
    variant: "full-width",
  },
};

export const WithCheckboxGroup: Story = {
  render: function Render(args) {
    const { t } = useTranslation(ALL_NAMESPACES);
    return (
      <Fieldset {...args}>
        <Legend label={t("story.fieldset_notif")} />
        <CheckboxGroup
          options={[
            { label: t("story.fieldset_notif_email"), value: "email" },
            { label: t("story.fieldset_notif_push"), value: "push" },
            { label: t("story.fieldset_notif_sms"), value: "sms" },
          ]}
          defaultValue={["email"]}
        />
      </Fieldset>
    );
  },
};

export const Disabled: Story = {
  args: {
    disabled: true,
  },
  render: function Render(args) {
    const { t } = useTranslation(ALL_NAMESPACES);
    return (
      <Fieldset {...args}>
        <Legend label={t("story.fieldset_disabled_sec")} />
        <Label label={t("story.fieldset_name")}>
          <Input placeholder={t("story.fieldset_disabled_placeholder")} />
        </Label>
        <CheckboxGroup
          options={[
            { label: t("story.fieldset_opt1"), value: "1" },
            { label: t("story.fieldset_opt2"), value: "2" },
          ]}
        />
      </Fieldset>
    );
  },
};

/** 無効のとき、薄くなるのは全体で 1 回だけ。中の部品がさらに薄くならない */
export const DisabledControls: Story = {
  args: { disabled: true },
  render: function Render(args) {
    const { t } = useTranslation(ALL_NAMESPACES);
    return (
      <Fieldset {...args}>
        <Legend label={t("story.fieldset_disabled_sec")} />
        <Checkbox defaultChecked>{t("story.checkbox_newsletter")}</Checkbox>
        <Radio defaultChecked>{t("story.fieldset_opt1")}</Radio>
        <Switch defaultChecked>{t("story.switch_bluetooth")}</Switch>
      </Fieldset>
    );
  },
};
