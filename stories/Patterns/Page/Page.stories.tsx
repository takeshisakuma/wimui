import type { Meta, StoryObj } from "@storybook/react-vite";
import React from "react";
import { useTranslation } from "react-i18next";
import { ALL_NAMESPACES } from "../../i18nConstants";
import {
  Badge,
  Box,
  Button,
  Card,
  Center,
  Container,
  Divider,
  Grid,
  Icon,
  Image,
  Indicator,
  Input,
  InputGroup,
  Navbar,
  PageHeader,
  Persona,
  Rating,
  Result,
  Stack,
  Stats,
  Text,
  Title,
} from "wimui";
import { Sparkline } from "wimui/charts";
import noImage from "@/media/no-image.png";

const meta: Meta = {
  title: "Patterns/Page",
  parameters: {
    layout: "fullscreen",
  },
};

export default meta;

export const DashboardHeader: StoryObj = {
  render: function Render() {
    const { t } = useTranslation(ALL_NAMESPACES);
    const links = [
      t("dashboard.header_dashboard"),
      t("dashboard.header_projects"),
      t("dashboard.header_team"),
      t("dashboard.header_settings"),
    ];
    return (
      <div
        style={{
          minHeight: "400px",
          backgroundColor: "var(--wim-color-surface-app)",
        }}
      >
        <style>{`
          .dashboard-search { width: 240px; }
          @media (max-width: 991px) { .dashboard-search { display: none; } }
        `}</style>
        {/* 狭い幅では、リンクを畳んで Navbar.Menu に入れる */}
        <Navbar bordered sticky fluid>
          <Navbar.Brand>{t("story.sidebar_wimui")}</Navbar.Brand>
          <Navbar.Content justify="start" hiddenOnMobile>
            {links.map((label, i) => (
              <Navbar.Link key={label} href="#" active={i === 0}>
                {label}
              </Navbar.Link>
            ))}
          </Navbar.Content>
          <Navbar.Content justify="end">
            <div className="dashboard-search">
              <Input
                aria-label={t("dashboard.header_search_placeholder")}
                placeholder={t("dashboard.header_search_placeholder")}
                fullWidth
                leftIcon="SearchIcon"
              />
            </div>
            {/* 点は見た目だけなので、件数はボタンの名前で伝える */}
            <Button variant="ghost" aria-label={t("docs_stories_recipes:page.notifications")}>
              <Indicator color="danger">
                <Icon name="BellIcon" />
              </Indicator>
            </Button>
            {/* 名前と所属は Persona が並べる（T414） */}
            <Persona size="sm" name="Aoi Tanaka" description={t("dashboard.header_admin")} />
          </Navbar.Content>
          <Navbar.Toggle />
          <Navbar.Menu>
            {links.map((label, i) => (
              <Navbar.MenuItem key={label} active={i === 0}>
                {label}
              </Navbar.MenuItem>
            ))}
          </Navbar.Menu>
        </Navbar>

        <Container style={{ padding: "var(--wim-spacing-4xl)" }}>
          <Stack gap="xl">
            <PageHeader title={t("dashboard.overview_title")} />
            <Grid
              cols="repeat(auto-fit, minmax(280px, 1fr))"
              gap={24}
              justify="center"
            >
              {[
                {
                  label: t("dashboard.stats_revenue"),
                  value: "$45,231.89",
                  trend: "+12.5%",
                  intent: "success" as const,
                  spark: [28, 30, 29, 33, 32, 36, 38, 40, 42, 45],
                  sparkColor: "var(--wim-color-success)",
                  note: t("dashboard.stats_revenue_note"),
                },
                {
                  label: t("dashboard.stats_users"),
                  value: "2,405",
                  trend: "-2.4%",
                  intent: "danger" as const,
                  spark: [26, 25, 27, 24, 25, 23, 24, 22, 23, 24],
                  sparkColor: "var(--wim-color-danger)",
                  note: t("dashboard.stats_users_note"),
                },
                {
                  label: t("dashboard.stats_active"),
                  value: "1,203",
                  trend: "+5.1%",
                  intent: "success" as const,
                  spark: [10, 11, 10, 12, 11, 12, 11, 13, 12, 12],
                  sparkColor: "var(--wim-color-success)",
                  note: t("dashboard.stats_active_note"),
                },
              ].map((stat, i) => (
                <Stats key={i}>
                  <Stack gap="xs">
                    <Stack
                      justify="space-between"
                      align="center"
                      direction="row"
                    >
                      <Stats.Label>{stat.label}</Stats.Label>
                      <Badge
                        intent={stat.intent}
                        content={t("story.trend_vs_last_month", { value: stat.trend })}
                        size="lg"
                        variant="subtle"
                      />
                    </Stack>
                    <Stats.Value>{stat.value}</Stats.Value>
                  </Stack>
                  <Sparkline
                    data={stat.spark}
                    type="area"
                    color={stat.sparkColor}
                    width="100%"
                    height={36}
                    showLastDot
                  />
                  <Stats.Description>{stat.note}</Stats.Description>
                </Stats>
              ))}
            </Grid>
          </Stack>
        </Container>
      </div>
    );
  },
};

