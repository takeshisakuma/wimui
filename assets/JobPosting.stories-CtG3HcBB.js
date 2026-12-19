"use client";
import{a as e,n as t}from"./rolldown-runtime-Dxh6kD9_.js";import{Ln as n,On as r,Pr as i,Rn as a,Vn as o,zn as s}from"./iframe-BH5xGdKt.js";import{n as c,t as l}from"./AppShell-CpsnlzjK.js";import{n as u,t as d}from"./Box-CUnYNGuS.js";import{n as f,t as ee}from"./Container-DkAVWIcW.js";import{n as te,t as ne}from"./Divider-xy4pgUKI.js";import{n as re,t as p}from"./Grid-C9Yr0mxU.js";import{n as ie,t as m}from"./Group-CgDJ0DP5.js";import{n as ae,t as h}from"./Header-CTcatwuz.js";import{n as oe,t as g}from"./Stack-D_NgbIL9.js";import{n as se,t as _}from"./Button-BuF4krjw.js";import{n as ce,t as v}from"./Title-BjfI3FKL.js";import{n as y,t as b}from"./Text-B5iCcMP8.js";import{n as x,t as le}from"./FieldTemplate-D6hRhUEt.js";import{n as ue,t as de}from"./Checkbox-IRUtFxOn.js";import{n as et,t as tt}from"./Input-CKkn34sT.js";import{n as nt,t as rt}from"./ColorInput-CApBbRtZ.js";import{n as S,t as C}from"./ColorPicker-D0weX96k.js";import{n as w,t as T}from"./Combobox-BT3qC2zK.js";import{n as E,t as D}from"./DateRangePicker-g1yxfQYr.js";import{n as O,r as k,t as A}from"./InputGroup-pMxZv8KF.js";import{n as j,t as M}from"./Mentions-D0NXvq1v.js";import{n as N,t as P}from"./RadioGroup-BTRBvJb2.js";import{n as F,t as I}from"./RangeSlider-p0TvQpAJ.js";import{n as L,t as R}from"./SmartSearchInput-DQ5pkRTR.js";import{n as it,t as at}from"./SegmentedControl-yqxcpvi3.js";import{n as ot,t as st}from"./SignaturePad-DypBVZEp.js";import{n as ct,t as lt}from"./Slider-BF_ZWkef.js";import{n as ut,t as z}from"./SwitchGroup-3wTKdtiW.js";import{n as dt,t as en}from"./ToggleGroup-DDlPXtIS.js";import{n as tn,t as nn}from"./LinkButton-CtwS1ABy.js";import{n as rn,t as an}from"./QueryBuilder-DgEaOhPY.js";import{n as on,t as sn}from"./ImageCropper-gUtD8sKH.js";import{n as cn,t as ln}from"./TagInput-CPVdD6oo.js";import{n as un,t as dn}from"./CreditCardInput-BVRa2kC3.js";import{n as er,t as tr}from"./ThemeToggle-CPa2UpbV.js";import{n as nr,t as rr}from"./SplitButton-DIPSIgCh.js";import{n as ir,t as ar}from"./RichTextEditor-vI7fjbT2.js";var B,V,H,U,W,G,K,q,J,Y,X,Z,Q;function $(){return($=t((()=>{B=e(i(),1),s(),a(),c(),u(),se(),ue(),nt(),S(),w(),f(),un(),E(),te(),x(),re(),ie(),ae(),on(),et(),k(),tn(),j(),rn(),N(),F(),it(),ot(),ct(),L(),nr(),oe(),ut(),cn(),y(),er(),ce(),dt(),ir(),V=r(),H={title:`Patterns/Hiring`,parameters:{layout:`fullscreen`,docs:{description:{component:"8 枚目の合成画面（T32 / T109）。**狙いは「重い入力」の層**で、\n単体では成立していても隣り合わせると崩れやすい部品\n（`RichTextEditor` / `ImageCropper` / `QueryBuilder` / `SignaturePad` /\n`CreditCardInput` / `ColorPicker`）を、無理なく同居する題材に載せる。\n\n題材は `Patterns/Admin` `Patterns/Form` と同じ Kiyosumi Roasters の採用側。\n**1 画面に全部は載せない** ── 求人票を書く / 掲載先と支払い / 採用ページの体裁 /\n応募者の抽出 / 内定の署名、と**作業ごとにストーリーを分ける**。\n\n**主役はストーリーごとに 1 つ**（Default = 本文のエディタ、PageStyle = 写真、\nTalentPool = 条件式）。primary の面もそれぞれ 1 箇所に絞る。\n\n**載せなかったもの**: `FloatButton`（この 5 画面はどれもデスクトップの編集作業で、\n画面に浮かせる操作が無い＝置くと「スロットを埋める」ことになる）／`InputBase`\n（入力の殻そのもので、`Input` / `Combobox` 等の内側で必ず通る）／\n**`ButtonGroup`**（joined は「1 つの操作面」を作るもので、境目を共有して\n見える。この画面に出てくる操作はどれも独立していて束ねる理由が無い。\n合成のためだけに置くのは「スロットを埋める」側）。"}}}},U=e=>`docs_stories_recipes:hiring.${e}`,W=new Date(`2026-08-17T00:00:00+09:00`),G=new Date(`2026-09-14T00:00:00+09:00`),K={render:function(){let{t:e}=o(n);return V.jsxs(l,{children:[V.jsx(l.Header,{children:V.jsxs(h,{children:[V.jsx(h.Section,{children:V.jsx(b,{size:`sm`,color:`text-secondary`,children:e(U(`org`))})}),V.jsx(h.Section,{align:`end`,children:V.jsxs(m,{gap:`sm`,align:`center`,children:[V.jsx(rr,{size:`sm`,toggleLabel:e(U(`publish_more`)),actions:[{label:e(U(`publish_schedule`))},{label:e(U(`publish_share`))},{label:e(U(`publish_withdraw`)),disabled:!0}],children:e(U(`publish`))}),V.jsx(tr,{size:`sm`,applyToDocument:!1,storageKey:null,labels:{light:e(U(`theme_light`)),dark:e(U(`theme_dark`)),toggle:e(U(`theme_toggle`))}})]})})]})}),V.jsx(l.Body,{children:V.jsx(l.Main,{children:V.jsxs(g,{gap:`xl`,children:[V.jsxs(g,{gap:`2xs`,children:[V.jsx(v,{tag:`h1`,size:`md`,children:e(U(`role`))}),V.jsxs(m,{gap:`sm`,align:`center`,children:[V.jsx(b,{size:`xs`,color:`text-tertiary`,children:e(U(`autosaved`))}),V.jsx(nn,{href:`#`,variant:`ghost`,size:`sm`,children:e(U(`preview`))})]})]}),V.jsxs(p,{cols:{base:1,lg:`minmax(0, 1fr) minmax(0, 21rem)`},gap:`2xl`,children:[V.jsxs(g,{gap:`md`,children:[V.jsxs(g,{gap:`3xs`,children:[V.jsx(v,{tag:`h2`,size:`sm`,children:e(U(`body_heading`))}),V.jsx(b,{size:`xs`,color:`text-tertiary`,children:e(U(`body_hint`))})]}),V.jsx(ar,{fullWidth:!0,defaultValue:e(U(`body_html`)),minHeight:320,labels:{toolbar:e(U(`editor_toolbar`)),bold:e(U(`editor_bold`)),italic:e(U(`editor_italic`)),underline:e(U(`editor_underline`)),strikethrough:e(U(`editor_strike`)),ul:e(U(`editor_ul`)),ol:e(U(`editor_ol`)),link:e(U(`editor_link`)),unlink:e(U(`editor_unlink`)),removeFormat:e(U(`editor_clear`))},"aria-label":e(U(`body_heading`))}),V.jsx(ln,{fullWidth:!0,label:e(U(`skills_label`)),defaultValue:[e(U(`skill_roasting`)),e(U(`skill_cupping`)),e(U(`skill_early`))],placeholder:e(U(`skills_placeholder`))})]}),V.jsxs(g,{gap:`xl`,children:[V.jsxs(g,{gap:`md`,children:[V.jsx(T,{label:e(U(`family_label`)),defaultValue:e(U(`family_roasting`)),fullWidth:!0,options:[{label:e(U(`family_roasting`)),value:`roasting`},{label:e(U(`family_floor`)),value:`floor`},{label:e(U(`family_delivery`)),value:`delivery`},{label:e(U(`family_qc`)),value:`qc`}],placeholder:e(U(`family_placeholder`))}),V.jsx(P,{label:e(U(`contract_label`)),defaultValue:`fixed`,options:[{label:e(U(`contract_permanent`)),value:`permanent`},{label:e(U(`contract_fixed`)),value:`fixed`},{label:e(U(`contract_part`)),value:`part`}]})]}),V.jsxs(g,{gap:`md`,children:[V.jsx(le,{label:e(U(`pay_label`)),error:e(U(`pay_error`)),htmlFor:`hiring-pay`,children:V.jsxs(A,{fullWidth:!0,children:[V.jsx(O,{children:e(U(`pay_currency`))}),V.jsx(tt,{id:`hiring-pay`,defaultValue:`1,150`,intent:`danger`,inputMode:`numeric`,fullWidth:!0}),V.jsx(O,{children:e(U(`pay_unit`))})]})}),V.jsx(I,{label:e(U(`hours_label`)),min:8,max:40,step:2,defaultValue:[24,36]})]}),V.jsx(D,{label:e(U(`window_label`)),startProps:{defaultValue:W},endProps:{defaultValue:G}}),V.jsx(M,{label:e(U(`memo_label`)),options:[{id:`u-tsuzuki`,display:`都築 和真`},{id:`u-kowalczyk`,display:`Marta Kowalczyk`},{id:`u-tokano`,display:`戸叶 ひかる`},{id:`u-adeyemi`,display:`Samuel Adeyemi`}],defaultValue:e(U(`memo_value`)),placeholder:e(U(`memo_placeholder`)),rows:3,fullWidth:!0})]})]})]})})})]})}},q={render:function(){let{t:e}=o(n),[t,r]=B.useState([`own`,`minna`]);return V.jsx(d,{p:`2xl`,children:V.jsx(ee,{size:`sm`,fluid:!1,children:V.jsxs(g,{gap:`2xl`,children:[V.jsxs(g,{gap:`3xs`,children:[V.jsx(v,{tag:`h2`,size:`sm`,children:e(U(`dist_title`))}),V.jsx(b,{size:`sm`,color:`text-secondary`,children:e(U(`dist_lead`))})]}),V.jsx(z,{value:t,onChange:r,label:e(U(`dist_boards_label`)),options:[{label:e(U(`board_own`)),value:`own`},{label:e(U(`board_minna`)),value:`minna`},{label:e(U(`board_baristas`)),value:`baristas`},{label:e(U(`board_hw`)),value:`hw`,disabled:!0}]}),V.jsx(ne,{}),V.jsxs(g,{gap:`md`,children:[V.jsx(b,{size:`sm`,color:`text-secondary`,children:e(U(`dist_charge`),{amount:`12,800`})}),V.jsx(dn,{label:e(U(`card_label`)),defaultValue:`4111111111111111`,width:`md`}),V.jsx(P,{label:e(U(`bill_label`)),defaultValue:`company`,direction:`horizontal`,options:[{label:e(U(`bill_company`)),value:`company`},{label:e(U(`bill_reimburse`)),value:`reimburse`}]})]}),V.jsxs(m,{gap:`sm`,align:`center`,children:[V.jsx(_,{variant:`solid`,children:e(U(`dist_submit`))}),V.jsx(b,{size:`xs`,color:`text-tertiary`,children:e(U(`dist_footnote`))})]})]})})})}},J={render:function(){let{t:e}=o(n),[t,r]=B.useState(16/9),[i,a]=B.useState(`#123f35`),[s,c]=B.useState(68),[l,u]=B.useState(`#f3ece1`),f=(()=>{let e=parseInt(i.slice(1),16),[t,n,r]=[e>>16&255,e>>8&255,e&255];return`rgba(${t}, ${n}, ${r}, ${s/100})`})();return V.jsx(d,{p:`2xl`,children:V.jsxs(p,{cols:{base:1,lg:`minmax(0, 1fr) minmax(0, 18rem)`},gap:`2xl`,children:[V.jsxs(g,{gap:`md`,children:[V.jsxs(g,{gap:`3xs`,children:[V.jsx(v,{tag:`h2`,size:`sm`,children:e(U(`style_title`))}),V.jsx(b,{size:`xs`,color:`text-tertiary`,children:e(U(`style_hint`))})]}),V.jsx(sn,{src:`./images/sample-landscape.png`,aspectRatio:t,applyLabel:e(U(`style_apply`))}),V.jsxs(g,{gap:`2xs`,children:[V.jsx(b,{size:`xs`,color:`text-tertiary`,children:e(U(`style_preview_label`))}),V.jsx(d,{style:{backgroundImage:`url(./images/sample-landscape.png)`,backgroundSize:`cover`,backgroundPosition:`center`,aspectRatio:`16 / 5`,display:`flex`,alignItems:`flex-end`},children:V.jsx(d,{p:`lg`,style:{backgroundColor:f,width:`100%`},children:V.jsx(b,{size:`lg`,weight:`bold`,style:{color:l},children:e(U(`style_preview_headline`))})})})]})]}),V.jsxs(g,{gap:`xl`,children:[V.jsx(en,{label:e(U(`ratio_label`)),defaultValue:`wide`,size:`sm`,onChange:e=>r(e===`square`?1:e===`classic`?4/3:16/9),options:[{label:e(U(`ratio_wide`)),value:`wide`},{label:e(U(`ratio_classic`)),value:`classic`},{label:e(U(`ratio_square`)),value:`square`}]}),V.jsxs(g,{gap:`md`,children:[V.jsx(C,{label:e(U(`band_color_label`)),value:i,onChange:e=>a(e.target.value),fullWidth:!0}),V.jsx(lt,{label:e(U(`band_opacity_label`)),min:0,max:100,step:4,value:s,onChange:c}),V.jsx(rt,{label:e(U(`headline_color_label`)),value:l,onChange:e=>u(e.target.value),fullWidth:!0})]}),V.jsx(b,{size:`xs`,color:`text-tertiary`,children:e(U(`style_contrast_note`))})]})]})})}},Y={applied:{id:`root`,combinator:`and`,not:!1,rules:[{id:`a-1`,field:`years`,operator:`>=`,value:1},{id:`a-2`,field:`shift`,operator:`contains`,value:`early`}]},screening:{id:`root`,combinator:`and`,not:!1,rules:[{id:`s-1`,field:`years`,operator:`>=`,value:2},{id:`s-2`,field:`shift`,operator:`contains`,value:`early`},{id:`s-g1`,combinator:`or`,not:!1,rules:[{id:`s-3`,field:`commute`,operator:`<=`,value:45},{id:`s-4`,field:`licence`,operator:`=`,value:!0}]}]},interview:{id:`root`,combinator:`and`,not:!1,rules:[{id:`i-1`,field:`licence`,operator:`=`,value:!0},{id:`i-2`,field:`commute`,operator:`<=`,value:30}]}},X={render:function(){let{t:e}=o(n),[t,r]=B.useState(`screening`),{matched:i,total:a}={applied:{matched:62,total:184},screening:{matched:27,total:41},interview:{matched:9,total:12}}[t];return V.jsx(d,{p:`2xl`,children:V.jsxs(g,{gap:`xl`,children:[V.jsxs(g,{gap:`3xs`,children:[V.jsx(v,{tag:`h2`,size:`sm`,children:e(U(`pool_title`))}),V.jsx(b,{size:`xs`,color:`text-tertiary`,children:e(U(`pool_hint`))})]}),V.jsxs(p,{cols:{base:1,sm:`minmax(0, 22rem) auto`},gap:`md`,align:`end`,children:[V.jsx(R,{fullWidth:!0,placeholder:e(U(`pool_search_placeholder`))}),V.jsx(at,{value:t,onChange:r,options:[{label:e(U(`stage_applied`)),value:`applied`},{label:e(U(`stage_screening`)),value:`screening`},{label:e(U(`stage_interview`)),value:`interview`}],size:`sm`})]}),V.jsx(an,{fields:[{name:`applied_on`,label:e(U(`field_applied`)),type:`date`},{name:`years`,label:e(U(`field_years`)),type:`number`},{name:`shift`,label:e(U(`field_shift`)),type:`string`},{name:`commute`,label:e(U(`field_commute`)),type:`number`},{name:`licence`,label:e(U(`field_licence`)),type:`boolean`}],defaultQuery:Y[t]},t),V.jsxs(p,{cols:{base:1,sm:`auto minmax(0, 20rem)`},gap:`md`,align:`center`,children:[V.jsx(b,{size:`sm`,color:`text-secondary`,children:e(U(`pool_count`),{matched:i,total:a})}),V.jsxs(m,{gap:`sm`,justify:`end`,children:[V.jsx(_,{size:`sm`,variant:`ghost`,children:e(U(`pool_export`))}),V.jsx(_,{size:`sm`,variant:`outline`,children:e(U(`pool_save`))})]})]})]})})}},Z={render:function(){let{t:e}=o(n);return V.jsx(d,{p:`2xl`,children:V.jsxs(g,{gap:`xl`,children:[V.jsxs(g,{gap:`3xs`,children:[V.jsx(v,{tag:`h2`,size:`sm`,children:e(U(`offer_title`))}),V.jsx(b,{size:`sm`,color:`text-secondary`,children:e(U(`offer_terms`))})]}),V.jsx(p,{cols:{base:`minmax(0, 1fr)`,sm:`20rem`},children:V.jsx(st,{label:e(U(`offer_sign_label`)),width:320,height:160,canvasAriaLabel:e(U(`offer_sign_aria`)),clearLabel:e(U(`offer_sign_clear`))})}),V.jsx(de,{defaultChecked:!1,children:e(U(`offer_confirm`))}),V.jsxs(m,{gap:`sm`,align:`center`,children:[V.jsx(_,{variant:`solid`,children:e(U(`offer_submit`))}),V.jsx(b,{size:`xs`,color:`text-tertiary`,children:e(U(`offer_footnote`))})]})]})})}},Q=[`Default`,`Distribution`,`PageStyle`,`TalentPool`,`Offer`],K.parameters={...K.parameters,docs:{...K.parameters?.docs,source:{originalSource:`{
  render: function Render() {
    const { t } = useTranslation(ALL_NAMESPACES);

    /** 社内メモで呼べる相手。並びは役職順でも五十音順でもない。 */
    const teammates = [
      { id: "u-tsuzuki", display: "都築 和真" },
      { id: "u-kowalczyk", display: "Marta Kowalczyk" },
      { id: "u-tokano", display: "戸叶 ひかる" },
      { id: "u-adeyemi", display: "Samuel Adeyemi" },
    ];

    return (
      <AppShell>
        <AppShell.Header>
          {/* \`Header\` は高さ 64px 固定で、収まらない中身は折り返しも切り詰めもせず
              上下にはみ出す（768px で 19px、390px で 55px 出た）。
              **クロームに置くのは畳めるものだけにする** ── 見出しと状態は本文側へ。 */}
          <Header>
            {/* 左右に振るのは \`Header.Section\` の役目。\`Header\` の中身は
                flex アイテムなので、\`Group justify="between"\` で包むと
                グループ自体が内容幅に縮み、両端揃えが**黙って効かない**。 */}
            <Header.Section>
              <Text size="sm" color="text-secondary">
                {t(ns("org"))}
              </Text>
            </Header.Section>
            <Header.Section align="end">
              <Group gap="sm" align="center">
                <SplitButton
                  size="sm"
                  toggleLabel={t(ns("publish_more"))}
                  actions={[
                    { label: t(ns("publish_schedule")) },
                    { label: t(ns("publish_share")) },
                    { label: t(ns("publish_withdraw")), disabled: true },
                  ]}
                >
                  {t(ns("publish"))}
                </SplitButton>
                {/* この画面はホスト（Storybook）のテーマに従う。
                    既定の ThemeToggle は document へ書き戻すので、
                    埋め込むときは applyToDocument / storageKey を切る。 */}
                <ThemeToggle
                  size="sm"
                  applyToDocument={false}
                  storageKey={null}
                  labels={{
                    light: t(ns("theme_light")),
                    dark: t(ns("theme_dark")),
                    toggle: t(ns("theme_toggle")),
                  }}
                />
              </Group>
            </Header.Section>
          </Header>
        </AppShell.Header>
        <AppShell.Body>
          <AppShell.Main>
            <Stack gap="xl">
              {/* \`Title\` は \`width: 100%\` なので、\`Group\` に入れても隣は次の行へ回る
                  （\`justify="between"\` は効かない）。素直に縦に積む。 */}
              <Stack gap="2xs">
                <Title tag="h1" size="md">
                  {t(ns("role"))}
                </Title>
                {/* 保存済みの表示はクローム。Alert に格上げしない（必須ルール 12）。 */}
                <Group gap="sm" align="center">
                  <Text size="xs" color="text-tertiary">
                    {t(ns("autosaved"))}
                  </Text>
                  <LinkButton href="#" variant="ghost" size="sm">
                    {t(ns("preview"))}
                  </LinkButton>
                </Group>
              </Stack>
              <Grid
                cols={{ base: 1, lg: "minmax(0, 1fr) minmax(0, 21rem)" }}
                gap="2xl"
              >
              <Stack gap="md">
                <Stack gap="3xs">
                  <Title tag="h2" size="sm">
                    {t(ns("body_heading"))}
                  </Title>
                  <Text size="xs" color="text-tertiary">
                    {t(ns("body_hint"))}
                  </Text>
                </Stack>
                {/* 入力の既定幅は 320px（\`max-width\` で頭打ち）。カラムを埋める
                    面にするなら \`fullWidth\` が要る ── \`TagInput\` も同じ。 */}
                <RichTextEditor
                  fullWidth
                  defaultValue={t(ns("body_html"))}
                  minHeight={320}
                  labels={{
                    toolbar: t(ns("editor_toolbar")),
                    bold: t(ns("editor_bold")),
                    italic: t(ns("editor_italic")),
                    underline: t(ns("editor_underline")),
                    strikethrough: t(ns("editor_strike")),
                    ul: t(ns("editor_ul")),
                    ol: t(ns("editor_ol")),
                    link: t(ns("editor_link")),
                    unlink: t(ns("editor_unlink")),
                    removeFormat: t(ns("editor_clear")),
                  }}
                  aria-label={t(ns("body_heading"))}
                />
                <TagInput
                  fullWidth
                  label={t(ns("skills_label"))}
                  defaultValue={[
                    t(ns("skill_roasting")),
                    t(ns("skill_cupping")),
                    t(ns("skill_early")),
                  ]}
                  placeholder={t(ns("skills_placeholder"))}
                />
              </Stack>

              {/* 条件欄。関連するものを近づけ、群と群の間だけを空ける（近接）。 */}
              <Stack gap="xl">
                <Stack gap="md">
                  {/* \`defaultValue\` は**入力欄の初期テキスト**で、\`options\` の
                      \`value\` ではない。\`"roasting"\` を渡すと生の値が表示される。 */}
                  <Combobox
                    label={t(ns("family_label"))}
                    defaultValue={t(ns("family_roasting"))}
                    fullWidth
                    options={[
                      { label: t(ns("family_roasting")), value: "roasting" },
                      { label: t(ns("family_floor")), value: "floor" },
                      { label: t(ns("family_delivery")), value: "delivery" },
                      { label: t(ns("family_qc")), value: "qc" },
                    ]}
                    placeholder={t(ns("family_placeholder"))}
                  />
                  <RadioGroup
                    label={t(ns("contract_label"))}
                    defaultValue="fixed"
                    options={[
                      { label: t(ns("contract_permanent")), value: "permanent" },
                      { label: t(ns("contract_fixed")), value: "fixed" },
                      { label: t(ns("contract_part")), value: "part" },
                    ]}
                  />
                </Stack>

                <Stack gap="md">
                  {/* 単位付きの欄は InputGroup で 1 つの塊にし、
                      ラベルとエラーは FieldTemplate 側が持つ。 */}
                  <FieldTemplate
                    label={t(ns("pay_label"))}
                    error={t(ns("pay_error"))}
                    htmlFor="hiring-pay"
                  >
                    <InputGroup fullWidth>
                      <InputGroupText>{t(ns("pay_currency"))}</InputGroupText>
                      <Input
                        id="hiring-pay"
                        defaultValue="1,150"
                        intent="danger"
                        inputMode="numeric"
                        fullWidth
                      />
                      <InputGroupText>{t(ns("pay_unit"))}</InputGroupText>
                    </InputGroup>
                  </FieldTemplate>
                  <RangeSlider
                    label={t(ns("hours_label"))}
                    min={8}
                    max={40}
                    step={2}
                    defaultValue={[24, 36]}
                  />
                </Stack>

                {/* T130 の修正後は、内側の 2 つの入力に名前が既定で付く
                    （見えるラベルを渡さなければ内蔵の「開始日 / 終了日」）。
                    **回避（\`aria-label\` の手当て）は外してある** ── 残したままだと
                    直ったかどうかを a11y で測れない。 */}
                <DateRangePicker
                  label={t(ns("window_label"))}
                  startProps={{ defaultValue: OPENS_AT }}
                  endProps={{ defaultValue: CLOSES_AT }}
                />

                <Mentions
                  label={t(ns("memo_label"))}
                  options={teammates}
                  defaultValue={t(ns("memo_value"))}
                  placeholder={t(ns("memo_placeholder"))}
                  rows={3}
                  fullWidth
                />
              </Stack>
              </Grid>
            </Stack>
          </AppShell.Main>
        </AppShell.Body>
      </AppShell>
    );
  },
}`,...K.parameters?.docs?.source},description:{story:`求人票を書く画面。**主役は本文のエディタ**で、右のレールは条件欄。
密度のコントラスト（エディタは疎・レールは密）で視線の起点を作る。`,...K.parameters?.docs?.description}}},q.parameters={...q.parameters,docs:{...q.parameters?.docs,source:{originalSource:`{
  render: function Render() {
    const { t } = useTranslation(ALL_NAMESPACES);
    const [boards, setBoards] = useState(["own", "minna"]);

    return (
      <Box p="2xl">
        <Container size="sm" fluid={false}>
        <Stack gap="2xl">
          <Stack gap="3xs">
            <Title tag="h2" size="sm">
              {t(ns("dist_title"))}
            </Title>
            <Text size="sm" color="text-secondary">
              {t(ns("dist_lead"))}
            </Text>
          </Stack>

          <SwitchGroup
            value={boards}
            onChange={setBoards}
            label={t(ns("dist_boards_label"))}
            options={[
              { label: t(ns("board_own")), value: "own" },
              { label: t(ns("board_minna")), value: "minna" },
              { label: t(ns("board_baristas")), value: "baristas" },
              { label: t(ns("board_hw")), value: "hw", disabled: true },
            ]}
          />

          <Divider />

          <Stack gap="md">
            <Text size="sm" color="text-secondary">
              {t(ns("dist_charge"), { amount: "12,800" })}
            </Text>
            <CreditCardInput
              label={t(ns("card_label"))}
              defaultValue="4111111111111111"
              width="md"
            />
            <RadioGroup
              label={t(ns("bill_label"))}
              defaultValue="company"
              direction="horizontal"
              options={[
                { label: t(ns("bill_company")), value: "company" },
                { label: t(ns("bill_reimburse")), value: "reimburse" },
              ]}
            />
          </Stack>

          <Group gap="sm" align="center">
            <Button variant="solid">{t(ns("dist_submit"))}</Button>
            <Text size="xs" color="text-tertiary">
              {t(ns("dist_footnote"))}
            </Text>
          </Group>
        </Stack>
        </Container>
      </Box>
    );
  },
}`,...q.parameters?.docs?.source},description:{story:`掲載先と出稿の支払い。**主役は媒体の一覧**で、支払いはその結果。
有料媒体を切るまで金額が動かないので、順番どおりに縦に置く。`,...q.parameters?.docs?.description}}},J.parameters={...J.parameters,docs:{...J.parameters?.docs,source:{originalSource:`{
  render: function Render() {
    const { t } = useTranslation(ALL_NAMESPACES);
    const [ratio, setRatio] = useState(16 / 9);
    const [bandColor, setBandColor] = useState("#123f35");
    const [bandOpacity, setBandOpacity] = useState(68);
    const [headlineColor, setHeadlineColor] = useState("#f3ece1");

    /** 帯は写真の上に重なるので、不透明度は**アルファ**で持つ。
        \`opacity\` を使うと見出しの文字まで薄くなる。 */
    const band = (() => {
      const n = parseInt(bandColor.slice(1), 16);
      const [r, g, b] = [(n >> 16) & 255, (n >> 8) & 255, n & 255];
      return \`rgba(\${r}, \${g}, \${b}, \${bandOpacity / 100})\`;
    })();

    return (
      <Box p="2xl">
        <Grid
          cols={{ base: 1, lg: "minmax(0, 1fr) minmax(0, 18rem)" }}
          gap="2xl"
        >
          <Stack gap="md">
            <Stack gap="3xs">
              <Title tag="h2" size="sm">
                {t(ns("style_title"))}
              </Title>
              <Text size="xs" color="text-tertiary">
                {t(ns("style_hint"))}
              </Text>
            </Stack>
            <ImageCropper
              src="./images/sample-landscape.png"
              aspectRatio={ratio}
              applyLabel={t(ns("style_apply"))}
            />

            {/* **右の 3 つが効く先**。ここが無いと、色も不透明度も動かしても
                画面に何も起きない＝操作できるだけの飾りになる。
                写真の上に帯を敷き、その上に見出しを載せる実際の並び。 */}
            <Stack gap="2xs">
              <Text size="xs" color="text-tertiary">
                {t(ns("style_preview_label"))}
              </Text>
              <Box
                style={{
                  backgroundImage: "url(./images/sample-landscape.png)",
                  backgroundSize: "cover",
                  backgroundPosition: "center",
                  aspectRatio: "16 / 5",
                  display: "flex",
                  alignItems: "flex-end",
                }}
              >
                <Box p="lg" style={{ backgroundColor: band, width: "100%" }}>
                  {/* 見出しの色を確かめる面なので、色は state から当てる。 */}
                  <Text size="lg" weight="bold" style={{ color: headlineColor }}>
                    {t(ns("style_preview_headline"))}
                  </Text>
                </Box>
              </Box>
            </Stack>
          </Stack>

          <Stack gap="xl">
            {/* 排他の選択なので \`ToggleGroup\`。\`ButtonGroup\` は操作を束ねるもので
                選択状態を持たないため、3 つとも同じ見た目のまま残る。 */}
            <ToggleGroup
              label={t(ns("ratio_label"))}
              defaultValue="wide"
              size="sm"
              onChange={(v) =>
                setRatio(v === "square" ? 1 : v === "classic" ? 4 / 3 : 16 / 9)
              }
              options={[
                { label: t(ns("ratio_wide")), value: "wide" },
                { label: t(ns("ratio_classic")), value: "classic" },
                { label: t(ns("ratio_square")), value: "square" },
              ]}
            />

            <Stack gap="md">
              <ColorPicker
                label={t(ns("band_color_label"))}
                value={bandColor}
                onChange={(e) => setBandColor(e.target.value)}
                fullWidth
              />
              <Slider
                label={t(ns("band_opacity_label"))}
                min={0}
                max={100}
                step={4}
                value={bandOpacity}
                onChange={setBandOpacity}
              />
              <ColorInput
                label={t(ns("headline_color_label"))}
                value={headlineColor}
                onChange={(e) => setHeadlineColor(e.target.value)}
                fullWidth
              />
            </Stack>

            <Text size="xs" color="text-tertiary">
              {t(ns("style_contrast_note"))}
            </Text>
          </Stack>
        </Grid>
      </Box>
    );
  },
}`,...J.parameters?.docs?.source},description:{story:"採用ページの体裁。**主役は写真**で、色はその上に載る帯の設定。\n比率は排他の選択なので `ToggleGroup`（選択状態が要る）。",...J.parameters?.docs?.description}}},X.parameters={...X.parameters,docs:{...X.parameters?.docs,source:{originalSource:`{
  render: function Render() {
    const { t } = useTranslation(ALL_NAMESPACES);
    const [stage, setStage] = useState("screening");

    /**
     * 段階を切り替えたら**後ろの内容が変わる**こと。変わらないなら
     * \`SegmentedControl\` を名乗る意味が無く、ただの選択肢＝ラジオで足りる。
     * 母数は選考が進むほど減る（184 → 41 → 12）。一致数はその部分集合。
     */
    const counts: Record<string, { matched: number; total: number }> = {
      applied: { matched: 62, total: 184 },
      screening: { matched: 27, total: 41 },
      interview: { matched: 9, total: 12 },
    };
    const { matched, total } = counts[stage];

    return (
      <Box p="2xl">
        <Stack gap="xl">
          <Stack gap="3xs">
            <Title tag="h2" size="sm">
              {t(ns("pool_title"))}
            </Title>
            <Text size="xs" color="text-tertiary">
              {t(ns("pool_hint"))}
            </Text>
          </Stack>

          {/* 入力の \`width\` は **max-width** として効くので（\`--wim-input-width\`）、
              flex 行に置くと内容幅（228px）まで縮み、placeholder が 2 行になって
              左のアイコンが 2 行目の高さに残る。列を作って \`fullWidth\` で埋める。 */}
          <Grid cols={{ base: 1, sm: "minmax(0, 22rem) auto" }} gap="md" align="end">
            <SmartSearchInput
              fullWidth
              placeholder={t(ns("pool_search_placeholder"))}
            />
            {/* 見ているデータの切り替え（即時反映）は \`SegmentedControl\`。
                \`ToggleGroup\` は「チェックボックス／ラジオのボタン版」＝**値を持つ
                入力**で、ツールバーや設定の側（この画面では PageStyle の切り抜き比率）。
                docs の design intent が両者をこう分けている。 */}
            <SegmentedControl
              value={stage}
              onChange={setStage}
              options={[
                { label: t(ns("stage_applied")), value: "applied" },
                { label: t(ns("stage_screening")), value: "screening" },
                { label: t(ns("stage_interview")), value: "interview" },
              ]}
              size="sm"
            />
          </Grid>

          {/* 段階ごとに条件そのものが入れ替わる（\`key\` で作り直す）。
              \`defaultQuery\` は非制御なので、\`key\` を変えないと段階を切り替えても
              前の条件が残り、「切り替わったのに何も起きない」画面になる。 */}
          <QueryBuilder
            key={stage}
            fields={[
              { name: "applied_on", label: t(ns("field_applied")), type: "date" },
              { name: "years", label: t(ns("field_years")), type: "number" },
              { name: "shift", label: t(ns("field_shift")), type: "string" },
              { name: "commute", label: t(ns("field_commute")), type: "number" },
              { name: "licence", label: t(ns("field_licence")), type: "boolean" },
            ]}
            /* \`operator\` は記号で渡す（\`>=\` / \`<=\` / \`=\`）。\`greater_equal\` の
               ような語を渡すと、演算子の Select が**空のまま黙って描画される**。 */
            defaultQuery={QUERIES[stage]}
          />

          {/* **\`ButtonGroup\`（joined）は使わない。** あれはセグメント状に
              「1 つの操作面」を作るもので、境目を共有して見える。ここの 2 つは
              別々の操作（条件を保存する / 結果を書き出す）で、押し間違いの
              コストも違うので、独立したボタンとして間を空ける。 */}
          <Grid
            cols={{ base: 1, sm: "auto minmax(0, 20rem)" }}
            gap="md"
            align="center"
          >
            <Text size="sm" color="text-secondary">
              {t(ns("pool_count"), { matched, total })}
            </Text>
            <Group gap="sm" justify="end">
              <Button size="sm" variant="ghost">
                {t(ns("pool_export"))}
              </Button>
              <Button size="sm" variant="outline">
                {t(ns("pool_save"))}
              </Button>
            </Group>
          </Grid>
        </Stack>
      </Box>
    );
  },
}`,...X.parameters?.docs?.source},description:{story:`応募者の抽出。**主役は条件式**で、検索欄と選考段階の切替はその入口。
件数は条件と内部整合させる（一致 ≤ 母数、段階が進むほど母数が減る）。`,...X.parameters?.docs?.description}}},Z.parameters={...Z.parameters,docs:{...Z.parameters?.docs,source:{originalSource:`{
  render: function Render() {
    const { t } = useTranslation(ALL_NAMESPACES);

    return (
      <Box p="2xl">
        <Stack gap="xl">
          <Stack gap="3xs">
            <Title tag="h2" size="sm">
              {t(ns("offer_title"))}
            </Title>
            <Text size="sm" color="text-secondary">
              {t(ns("offer_terms"))}
            </Text>
          </Stack>

          {/* \`width\` は canvas にしか効かず、消去ボタンの行は親いっぱいに広がる。
              列そのものを canvas 幅に合わせないと、ボタンが 670px 離れて座る。 */}
          <Grid cols={{ base: "minmax(0, 1fr)", sm: "20rem" }}>
            <SignaturePad
              label={t(ns("offer_sign_label"))}
              width={320}
              height={160}
              canvasAriaLabel={t(ns("offer_sign_aria"))}
              clearLabel={t(ns("offer_sign_clear"))}
            />
          </Grid>

          <Checkbox defaultChecked={false}>{t(ns("offer_confirm"))}</Checkbox>

          <Group gap="sm" align="center">
            <Button variant="solid">{t(ns("offer_submit"))}</Button>
            <Text size="xs" color="text-tertiary">
              {t(ns("offer_footnote"))}
            </Text>
          </Group>
        </Stack>
      </Box>
    );
  },
}`,...Z.parameters?.docs?.source},description:{story:`内定通知の返送。**主役は署名**なので、条件は上に短く置いて読ませる。`,...Z.parameters?.docs?.description}}}})))()}$();export{K as Default,q as Distribution,Z as Offer,J as PageStyle,X as TalentPool,Q as __namedExportsOrder,H as default};