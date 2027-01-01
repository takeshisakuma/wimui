import type { Meta, StoryObj } from "@storybook/react-vite";
import React from "react";
import { useTranslation } from "react-i18next";
import { ALL_NAMESPACES } from "../../i18nConstants";
import {
  Badge,
  Box,
  Button,
  Card,
  Container,
  Divider,
  Grid,
  Icon,
  List,
  ListItem,
  Persona,
  Stack,
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
  Text,
  Title,
} from "wimui";
import { CheckIcon, CloseIcon } from "@/icon";

const meta: Meta = {
  title: "Patterns/Marketing",
  parameters: {
    layout: "fullscreen",
  },
};

export default meta;

// 下の料金プラン・利用者の声と同じ、架空のシフト管理アプリの紹介。wimui 自身の紹介にすると、
// 自分の製品の画面を作る人が、どこを差し替えればよいか読み取れない。
export const HeroSection: StoryObj = {
  render: function Render() {
    const { t } = useTranslation(ALL_NAMESPACES);
    const shifts = [
      { time: "07:00–13:00", name: t("hero.staff_1") },
      { time: "09:00–15:00", name: t("hero.staff_2") },
      { time: "12:00–18:00", name: t("hero.staff_3") },
      { time: "15:00–21:00", name: null },
    ];
    return (
      <div
        style={{
          minHeight: "600px",
          display: "flex",
          alignItems: "center",
          background: "var(--wim-color-surface-app)",
          padding: "var(--wim-spacing-5xl) var(--wim-spacing-xl)",
        }}
      >
        <Container>
          <Grid cols={{ base: 1, md: "3fr 2fr" }} gap={{ base: 32, lg: 64 }} align="center">
            <Stack gap="2xl">
              <Text content={t("hero.eyebrow")} size="sm" color="text-secondary" />
              <Stack gap="xl">
                <Title tag="h1" size="3xl" style={{ maxWidth: "22ch" }}>
                  {t("hero.title")}
                </Title>
                <Text
                  content={t("hero.desc")}
                  size="lg"
                  color="text-secondary"
                  style={{ maxWidth: "52ch" }}
                />
              </Stack>

              <Stack direction="row" align="center" gap="lg" wrap="wrap">
                <Button variant="solid" size="md">
                  {t("pricing.starter_btn")}
                </Button>
                <Button variant="ghost" size="md">
                  {t("hero.btn_pricing")}
                </Button>
              </Stack>

              <Text content={t("hero.meta")} size="sm" color="text-tertiary" />
            </Stack>

            {/* 右は、売っているアプリの画面の一部。数字の飾りではなく、開くと最初に見えるものを置く */}
            <Card variant="outline" padding="xl">
              <Stack gap="lg">
                <Stack direction="row" justify="space-between" align="center" gap="md">
                  <Title tag="h2" size="sm">
                    {t("hero.day_title")}
                  </Title>
                  {/* Badge は横並びで文字の幅より縮み、文字が面からはみ出すので、縮まないようにする */}
                  <Badge intent="warning" variant="subtle" content={t("hero.day_open")} style={{ flexShrink: 0 }} />
                </Stack>
                <Stack gap="md">
                  {shifts.map((shift) => (
                    <Stack key={shift.time} direction="row" justify="space-between" align="center" gap="md">
                      <Text
                        content={shift.time}
                        size="sm"
                        color="text-secondary"
                        style={{ fontVariantNumeric: "tabular-nums", whiteSpace: "nowrap" }}
                      />
                      <Text content={shift.name ?? t("hero.shift_open")} size="sm" weight={shift.name ? undefined : "semibold"} />
                    </Stack>
                  ))}
                </Stack>
                <Divider />
                <Text content={t("hero.day_request")} size="sm" color="text-secondary" />
              </Stack>
            </Card>
          </Grid>
        </Container>
      </div>
    );
  },
};