export const ErrorPage: StoryObj = {
  render: function Render() {
    const { t } = useTranslation(ALL_NAMESPACES);
    return (
      <Center
        style={{
          height: "100vh",
          backgroundColor: "var(--wim-color-surface-app)",
          padding: "var(--wim-spacing-2xl)",
        }}
      >
        <Stack
          align="center"
          gap="5xl"
          style={{ maxWidth: "600px", textAlign: "center" }}
        >
          <p
            aria-hidden="true"
            style={{
              fontSize: "var(--wim-font-size-7xl)",
              fontWeight: "900",
              // 装飾の 404。text-disabled は「無効なコントロール」の色で、これは
              // 無効ではないため axe の除外に入らない。ページが T45 で暗くなり
              // #8a8a8a on #e5e5e5 = 2.74 が大きな文字の基準 3:1 を割った
              // （T45 前は #f5f5f5 上 3.17 でぎりぎり通っていた）。
              color: "var(--wim-color-text-tertiary)",
              lineHeight: "1",
              margin: "0",
            }}
          >
            404
          </p>
          <Stack gap="2xl" align="center">
            <Title tag="h1" size="xl" align="center">
              {t("error.title")}
            </Title>
            <Text
              content={t("error.desc")}
              color="text-secondary"
              style={{ textAlign: "center" }}
            />
          </Stack>
          <Text content={t("error.help_desc")} size="sm" color="text-secondary" />
          <Stack direction={{ base: "column", sm: "row" }} gap="xl">
            <Button variant="solid">{t("error.btn_home")}</Button>
            <Button variant="outline">{t("error.btn_support")}</Button>
          </Stack>
        </Stack>
      </Center>
    );
  },
};

export const MaintenancePage: StoryObj = {
  render: function Render() {
    const { t } = useTranslation(ALL_NAMESPACES);
    return (
      <Center
        style={{
          minHeight: "100vh",
          backgroundColor: "var(--wim-color-surface-app)",
          padding: "var(--wim-spacing-2xl)",
        }}
      >
        <Stack
          gap="3xl"
          align="center"
          style={{ maxWidth: "560px", textAlign: "center" }}
        >
          {/*
            この 3 要素（淡い円のアイコン → 見出し → 説明）は `Result` そのもの。
            以前は 80px の円を <div> に直書きしていたが、それは当時「淡い円の上に
            アイコン」を描く部品が無かったため（T52 で孤島として記録し、T47⑥ で
            `Result` に `iconSurface` を足して解消した）。intent="warning" が
            --wim-color-warning-subtle を敷くので、手で色を指定するところは無くなる。
            title に Title を渡しているのは、`Result` の見出しが <div> だからで、
            ここはページの h1 が要る。
          */}
          <Result
            intent="warning"
            iconSurface
            icon={<Icon name="SettingsIcon" />}
            title={
              <Title tag="h1" size="xl" align="center">
                {t("maintenance.title")}
              </Title>
            }
            description={t("maintenance.desc")}
          />

          {/* 待つ人がいちばん知りたい 1 行。枠で囲まず、文字の太さで立てる（必須ルール 12） */}
          <Text content={t("maintenance.eta")} weight="bold" />

          {/*
            `padding="xl"` は 22.4px（`--wim-spacing-3xl`）で、包んでいる
            `Stack gap="3xl"` と同じ値。以前は `md` ＝ **12px** で、**カードの
            内側が兄弟どうしの間隔より狭かった** ── 中身が枠に寄って見える。
            `Card` の padding は名前と同名のトークンを引かないので（`md` は
            `--wim-spacing-md` = 8px ではなく `--wim-spacing-xl` = 12px）、
            ここは値で合わせる。対応表は `Card.mdx` の「`padding` が実際に引く値」。
          */}
          <Card
            variant="outline"
            padding="xl"
            style={{
              width: "100%",
            }}
          >
            <Stack gap="md">
              <Text
                content={t("maintenance.notify_title")}
                style={{ fontWeight: 600 }}
              />
              <InputGroup>
                <Input
                  id="notify-email"
                  placeholder={t("maintenance.notify_placeholder")}
                  fullWidth
                />
                <Button variant="solid">{t("maintenance.btn_notify")}</Button>
              </InputGroup>
            </Stack>
          </Card>
        </Stack>
      </Center>
    );
  },
};

