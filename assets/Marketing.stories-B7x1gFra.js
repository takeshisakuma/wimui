"use client";
import{a,n as W,r as e}from"./rolldown-runtime-Dxh6kD9_.js";import{An as I,Bn as N,Ir as d,Jt as F,Un as L,Vn as c,a as l,cn as ee,zn as u}from"./iframe-D8bTw1uu.js";import{n,t}from"./Box-BVsmZbhA.js";import{n as p,t as m}from"./Container-DsV5cSVg.js";import{n as h,t as g}from"./Divider-D6GtQA-u.js";import{n as _,t as v}from"./Grid-B71jt78K.js";import{n as y,t as b}from"./Stack-DvKwdXtM.js";import{n as x,t as S}from"./Icon-DxgMlC1v.js";import{n as C,t as w}from"./Button-DQ0ARmtm.js";import{n as T,t as E}from"./Card-DFtHEr78.js";import{n as D,t as O}from"./Title-B3awPmsv.js";import{n as te,t as k}from"./Badge-G7Cd6rks.js";import{n as A,t as j}from"./Text-DakNlzSq.js";import{a as M,i,n as P,o,r,s,t as R}from"./Table-1L8d3GUk.js";import{n as z,r as B,t as V}from"./List-C6hf86LX.js";import{n as H,t as U}from"./Persona-CAwsA04l.js";var f=e({FeatureComparison:()=>Z,HeroSection:()=>J,PricingTable:()=>Y,Testimonial:()=>X,__namedExportsOrder:()=>Q,default:()=>q}),G,K,q,J,Y,X,Z,Q;function $(){return($=W((()=>{G=a(d(),1),c(),N(),te(),n(),C(),T(),p(),h(),_(),x(),B(),H(),y(),s(),A(),D(),l(),K=I(),q={title:`Patterns/Marketing`,parameters:{layout:`fullscreen`}},J={render:function(){let{t:e}=L(u),f=[{time:`07:00–13:00`,name:e(`hero.staff_1`)},{time:`09:00–15:00`,name:e(`hero.staff_2`)},{time:`12:00–18:00`,name:e(`hero.staff_3`)},{time:`15:00–21:00`,name:null}];return K.jsx(`div`,{style:{minHeight:`600px`,display:`flex`,alignItems:`center`,background:`var(--wim-color-surface-app)`,padding:`var(--wim-spacing-5xl) var(--wim-spacing-xl)`},children:K.jsx(m,{children:K.jsxs(v,{cols:{base:1,md:`3fr 2fr`},gap:{base:32,lg:64},align:`center`,children:[K.jsxs(b,{gap:`2xl`,children:[K.jsx(j,{content:e(`hero.eyebrow`),size:`sm`,color:`text-secondary`}),K.jsxs(b,{gap:`xl`,children:[K.jsx(O,{tag:`h1`,size:`3xl`,style:{maxWidth:`22ch`},children:e(`hero.title`)}),K.jsx(j,{content:e(`hero.desc`),size:`lg`,color:`text-secondary`,style:{maxWidth:`52ch`}})]}),K.jsxs(b,{direction:`row`,align:`center`,gap:`lg`,wrap:`wrap`,children:[K.jsx(w,{variant:`solid`,size:`md`,children:e(`pricing.starter_btn`)}),K.jsx(w,{variant:`ghost`,size:`md`,children:e(`hero.btn_pricing`)})]}),K.jsx(j,{content:e(`hero.meta`),size:`sm`,color:`text-tertiary`})]}),K.jsx(E,{variant:`outline`,padding:`xl`,children:K.jsxs(b,{gap:`lg`,children:[K.jsxs(b,{direction:`row`,justify:`space-between`,align:`center`,gap:`md`,children:[K.jsx(O,{tag:`h2`,size:`sm`,children:e(`hero.day_title`)}),K.jsx(k,{intent:`warning`,variant:`subtle`,content:e(`hero.day_open`),style:{flexShrink:0}})]}),K.jsx(b,{gap:`md`,children:f.map(f=>K.jsxs(b,{direction:`row`,justify:`space-between`,align:`center`,gap:`md`,children:[K.jsx(j,{content:f.time,size:`sm`,color:`text-secondary`,style:{fontVariantNumeric:`tabular-nums`,whiteSpace:`nowrap`}}),K.jsx(j,{content:f.name??e(`hero.shift_open`),size:`sm`,weight:f.name?void 0:`semibold`})]},f.time))}),K.jsx(g,{}),K.jsx(j,{content:e(`hero.day_request`),size:`sm`,color:`text-secondary`})]})})]})})})}},Y={render:function(){let{t:e}=L(u);return K.jsxs(m,{style:{padding:`var(--wim-spacing-5xl) var(--wim-spacing-xl)`,background:`var(--wim-color-surface-app)`},children:[K.jsx(`style`,{children:`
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
        `}),K.jsxs(b,{gap:`md`,style:{marginBottom:`var(--wim-spacing-4xl)`},children:[K.jsx(O,{tag:`h2`,size:`xl`,children:e(`pricing.title`)}),K.jsx(j,{content:e(`pricing.subtitle`),color:`text-secondary`})]}),K.jsxs(v,{cols:{base:1,md:3},gap:{base:32,lg:48,xl:64},style:{maxWidth:`1100px`,margin:`0 auto`,gridTemplateRows:`auto auto auto auto auto`},children:[K.jsxs(E,{variant:`outline`,padding:`xl`,style:{display:`grid`,gridRow:`span 5`,gridTemplateRows:`subgrid`,gap:`var(--wim-spacing-md)`},children:[K.jsx(`div`,{style:{display:`flex`,justifyContent:`center`},children:K.jsx(O,{tag:`h3`,size:`md`,align:`center`,style:{margin:0},children:e(`pricing.starter_title`)})}),K.jsxs(`div`,{style:{display:`flex`,alignItems:`baseline`,justifyContent:`center`,whiteSpace:`nowrap`},children:[K.jsx(O,{tag:`h4`,size:`4xl`,style:{margin:0,width:`auto`,fontSize:`var(--wim-font-size-5xl)`,letterSpacing:`-0.02em`},children:`$0`}),K.jsx(j,{content:e(`pricing.period`),color:`text-primary`,size:`lg`,weight:`semibold`})]}),K.jsx(`div`,{style:{display:`flex`,alignItems:`center`,justifyContent:`center`},children:K.jsx(j,{content:e(`pricing.starter_desc`),size:`sm`,color:`text-secondary`,style:{textAlign:`center`,margin:0}})}),K.jsxs(V,{className:`pricing-list`,spacing:`normal`,children:[K.jsx(z,{iconName:`CheckIcon`,iconColor:`success`,children:e(`pricing.starter_feat_1`)}),K.jsx(z,{iconName:`CheckIcon`,iconColor:`success`,children:e(`pricing.starter_feat_2`)}),K.jsx(z,{iconName:`CheckIcon`,iconColor:`success`,children:e(`pricing.starter_feat_3`)}),K.jsx(z,{iconName:`CheckIcon`,className:`wim-color-gray`,style:{opacity:.7},children:e(`pricing.starter_feat_4`)})]}),K.jsx(w,{variant:`outline`,fullWidth:!0,style:{alignSelf:`end`},children:e(`pricing.starter_btn`)})]}),K.jsxs(E,{variant:`outline`,padding:`xl`,style:{display:`grid`,gridRow:`span 5`,gridTemplateRows:`subgrid`,gap:`var(--wim-spacing-md)`,position:`relative`,borderColor:`var(--wim-color-primary)`},children:[K.jsx(`div`,{style:{display:`flex`,justifyContent:`center`},children:K.jsx(O,{tag:`h3`,size:`md`,align:`center`,style:{margin:0},children:e(`pricing.pro_title`)})}),K.jsxs(`div`,{style:{display:`flex`,alignItems:`baseline`,justifyContent:`center`,whiteSpace:`nowrap`},children:[K.jsx(O,{tag:`h4`,size:`4xl`,style:{margin:0,width:`auto`,fontSize:`var(--wim-font-size-5xl)`,letterSpacing:`-0.02em`},children:`$29`}),K.jsx(j,{content:e(`pricing.period`),color:`text-primary`,size:`lg`,weight:`semibold`})]}),K.jsx(`div`,{style:{display:`flex`,alignItems:`center`,justifyContent:`center`},children:K.jsx(j,{content:e(`pricing.pro_desc`),size:`sm`,color:`text-secondary`,style:{textAlign:`center`,margin:0}})}),K.jsxs(V,{className:`pricing-list`,spacing:`normal`,children:[K.jsx(z,{iconName:`CheckIcon`,iconColor:`success`,children:e(`pricing.pro_feat_1`)}),K.jsx(z,{iconName:`CheckIcon`,iconColor:`success`,children:e(`pricing.pro_feat_2`)}),K.jsx(z,{iconName:`CheckIcon`,iconColor:`success`,children:e(`pricing.pro_feat_3`)}),K.jsx(z,{iconName:`CheckIcon`,iconColor:`success`,children:e(`pricing.pro_feat_4`)})]}),K.jsx(w,{variant:`solid`,fullWidth:!0,style:{alignSelf:`end`},children:e(`pricing.pro_btn`)})]}),K.jsxs(E,{variant:`outline`,padding:`xl`,style:{display:`grid`,gridRow:`span 5`,gridTemplateRows:`subgrid`,gap:`var(--wim-spacing-md)`},children:[K.jsx(`div`,{style:{display:`flex`,justifyContent:`center`},children:K.jsx(O,{tag:`h3`,size:`md`,align:`center`,style:{margin:0},children:e(`pricing.ent_title`)})}),K.jsxs(`div`,{style:{display:`flex`,alignItems:`baseline`,justifyContent:`center`,whiteSpace:`nowrap`},children:[K.jsx(O,{tag:`h4`,size:`4xl`,style:{margin:0,width:`auto`,fontSize:`var(--wim-font-size-5xl)`,letterSpacing:`-0.02em`},children:`$99`}),K.jsx(j,{content:e(`pricing.period`),color:`text-primary`,size:`lg`,weight:`semibold`})]}),K.jsx(`div`,{style:{display:`flex`,alignItems:`center`,justifyContent:`center`},children:K.jsx(j,{content:e(`pricing.ent_desc`),size:`sm`,color:`text-secondary`,style:{textAlign:`center`,margin:0}})}),K.jsxs(V,{className:`pricing-list`,spacing:`normal`,children:[K.jsx(z,{iconName:`CheckIcon`,iconColor:`success`,children:e(`pricing.ent_feat_1`)}),K.jsx(z,{iconName:`CheckIcon`,iconColor:`success`,children:e(`pricing.ent_feat_2`)}),K.jsx(z,{iconName:`CheckIcon`,iconColor:`success`,children:e(`pricing.ent_feat_3`)})]}),K.jsx(w,{variant:`outline`,fullWidth:!0,style:{alignSelf:`end`},children:e(`pricing.ent_btn`)})]})]})]})}},X={render:function(){let{t:e}=L(u),f=[{name:e(`testimonial.p1_name`),role:e(`testimonial.p1_role`),text:e(`testimonial.p1_text`)},{name:e(`testimonial.p2_name`),role:e(`testimonial.p2_role`),text:e(`testimonial.p2_text`)},{name:e(`testimonial.p3_name`),role:e(`testimonial.p3_role`),text:e(`testimonial.p3_text`)}];return K.jsxs(m,{style:{padding:`var(--wim-spacing-5xl) var(--wim-spacing-xl)`,background:`var(--wim-color-surface-app)`},children:[K.jsxs(b,{gap:`md`,style:{maxWidth:`1100px`,margin:`0 auto var(--wim-spacing-4xl)`},children:[K.jsx(O,{tag:`h2`,size:`xl`,children:e(`testimonial.title`)}),K.jsx(j,{content:e(`testimonial.subtitle`),color:`text-secondary`})]}),K.jsx(v,{cols:{base:1,md:3},gap:32,style:{maxWidth:`1100px`,margin:`0 auto`},children:f.map((e,f)=>K.jsx(E,{variant:`outline`,padding:`xl`,children:K.jsxs(b,{gap:`xl`,children:[K.jsx(j,{content:`"${e.text}"`,size:`md`,style:{lineHeight:1.6}}),K.jsx(U,{name:e.name,description:e.role,avatar:{initials:e.name.split(` `).map(e=>e[0]).join(``)}})]})},f))})]})}},Z={render:function(){let{t:e}=L([...u,`docs_stories_recipes`]),f=e(`docs_stories_recipes:feature_comparison.btn_started`),a=[{key:`starter`,label:e(`docs_stories_recipes:feature_comparison.col_starter`),action:e(`docs_stories_recipes:pricing.starter_btn`)},{key:`pro`,label:e(`docs_stories_recipes:feature_comparison.col_pro`),action:f},{key:`enterprise`,label:e(`docs_stories_recipes:feature_comparison.col_enterprise`),action:e(`docs_stories_recipes:pricing.contact`)}],I=[{category:e(`docs_stories_recipes:feature_comparison.cat_core`),items:[{name:e(`docs_stories_recipes:feature_comparison.feat_schedule`),starter:!0,pro:!0,enterprise:!0},{name:e(`docs_stories_recipes:feature_comparison.feat_swaps`),starter:!0,pro:!0,enterprise:!0}]},{category:e(`docs_stories_recipes:feature_comparison.cat_advanced`),items:[{name:e(`docs_stories_recipes:feature_comparison.feat_payroll`),starter:!1,pro:!0,enterprise:!0},{name:e(`docs_stories_recipes:feature_comparison.feat_overtime`),starter:!1,pro:!0,enterprise:!0},{name:e(`docs_stories_recipes:feature_comparison.feat_forecast`),starter:!1,pro:!1,enterprise:!0}]},{category:e(`docs_stories_recipes:feature_comparison.cat_security`),items:[{name:e(`docs_stories_recipes:feature_comparison.feat_sso`),starter:!1,pro:!1,enterprise:!0},{name:e(`docs_stories_recipes:feature_comparison.feat_audit`),starter:!1,pro:!1,enterprise:!0},{name:e(`docs_stories_recipes:feature_comparison.feat_sla`),starter:!1,pro:`99%`,enterprise:`99.9%`},{name:e(`docs_stories_recipes:feature_comparison.feat_support`),starter:e(`docs_stories_recipes:feature_comparison.support_help`),pro:e(`docs_stories_recipes:feature_comparison.support_email`),enterprise:e(`docs_stories_recipes:feature_comparison.support_phone`)}]}],N=()=>K.jsx(S,{component:ee,color:`success`,size:`sm`,"aria-label":e(`docs_stories_recipes:feature_comparison.included`)}),d=()=>K.jsx(S,{component:F,color:`disabled`,size:`sm`,"aria-label":e(`docs_stories_recipes:feature_comparison.not_included`)});return K.jsx(t,{py:`3xl`,px:`xl`,style:{background:`var(--wim-color-surface-app)`},children:K.jsxs(m,{style:{maxWidth:`1000px`},children:[K.jsxs(b,{gap:`md`,style:{marginBottom:`var(--wim-spacing-3xl)`},children:[K.jsx(O,{tag:`h2`,size:`xl`,children:e(`docs_stories_recipes:feature_comparison.title`)}),K.jsx(j,{color:`secondary`,size:`sm`,children:e(`docs_stories_recipes:feature_comparison.subtitle`)})]}),K.jsxs(r,{card:!0,fullWidth:!0,mobileCard:!0,children:[K.jsx(M,{children:K.jsxs(o,{children:[K.jsx(i,{children:e(`docs_stories_recipes:feature_comparison.col_feature`)}),a.map(e=>K.jsx(i,{children:e.label},e.key))]})}),K.jsxs(R,{children:[I.map(f=>K.jsxs(G.Fragment,{children:[K.jsx(o,{children:K.jsx(P,{colSpan:4,style:{justifyContent:`flex-start`},children:K.jsx(j,{size:`xs`,weight:`bold`,color:`text-secondary`,children:f.category})})}),f.items.map(f=>K.jsxs(o,{children:[K.jsx(P,{label:e(`docs_stories_recipes:feature_comparison.col_feature`),children:f.name}),a.map(e=>K.jsx(P,{label:e.label,children:(e=>typeof e==`boolean`?e?K.jsx(N,{}):K.jsx(d,{}):K.jsx(j,{size:`sm`,weight:`bold`,children:e}))(f[e.key])},e.key))]},f.name))]},f.category)),K.jsxs(o,{children:[K.jsx(P,{}),a.map(e=>K.jsx(P,{label:e.label,children:K.jsx(w,{variant:e.key===`pro`?`solid`:`outline`,size:`sm`,fullWidth:!0,children:e.action})},e.key))]})]})]})]})})}},Q=[`HeroSection`,`PricingTable`,`Testimonial`,`FeatureComparison`],J.parameters={...J.parameters,docs:{...J.parameters?.docs,source:{originalSource:`{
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
}`,...J.parameters?.docs?.source}}},Y.parameters={...Y.parameters,docs:{...Y.parameters?.docs,source:{originalSource:`{
  render: function Render() {
    const { t } = useTranslation(ALL_NAMESPACES);
    return (
      <Container
        style={{ padding: "var(--wim-spacing-5xl) var(--wim-spacing-xl)", background: "var(--wim-color-surface-app)" }}
      >
        <style>{\`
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
        \`}</style>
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
}`,...Y.parameters?.docs?.source}}},X.parameters={...X.parameters,docs:{...X.parameters?.docs,source:{originalSource:`{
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
                  content={\`"\${p.text}"\`}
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
}`,...X.parameters?.docs?.source}}},Z.parameters={...Z.parameters,docs:{...Z.parameters?.docs,source:{originalSource:`{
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
}`,...Z.parameters?.docs?.source}}}})))()}export{f as n,$ as r,Z as t};