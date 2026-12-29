import React from "react";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { useTranslation } from "react-i18next";
import { ALL_NAMESPACES } from "../../i18nConstants";
import { Alert, Button, Checkbox, DatePicker, ErrorSummary, Input, RadioGroup, Select, Stack, Title } from "wimui";

const meta: Meta<typeof ErrorSummary> = {
  title: "Components/Form Layout/ErrorSummary",
  component: ErrorSummary,
  parameters: {
    layout: "padded",
    // 中身はフォームの状態から作るので、操作パネルから変えるものは無い
    controls: { disable: true },
  },
};

export default meta;
type Story = StoryObj<typeof ErrorSummary>;

const useMessages = () => {
  const { t } = useTranslation(ALL_NAMESPACES);
  return (key: string) => t(`story.errorsummary_${key}`);
};

/** 1 回送信したあとの姿から始まる申し込みフォーム。直すと一覧から消え、送信すると残りの一覧へ移る。 */
const ApplicationForm = () => {
  const m = useMessages();
  const [shop, setShop] = React.useState(() => m("shop_value"));
  const [mail, setMail] = React.useState("mimosa@");
  const [bean, setBean] = React.useState("");
  const [grind, setGrind] = React.useState("");
  const [date, setDate] = React.useState<Date | null>(null);
  const [terms, setTerms] = React.useState(false);
  const [attempt, setAttempt] = React.useState(0);

  const invalid: Record<string, boolean> = {
    shop: !shop.trim(),
    mail: !/^\S+@\S+\.\S+$/.test(mail),
    bean: !bean,
    grind: !grind,
    date: !date,
    terms: !terms,
  };
  const errors = Object.keys(invalid)
    .filter((name) => invalid[name])
    .map((name) => ({ targetId: name, message: m(`${name}_error`) }));
  const errorOf = (name: string) => (invalid[name] ? m(`${name}_error`) : undefined);

  return (
    <form
      noValidate
      onSubmit={(event) => {
        event.preventDefault();
        setAttempt((count) => count + 1);
      }}
      style={{ maxWidth: 560, margin: "0 auto" }}
    >
      <Stack gap="2xl">
        <Title tag="h2" size="lg">
          {m("form_title")}
        </Title>
        <ErrorSummary errors={errors} attempt={attempt} />
        {errors.length === 0 && attempt > 0 && <Alert intent="success" title={m("done")} />}
        <Input id="shop" label={m("shop")} required fullWidth value={shop} onChange={(e) => setShop(e.target.value)} error={errorOf("shop")} />
        <Input id="mail" type="email" label={m("mail")} required fullWidth value={mail} onChange={(e) => setMail(e.target.value)} error={errorOf("mail")} />
        <Select
          id="bean"
          label={m("bean")}
          required
          fullWidth
          placeholder={m("bean_placeholder")}
          options={[
            { label: m("bean_placeholder"), value: "yirgacheffe" },
            { label: m("bean_guatemala"), value: "antigua" },
            { label: m("bean_brazil"), value: "cerrado" },
          ]}
          value={bean}
          onChange={setBean}
          error={errorOf("bean")}
        />
        <RadioGroup
          id="grind"
          name="grind"
          label={m("grind")}
          required
          direction="horizontal"
          options={[
            { label: m("grind_whole"), value: "whole" },
            { label: m("grind_paper"), value: "paper" },
            { label: m("grind_espresso"), value: "espresso" },
          ]}
          value={grind}
          onChange={setGrind}
          error={errorOf("grind")}
        />
        <DatePicker id="date" label={m("date")} required fullWidth value={date} onChange={setDate} error={errorOf("date")} />
        <Checkbox id="terms" checked={terms} onChange={(e) => setTerms(e.target.checked)} error={invalid.terms}>
          {m("terms")}
        </Checkbox>
        <div>
          <Button type="submit" variant="solid">
            {m("submit")}
          </Button>
        </div>
      </Stack>
    </form>
  );
};

export const Default: Story = {
  render: () => <ApplicationForm />,
};

// 送信したあとの、一覧がフォーカスを持つ姿
export const Submitted: Story = {
  render: () => <ApplicationForm />,
  play: async ({ canvasElement }) => {
    canvasElement.querySelector<HTMLButtonElement>('button[type="submit"]')!.click();
  },
};