export const ProductCard: StoryObj = {
  render: function Render() {
    const { t } = useTranslation(ALL_NAMESPACES);
    const ratingLabels = {
      star: (count: number) => `${count} star${count !== 1 ? "s" : ""}`,
      readonly: (count: number, max: number) =>
        `Rating: ${count} out of ${max}`,
    };
    // AI-slop 監査（2026-08-22）: 4 枚とも `no-image.png` を出していたため、
    // **画面最大の要素が「No Image」のプレースホルダ**になっていた
    // （DESIGN.md「置き換え待ちのプレースホルダに見えないか」）。
    // 手持ちの写真は風景・建築・植物で、電子機器の商品写真にはならない。
    // **写真そのものが商品になる題材**（プリント販売）にして、画像も alt も真にする。
    const products = [
      {
        name: t("product.item_1_name"),
        price: t("product.item_1_price"),
        category: t("product.item_1_category"),
        image: "./demo/lightbox_1.png",
        alt: t("product.item_1_alt"),
        rating: 4,
        count: 128,
      },
      {
        name: t("product.item_2_name"),
        price: t("product.item_2_price"),
        category: t("product.item_2_category"),
        image: "./demo/lightbox_2.png",
        alt: t("product.item_2_alt"),
        rating: 5,
        count: 84,
      },
      {
        name: t("product.item_3_name"),
        price: t("product.item_3_price"),
        category: t("product.item_3_category"),
        image: "./demo/lightbox_3.png",
        alt: t("product.item_3_alt"),
        rating: 4,
        count: 56,
      },
      {
        name: t("product.item_4_name"),
        price: t("product.item_4_price"),
        category: t("product.item_4_category"),
        image: "./images/sample-landscape.png",
        alt: t("product.item_4_alt"),
        rating: 3,
        count: 210,
      },
    ];
    return (
      <Container
        style={{
          padding: "var(--wim-spacing-5xl) var(--wim-spacing-2xl)",
          background: "var(--wim-color-surface-app)",
        }}
      >
        <Title
          tag="h2"
          size="xl"
          style={{ marginBottom: "var(--wim-spacing-3xl)" }}
        >
          {t("product.title")}
        </Title>
        <Grid cols={{ base: 1, sm: 2, lg: 4 }} gap={24}>
          {products.map((p, i) => (
            <Card
              key={i}
              padding="none"
              style={{ overflow: "hidden" }}
            >
              <Image
                src={p.image}
                alt={p.alt}
                height={180}
                width="100%"
                fit="cover"
                radius="none"
              />
              <Stack gap="sm" style={{ padding: "var(--wim-spacing-lg)" }}>
                {/* カテゴリは状態ではないのでニュートラル（色は状態に限定する） */}
                <Badge
                  intent="neutral"
                  content={p.category}
                  size="sm"
                  variant="subtle"
                  style={{ width: "fit-content" }}
                />
                <Title tag="h3" size="sm">
                  {p.name}
                </Title>
                <Stack direction="row" align="center" gap="xs">
                  <Rating
                    value={p.rating}
                    readOnly
                    size="sm"
                    labels={ratingLabels}
                  />
                  <Text
                    content={`(${p.count})`}
                    size="xs"
                    color="text-secondary"
                  />
                </Stack>
                <Stack
                  direction="row"
                  justify="space-between"
                  align="center"
                  style={{ marginTop: "var(--wim-spacing-xs)" }}
                >
                  <span
                    style={{
                      fontSize: "var(--wim-font-size-lg)",
                      fontWeight: 700,
                      margin: 0,
                    }}
                  >
                    {p.price}
                  </span>
                  {/* 同じ重さの操作が並ぶ一覧なので、塗りにしない（必須ルール 6） */}
                  <Button size="sm" variant="outline">
                    {t("product.btn_add")}
                  </Button>
                </Stack>
              </Stack>
            </Card>
          ))}
        </Grid>
      </Container>
    );
  },
};

