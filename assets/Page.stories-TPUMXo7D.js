"use client";
import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{Ln as t,On as n,Pr as r,Rn as i,Vn as a,zn as ee}from"./iframe-BH5xGdKt.js";import{n as o,t as te}from"./Box-CUnYNGuS.js";import{n as ne,t as s}from"./Center-BXdX96S_.js";import{n as re,t as c}from"./Container-DkAVWIcW.js";import{n as l,t as u}from"./Divider-xy4pgUKI.js";import{n as d,t as f}from"./Grid-C9Yr0mxU.js";import{n as p,t as m}from"./Header-CTcatwuz.js";import{n as ie,t as h}from"./Stack-D_NgbIL9.js";import{n as ae,t as g}from"./Icon-wGs-ZwRN.js";import{n as oe,t as _}from"./Button-BuF4krjw.js";import{n as v,t as y}from"./Card-DiDZWqdH.js";import{n as b,t as x}from"./Title-BjfI3FKL.js";import{n as S,t as se}from"./PageHeader-CMxNE8PL.js";import{n as ce,t as C}from"./Badge-wCDquCv_.js";import{n as le,t as w}from"./Text-B5iCcMP8.js";import{n as T,t as E}from"./Input-CKkn34sT.js";import{r as D,t as O}from"./InputGroup-pMxZv8KF.js";import{n as k,t as A}from"./Rating-CobIKTkd.js";import{n as j,t as M}from"./Alert-CzHQ7Kjy.js";import{n as N,t as P}from"./Result-3MhzKlCY.js";import{n as F,t as I}from"./Stats-WoBOukcU.js";import{n as L,t as R}from"./Persona-CrHs1wm7.js";import{n as z,t as B}from"./Image-BH03wi1L.js";import{n as V,t as H}from"./Sparkline-CPnwQyqx.js";var U;function W(){return(W=e((()=>{U=new URL(`no-image-DOzyR9Zc.png`,import.meta.url).href})))()}var G,K,q,J,Y,X,Z,Q;function $(){return($=e((()=>{r(),ee(),i(),j(),ce(),o(),oe(),v(),ne(),re(),l(),d(),p(),ae(),z(),T(),D(),S(),L(),k(),N(),ie(),F(),le(),b(),V(),W(),G=n(),K={title:`Patterns/Page`,parameters:{layout:`fullscreen`}},q={render:function(){let{t:e}=a(t);return G.jsxs(`div`,{style:{minHeight:`400px`,backgroundColor:`var(--wim-color-surface-app)`},children:[G.jsx(`style`,{children:`
          @media (max-width: 992px) {
            .desktop-only { display: none !important; }
            .header-persona [data-part] { display: none !important; }
            .mobile-only { display: block !important; }
            .header-search { width: 100% !important; max-width: 160px; }
          }
          @media (min-width: 993px) {
            .mobile-only { display: none !important; }
            .header-search { width: 240px; }
          }
        `}),G.jsxs(m,{bordered:!0,sticky:!0,background:`surface`,style:{padding:`0 var(--wim-spacing-xl)`},children:[G.jsxs(m.Section,{align:`start`,style:{gap:`var(--wim-spacing-2xl)`,flex:1,overflow:`hidden`},children:[G.jsx(`button`,{"aria-label":e(`docs_stories_recipes:page.toggle_menu`),className:`mobile-only`,style:{background:`none`,border:`none`,cursor:`pointer`,padding:`var(--wim-spacing-lg)`},children:G.jsx(g,{name:`AlignJustifyIcon`,size:`md`,color:`secondary`})}),G.jsxs(h,{direction:`row`,align:`center`,gap:`sm`,style:{flexShrink:0},children:[G.jsx(`div`,{style:{width:`var(--wim-spacing-4xl)`,height:`var(--wim-spacing-4xl)`,backgroundColor:`var(--wim-color-primary)`,borderRadius:`var(--wim-radius-md)`,display:`flex`,alignItems:`center`,justifyContent:`center`,color:`var(--wim-color-text-on-primary)`,fontWeight:`bold`},children:`W`}),G.jsx(`span`,{style:{fontSize:`var(--wim-font-size-sm)`,fontWeight:`bold`,color:`var(--wim-color-text-primary)`},children:`WIM UI`})]}),G.jsx(h,{asChild:!0,direction:`row`,gap:`lg`,className:`desktop-only`,style:{marginLeft:`var(--wim-spacing-4xl)`},children:G.jsx(`nav`,{children:[e(`dashboard.header_dashboard`),e(`dashboard.header_projects`),e(`dashboard.header_team`),e(`dashboard.header_settings`)].map(e=>G.jsx(`a`,{href:`/`,style:{color:`var(--wim-color-text-primary)`,textDecoration:`none`,fontSize:`var(--wim-font-size-sm)`},children:e},e))})})]}),G.jsxs(m.Section,{align:`end`,style:{gap:`var(--wim-spacing-2xl)`,flexShrink:0},children:[G.jsx(`div`,{className:`header-search`,children:G.jsx(E,{placeholder:e(`dashboard.header_search_placeholder`),fullWidth:!0,leftIcon:`SearchIcon`})}),G.jsx(u,{orientation:`vertical`,style:{height:`var(--wim-spacing-4xl)`}}),G.jsxs(`div`,{style:{position:`relative`,cursor:`pointer`,display:`flex`,alignItems:`center`},children:[G.jsx(g,{name:`BellIcon`,size:`md`,color:`secondary`,"aria-label":e(`docs_stories_recipes:page.notifications`)}),G.jsx(C,{intent:`danger`,size:`sm`,content:`3`,style:{position:`absolute`,top:`calc(-1 * var(--wim-spacing-sm))`,right:`calc(-1 * var(--wim-spacing-sm))`,minWidth:`var(--wim-spacing-xl)`,height:`var(--wim-spacing-xl)`,padding:0}})]}),G.jsx(R,{className:`header-persona`,size:`sm`,name:`Aoi Tanaka`,description:e(`dashboard.header_admin`),style:{cursor:`pointer`}})]})]}),G.jsx(c,{style:{padding:`var(--wim-spacing-4xl)`},children:G.jsxs(h,{gap:`xl`,children:[G.jsx(se,{title:e(`dashboard.overview_title`)}),G.jsx(f,{cols:`repeat(auto-fit, minmax(280px, 1fr))`,gap:24,justify:`center`,children:[{label:e(`dashboard.stats_revenue`),value:`$45,231.89`,trend:`+12.5%`,intent:`success`,spark:[28,30,29,33,32,36,38,40,42,45],sparkColor:`var(--wim-color-success)`,note:e(`dashboard.stats_revenue_note`)},{label:e(`dashboard.stats_users`),value:`2,405`,trend:`-2.4%`,intent:`danger`,spark:[26,25,27,24,25,23,24,22,23,24],sparkColor:`var(--wim-color-danger)`,note:e(`dashboard.stats_users_note`)},{label:e(`dashboard.stats_active`),value:`1,203`,trend:`+5.1%`,intent:`success`,spark:[10,11,10,12,11,12,11,13,12,12],sparkColor:`var(--wim-color-success)`,note:e(`dashboard.stats_active_note`)}].map((t,n)=>G.jsxs(I,{children:[G.jsxs(h,{gap:`xs`,children:[G.jsxs(h,{justify:`space-between`,align:`center`,direction:`row`,children:[G.jsx(I.Label,{children:t.label}),G.jsx(C,{intent:t.intent,content:e(`story.trend_vs_last_month`,{value:t.trend}),size:`lg`,variant:`subtle`})]}),G.jsx(I.Value,{children:t.value})]}),G.jsx(H,{data:t.spark,type:`area`,color:t.sparkColor,width:`100%`,height:36,showLastDot:!0}),G.jsx(I.Description,{children:t.note})]},n))})]})})]})}},J={render:function(){let{t:e}=a(t);return G.jsx(s,{style:{height:`100vh`,backgroundColor:`var(--wim-color-surface-app)`,padding:`var(--wim-spacing-2xl)`},children:G.jsxs(h,{align:`center`,gap:`5xl`,style:{maxWidth:`600px`,textAlign:`center`},children:[G.jsx(`p`,{"aria-hidden":`true`,style:{fontSize:`var(--wim-font-size-7xl)`,fontWeight:`900`,color:`var(--wim-color-text-tertiary)`,lineHeight:`1`,margin:`0`},children:`404`}),G.jsxs(h,{gap:`2xl`,align:`center`,children:[G.jsx(x,{tag:`h1`,size:`xl`,align:`center`,children:e(`error.title`)}),G.jsx(w,{content:e(`error.desc`),color:`text-secondary`,style:{textAlign:`center`}})]}),G.jsx(M,{intent:`info`,title:e(`error.help_title`),titleTag:`h2`,style:{textAlign:`left`},children:e(`error.help_desc`)}),G.jsxs(h,{direction:{base:`column`,sm:`row`},gap:`xl`,children:[G.jsx(_,{variant:`solid`,children:e(`error.btn_home`)}),G.jsx(_,{variant:`outline`,children:e(`error.btn_support`)})]})]})})}},Y={render:function(){let{t:e}=a(t);return G.jsx(s,{style:{minHeight:`100vh`,backgroundColor:`var(--wim-color-surface-app)`,padding:`var(--wim-spacing-2xl)`},children:G.jsxs(h,{gap:`3xl`,align:`center`,style:{maxWidth:`560px`,textAlign:`center`},children:[G.jsx(P,{intent:`warning`,iconSurface:!0,icon:G.jsx(g,{name:`SettingsIcon`}),title:G.jsx(x,{tag:`h1`,size:`xl`,align:`center`,children:e(`maintenance.title`)}),description:e(`maintenance.desc`)}),G.jsx(M,{intent:`info`,title:e(`maintenance.eta_label`),titleTag:`h2`,children:e(`maintenance.eta`)}),G.jsx(y,{variant:`outline`,padding:`xl`,style:{width:`100%`},children:G.jsxs(h,{gap:`md`,children:[G.jsx(w,{content:e(`maintenance.notify_title`),style:{fontWeight:600}}),G.jsxs(O,{children:[G.jsx(E,{id:`notify-email`,placeholder:e(`maintenance.notify_placeholder`),fullWidth:!0}),G.jsx(_,{variant:`solid`,children:e(`maintenance.btn_notify`)})]})]})}),G.jsx(w,{content:e(`maintenance.status`),size:`sm`,color:`text-secondary`})]})})}},X={render:function(){let{t:e}=a(t),n={star:e=>`${e} star${e===1?``:`s`}`,readonly:(e,t)=>`Rating: ${e} out of ${t}`},r=[{name:e(`product.item_1_name`),price:e(`product.item_1_price`),category:e(`product.item_1_category`),image:`./demo/lightbox_1.png`,alt:e(`product.item_1_alt`),rating:4,count:128},{name:e(`product.item_2_name`),price:e(`product.item_2_price`),category:e(`product.item_2_category`),image:`./demo/lightbox_2.png`,alt:e(`product.item_2_alt`),rating:5,count:84},{name:e(`product.item_3_name`),price:e(`product.item_3_price`),category:e(`product.item_3_category`),image:`./demo/lightbox_3.png`,alt:e(`product.item_3_alt`),rating:4,count:56},{name:e(`product.item_4_name`),price:e(`product.item_4_price`),category:e(`product.item_4_category`),image:`./images/sample-landscape.png`,alt:e(`product.item_4_alt`),rating:3,count:210}];return G.jsxs(c,{style:{padding:`var(--wim-spacing-5xl) var(--wim-spacing-2xl)`,background:`var(--wim-color-surface-app)`},children:[G.jsx(x,{tag:`h2`,size:`xl`,style:{marginBottom:`var(--wim-spacing-3xl)`},children:e(`product.title`)}),G.jsx(f,{cols:{base:1,sm:2,lg:4},gap:24,children:r.map((t,r)=>G.jsxs(y,{padding:`none`,style:{overflow:`hidden`},children:[G.jsx(B,{src:t.image,alt:t.alt,height:180,width:`100%`,fit:`cover`,radius:`none`}),G.jsxs(h,{gap:`sm`,style:{padding:`var(--wim-spacing-lg)`},children:[G.jsx(C,{intent:`neutral`,content:t.category,size:`sm`,variant:`subtle`,style:{width:`fit-content`}}),G.jsx(x,{tag:`h3`,size:`sm`,children:t.name}),G.jsxs(h,{direction:`row`,align:`center`,gap:`xs`,children:[G.jsx(A,{value:t.rating,readOnly:!0,size:`sm`,labels:n}),G.jsx(w,{content:`(${t.count})`,size:`xs`,color:`text-secondary`})]}),G.jsxs(h,{direction:`row`,justify:`space-between`,align:`center`,style:{marginTop:`var(--wim-spacing-xs)`},children:[G.jsx(`span`,{style:{fontSize:`var(--wim-font-size-lg)`,fontWeight:700,margin:0},children:t.price}),G.jsx(_,{size:`sm`,variant:`solid`,children:e(`product.btn_add`)})]})]})]},r))})]})}},Z={render:function(){let{t:e}=a(t),n=[{name:e(`cart.item_1_name`),price:e(`cart.item_1_price`),qty:1},{name:e(`cart.item_2_name`),price:e(`cart.item_2_price`),qty:1},{name:e(`cart.item_3_name`),price:e(`cart.item_3_price`),qty:2}],r=[{label:e(`cart.subtotal`),value:`$567.00`},{label:e(`cart.shipping`),value:e(`cart.shipping_free`)},{label:e(`cart.tax`),value:`$56.70`}];return G.jsxs(c,{style:{padding:`var(--wim-spacing-5xl) var(--wim-spacing-2xl)`,background:`var(--wim-color-surface-app)`,maxWidth:`960px`},children:[G.jsx(x,{tag:`h1`,size:`xl`,style:{marginBottom:`var(--wim-spacing-3xl)`},children:e(`cart.title`)}),G.jsxs(f,{cols:{base:1,lg:`1fr 340px`},gap:32,children:[G.jsx(h,{gap:`md`,children:n.map((t,n)=>G.jsx(y,{variant:`outline`,padding:`md`,children:G.jsxs(h,{direction:`row`,align:`stretch`,gap:`lg`,children:[G.jsx(te,{role:`img`,"aria-label":e(`cart.image_alt`),radius:`lg`,style:{width:140,flexShrink:0,alignSelf:`stretch`,backgroundImage:`url(${U})`,backgroundSize:`cover`,backgroundPosition:`center`}}),G.jsxs(h,{gap:`md`,style:{flex:1,minWidth:0},children:[G.jsxs(h,{direction:`row`,align:`start`,justify:`space-between`,gap:`md`,children:[G.jsxs(h,{gap:`2xs`,style:{minWidth:0},children:[G.jsx(w,{content:t.name,style:{fontWeight:600}}),G.jsx(w,{content:t.price,color:`text-secondary`,size:`sm`})]}),G.jsx(_,{size:`sm`,variant:`ghost`,intent:`danger`,icon:`CloseIcon`,"aria-label":e(`docs_stories_recipes:page.remove_item`)})]}),G.jsxs(h,{direction:`row`,align:`center`,gap:`sm`,children:[G.jsx(_,{size:`sm`,variant:`outline`,icon:`MinusIcon`,"aria-label":e(`docs_stories_recipes:page.qty_decrease`)}),G.jsx(w,{content:String(t.qty)}),G.jsx(_,{size:`sm`,variant:`outline`,icon:`PlusIcon`,"aria-label":e(`docs_stories_recipes:page.qty_increase`)})]})]})]})},n))}),G.jsx(y,{variant:`outline`,padding:`md`,style:{alignSelf:`start`},children:G.jsxs(h,{gap:`lg`,children:[G.jsx(x,{tag:`h2`,size:`md`,children:e(`docs_stories_recipes:cart.order_summary`)}),G.jsx(u,{}),G.jsx(h,{gap:`sm`,children:r.map((e,t)=>G.jsxs(h,{direction:`row`,justify:`space-between`,children:[G.jsx(w,{content:e.label,color:`text-secondary`,size:`sm`}),G.jsx(w,{content:e.value,size:`sm`})]},t))}),G.jsx(u,{}),G.jsxs(h,{direction:`row`,justify:`space-between`,children:[G.jsx(w,{content:e(`cart.total`),style:{fontWeight:700}}),G.jsx(w,{content:`$623.70`,style:{fontWeight:700}})]}),G.jsxs(h,{gap:`sm`,children:[G.jsx(w,{content:e(`cart.coupon_label`),size:`sm`,style:{fontWeight:600}}),G.jsxs(O,{children:[G.jsx(E,{id:`coupon`,placeholder:e(`cart.coupon_placeholder`),fullWidth:!0}),G.jsx(_,{variant:`outline`,children:e(`cart.btn_apply`)})]})]}),G.jsx(_,{variant:`solid`,style:{width:`100%`},children:e(`cart.btn_checkout`)}),G.jsx(_,{variant:`ghost`,style:{width:`100%`},children:e(`cart.btn_continue`)})]})})]})]})}},Q=[`DashboardHeader`,`ErrorPage`,`MaintenancePage`,`ProductCard`,`ShoppingCart`],q.parameters={...q.parameters,docs:{...q.parameters?.docs,source:{originalSource:`{
  render: function Render() {
    const { t } = useTranslation(ALL_NAMESPACES);
    return (
      <div
        style={{
          minHeight: "400px",
          backgroundColor: "var(--wim-color-surface-app)",
        }}
      >
        <style>{\`
          @media (max-width: 992px) {
            .desktop-only { display: none !important; }
            .header-persona [data-part] { display: none !important; }
            .mobile-only { display: block !important; }
            .header-search { width: 100% !important; max-width: 160px; }
          }
          @media (min-width: 993px) {
            .mobile-only { display: none !important; }
            .header-search { width: 240px; }
          }
        \`}</style>
        <Header
          bordered
          sticky
          background="surface"
          style={{ padding: "0 var(--wim-spacing-xl)" }}
        >
          <Header.Section
            align="start"
            style={{ gap: "var(--wim-spacing-2xl)", flex: 1, overflow: "hidden" }}
          >
            <button
              aria-label={t("docs_stories_recipes:page.toggle_menu")}
              className="mobile-only"
              style={{
                background: "none",
                border: "none",
                cursor: "pointer",
                padding: "var(--wim-spacing-lg)",
              }}
            >
              <Icon name="AlignJustifyIcon" size="md" color="secondary" />
            </button>
            <Stack
              direction="row"
              align="center"
              gap="sm"
              style={{ flexShrink: 0 }}
            >
              <div
                style={{
                  width: "var(--wim-spacing-4xl)",
                  height: "var(--wim-spacing-4xl)",
                  // intent-surface-ok: アプリのロゴマーク。ブランドの面であって
                  // intent（状態）の面ではないので、Badge/Tag に寄せる対象ではない。
                  backgroundColor: "var(--wim-color-primary)",
                  borderRadius: "var(--wim-radius-md)",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  color: "var(--wim-color-text-on-primary)",
                  fontWeight: "bold",
                }}
              >
                W
              </div>
              <span
                style={{
                  fontSize: "var(--wim-font-size-sm)",
                  fontWeight: "bold",
                  color: "var(--wim-color-text-primary)",
                }}
              >
                WIM UI
              </span>
            </Stack>

            <Stack
              asChild
              direction="row"
              gap="lg"
              className="desktop-only"
              style={{ marginLeft: "var(--wim-spacing-4xl)" }}
            >
              <nav>
                {[
                  t("dashboard.header_dashboard"),
                  t("dashboard.header_projects"),
                  t("dashboard.header_team"),
                  t("dashboard.header_settings"),
                ].map((label) => (
                  <a
                    key={label}
                    href="/"
                    style={{
                      color: "var(--wim-color-text-primary)",
                      textDecoration: "none",
                      fontSize: "var(--wim-font-size-sm)",
                    }}
                  >
                    {label}
                  </a>
                ))}
              </nav>
            </Stack>
          </Header.Section>

          <Header.Section align="end" style={{ gap: "var(--wim-spacing-2xl)", flexShrink: 0 }}>
            <div className="header-search">
              <Input
                placeholder={t("dashboard.header_search_placeholder")}
                fullWidth
                leftIcon="SearchIcon"
              />
            </div>
            <Divider
              orientation="vertical"
              style={{ height: "var(--wim-spacing-4xl)" }}
            />
            <div
              style={{
                position: "relative",
                cursor: "pointer",
                display: "flex",
                alignItems: "center",
              }}
            >
              <Icon
                name="BellIcon"
                size="md"
                color="secondary"
                aria-label={t("docs_stories_recipes:page.notifications")}
              />
              <Badge
                intent="danger"
                size="sm"
                content="3"
                style={{
                  position: "absolute",
                  top: "calc(-1 * var(--wim-spacing-sm))",
                  right: "calc(-1 * var(--wim-spacing-sm))",
                  minWidth: "var(--wim-spacing-xl)",
                  height: "var(--wim-spacing-xl)",
                  padding: 0,
                }}
              />
            </div>
            {/* 名前と所属は Persona が並べる（T414）。狭い幅では、以前と同じく名前と所属を隠してアバターだけ残す */}
            <Persona
              className="header-persona"
              size="sm"
              name="Aoi Tanaka"
              description={t("dashboard.header_admin")}
              style={{ cursor: "pointer" }}
            />
          </Header.Section>
        </Header>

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
}`,...q.parameters?.docs?.source}}},J.parameters={...J.parameters,docs:{...J.parameters?.docs,source:{originalSource:`{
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
          <Alert
            intent="info"
            title={t("error.help_title")}
            titleTag="h2"
            style={{ textAlign: "left" }}
          >
            {t("error.help_desc")}
          </Alert>
          <Stack direction={{ base: "column", sm: "row" }} gap="xl">
            <Button variant="solid">{t("error.btn_home")}</Button>
            <Button variant="outline">{t("error.btn_support")}</Button>
          </Stack>
        </Stack>
      </Center>
    );
  },
}`,...J.parameters?.docs?.source}}},Y.parameters={...Y.parameters,docs:{...Y.parameters?.docs,source:{originalSource:`{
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
            この 3 要素（淡い円のアイコン → 見出し → 説明）は \`Result\` そのもの。
            以前は 80px の円を <div> に直書きしていたが、それは当時「淡い円の上に
            アイコン」を描く部品が無かったため（T52 で孤島として記録し、T47⑥ で
            \`Result\` に \`iconSurface\` を足して解消した）。intent="warning" が
            --wim-color-warning-subtle を敷くので、手で色を指定するところは無くなる。
            title に Title を渡しているのは、\`Result\` の見出しが <div> だからで、
            ここはページの h1 が要る（下の Alert が h2 なので、抜けると heading-order）。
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

          {/* h1 直後の見出しなので h2（axe: heading-order） */}
          <Alert intent="info" title={t("maintenance.eta_label")} titleTag="h2">
            {t("maintenance.eta")}
          </Alert>

          {/*
            \`padding="xl"\` は 22.4px（\`--wim-spacing-3xl\`）で、包んでいる
            \`Stack gap="3xl"\` と同じ値。以前は \`md\` ＝ **12px** で、**カードの
            内側が兄弟どうしの間隔より狭かった** ── 中身が枠に寄って見える。
            \`Card\` の padding は名前と同名のトークンを引かないので（\`md\` は
            \`--wim-spacing-md\` = 8px ではなく \`--wim-spacing-xl\` = 12px）、
            ここは値で合わせる。対応表は \`Card.mdx\` の「\`padding\` が実際に引く値」。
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

          <Text
            content={t("maintenance.status")}
            size="sm"
            color="text-secondary"
          />
        </Stack>
      </Center>
    );
  },
}`,...Y.parameters?.docs?.source}}},X.parameters={...X.parameters,docs:{...X.parameters?.docs,source:{originalSource:`{
  render: function Render() {
    const { t } = useTranslation(ALL_NAMESPACES);
    const ratingLabels = {
      star: (count: number) => \`\${count} star\${count !== 1 ? "s" : ""}\`,
      readonly: (count: number, max: number) =>
        \`Rating: \${count} out of \${max}\`,
    };
    // AI-slop 監査（2026-08-22）: 4 枚とも \`no-image.png\` を出していたため、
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
                    content={\`(\${p.count})\`}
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
                  <Button size="sm" variant="solid">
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
}`,...X.parameters?.docs?.source}}},Z.parameters={...Z.parameters,docs:{...Z.parameters?.docs,source:{originalSource:`{
  render: function Render() {
    const { t } = useTranslation(ALL_NAMESPACES);
    const items = [
      { name: t("cart.item_1_name"), price: t("cart.item_1_price"), qty: 1 },
      { name: t("cart.item_2_name"), price: t("cart.item_2_price"), qty: 1 },
      { name: t("cart.item_3_name"), price: t("cart.item_3_price"), qty: 2 },
    ];
    const summaryRows = [
      { label: t("cart.subtotal"), value: "$567.00" },
      { label: t("cart.shipping"), value: t("cart.shipping_free") },
      { label: t("cart.tax"), value: "$56.70" },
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
                      backgroundImage: \`url(\${noImage})\`,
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
                <Text content="$623.70" style={{ fontWeight: 700 }} />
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
}`,...Z.parameters?.docs?.source}}}})))()}$();export{q as DashboardHeader,J as ErrorPage,Y as MaintenancePage,X as ProductCard,Z as ShoppingCart,Q as __namedExportsOrder,K as default};