// AI-slop 監査（2026-08-22）で直したのは**コピーだけ**。
//
// 最初は「中央揃えの多用」も指摘して全部を左へ倒したが、**それは規則の読み違い**
// だった（ユーザー指摘）。DESIGN.md は「中央揃え**セクション**は 1 ページ 1 回まで」で、
// **1 つのグリッドの中で繰り返される 3 枚は、セクション 1 つに対する 1 つの整列判断**。
// カードごとに数えると「繰り返しの中では中央揃えを一切使えない」ことになり、
// 四原則の「反復」と衝突する。marketing の他のパターン（hero / feature-section /
// testimonial / cta-section）は全部左揃えなので、ここが中央でも 1 回に収まる。
//
// 実際に直したのは 2 つ:
//   ① 汎用マーケ調の説明文（"Perfect for individuals just getting started." 等）
//   ② 禁止表に名指しされている CTA "Get Started"
//
// 3 段という数と「推奨プランの強調」は**内容から来ている**ので据え置き。
export const PricingTable: StoryObj = {
  render: function Render() {
    const { t } = useTranslation(ALL_NAMESPACES);
    return (
      <Container
        style={{ padding: "var(--wim-spacing-5xl) var(--wim-spacing-xl)", background: "var(--wim-color-surface-app)" }}
      >
        <style>{`
          .pricing-list {
            align-self: stretch;
            /* padding-left は置かない。3.5rem と書いてあったが List の
               ul.root { padding-left: 2rem } に詳細度で負けて**一度も効いていなかった**
               （List が @layer component の外にあったため）。T243 で List を層へ入れると
               初めて効くようになるが、実際に当てると「Dedicated account manager」が
               2 行に折り返してチェック記号とずれる。出荷され続けてきた 2rem を採る。 */
          }
          @media (max-width: 767px) {
            .pricing-list {
              width: fit-content !important;
              margin: 0 auto !important;
              padding-left: 2rem !important;
            }
          }
        `}</style>
        <Stack gap="md" style={{ marginBottom: "var(--wim-spacing-4xl)" }}>
          <Title tag="h2" size="xl">
            {t("pricing.title")}
          </Title>
          <Text content={t("pricing.subtitle")} color="text-secondary" />
        </Stack>

        <Grid
          cols={{ base: 1, md: 3 }}
          gap={{ base: 32, lg: 48, xl: 64 }}
          style={{
            maxWidth: "1100px",
            margin: "0 auto",
            gridTemplateRows: "auto auto auto auto auto",
          }}
        >
          <Card
            variant="outline"
            padding="xl"
            style={{
              display: "grid",
              gridRow: "span 5",
              gridTemplateRows: "subgrid",
              gap: "var(--wim-spacing-md)",
            }}
          >
            <div style={{ display: "flex", justifyContent: "center" }}>
              <Title tag="h3" size="md" align="center" style={{ margin: 0 }}>
                {t("pricing.starter_title")}
              </Title>
            </div>
            <div
              style={{
                display: "flex",
                alignItems: "baseline",
                justifyContent: "center",
                whiteSpace: "nowrap",
              }}
            >
              <Title
                tag="h4"
                size="4xl"
                style={{
                  margin: 0,
                  width: "auto",
                  fontSize: "var(--wim-font-size-5xl)",
                  letterSpacing: "-0.02em",
                }}
              >
                $0
              </Title>
              <Text
                content={t("pricing.period")}
                color="text-primary"
                size="lg"
                weight="semibold"
              />
            </div>
            <div
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              <Text
                content={t("pricing.starter_desc")}
                size="sm"
                color="text-secondary"
                style={{ textAlign: "center", margin: 0 }}
              />
            </div>
            <List className="pricing-list" spacing="normal">
              <ListItem iconName="CheckIcon" iconColor="success">
                {t("pricing.starter_feat_1")}
              </ListItem>
              <ListItem iconName="CheckIcon" iconColor="success">
                {t("pricing.starter_feat_2")}
              </ListItem>
              <ListItem iconName="CheckIcon" iconColor="success">
                {t("pricing.starter_feat_3")}
              </ListItem>
              <ListItem
                iconName="CheckIcon"
                className="wim-color-gray"
                style={{ opacity: 0.7 }}
              >
                {t("pricing.starter_feat_4")}
              </ListItem>
            </List>
            <Button variant="outline" fullWidth style={{ alignSelf: "end" }}>
              {t("pricing.starter_btn")}
            </Button>
          </Card>

          {/* 推奨プランだけ枠をアクセント色にする。Card に「枠の色」を選ぶ API は
              無いが、これは既定値のリセットではなく意味の付与なので残す。 */}
          <Card
            variant="outline"
            padding="xl"
            style={{
              display: "grid",
              gridRow: "span 5",
              gridTemplateRows: "subgrid",
              gap: "var(--wim-spacing-md)",
              position: "relative",
              borderColor: "var(--wim-color-primary)",
            }}
          >
            <div style={{ display: "flex", justifyContent: "center" }}>
              <Title tag="h3" size="md" align="center" style={{ margin: 0 }}>
                {t("pricing.pro_title")}
              </Title>
            </div>
            <div
              style={{
                display: "flex",
                alignItems: "baseline",
                justifyContent: "center",
                whiteSpace: "nowrap",
              }}
            >
              <Title
                tag="h4"
                size="4xl"
                style={{
                  margin: 0,
                  width: "auto",
                  fontSize: "var(--wim-font-size-5xl)",
                  letterSpacing: "-0.02em",
                }}
              >
                $29
              </Title>
              <Text
                content={t("pricing.period")}
                color="text-primary"
                size="lg"
                weight="semibold"
              />
            </div>
            <div
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              <Text
                content={t("pricing.pro_desc")}
                size="sm"
                color="text-secondary"
                style={{ textAlign: "center", margin: 0 }}
              />
            </div>
            <List className="pricing-list" spacing="normal">
              <ListItem iconName="CheckIcon" iconColor="success">
                {t("pricing.pro_feat_1")}
              </ListItem>
              <ListItem iconName="CheckIcon" iconColor="success">
                {t("pricing.pro_feat_2")}
              </ListItem>
              <ListItem iconName="CheckIcon" iconColor="success">
                {t("pricing.pro_feat_3")}
              </ListItem>
              <ListItem iconName="CheckIcon" iconColor="success">
                {t("pricing.pro_feat_4")}
              </ListItem>
            </List>
            <Button variant="solid" fullWidth style={{ alignSelf: "end" }}>
              {t("pricing.pro_btn")}
            </Button>
          </Card>

          <Card
            variant="outline"
            padding="xl"
            style={{
              display: "grid",
              gridRow: "span 5",
              gridTemplateRows: "subgrid",
              gap: "var(--wim-spacing-md)",
            }}
          >
            <div style={{ display: "flex", justifyContent: "center" }}>
              <Title tag="h3" size="md" align="center" style={{ margin: 0 }}>
                {t("pricing.ent_title")}
              </Title>
            </div>
            <div
              style={{
                display: "flex",
                alignItems: "baseline",
                justifyContent: "center",
                whiteSpace: "nowrap",
              }}
            >
              <Title
                tag="h4"
                size="4xl"
                style={{
                  margin: 0,
                  width: "auto",
                  fontSize: "var(--wim-font-size-5xl)",
                  letterSpacing: "-0.02em",
                }}
              >
                $99
              </Title>
              <Text
                content={t("pricing.period")}
                color="text-primary"
                size="lg"
                weight="semibold"
              />
            </div>
            <div
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              <Text
                content={t("pricing.ent_desc")}
                size="sm"
                color="text-secondary"
                style={{ textAlign: "center", margin: 0 }}
              />
            </div>
            <List className="pricing-list" spacing="normal">
              <ListItem iconName="CheckIcon" iconColor="success">
                {t("pricing.ent_feat_1")}
              </ListItem>
              <ListItem iconName="CheckIcon" iconColor="success">
                {t("pricing.ent_feat_2")}
              </ListItem>
              <ListItem iconName="CheckIcon" iconColor="success">
                {t("pricing.ent_feat_3")}
              </ListItem>
            </List>
            <Button variant="outline" fullWidth style={{ alignSelf: "end" }}>
              {t("pricing.ent_btn")}
            </Button>
          </Card>
        </Grid>
      </Container>
    );
  },
};

