import React from "react";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { useTranslation } from "react-i18next";
import { ALL_NAMESPACES } from "../../i18nConstants";
import { Input, Label } from "wimui";


const meta: Meta<typeof Input> = {
  title: "Components/Basic Inputs/Input",
  component: Input,
  parameters: {
    layout: "centered",
  },
  args: {
    width: "md",
    fullWidth: false,
    disabled: false,
  },

  argTypes: {
    variant: {
      control: "select",
      options: ["default", "outline", "ghost"],
    },
    intent: {
      control: "select",
      options: ["default", "danger"],
    },
    disabled: {
      control: "boolean",
    },
    leftIcon: {
      control: "select",
      options: ["SearchIcon"],
    },
    rightIcon: {
      control: "select",
      options: ["ChevronDownIcon"],
    },
    leftIconColor: {
      control: "select",
      options: [
        "primary",
        "secondary",
        "tertiary",
        "danger",
        "success",
        "warning",
        "info",
        "disabled",
      ],
    },
    rightIconColor: {
      control: "select",
      options: [
        "primary",
        "secondary",
        "tertiary",
        "danger",
        "success",
        "warning",
        "info",
        "disabled",
      ],
    },
    width: {
      control: "select",
      options: ["xs", "sm", "md", "lg", "xl", "100%", "200px", "10ch"],
    },
    fullWidth: {
      control: "boolean",
    },
  },
};

export default meta;
type Story = StoryObj<typeof Input>;

export const Default: Story = {
  render: function Render(args) {
    const { t } = useTranslation(ALL_NAMESPACES);
    return (
      <Label label={t("story.input_label_name")}>
        <Input {...args} placeholder={t("story.input_placeholder_name")} />
      </Label>
    );
  },
};

export const SelectLike: Story = {
  render: function Render(args) {
    const { t } = useTranslation(ALL_NAMESPACES);
    const handleClick = () => alert("Dropdown or Modal would open here!");
    return (
      <Label label={t("story.input_label_dept")}>
        <Input
          {...args}
          placeholder={t("story.input_placeholder_dept")}
          onClick={handleClick}
          onRightIconClick={(e: React.MouseEvent) => {
            e.stopPropagation(); // Prevent duplicate alert
            handleClick();
          }}
          readOnly={true}
          // 打てないだけで、押すと選べる欄。印が無いと、読み取り専用の点線の枠になる
          aria-haspopup="dialog"
          style={{ cursor: "pointer" }}
        />
      </Label>
    );
  },
  args: {
    rightIcon: "ChevronDownIcon",
  },
};

export const Clearable: Story = {
  render: function Render(args) {
    const { t } = useTranslation(ALL_NAMESPACES);
    // 消すボタンを持つ入力欄を Label で囲むと、ボタンの名前まで入力欄の名前に入る（「Keyword Clear」）。
    // 見出しの文字だけを aria-labelledby で指す（T442）
    const labelId = React.useId();
    return (
      <Label label={<span id={labelId}>{t("story.input_label_keyword")}</span>}>
        <Input
          {...args}
          aria-labelledby={labelId}
          allowClear
          placeholder={t("story.input_placeholder_keyword")}
          defaultValue={t("story.input_value_keyword")}
        />
      </Label>
    );
  },
};

export const Outline: Story = {
  render: function Render(args) {
    const { t } = useTranslation(ALL_NAMESPACES);
    return (
      <Label label={t("story.input_label_company")}>
        <Input {...args} placeholder={t("story.input_placeholder_company")} />
      </Label>
    );
  },
  args: {
    variant: "outline",
  },
};

export const Ghost: Story = {
  render: function Render(args) {
    const { t } = useTranslation(ALL_NAMESPACES);
    return (
      <Label label={t("story.input_label_remarks")}>
        <Input {...args} placeholder={t("story.input_placeholder_remarks")} />
      </Label>
    );
  },
  args: {
    variant: "ghost",
  },
};

export const Danger: Story = {
  render: function Render(args) {
    const { t } = useTranslation(ALL_NAMESPACES);
    return (
      // エラー文は `error` で渡す。入力欄の `aria-describedby` がエラー文を指し、`aria-invalid` が付く。
      // Label ＋ Input ＋ 別に置いた FieldError、という組み方だと、見た目は同じでも入力欄から辿れない（T316）。
      <Input
        {...args}
        label={t("story.input_label_email")}
        required
        error={t("story.input_error_email")}
        placeholder={t("story.input_placeholder_email")}
        defaultValue="invalid-email@"
      />
    );
  },
};

export const Disabled: Story = {
  render: function Render(args) {
    const { t } = useTranslation(ALL_NAMESPACES);
    return (
      <Label label={t("story.input_label_userid")}>
        <Input {...args} placeholder={t("story.input_placeholder_userid")} />
      </Label>
    );
  },
  args: {
    disabled: true,
  },
};

export const ReadOnly: Story = {
  render: function Render(args) {
    const { t } = useTranslation(ALL_NAMESPACES);
    return (
      <Label label={t("story.input_label_userid")}>
        <Input {...args} defaultValue={"wim-2048"} />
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
      <Label label={t("story.input_label_contact")} style={{ width: "100%" }}>
        <Input {...args} placeholder={t("story.input_placeholder_contact")} />
      </Label>
    );
  },
  args: {
    fullWidth: true,
  },
  parameters: {
    layout: "padded",
  },
};

export const SearchIndicator: Story = {
  render: function Render(args) {
    const { t } = useTranslation(ALL_NAMESPACES);
    return (
      <Label label={t("story.input_label_search")}>
        <Input {...args} placeholder={t("story.input_placeholder_search")} />
      </Label>
    );
  },
  args: {
    leftIcon: "SearchIcon",
  },
};

export const CustomWidth: Story = {
  render: function Render(args) {
    const { t } = useTranslation(ALL_NAMESPACES);
    return (
      <div style={{ display: "flex", flexDirection: "column", gap: "24px", width: "100%", maxWidth: "800px" }}>
        <Label label={t("story.input_width_xs")}>
          <Input {...args} width="xs" placeholder="000" />
        </Label>
        <Label label={t("story.input_width_sm")}>
          <Input {...args} width="sm" placeholder="000-0000" />
        </Label>
        <Label label={t("story.input_width_md")}>
          <Input {...args} width="md" placeholder={t("story.input_placeholder_name")} />
        </Label>
        <Label label={t("story.input_width_lg")}>
          <Input {...args} width="lg" placeholder={t("story.input_placeholder_company")} />
        </Label>
        <Label label={t("story.input_width_custom")}>
          <Input {...args} width="8ch" placeholder="12345678" />
        </Label>
      </div>
    );
  },
};
