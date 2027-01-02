"use client";
import{a as e,n as t}from"./rolldown-runtime-Dxh6kD9_.js";import{An as u,Bn as V,Ir as z,Un as s,Vn as o,a,mn as ee,zn as c}from"./iframe-D8bTw1uu.js";import{n as te,t as l}from"./Center-S25whMex.js";import{n,t as d}from"./Divider-D6GtQA-u.js";import{n as f,t as p}from"./Group-ClMzt99r.js";import{n as ne,t as m}from"./Stack-DvKwdXtM.js";import{n as re,t as h}from"./Sidebar-BEmCLywp.js";import{n as ie,t as ae}from"./Icon-DxgMlC1v.js";import{n as g,t as _}from"./Button-DQ0ARmtm.js";import{n as oe,t as v}from"./Card-DFtHEr78.js";import{n as se,t as y}from"./Title-B3awPmsv.js";import{n as b,t as x}from"./Text-DakNlzSq.js";import{n as S,t as C}from"./Checkbox-Cf45IPi4.js";import{n as ce,t as w}from"./Input-DIneHezY.js";import{n as le,t as ue}from"./Textarea-DPgRp8Fs.js";import{n as de,t as T}from"./PasswordInput-CthNZga6.js";import{n as et,t as tt}from"./RadioGroup-BP4A_sDV.js";import{n as nt,t as E}from"./Select-C1nubYbf.js";import{n as D,t as O}from"./SwitchGroup-0n84ZL3Y.js";import{n as k,t as A}from"./PasswordStrength-DKMW8EoE.js";import{n as j,t as M}from"./Alert-CfhQrRNb.js";import{n as N,t as P}from"./Progress-dk_ytwaV.js";import{n as F,t as I}from"./Link-BjVuojZT.js";import{n as L,t as R}from"./Stepper-TZjUFz81.js";import{a as rt,i,n as B,r,t as it}from"./DescriptionList-BJfZkpdh.js";var H,U,W,G,K,q,J,Y,X,Z,Q;function $(){return($=t((()=>{H=e(z(),1),o(),V(),j(),g(),oe(),te(),S(),rt(),n(),f(),ie(),ce(),F(),de(),k(),N(),et(),nt(),re(),ne(),L(),D(),b(),le(),se(),a(),U=u(),W={title:`Patterns/Form`,parameters:{layout:`fullscreen`}},G={render:function(){let{t:e}=s(c);return U.jsx(l,{style:{height:`100vh`,backgroundColor:`var(--wim-color-surface-app)`},children:U.jsx(v,{variant:`outline`,padding:`xl`,style:{width:`100%`,maxWidth:`400px`},children:U.jsxs(m,{gap:`xl`,children:[U.jsxs(m,{align:`center`,gap:`md`,children:[U.jsx(y,{tag:`h2`,size:`md`,align:`center`,children:e(`login.title`)}),U.jsx(x,{content:e(`login.subtitle`),color:`text-secondary`,size:`sm`})]}),U.jsx(`form`,{onSubmit:e=>e.preventDefault(),children:U.jsxs(m,{gap:`lg`,children:[U.jsx(w,{id:`login-email`,label:e(`login.email`),placeholder:e(`login.email_placeholder`),fullWidth:!0}),U.jsx(T,{id:`login-password`,label:e(`login.password`),fullWidth:!0}),U.jsxs(m,{direction:`column`,gap:`sm`,align:`start`,children:[U.jsx(C,{id:`remember-me`,children:e(`login.remember_me`)}),U.jsx(I,{href:`#`,size:`sm`,children:e(`login.forgot_password`)})]}),U.jsxs(m,{gap:`sm`,children:[U.jsx(_,{variant:`solid`,fullWidth:!0,children:e(`login.sign_in`)}),U.jsx(_,{variant:`outline`,fullWidth:!0,onClick:()=>{},children:e(`login.sign_in_google`)})]})]})}),U.jsxs(m,{direction:`row`,justify:`center`,gap:`2xs`,children:[U.jsx(x,{content:e(`login.no_account`),size:`sm`,color:`text-tertiary`}),U.jsx(I,{href:`#`,size:`sm`,children:e(`login.sign_up`)})]})]})})})}},K={render:function(){let{t:e}=s(c),[t,u]=H.useState(``);return U.jsx(l,{style:{minHeight:`100vh`,backgroundColor:`var(--wim-color-surface-app)`,padding:`var(--wim-spacing-2xl)`},children:U.jsx(v,{variant:`outline`,padding:`xl`,style:{width:`100%`,maxWidth:`420px`},children:U.jsxs(m,{gap:`xl`,children:[U.jsxs(m,{align:`center`,gap:`sm`,children:[U.jsx(y,{tag:`h2`,size:`md`,align:`center`,children:e(`signup.title`)}),U.jsx(x,{content:e(`signup.subtitle`),color:`text-secondary`,size:`sm`,style:{textAlign:`center`}})]}),U.jsx(`form`,{onSubmit:e=>e.preventDefault(),children:U.jsxs(m,{gap:`lg`,children:[U.jsx(w,{id:`signup-name`,label:e(`signup.name`),placeholder:e(`signup.name_placeholder`),fullWidth:!0}),U.jsx(w,{id:`signup-email`,label:e(`signup.email`),type:`email`,placeholder:e(`signup.email_placeholder`),fullWidth:!0}),U.jsxs(m,{gap:`xs`,children:[U.jsx(T,{id:`signup-password`,label:e(`signup.password`),fullWidth:!0,value:t,onChange:e=>u(e.target.value)}),t&&U.jsx(A,{score:(e=>{if(!e)return 0;let t=0;return e.length>8&&t++,/[A-Z]/.test(e)&&t++,/[0-9]/.test(e)&&t++,/[^A-Za-z0-9]/.test(e)&&t++,t})(t),showLabel:!0})]}),U.jsx(T,{id:`signup-confirm`,label:e(`signup.confirm_password`),fullWidth:!0}),U.jsxs(m,{gap:`xs`,align:`start`,children:[U.jsx(C,{id:`signup-terms`,children:e(`signup.terms`)}),U.jsxs(p,{gap:`md`,children:[U.jsx(I,{href:`#`,size:`sm`,external:!0,children:e(`signup.terms_link`)}),U.jsx(I,{href:`#`,size:`sm`,external:!0,children:e(`signup.privacy_link`)})]})]}),U.jsx(_,{variant:`solid`,fullWidth:!0,children:e(`signup.btn`)})]})}),U.jsxs(m,{direction:`row`,justify:`center`,gap:`2xs`,children:[U.jsx(x,{content:e(`signup.have_account`),size:`sm`,color:`text-tertiary`}),U.jsx(I,{href:`#`,size:`sm`,children:e(`signup.sign_in`)})]})]})})})}},q=`(min-width: 560px)`,J={render:function(){let{t:e}=s(c),[t,u]=H.useState(0),[V,z]=H.useState(()=>typeof window<`u`&&window.matchMedia(q).matches);H.useEffect(()=>{let e=window.matchMedia(q),t=e=>z(e.matches);return e.addEventListener(`change`,t),()=>e.removeEventListener(`change`,t)},[]);let o=[{title:e(`multistep.step_account`)},{title:e(`multistep.step_profile`)},{title:e(`multistep.step_review`)}],a={email:`p.nair@shorelinelabs.jp`,role:`Frontend developer`};return U.jsx(l,{style:{minHeight:`100vh`,backgroundColor:`var(--wim-color-surface-app)`,padding:`var(--wim-spacing-2xl)`},children:U.jsx(v,{variant:`outline`,padding:`xl`,style:{width:`100%`,maxWidth:`560px`},children:U.jsxs(m,{gap:`3xl`,children:[U.jsx(y,{tag:`h2`,size:`lg`,align:`center`,children:e(`multistep.title`)}),U.jsx(R,{steps:o,current:t,labelPlacement:`vertical`,direction:V?`horizontal`:`vertical`}),U.jsxs(`form`,{onSubmit:e=>e.preventDefault(),children:[t===0&&U.jsxs(m,{gap:`lg`,children:[U.jsx(w,{id:`ms-email`,label:e(`multistep.email`),type:`email`,defaultValue:a.email,fullWidth:!0}),U.jsx(T,{id:`ms-password`,label:e(`multistep.password`),fullWidth:!0})]}),t===1&&U.jsxs(m,{gap:`lg`,children:[U.jsx(w,{id:`ms-name`,label:e(`multistep.display_name`),defaultValue:`Priya Nair`,fullWidth:!0}),U.jsx(w,{id:`ms-company`,label:e(`multistep.company`),defaultValue:`Shoreline Labs`,fullWidth:!0}),U.jsx(w,{id:`ms-role`,label:e(`multistep.role`),defaultValue:a.role,fullWidth:!0})]}),t===2&&U.jsxs(m,{gap:`lg`,children:[U.jsx(y,{tag:`h3`,size:`sm`,children:e(`multistep.review_title`)}),U.jsxs(it,{children:[U.jsxs(r,{children:[U.jsx(i,{children:e(`multistep.review_email`)}),U.jsx(B,{children:a.email})]}),U.jsxs(r,{children:[U.jsx(i,{children:e(`multistep.review_name`)}),U.jsx(B,{children:`Priya Nair`})]}),U.jsxs(r,{children:[U.jsx(i,{children:e(`multistep.review_company`)}),U.jsx(B,{children:`Shoreline Labs`})]}),U.jsxs(r,{children:[U.jsx(i,{children:e(`multistep.review_role`)}),U.jsx(B,{children:a.role})]})]})]})]}),U.jsxs(p,{justify:`between`,children:[U.jsx(_,{variant:`outline`,onClick:()=>u(Math.max(0,t-1)),"aria-disabled":t===0||void 0,children:e(`multistep.btn_back`)}),t<2?U.jsx(_,{variant:`solid`,onClick:()=>u(t+1),children:e(`multistep.btn_next`)}):U.jsx(_,{variant:`solid`,children:e(`multistep.btn_submit`)})]})]})})})}},Y={render:function(){let{t:e}=s(c),t=[{title:e(`welcome.step_1_title`),description:e(`welcome.step_1_desc`),intent:`wait`},{title:e(`welcome.step_2_title`),description:e(`welcome.step_2_desc`),intent:`wait`},{title:e(`welcome.step_3_title`),description:e(`welcome.step_3_desc`),intent:`wait`}];return U.jsx(l,{style:{minHeight:`100vh`,backgroundColor:`var(--wim-color-surface-app)`,padding:`var(--wim-spacing-2xl)`},children:U.jsx(v,{variant:`outline`,padding:`3xl`,style:{width:`100%`,maxWidth:`600px`},children:U.jsxs(m,{gap:`3xl`,align:`center`,children:[U.jsx(`div`,{style:{width:`64px`,height:`64px`,borderRadius:`var(--wim-radius-xl)`,background:`var(--wim-color-primary)`,display:`flex`,alignItems:`center`,justifyContent:`center`,color:`var(--wim-color-text-on-primary)`},children:U.jsx(ae,{component:ee,size:`xl`})}),U.jsxs(m,{gap:`md`,align:`center`,children:[U.jsx(y,{tag:`h1`,size:`xl`,align:`center`,children:e(`welcome.title`)}),U.jsx(x,{content:e(`welcome.subtitle`),color:`text-secondary`,style:{textAlign:`center`}})]}),U.jsx(d,{style:{width:`100%`}}),U.jsx(R,{steps:t,direction:`vertical`,ariaLabel:e(`welcome.title`),className:`wim-welcome-steps`}),U.jsxs(p,{gap:`md`,justify:`center`,children:[U.jsx(_,{variant:`solid`,size:`lg`,children:e(`welcome.btn_start`)}),U.jsx(_,{variant:`outline`,size:`lg`,children:e(`welcome.btn_tour`)})]})]})})})}},X={render:function(){let{t:e}=s(c),[t,u]=H.useState([!0,!1,!1,!1,!1]),V=t.filter(Boolean).length,z=t.length,o=[e(`checklist.item_1`),e(`checklist.item_2`),e(`checklist.item_3`),e(`checklist.item_4`),e(`checklist.item_5`)];return U.jsx(l,{style:{minHeight:`100vh`,backgroundColor:`var(--wim-color-surface-app)`,padding:`var(--wim-spacing-2xl)`},children:U.jsx(v,{variant:`outline`,padding:`xl`,style:{width:`100%`,maxWidth:`500px`},children:U.jsxs(m,{gap:`2xl`,children:[U.jsxs(m,{gap:`sm`,children:[U.jsx(y,{tag:`h2`,size:`lg`,children:e(`checklist.title`)}),U.jsx(x,{content:e(`checklist.subtitle`),color:`text-secondary`,size:`sm`})]}),U.jsxs(m,{gap:`md`,children:[U.jsxs(m,{direction:`row`,justify:`space-between`,align:`center`,children:[U.jsx(x,{content:`${V} / ${z}`,size:`sm`,color:`text-secondary`}),U.jsx(x,{content:`${Math.round(V/z*100)}%`,size:`sm`,weight:`semibold`})]}),U.jsx(P,{value:V/z*100,intent:V===z?`success`:`primary`,"aria-label":e(`checklist.title`)})]}),U.jsx(m,{gap:`sm`,children:o.map((e,V)=>U.jsx(`div`,{style:{padding:`var(--wim-spacing-md) var(--wim-spacing-lg)`,borderRadius:`var(--wim-radius-lg)`,background:t[V]?`var(--wim-color-surface-variant)`:`transparent`,border:`1px solid var(--wim-color-border-secondary)`,transition:`background 0.2s`},children:U.jsx(C,{id:`task-${V}`,checked:t[V],onChange:e=>{let z=[...t];z[V]=e.target.checked,u(z)},children:U.jsx(`span`,{style:{textDecoration:t[V]?`line-through`:`none`,color:t[V]?`var(--wim-color-text-tertiary)`:`inherit`},children:e})})},V))}),V===z&&U.jsx(M,{intent:`success`,title:e(`checklist.btn_view`)})]})})})}},Z={render:function(){let{t:e,i18n:t}=s(c);return U.jsx(l,{style:{backgroundColor:`var(--wim-color-surface-app)`,padding:`var(--wim-spacing-xl)`},children:U.jsxs(v,{padding:`none`,style:{maxWidth:`1000px`,width:`100%`,overflow:`hidden`},children:[U.jsxs(`div`,{style:{padding:`var(--wim-spacing-xl)`,borderBottom:`1px solid var(--wim-color-border-secondary)`},children:[U.jsx(y,{tag:`h2`,size:`lg`,children:e(`profile.title`)}),U.jsx(x,{content:e(`profile.subtitle`),color:`text-secondary`,style:{marginTop:`var(--wim-spacing-xs)`}})]}),U.jsx(`style`,{children:`
            .wim-profile-layout {
              display: flex;
              flex-wrap: wrap;
              min-height: 600px;
              container-type: inline-size;
            }
            .wim-profile-sidebar {
              flex: 0 0 250px;
              background-color: var(--wim-color-surface);
              border-right: 1px solid var(--wim-color-border-secondary);
            }
            .wim-profile-content {
              flex: 1 1 350px;
              min-width: 0;
              background-color: var(--wim-color-surface);
            }
            @container (max-width: 599px) {
              .wim-profile-sidebar {
                flex-basis: 100%;
                border-right: none;
                border-bottom: 1px solid var(--wim-color-border-secondary);
              }
              .wim-profile-content {
                flex-basis: 100%;
              }
            }
          `}),U.jsxs(`div`,{className:`wim-profile-layout`,children:[U.jsx(`div`,{className:`wim-profile-sidebar`,children:U.jsx(`div`,{style:{padding:`var(--wim-spacing-xl)`},children:U.jsxs(m,{gap:`sm`,align:`stretch`,children:[U.jsx(h.Item,{active:!0,children:e(`profile.nav_general`)}),U.jsx(h.Item,{children:e(`profile.nav_security`)}),U.jsx(h.Item,{children:e(`profile.nav_billing`)})]})})}),U.jsx(`div`,{className:`wim-profile-content`,style:{padding:`var(--wim-spacing-4xl)`,overflowX:`hidden`},children:U.jsx(`form`,{onSubmit:e=>e.preventDefault(),children:U.jsxs(m,{gap:`xl`,children:[U.jsxs(m,{gap:`2xl`,children:[U.jsx(y,{tag:`h3`,size:`md`,children:e(`profile.info_title`)}),U.jsxs(m,{gap:`lg`,children:[U.jsxs(`div`,{style:{display:`grid`,gridTemplateColumns:`repeat(auto-fit, minmax(200px, 1fr))`,gap:`var(--wim-spacing-xl)`},children:[U.jsx(w,{id:`profile-first-name`,label:e(`profile.first_name`),defaultValue:e(`profile.value_first_name`),fullWidth:!0}),U.jsx(w,{id:`profile-last-name`,label:e(`profile.last_name`),defaultValue:e(`profile.value_last_name`),fullWidth:!0})]}),U.jsx(w,{id:`profile-email`,label:e(`profile.email`),type:`email`,defaultValue:`misaki.ohno@example.com`,fullWidth:!0}),U.jsx(ue,{id:`profile-bio`,label:e(`profile.bio`),placeholder:e(`profile.bio_placeholder`),rows:4,fullWidth:!0,defaultValue:e(`profile.value_bio`)})]})]}),U.jsx(d,{}),U.jsxs(m,{gap:`2xl`,children:[U.jsx(y,{tag:`h3`,size:`md`,children:e(`profile.reg_title`)}),U.jsxs(`div`,{style:{display:`grid`,gridTemplateColumns:`repeat(auto-fit, minmax(200px, 1fr))`,gap:`var(--wim-spacing-xl)`},children:[U.jsx(E,{fullWidth:!0,label:e(`profile.lang_label`),options:[{label:e(`profile.lang_en`),value:`en`},{label:e(`profile.lang_ja`),value:`ja`},{label:e(`profile.lang_pt`),value:`pt`}],defaultValue:t.language},t.language),U.jsx(E,{fullWidth:!0,label:e(`profile.tz_label`),options:[{label:`UTC`,value:`utc`},{label:e(`signup.tz_jst`),value:`jst`},{label:e(`signup.tz_est`),value:`est`}],defaultValue:`jst`})]})]}),U.jsx(d,{}),U.jsxs(m,{gap:`2xl`,children:[U.jsx(y,{tag:`h3`,size:`md`,children:e(`profile.pref_title`)}),U.jsxs(m,{gap:`lg`,children:[U.jsx(tt,{name:`visibility`,label:e(`profile.visibility`),defaultValue:`public`,options:[{label:e(`profile.visibility_public`),value:`public`},{label:e(`profile.visibility_private`),value:`private`},{label:e(`profile.visibility_friends`),value:`friends`}]}),U.jsx(O,{label:e(`profile.notif_label`),defaultValue:[`email`],options:[{label:e(`profile.notif_email`),value:`email`},{label:e(`profile.notif_push`),value:`push`}]})]})]}),U.jsx(d,{}),U.jsxs(p,{justify:`end`,gap:`md`,children:[U.jsx(_,{variant:`ghost`,children:e(`profile.btn_cancel`)}),U.jsx(_,{variant:`solid`,children:e(`profile.btn_save`)})]})]})})})]})]})})}},Q=[`LoginForm`,`SignupForm`,`MultiStepForm`,`WelcomeScreen`,`ProgressChecklist`,`UserProfileForm`],G.parameters={...G.parameters,docs:{...G.parameters?.docs,source:{originalSource:`{
  render: function Render() {
    const { t } = useTranslation(ALL_NAMESPACES);
    return (
      <Center
        style={{ height: "100vh", backgroundColor: "var(--wim-color-surface-app)" }}
      >
        <Card
          variant="outline"
          padding="xl"
          style={{
            width: "100%",
            maxWidth: "400px",
          }}
        >
          <Stack gap="xl">
            <Stack align="center" gap="md">
              <Title tag="h2" size="md" align="center">
                {t("login.title")}
              </Title>
              <Text content={t("login.subtitle")} color="text-secondary" size="sm" />
            </Stack>

            <form onSubmit={(e) => e.preventDefault()}>
              <Stack gap="lg">
                <Input
                  id="login-email"
                  label={t("login.email")}
                  placeholder={t("login.email_placeholder")}
                  fullWidth
                />
                <PasswordInput id="login-password" label={t("login.password")} fullWidth />
                <Stack direction="column" gap="sm" align="start">
                  <Checkbox id="remember-me">{t("login.remember_me")}</Checkbox>
                  <Link href="#" size="sm">
                    {t("login.forgot_password")}
                  </Link>
                </Stack>
                <Stack gap="sm">
                  <Button variant="solid" fullWidth>
                    {t("login.sign_in")}
                  </Button>
                  <Button
                    variant="outline"
                    fullWidth
                    onClick={() => {}}
                  >
                    {t("login.sign_in_google")}
                  </Button>
                </Stack>
              </Stack>
            </form>

            <Stack direction="row" justify="center" gap="2xs">
              <Text
                content={t("login.no_account")}
                size="sm"
                color="text-tertiary"
              />
              <Link href="#" size="sm">
                {t("login.sign_up")}
              </Link>
            </Stack>
          </Stack>
        </Card>
      </Center>
    );
  },
}`,...G.parameters?.docs?.source}}},K.parameters={...K.parameters,docs:{...K.parameters?.docs,source:{originalSource:`{
  render: function Render() {
    const { t } = useTranslation(ALL_NAMESPACES);
    const [password, setPassword] = useState("");

    const calculateScore = (pwd: string): 0 | 1 | 2 | 3 | 4 => {
      if (!pwd) return 0;
      let s = 0;
      if (pwd.length > 8) s++;
      if (/[A-Z]/.test(pwd)) s++;
      if (/[0-9]/.test(pwd)) s++;
      if (/[^A-Za-z0-9]/.test(pwd)) s++;
      return s as 0 | 1 | 2 | 3 | 4;
    };

    return (
      <Center
        style={{
          minHeight: "100vh",
          backgroundColor: "var(--wim-color-surface-app)",
          padding: "var(--wim-spacing-2xl)",
        }}
      >
        <Card
          variant="outline"
          padding="xl"
          style={{
            width: "100%",
            maxWidth: "420px",
          }}
        >
          <Stack gap="xl">
            <Stack align="center" gap="sm">
              <Title tag="h2" size="md" align="center">
                {t("signup.title")}
              </Title>
              <Text
                content={t("signup.subtitle")}
                color="text-secondary"
                size="sm"
                style={{ textAlign: "center" }}
              />
            </Stack>

            <form onSubmit={(e) => e.preventDefault()}>
              <Stack gap="lg">
                <Input
                  id="signup-name"
                  label={t("signup.name")}
                  placeholder={t("signup.name_placeholder")}
                  fullWidth
                />
                <Input
                  id="signup-email"
                  label={t("signup.email")}
                  type="email"
                  placeholder={t("signup.email_placeholder")}
                  fullWidth
                />
                <Stack gap="xs">
                  <PasswordInput
                    id="signup-password"
                    label={t("signup.password")}
                    fullWidth
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                  />
                  {password && (
                    <PasswordStrength
                      score={calculateScore(password)}
                      showLabel
                    />
                  )}
                </Stack>
                <PasswordInput id="signup-confirm" label={t("signup.confirm_password")} fullWidth />
                {/* 規約の本文へのリンクは、チェックボックスの文字の中ではなく隣に置く。中に置くと、読もうと
                    押したときに同意まで切り替わりやすい */}
                <Stack gap="xs" align="start">
                  <Checkbox id="signup-terms">{t("signup.terms")}</Checkbox>
                  <Group gap="md">
                    <Link href="#" size="sm" external>
                      {t("signup.terms_link")}
                    </Link>
                    <Link href="#" size="sm" external>
                      {t("signup.privacy_link")}
                    </Link>
                  </Group>
                </Stack>
                <Button variant="solid" fullWidth>
                  {t("signup.btn")}
                </Button>
              </Stack>
            </form>

            <Stack direction="row" justify="center" gap="2xs">
              <Text
                content={t("signup.have_account")}
                size="sm"
                color="text-tertiary"
              />
              <Link href="#" size="sm">
                {t("signup.sign_in")}
              </Link>
            </Stack>
          </Stack>
        </Card>
      </Center>
    );
  },
}`,...K.parameters?.docs?.source}}},J.parameters={...J.parameters,docs:{...J.parameters?.docs,source:{originalSource:`{
  render: function Render() {
    const { t } = useTranslation(ALL_NAMESPACES);
    const [step, setStep] = useState(0);
    const [isWide, setIsWide] = useState(
      () => typeof window !== "undefined" && window.matchMedia(WIDE).matches
    );

    React.useEffect(() => {
      const mq = window.matchMedia(WIDE);
      const handler = (e: MediaQueryListEvent) => setIsWide(e.matches);
      mq.addEventListener("change", handler);
      return () => mq.removeEventListener("change", handler);
    }, []);

    const steps = [
      { title: t("multistep.step_account") },
      { title: t("multistep.step_profile") },
      { title: t("multistep.step_review") },
    ];

    const formData = {
      email: "p.nair@shorelinelabs.jp",
      name: "Priya Nair",
      company: "Shoreline Labs",
      role: "Frontend developer",
    };

    return (
      <Center
        style={{
          minHeight: "100vh",
          backgroundColor: "var(--wim-color-surface-app)",
          padding: "var(--wim-spacing-2xl)",
        }}
      >
        <Card
          variant="outline"
          padding="xl"
          style={{
            width: "100%",
            maxWidth: "560px",
          }}
        >
          <Stack gap="3xl">
            <Title tag="h2" size="lg" align="center">
              {t("multistep.title")}
            </Title>

            <Stepper
              steps={steps}
              current={step}
              // 説明の無い短い題だけなので、丸の下に置く。隣に置くと題が線の上に浮き、丸とずれて見える
              labelPlacement="vertical"
              direction={isWide ? "horizontal" : "vertical"}
            />

            <form onSubmit={(e) => e.preventDefault()}>
              {step === 0 && (
                <Stack gap="lg">
                  <Input
                    id="ms-email"
                    label={t("multistep.email")}
                    type="email"
                    defaultValue={formData.email}
                    fullWidth
                  />
                  <PasswordInput id="ms-password" label={t("multistep.password")} fullWidth />
                </Stack>
              )}

              {step === 1 && (
                <Stack gap="lg">
                  <Input
                    id="ms-name"
                    label={t("multistep.display_name")}
                    defaultValue={formData.name}
                    fullWidth
                  />
                  <Input
                    id="ms-company"
                    label={t("multistep.company")}
                    defaultValue={formData.company}
                    fullWidth
                  />
                  <Input
                    id="ms-role"
                    label={t("multistep.role")}
                    defaultValue={formData.role}
                    fullWidth
                  />
                </Stack>
              )}

              {step === 2 && (
                <Stack gap="lg">
                  <Title tag="h3" size="sm">
                    {t("multistep.review_title")}
                  </Title>
                  <DescriptionList>
                    <DescriptionListItem>
                      <DescriptionListTerm>{t("multistep.review_email")}</DescriptionListTerm>
                      <DescriptionListDetails>{formData.email}</DescriptionListDetails>
                    </DescriptionListItem>
                    <DescriptionListItem>
                      <DescriptionListTerm>{t("multistep.review_name")}</DescriptionListTerm>
                      <DescriptionListDetails>{formData.name}</DescriptionListDetails>
                    </DescriptionListItem>
                    <DescriptionListItem>
                      <DescriptionListTerm>{t("multistep.review_company")}</DescriptionListTerm>
                      <DescriptionListDetails>{formData.company}</DescriptionListDetails>
                    </DescriptionListItem>
                    <DescriptionListItem>
                      <DescriptionListTerm>{t("multistep.review_role")}</DescriptionListTerm>
                      <DescriptionListDetails>{formData.role}</DescriptionListDetails>
                    </DescriptionListItem>
                  </DescriptionList>
                </Stack>
              )}
            </form>

            <Group justify="between">
              <Button
                variant="outline"
                onClick={() => setStep(Math.max(0, step - 1))}
                // 最初の段では disabled ではなく aria-disabled（押して戻った直後にフォーカスを落とさない。T454）
                aria-disabled={step === 0 || undefined}
              >
                {t("multistep.btn_back")}
              </Button>
              {step < 2 ? (
                <Button
                  variant="solid"
                  onClick={() => setStep(step + 1)}
                >
                  {t("multistep.btn_next")}
                </Button>
              ) : (
                <Button variant="solid">{t("multistep.btn_submit")}</Button>
              )}
            </Group>
          </Stack>
        </Card>
      </Center>
    );
  },
}`,...J.parameters?.docs?.source}}},Y.parameters={...Y.parameters,docs:{...Y.parameters?.docs,source:{originalSource:`{
  render: function Render() {
    const { t } = useTranslation(ALL_NAMESPACES);
    // 番号つきの手順は \`Stepper\` が描く。以前はここで素の <div> に
    // \`--wim-color-primary-muted\` + \`--wim-color-primary\` を直書きして
    // 「薄い面＋濃い同色文字」を手で再現していたが、それだとトークンや
    // バリアントを変えてもこの画面には届かない（T52）。
    // どれも「これからやること」なので全部 \`wait\`（進行中の 1 件を作らない）。
    const steps = [
      {
        title: t("welcome.step_1_title"),
        description: t("welcome.step_1_desc"),
        intent: "wait" as const,
      },
      {
        title: t("welcome.step_2_title"),
        description: t("welcome.step_2_desc"),
        intent: "wait" as const,
      },
      {
        title: t("welcome.step_3_title"),
        description: t("welcome.step_3_desc"),
        intent: "wait" as const,
      },
    ];
    return (
      <Center
        style={{
          minHeight: "100vh",
          backgroundColor: "var(--wim-color-surface-app)",
          padding: "var(--wim-spacing-2xl)",
        }}
      >
        <Card
          variant="outline"
          padding="3xl"
          style={{
            width: "100%",
            maxWidth: "600px",
          }}
        >
          <Stack gap="3xl" align="center">
            <div
              style={{
                width: "64px",
                height: "64px",
              borderRadius: "var(--wim-radius-xl)",
                // intent-surface-ok: アプリのロゴマーク。ブランドの面であって
                // intent（状態）の面ではない。デザインシステムに「ロゴ」部品は無い。
                background: "var(--wim-color-primary)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                color: "var(--wim-color-text-on-primary)",
              }}
            >
              <Icon component={CalendarIcon} size="xl" />
            </div>

            <Stack gap="md" align="center">
              <Title tag="h1" size="xl" align="center">
                {t("welcome.title")}
              </Title>
              <Text
                content={t("welcome.subtitle")}
                color="text-secondary"
                style={{ textAlign: "center" }}
              />
            </Stack>

            <Divider style={{ width: "100%" }} />

            <Stepper
              steps={steps}
              direction="vertical"
              ariaLabel={t("welcome.title")}
              className="wim-welcome-steps"
            />

            <Group gap="md" justify="center">
              <Button variant="solid" size="lg">
                {t("welcome.btn_start")}
              </Button>
              <Button variant="outline" size="lg">
                {t("welcome.btn_tour")}
              </Button>
            </Group>
          </Stack>
        </Card>
      </Center>
    );
  },
}`,...Y.parameters?.docs?.source}}},X.parameters={...X.parameters,docs:{...X.parameters?.docs,source:{originalSource:`{
  render: function Render() {
    const { t } = useTranslation(ALL_NAMESPACES);
    const [checked, setChecked] = useState([true, false, false, false, false]);
    const completedCount = checked.filter(Boolean).length;
    const total = checked.length;
    const items = [
      t("checklist.item_1"),
      t("checklist.item_2"),
      t("checklist.item_3"),
      t("checklist.item_4"),
      t("checklist.item_5"),
    ];

    return (
      <Center
        style={{
          minHeight: "100vh",
          backgroundColor: "var(--wim-color-surface-app)",
          padding: "var(--wim-spacing-2xl)",
        }}
      >
        <Card
          variant="outline"
          padding="xl"
          style={{
            width: "100%",
            maxWidth: "500px",
          }}
        >
          <Stack gap="2xl">
            <Stack gap="sm">
              <Title tag="h2" size="lg">
                {t("checklist.title")}
              </Title>
              <Text
                content={t("checklist.subtitle")}
                color="text-secondary"
                size="sm"
              />
            </Stack>

            <Stack gap="md">
              <Stack direction="row" justify="space-between" align="center">
                <Text
                  content={\`\${completedCount} / \${total}\`}
                  size="sm"
                  color="text-secondary"
                />
                <Text
                  content={\`\${Math.round((completedCount / total) * 100)}%\`}
                  size="sm"
                  weight="semibold"
                />
              </Stack>
              <Progress
                value={(completedCount / total) * 100}
                intent={completedCount === total ? "success" : "primary"}
                aria-label={t("checklist.title")}
              />
            </Stack>

            <Stack gap="sm">
              {items.map((item, i) => (
                <div
                  key={i}
                  style={{
                    padding: "var(--wim-spacing-md) var(--wim-spacing-lg)",
                    borderRadius: "var(--wim-radius-lg)",
                    background: checked[i]
                      ? "var(--wim-color-surface-variant)"
                      : "transparent",
                    border: "1px solid var(--wim-color-border-secondary)",
                    transition: "background 0.2s",
                  }}
                >
                  <Checkbox
                    id={\`task-\${i}\`}
                    checked={checked[i]}
                    onChange={(e) => {
                      const next = [...checked];
                      next[i] = e.target.checked;
                      setChecked(next);
                    }}
                  >
                    <span
                      style={{
                        textDecoration: checked[i] ? "line-through" : "none",
                        // text-disabled は surface-variant 上で AA を割るため tertiary
                        color: checked[i]
                          ? "var(--wim-color-text-tertiary)"
                          : "inherit",
                      }}
                    >
                      {item}
                    </span>
                  </Checkbox>
                </div>
              ))}
            </Stack>

            {completedCount === total && (
              <Alert intent="success" title={t("checklist.btn_view")} />
            )}
          </Stack>
        </Card>
      </Center>
    );
  },
}`,...X.parameters?.docs?.source}}},Z.parameters={...Z.parameters,docs:{...Z.parameters?.docs,source:{originalSource:`{
  render: function Render() {
    const { t, i18n } = useTranslation(ALL_NAMESPACES);
    return (
      <Center
        style={{
          backgroundColor: "var(--wim-color-surface-app)",
          padding: "var(--wim-spacing-xl)",
        }}
      >
        <Card
          padding="none"
          style={{
            maxWidth: "1000px",
            width: "100%",
            overflow: "hidden",
          }}
        >
          <div
            style={{
              padding: "var(--wim-spacing-xl)",
              borderBottom: "1px solid var(--wim-color-border-secondary)",
            }}
          >
            <Title tag="h2" size="lg">
              {t("profile.title")}
            </Title>
            <Text
              content={t("profile.subtitle")}
              color="text-secondary"
              style={{ marginTop: "var(--wim-spacing-xs)" }}
            />
          </div>

          <style>{\`
            .wim-profile-layout {
              display: flex;
              flex-wrap: wrap;
              min-height: 600px;
              container-type: inline-size;
            }
            .wim-profile-sidebar {
              flex: 0 0 250px;
              background-color: var(--wim-color-surface);
              border-right: 1px solid var(--wim-color-border-secondary);
            }
            .wim-profile-content {
              flex: 1 1 350px;
              min-width: 0;
              background-color: var(--wim-color-surface);
            }
            @container (max-width: 599px) {
              .wim-profile-sidebar {
                flex-basis: 100%;
                border-right: none;
                border-bottom: 1px solid var(--wim-color-border-secondary);
              }
              .wim-profile-content {
                flex-basis: 100%;
              }
            }
          \`}</style>
          <div className="wim-profile-layout">
            <div className="wim-profile-sidebar">
              <div style={{ padding: "var(--wim-spacing-xl)" }}>
                <Stack gap="sm" align="stretch">
                  <Sidebar.Item active>{t("profile.nav_general")}</Sidebar.Item>
                  <Sidebar.Item>{t("profile.nav_security")}</Sidebar.Item>
                  <Sidebar.Item>{t("profile.nav_billing")}</Sidebar.Item>
                </Stack>
              </div>
            </div>

            <div className="wim-profile-content" style={{ padding: "var(--wim-spacing-4xl)", overflowX: "hidden" }}>
              <form onSubmit={(e) => e.preventDefault()}>
                <Stack gap="xl">
                  <Stack gap="2xl">
                    <Title tag="h3" size="md">
                      {t("profile.info_title")}
                    </Title>
                    <Stack gap="lg">
                      <div
                        style={{
                          display: "grid",
                          gridTemplateColumns:
                            "repeat(auto-fit, minmax(200px, 1fr))",
                          gap: "var(--wim-spacing-xl)",
                        }}
                      >
                        <Input
                          id="profile-first-name"
                          label={t("profile.first_name")}
                          defaultValue={t("profile.value_first_name")}
                          fullWidth
                        />
                        <Input
                          id="profile-last-name"
                          label={t("profile.last_name")}
                          defaultValue={t("profile.value_last_name")}
                          fullWidth
                        />
                      </div>
                      <Input
                        id="profile-email"
                        label={t("profile.email")}
                        type="email"
                        defaultValue="misaki.ohno@example.com"
                        fullWidth
                      />
                      <Textarea
                        id="profile-bio"
                        label={t("profile.bio")}
                        placeholder={t("profile.bio_placeholder")}
                        rows={4}
                        fullWidth
                        defaultValue={t("profile.value_bio")}
                      />
                    </Stack>
                  </Stack>

                  <Divider />

                  <Stack gap="2xl">
                    <Title tag="h3" size="md">
                      {t("profile.reg_title")}
                    </Title>
                    <div
                      style={{
                        display: "grid",
                        gridTemplateColumns:
                          "repeat(auto-fit, minmax(200px, 1fr))",
                        gap: "var(--wim-spacing-xl)",
                      }}
                    >
                      <Select
                        // 表示中の言語を選んだ状態にする（日本語の画面で「英語」と出ていた）
                        key={i18n.language}
                        fullWidth
                        label={t("profile.lang_label")}
                        options={[
                          { label: t("profile.lang_en"), value: "en" },
                          { label: t("profile.lang_ja"), value: "ja" },
                          { label: t("profile.lang_pt"), value: "pt" },
                        ]}
                        defaultValue={i18n.language}
                      />
                      <Select
                        fullWidth
                        label={t("profile.tz_label")}
                        options={[
                          { label: "UTC", value: "utc" },
                          { label: t("signup.tz_jst"), value: "jst" },
                          {
                            label: t("signup.tz_est"),
                            value: "est",
                          },
                        ]}
                        defaultValue="jst"
                      />
                    </div>
                  </Stack>

                  <Divider />

                  <Stack gap="2xl">
                    <Title tag="h3" size="md">
                      {t("profile.pref_title")}
                    </Title>
                    <Stack gap="lg">
                      <RadioGroup
                        name="visibility"
                        label={t("profile.visibility")}
                        defaultValue="public"
                        options={[
                          {
                            label: t("profile.visibility_public"),
                            value: "public",
                          },
                          {
                            label: t("profile.visibility_private"),
                            value: "private",
                          },
                          {
                            label: t("profile.visibility_friends"),
                            value: "friends",
                          },
                        ]}
                      />
                      {/* T205: 以前は \`<Label>\` でスイッチ 2 つを包んでいた。
                          \`<label>\` は 1 コントロール専用なので、各スイッチが
                          「自分のラベル」と「外側のラベル」を 2 つ持つ状態になり、
                          axe が \`form-field-multiple-labels\` を出していた。
                          上の \`RadioGroup\` と同じく、群には群の部品を使う。 */}
                      <SwitchGroup
                        label={t("profile.notif_label")}
                        defaultValue={["email"]}
                        options={[
                          {
                            label: t("profile.notif_email"),
                            value: "email",
                          },
                          { label: t("profile.notif_push"), value: "push" },
                        ]}
                      />
                    </Stack>
                  </Stack>

                  <Divider />
                  <Group justify="end" gap="md">
                    <Button variant="ghost">{t("profile.btn_cancel")}</Button>
                    <Button variant="solid">{t("profile.btn_save")}</Button>
                  </Group>
                </Stack>
              </form>
            </div>
          </div>
        </Card>
      </Center>
    );
  },
}`,...Z.parameters?.docs?.source}}}})))()}$();export{G as LoginForm,J as MultiStepForm,X as ProgressChecklist,K as SignupForm,Z as UserProfileForm,Y as WelcomeScreen,Q as __namedExportsOrder,W as default};