export const Testimonial: StoryObj = {
  render: function Render() {
    const { t } = useTranslation(ALL_NAMESPACES);
    const people = [
      {
        name: t("testimonial.p1_name"),
        role: t("testimonial.p1_role"),
        text: t("testimonial.p1_text"),
      },
      {
        name: t("testimonial.p2_name"),
        role: t("testimonial.p2_role"),
        text: t("testimonial.p2_text"),
      },
      {
        name: t("testimonial.p3_name"),
        role: t("testimonial.p3_role"),
        text: t("testimonial.p3_text"),
      },
    ];
    return (
      <Container
        style={{ padding: "var(--wim-spacing-5xl) var(--wim-spacing-xl)", background: "var(--wim-color-surface-app)" }}
      >
        <Stack gap="md" style={{ maxWidth: "1100px", margin: "0 auto var(--wim-spacing-4xl)" }}>
          <Title tag="h2" size="xl">
            {t("testimonial.title")}
          </Title>
          <Text content={t("testimonial.subtitle")} color="text-secondary" />
        </Stack>
        <Grid
          cols={{ base: 1, md: 3 }}
          gap={32}
          style={{ maxWidth: "1100px", margin: "0 auto" }}
        >
          {people.map((p, i) => (
            <Card key={i} variant="outline" padding="xl">
              <Stack gap="xl">
                <Text
                  content={`"${p.text}"`}
                  size="md"
                  style={{ lineHeight: 1.6 }}
                />
                {/* 同じ灰色の人型アイコンを 3 枚並べると「置き換え待ち」に見える
                    （DESIGN.md のセルフレビュー）。名前からイニシャルを出す。
                    名前は Persona が 1 回だけ読ませる（以前はアバターの alt にも名前を入れ、2 回読まれていた。T414） */}
                <Persona
                  name={p.name}
                  description={p.role}
                  avatar={{
                    initials: p.name
                      .split(" ")
                      .map((w) => w[0])
                      .join(""),
                  }}
                />
              </Stack>
            </Card>
          ))}
        </Grid>
      </Container>
    );
  },
};