export const ShoppingCart: StoryObj = {
  render: function Render() {
    const { t } = useTranslation(ALL_NAMESPACES);
    const items = [
      { name: t("cart.item_1_name"), price: t("cart.item_1_price"), qty: 1 },
      { name: t("cart.item_2_name"), price: t("cart.item_2_price"), qty: 1 },
      { name: t("cart.item_3_name"), price: t("cart.item_3_price"), qty: 2 },
    ];
    const summaryRows = [
      { label: t("cart.subtotal"), value: t("cart.subtotal_value") },
      { label: t("cart.shipping"), value: t("cart.shipping_free") },
      { label: t("cart.tax"), value: t("cart.tax_value") },
    ];
    return (
      <Container
        style={{
          padding: "var(--wim-spacing-5xl) var(--wim-spacing-2xl)",
          background: "var(--wim-color-surface-app)",
          maxWidth: "960px",
        }}
      >
        <Title
          tag="h1"
          size="xl"
          style={{ marginBottom: "var(--wim-spacing-3xl)" }}
        >
          {t("cart.title")}
        </Title>
        <Grid cols={{ base: 1, lg: "1fr 340px" }} gap={32}>
          <Stack gap="md">
            {items.map((item, i) => (
              <Card key={i} variant="outline" padding="md">
                <Stack direction="row" align="stretch" gap="lg">
                  <Box
                    role="img"
                    aria-label={t("cart.image_alt")}
                    radius="lg"
                    style={{
                      width: 140,
                      flexShrink: 0,
                      alignSelf: "stretch",
                      backgroundImage: `url(${noImage})`,
                      backgroundSize: "cover",
                      backgroundPosition: "center",
                    }}
                  />
                  <Stack gap="md" style={{ flex: 1, minWidth: 0 }}>
                    <Stack
                      direction="row"
                      align="start"
                      justify="space-between"
                      gap="md"
                    >
                      <Stack gap="2xs" style={{ minWidth: 0 }}>
                        <Text content={item.name} style={{ fontWeight: 600 }} />
                        <Text
                          content={item.price}
                          color="text-secondary"
                          size="sm"
                        />
                      </Stack>
                      <Button
                        size="sm"
                        variant="ghost"
                        intent="danger"
                        icon="CloseIcon"
                        aria-label={t("docs_stories_recipes:page.remove_item")}
                      />
                    </Stack>
                    <Stack direction="row" align="center" gap="sm">
                      <Button
                        size="sm"
                        variant="outline"
                        icon="MinusIcon"
                        aria-label={t("docs_stories_recipes:page.qty_decrease")}
                      />
                      <Text content={String(item.qty)} />
                      <Button
                        size="sm"
                        variant="outline"
                        icon="PlusIcon"
                        aria-label={t("docs_stories_recipes:page.qty_increase")}
                      />
                    </Stack>
                  </Stack>
                </Stack>
              </Card>
            ))}
          </Stack>

          <Card
            variant="outline"
            padding="md"
            style={{
              alignSelf: "start",
            }}
          >
            <Stack gap="lg">
              {/* h1 直後の見出しなので h2（axe: heading-order）。見た目は size で維持 */}
              <Title tag="h2" size="md">
                {t("docs_stories_recipes:cart.order_summary")}
              </Title>
              <Divider />
              <Stack gap="sm">
                {summaryRows.map((row, i) => (
                  <Stack key={i} direction="row" justify="space-between">
                    <Text content={row.label} color="text-secondary" size="sm" />
                    <Text content={row.value} size="sm" />
                  </Stack>
                ))}
              </Stack>
              <Divider />
              <Stack direction="row" justify="space-between">
                <Text
                  content={t("cart.total")}
                  style={{ fontWeight: 700 }}
                />
                <Text content={t("cart.total_value")} style={{ fontWeight: 700 }} />
              </Stack>
              <Stack gap="sm">
                <Text
                  content={t("cart.coupon_label")}
                  size="sm"
                  style={{ fontWeight: 600 }}
                />
                <InputGroup>
                  <Input
                    id="coupon"
                    placeholder={t("cart.coupon_placeholder")}
                    fullWidth
                  />
                  <Button variant="outline">{t("cart.btn_apply")}</Button>
                </InputGroup>
              </Stack>
              <Button variant="solid" style={{ width: "100%" }}>
                {t("cart.btn_checkout")}
              </Button>
              <Button variant="ghost" style={{ width: "100%" }}>
                {t("cart.btn_continue")}
              </Button>
            </Stack>
          </Card>
        </Grid>
      </Container>
    );
  },
};
