import type { Meta, StoryObj } from "@storybook/react-vite";
import React from "react";
import { useTranslation } from "react-i18next";
import { ALL_NAMESPACES } from "../../i18nConstants";
import { CHART_COUNT, COMPONENT_COUNT } from "../../libraryFacts";
import {
  Avatar,
  AvatarGroup,
  Badge,
  BentoGrid,
  BentoGridItem,
  Box,
  Button,
  Card,
  Code,
  Container,
  Grid,
  Group,
  Icon,
  List,
  ListItem,
  Persona,
  Progress,
  Stack,
  Stats,
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
  Text,
  Title,
  VisuallyHidden,
} from "wimui";
import { Sparkline } from "wimui/charts";
import { CheckIcon, CloseIcon } from "@/icon";

const meta: Meta = {
  title: "Patterns/Marketing",
  parameters: {
    layout: "fullscreen",
  },
};

export default meta;

export const HeroSection: StoryObj = {
  render: function Render() {
    const { t } = useTranslation(ALL_NAMESPACES);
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
              <Text content={t("hero.eyebrow", { count: COMPONENT_COUNT })} size="sm" color="text-secondary" />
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
                  {t("hero.btn_components", { count: COMPONENT_COUNT })}
                </Button>
                <Button variant="ghost" size="md">
                  {t("hero.btn_tokens")}
                </Button>
              </Stack>

              <Stack direction="row" align="center" gap="md" wrap="wrap">
                <Code code="npm install wimui" />
                <Text content={t("hero.meta")} size="sm" color="text-tertiary" />
              </Stack>
            </Stack>

            <Stats>
              <Stack gap="lg">
                <Stack direction="row" justify="space-between" align="center">
                  <Stats.Label>{t("hero.card_label")}</Stats.Label>
                  <Badge intent="success" variant="subtle" content={t("story.trend_vs_last_month", { value: "+8.3%" })} />
                </Stack>
                <Stats.Value>24,807</Stats.Value>
                <Sparkline
                  data={[14, 16, 15, 19, 18, 17, 21, 24, 22, 26, 25, 29]}
                  type="area"
                  color="var(--wim-color-success)"
                  width="100%"
                  height={48}
                  showLastDot
                />
                <Stats.Description>{t("hero.card_caption")}</Stats.Description>
              </Stack>
            </Stats>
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
                style={{ marginLeft: "-2px", fontWeight: 600 }}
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
            <Button variant="outline" style={{ width: "100%", alignSelf: "end" }}>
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
                style={{ marginLeft: "-2px", fontWeight: 600 }}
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
            <Button variant="solid" style={{ width: "100%", alignSelf: "end" }}>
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
                style={{ marginLeft: "-2px", fontWeight: 600 }}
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
            <Button variant="outline" style={{ width: "100%", alignSelf: "end" }}>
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

export const FeatureSection: StoryObj = {
  render: function Render() {
    const { t } = useTranslation(ALL_NAMESPACES);
    const demoWrap: React.CSSProperties = {
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      width: "100%",
      height: "100%",
      minHeight: "6rem",
      padding: "var(--wim-spacing-xl)",
    };
    // アイコンにトークン準拠の左右余白（8px = spacing-md）を持たせて窮屈さを解消。
    // 上に少し余白（4px = spacing-2xs）を足し、アイコン上端を右の見出し文字の上端に揃える。
    // itemTitle は line-height:normal・font-size 固定で言語別の上書きが無いため、
    // この固定値で en/ja/pt とも同様に揃う。
    const iconWrap: React.CSSProperties = {
      display: "inline-flex",
      paddingInline: "var(--wim-spacing-md)",
      paddingTop: "var(--wim-spacing-2xs)",
    };
    const items = [
      {
        title: t("feature.item_1_title", { count: CHART_COUNT }),
        desc: t("feature.item_1_desc"),
        icon: (
          <span style={iconWrap}>
            <Icon name="ChartIcon" />
          </span>
        ),
        span: 2 as const,
        header: (
          <div style={demoWrap}>
            <Sparkline
              data={[9, 12, 11, 15, 13, 17, 16, 21, 19, 23, 26, 24]}
              type="area"
              color="var(--wim-color-primary)"
              width="100%"
              height={72}
              showLastDot
            />
          </div>
        ),
      },
      {
        title: t("feature.item_2_title"),
        desc: t("feature.item_2_desc"),
        icon: (
          <span style={iconWrap}>
            <Icon name="LoadingIcon" />
          </span>
        ),
        span: 1 as const,
        header: (
          <div style={demoWrap}>
            <Progress value={72} label={t("feature.item_2_demo_label")} />
          </div>
        ),
      },
      {
        title: t("feature.item_3_title"),
        desc: t("feature.item_3_desc"),
        icon: (
          <span style={iconWrap}>
            <Icon name="CheckIcon" />
          </span>
        ),
        span: 1 as const,
        header: (
          <div style={demoWrap}>
            <Group gap="sm" wrap="wrap" justify="center">
              <Badge
                intent="success"
                variant="subtle"
                content={t("feature.item_3_badge_1")}
              />
              <Badge
                intent="info"
                variant="subtle"
                content={t("feature.item_3_badge_2")}
              />
              <Badge
                intent="primary"
                variant="subtle"
                content={t("feature.item_3_badge_3")}
              />
            </Group>
          </div>
        ),
      },
      {
        title: t("feature.item_4_title"),
        desc: t("feature.item_4_desc"),
        icon: (
          <span style={iconWrap}>
            <Icon name="UserIcon" />
          </span>
        ),
        span: 2 as const,
        header: (
          <div style={demoWrap}>
            <AvatarGroup size="md" max={4}>
              {[1, 2, 3, 4, 5].map((i) => (
                <Avatar key={i} />
              ))}
            </AvatarGroup>
          </div>
        ),
      },
    ];
    return (
      <Container
        style={{ padding: "var(--wim-spacing-5xl) var(--wim-spacing-xl)", background: "var(--wim-color-surface-app)" }}
      >
        <Stack gap="md" style={{ marginBottom: "var(--wim-spacing-3xl)" }}>
          <Text content={t("feature.badge")} size="sm" color="text-secondary" />
          <Title tag="h2" size="xl">
            {t("feature.title")}
          </Title>
          <Text content={t("feature.subtitle")} color="text-secondary" />
        </Stack>
        <BentoGrid rowHeight="13rem">
          {items.map((item, i) => (
            <BentoGridItem
              key={i}
              title={item.title}
              description={item.desc}
              header={item.header}
              span={item.span}
              icon={item.icon}
            />
          ))}
        </BentoGrid>
      </Container>
    );
  },
};

export const CTASection: StoryObj = {
  render: function Render() {
    const { t } = useTranslation(ALL_NAMESPACES);
    const stats = [
      { value: String(COMPONENT_COUNT), label: t("cta.stat_1_label") },
      { value: "3", label: t("cta.stat_2_label") },
      { value: "AA", label: t("cta.stat_3_label") },
    ];
    return (
      <div
        style={{
          background: "var(--wim-color-surface-app)",
          padding: "var(--wim-spacing-5xl) var(--wim-spacing-xl)",
        }}
      >
        <Container>
          <Card padding="xl" style={{ maxWidth: "1100px", margin: "0 auto" }}>
            <Grid cols={{ base: 1, md: "3fr 2fr" }} gap={{ base: 32, lg: 64 }} align="center">
              <Stack gap="2xl">
                <Stack gap="md">
                  <Title tag="h2" size="xl">
                    {t("cta.title")}
                  </Title>
                  <Text content={t("cta.desc")} color="text-secondary" />
                </Stack>
                <Stack direction="row" align="center" gap="lg" wrap="wrap">
                  <Button variant="solid" size="md">
                    {t("cta.btn_primary")}
                  </Button>
                  <Button variant="ghost" size="md">
                    {t("cta.btn_secondary")}
                  </Button>
                </Stack>
              </Stack>
              <Grid cols={3} gap={{ base: 16, lg: 32 }}>
                {stats.map((s, i) => (
                  <Stack key={i} gap="xs">
                    <Text content={s.value} size="xl" weight="bold" />
                    <Text content={s.label} size="sm" color="text-secondary" />
                  </Stack>
                ))}
              </Grid>
            </Grid>
          </Card>
        </Container>
      </div>
    );
  },
};

export const ComparisonTable: StoryObj = {
  render: function Render() {
    const { t } = useTranslation(ALL_NAMESPACES);
    const features = [
      {
        label: t("compare.feat_1"),
        free: true,
        pro: true,
        ent: true,
      },
      {
        label: t("compare.feat_2"),
        free: false,
        pro: true,
        ent: true,
      },
      {
        label: t("compare.feat_3"),
        free: false,
        pro: true,
        ent: true,
      },
      {
        label: t("compare.feat_4"),
        free: false,
        pro: false,
        ent: true,
      },
      {
        label: t("compare.feat_5"),
        free: false,
        pro: false,
        ent: true,
      },
      {
        label: t("compare.feat_6"),
        free: false,
        pro: true,
        ent: true,
      },
    ];
    const Check = () => (
      <Icon name="CheckIcon" size="sm" color="success" aria-label={t("docs_stories_recipes:feature_comparison.included")} />
    );
    // T205: 素の `<span>`（generic）に `aria-label` を付けても読まれる保証が
    // 無い（axe `aria-prohibited-attr`）。ダッシュは見た目だけにして、
    // 意味は読み上げ用テキストで渡す。
    const Dash = () => (
      <span style={{ color: "var(--wim-color-text-disabled)", fontWeight: 300 }}>
        <span aria-hidden="true">—</span>
        <VisuallyHidden>
          {t("docs_stories_recipes:feature_comparison.not_included")}
        </VisuallyHidden>
      </span>
    );
    const planCell = (included: boolean) => (included ? <Check /> : <Dash />);
    // intent-surface-ok: 比較表で薦めるプランの列に帯を敷いている。「列を通して強調する」形の
    // 部品はライブラリに無く、Badge に寄せると帯ではなく点になって列の対応が読めなくなる。
    const proBand = { background: "var(--wim-color-primary-muted)" };

    return (
      <Container
        style={{ padding: "var(--wim-spacing-5xl) var(--wim-spacing-xl)", background: "var(--wim-color-surface-app)" }}
      >
        <style>{`
          .compare-wrap { max-width: 800px; margin-inline: auto; }
        `}</style>
        <Stack className="compare-wrap" gap="md" style={{ marginBottom: "var(--wim-spacing-3xl)" }}>
          <Title tag="h2" size="xl">
            {t("compare.title")}
          </Title>
          <Text content={t("compare.subtitle")} color="secondary" />
        </Stack>

        {/* 狭い幅では、Table の mobileCard が機能 1 つ = カード 1 枚に組み替える */}
        <div className="compare-wrap">
          <Table card fullWidth mobileCard>
            <TableHeader>
              <TableRow>
                <TableHead>{t("compare.col_feature")}</TableHead>
                <TableHead>{t("compare.col_free")}</TableHead>
                <TableHead style={proBand}>{t("compare.col_pro")}</TableHead>
                <TableHead>{t("compare.col_enterprise")}</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {features.map((f) => (
                <TableRow key={f.label}>
                  <TableCell label={t("compare.col_feature")}>{f.label}</TableCell>
                  <TableCell label={t("compare.col_free")}>{planCell(f.free)}</TableCell>
                  <TableCell label={t("compare.col_pro")} style={proBand}>
                    {planCell(f.pro)}
                  </TableCell>
                  <TableCell label={t("compare.col_enterprise")}>{planCell(f.ent)}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
      </Container>
    );
  },
};

export const FeatureComparison: StoryObj = {
  render: function Render() {
    const { t } = useTranslation([...ALL_NAMESPACES, "docs_stories_recipes"]);

    const trial = t("docs_stories_recipes:feature_comparison.btn_started");
    const plans = [
      { key: "starter", label: t("docs_stories_recipes:feature_comparison.col_starter"), action: trial },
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
            name: t("docs_stories_recipes:feature_comparison.feat_components"),
            starter: true,
            pro: true,
            enterprise: true,
          },
          {
            name: t("docs_stories_recipes:feature_comparison.feat_updates"),
            starter: true,
            pro: true,
            enterprise: true,
          },
          {
            name: t("docs_stories_recipes:feature_comparison.feat_support"),
            starter: t("docs_stories_recipes:feature_comparison.support_community"),
            pro: t("docs_stories_recipes:feature_comparison.support_email"),
            enterprise: t("docs_stories_recipes:feature_comparison.support_phone"),
          },
        ],
      },
      {
        category: t("docs_stories_recipes:feature_comparison.cat_advanced"),
        items: [
          {
            name: t("docs_stories_recipes:feature_comparison.feat_patterns"),
            starter: false,
            pro: true,
            enterprise: true,
          },
          {
            name: t("docs_stories_recipes:feature_comparison.feat_custom"),
            starter: false,
            pro: true,
            enterprise: true,
          },
          {
            name: t("docs_stories_recipes:feature_comparison.feat_analytics"),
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