export const FeatureComparison: StoryObj = {
  render: function Render() {
    const { t } = useTranslation([...ALL_NAMESPACES, "docs_stories_recipes"]);

    const trial = t("docs_stories_recipes:feature_comparison.btn_started");
    const plans = [
      { key: "starter", label: t("docs_stories_recipes:feature_comparison.col_starter"), action: t("docs_stories_recipes:pricing.starter_btn") },
      { key: "pro", label: t("docs_stories_recipes:feature_comparison.col_pro"), action: trial },
      {
        key: "enterprise",
        label: t("docs_stories_recipes:feature_comparison.col_enterprise"),
        action: t("docs_stories_recipes:pricing.contact"),
      },
    ] as const;

    const features = [
      {
        category: t("docs_stories_recipes:feature_comparison.cat_core"),
        items: [
          {
            name: t("docs_stories_recipes:feature_comparison.feat_schedule"),
            starter: true,
            pro: true,
            enterprise: true,
          },
          {
            name: t("docs_stories_recipes:feature_comparison.feat_swaps"),
            starter: true,
            pro: true,
            enterprise: true,
          },
        ],
      },
      {
        category: t("docs_stories_recipes:feature_comparison.cat_advanced"),
        items: [
          {
            name: t("docs_stories_recipes:feature_comparison.feat_payroll"),
            starter: false,
            pro: true,
            enterprise: true,
          },
          {
            name: t("docs_stories_recipes:feature_comparison.feat_overtime"),
            starter: false,
            pro: true,
            enterprise: true,
          },
          {
            name: t("docs_stories_recipes:feature_comparison.feat_forecast"),
            starter: false,
            pro: false,
            enterprise: true,
          },
        ],
      },
      {
        category: t("docs_stories_recipes:feature_comparison.cat_security"),
        items: [
          {
            name: t("docs_stories_recipes:feature_comparison.feat_sso"),
            starter: false,
            pro: false,
            enterprise: true,
          },
          {
            name: t("docs_stories_recipes:feature_comparison.feat_audit"),
            starter: false,
            pro: false,
            enterprise: true,
          },
          {
            name: t("docs_stories_recipes:feature_comparison.feat_sla"),
            starter: false,
            pro: "99%",
            enterprise: "99.9%",
          },
          {
            name: t("docs_stories_recipes:feature_comparison.feat_support"),
            starter: t("docs_stories_recipes:feature_comparison.support_help"),
            pro: t("docs_stories_recipes:feature_comparison.support_email"),
            enterprise: t("docs_stories_recipes:feature_comparison.support_phone"),
          },
        ],
      },
    ];

    const Check = () => (
      <Icon
        component={CheckIcon}
        color="success"
        size="sm"
        aria-label={t("docs_stories_recipes:feature_comparison.included")}
      />
    );
    const Cross = () => (
      <Icon
        component={CloseIcon}
        color="disabled"
        size="sm"
        aria-label={t("docs_stories_recipes:feature_comparison.not_included")}
      />
    );

    const renderValue = (val: boolean | string) => {
      if (typeof val === "boolean") {
        return val ? <Check /> : <Cross />;
      }
      return (
        <Text size="sm" weight="bold">
          {val}
        </Text>
      );
    };

    return (
      <Box py="3xl" px="xl" style={{ background: "var(--wim-color-surface-app)" }}>
        <Container style={{ maxWidth: "1000px" }}>
          <Stack gap="md" style={{ marginBottom: "var(--wim-spacing-3xl)" }}>
            <Title tag="h2" size="xl">
              {t("docs_stories_recipes:feature_comparison.title")}
            </Title>
            <Text color="secondary" size="sm">
              {t("docs_stories_recipes:feature_comparison.subtitle")}
            </Text>
          </Stack>

          {/* 狭い幅では、Table の mobileCard が機能 1 つ = カード 1 枚に組み替える（T216） */}
          <Table card fullWidth mobileCard>
            <TableHeader>
              <TableRow>
                <TableHead>{t("docs_stories_recipes:feature_comparison.col_feature")}</TableHead>
                {plans.map((plan) => (
                  <TableHead key={plan.key}>{plan.label}</TableHead>
                ))}
              </TableRow>
            </TableHeader>
            <TableBody>
              {features.map((cat) => (
                <React.Fragment key={cat.category}>
                  <TableRow>
                    {/* カード表示のセルは値を右へ寄せるので、区切りの行だけ左へ戻す */}
                    <TableCell colSpan={4} style={{ justifyContent: "flex-start" }}>
                      <Text size="xs" weight="bold" color="text-secondary">
                        {cat.category}
                      </Text>
                    </TableCell>
                  </TableRow>
                  {cat.items.map((item) => (
                    <TableRow key={item.name}>
                      <TableCell label={t("docs_stories_recipes:feature_comparison.col_feature")}>{item.name}</TableCell>
                      {plans.map((plan) => (
                        <TableCell key={plan.key} label={plan.label}>
                          {renderValue(item[plan.key])}
                        </TableCell>
                      ))}
                    </TableRow>
                  ))}
                </React.Fragment>
              ))}
              {/* mobileCard は tbody の行だけをカードにするので、申し込みの行も tbody に置く */}
              <TableRow>
                <TableCell />
                {plans.map((plan) => (
                  <TableCell key={plan.key} label={plan.label}>
                    <Button variant={plan.key === "pro" ? "solid" : "outline"} size="sm" fullWidth>
                      {plan.action}
                    </Button>
                  </TableCell>
                ))}
              </TableRow>
            </TableBody>
          </Table>
        </Container>
      </Box>
    );
  },
};
