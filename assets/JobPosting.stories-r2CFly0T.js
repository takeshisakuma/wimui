"use client";
import{a as e,n}from"./rolldown-runtime-Dxh6kD9_.js";import{An as c,Bn as w,Ir as i,Un as a,Vn as o,zn as s}from"./iframe-D8bTw1uu.js";import{n as ee,t}from"./AppShell-Ctl6gTUK.js";import{n as te,t as ne}from"./Box-BVsmZbhA.js";import{n as re,t as l}from"./Grid-B71jt78K.js";import{n as ie,t as u}from"./Group-ClMzt99r.js";import{n as d,t as f}from"./Header-BoJmxHkJ.js";import{n as ae,t as p}from"./Stack-DvKwdXtM.js";import{n as m,t as h}from"./Button-DQ0ARmtm.js";import{n as oe,t as g}from"./Title-B3awPmsv.js";import{n as se,t as _}from"./Text-DakNlzSq.js";import{n as ce,t as le}from"./FieldTemplate-CPr7eJxv.js";import{n as ue,t as v}from"./Input-DIneHezY.js";import{n as y,t as b}from"./Combobox-D8jFMKNp.js";import{n as x,t as S}from"./DateRangePicker-Dh2jZYXs.js";import{n as C,r,t as T}from"./InputGroup-DHVCnLO4.js";import{n as E,t as D}from"./Mentions-D3lEcUbe.js";import{n as O,t as k}from"./RadioGroup-BP4A_sDV.js";import{n as A,t as j}from"./RangeSlider-BvAd_rNL.js";import{n as M,t as N}from"./SmartSearchInput-CeQ8yU1X.js";import{n as P,t as F}from"./SegmentedControl-BNwGKJpJ.js";import{n as I,t as L}from"./LinkButton-BlBvTBaw.js";import{n as de,t as R}from"./QueryBuilder-BLSnF-ag.js";import{n as z,t as B}from"./TagInput-sQxUpKQf.js";import{n as V,t as H}from"./ThemeToggle-CVf0S-EN.js";import{n as et,t as tt}from"./SplitButton-BeR3p8w9.js";import{n as nt,t as rt}from"./RichTextEditor-BZKgb368.js";var U,W,G,K,q,J,Y,X,Z,Q;function $(){return($=n((()=>{U=e(i(),1),o(),w(),ee(),te(),m(),y(),x(),ce(),re(),ie(),d(),ue(),r(),I(),E(),de(),O(),A(),P(),M(),et(),ae(),z(),se(),V(),oe(),nt(),W=c(),G={title:`Patterns/Hiring`,parameters:{docs:{description:{component:"8 枚目の合成画面（T32 / T109）。**狙いは「重い入力」の層**で、\n単体では成立していても隣り合わせると崩れやすい部品\n（`RichTextEditor` / `QueryBuilder`）を、無理なく同居する題材に載せる。\n\n題材は `Patterns/Admin` `Patterns/Form` と同じ Kiyosumi Roasters の採用側。\n**1 画面に全部は載せない** ── 求人票を書く / 応募者の抽出、と**作業ごとにストーリーを分ける**。\n\n**主役はストーリーごとに 1 つ**（Default = 本文のエディタ、TalentPool = 条件式）。primary の面もそれぞれ 1 箇所に絞る。\n\n**載せなかったもの**: `FloatButton`（この 2 画面はどちらもデスクトップの編集作業で、\n画面に浮かせる操作が無い＝置くと「スロットを埋める」ことになる）／`InputBase`\n（入力の殻そのもので、`Input` / `Combobox` 等の内側で必ず通る）／\n**`ButtonGroup`**（joined は「1 つの操作面」を作るもので、境目を共有して\n見える。この画面に出てくる操作はどれも独立していて束ねる理由が無い。\n合成のためだけに置くのは「スロットを埋める」側）。"}},layout:`fullscreen`}},K=e=>`docs_stories_recipes:hiring.${e}`,q=new Date(2026,7,17),J=new Date(2026,8,14),Y={render:function(){let{t:e}=a(s),[n,c]=U.useState([24,36]);return W.jsxs(t,{children:[W.jsx(t.Header,{children:W.jsxs(f,{children:[W.jsx(f.Section,{children:W.jsx(_,{size:`sm`,color:`text-secondary`,children:e(K(`org`))})}),W.jsx(f.Section,{align:`end`,children:W.jsxs(u,{gap:`sm`,align:`center`,children:[W.jsx(tt,{size:`sm`,toggleLabel:e(K(`publish_more`)),actions:[{label:e(K(`publish_schedule`))},{label:e(K(`publish_share`))},{label:e(K(`publish_withdraw`)),disabled:!0}],children:e(K(`publish`))}),W.jsx(H,{size:`sm`,applyToDocument:!1,storageKey:null,labels:{light:e(K(`theme_light`)),dark:e(K(`theme_dark`)),toggle:e(K(`theme_toggle`))}})]})})]})}),W.jsx(t.Body,{children:W.jsx(t.Main,{children:W.jsxs(p,{gap:`xl`,children:[W.jsxs(p,{gap:`2xs`,children:[W.jsx(g,{tag:`h1`,size:`md`,children:e(K(`role`))}),W.jsxs(u,{gap:`sm`,align:`center`,children:[W.jsx(_,{size:`xs`,color:`text-tertiary`,children:e(K(`autosaved`))}),W.jsx(L,{href:`#`,variant:`ghost`,size:`sm`,children:e(K(`preview`))})]})]}),W.jsxs(l,{cols:{base:1,lg:`minmax(0, 1fr) minmax(0, 21rem)`},gap:`2xl`,children:[W.jsxs(p,{gap:`md`,children:[W.jsxs(p,{gap:`3xs`,children:[W.jsx(g,{tag:`h2`,size:`sm`,children:e(K(`body_heading`))}),W.jsx(_,{size:`xs`,color:`text-tertiary`,children:e(K(`body_hint`))})]}),W.jsx(rt,{fullWidth:!0,defaultValue:e(K(`body_html`)),minHeight:320,labels:{toolbar:e(K(`editor_toolbar`)),bold:e(K(`editor_bold`)),italic:e(K(`editor_italic`)),underline:e(K(`editor_underline`)),strikethrough:e(K(`editor_strike`)),ul:e(K(`editor_ul`)),ol:e(K(`editor_ol`)),link:e(K(`editor_link`)),unlink:e(K(`editor_unlink`)),removeFormat:e(K(`editor_clear`))},"aria-label":e(K(`body_heading`))}),W.jsx(B,{fullWidth:!0,label:e(K(`skills_label`)),defaultValue:[e(K(`skill_roasting`)),e(K(`skill_cupping`)),e(K(`skill_early`))],placeholder:e(K(`skills_placeholder`))})]}),W.jsxs(p,{gap:`xl`,children:[W.jsxs(p,{gap:`md`,children:[W.jsx(b,{label:e(K(`family_label`)),defaultValue:e(K(`family_roasting`)),fullWidth:!0,options:[{label:e(K(`family_roasting`)),value:`roasting`},{label:e(K(`family_floor`)),value:`floor`},{label:e(K(`family_delivery`)),value:`delivery`},{label:e(K(`family_qc`)),value:`qc`}],placeholder:e(K(`family_placeholder`))}),W.jsx(k,{label:e(K(`contract_label`)),defaultValue:`fixed`,options:[{label:e(K(`contract_permanent`)),value:`permanent`},{label:e(K(`contract_fixed`)),value:`fixed`},{label:e(K(`contract_part`)),value:`part`}]})]}),W.jsxs(p,{gap:`md`,children:[W.jsx(le,{label:e(K(`pay_label`)),error:e(K(`pay_error`)),htmlFor:`hiring-pay`,children:W.jsxs(T,{fullWidth:!0,children:[W.jsx(C,{children:e(K(`pay_currency`))}),W.jsx(v,{id:`hiring-pay`,defaultValue:`1,150`,intent:`danger`,inputMode:`numeric`,fullWidth:!0}),W.jsx(C,{children:e(K(`pay_unit`))})]})}),W.jsxs(p,{gap:`2xs`,children:[W.jsx(j,{label:e(K(`hours_label`)),min:8,max:40,step:2,value:n,onChange:c}),W.jsx(_,{size:`sm`,color:`text-secondary`,children:e(K(`hours_value`),{from:n[0],to:n[1]})})]})]}),W.jsx(S,{label:e(K(`window_label`)),startProps:{defaultValue:q},endProps:{defaultValue:J}}),W.jsx(D,{label:e(K(`memo_label`)),options:[{id:`u-tsuzuki`,display:`都築 和真`},{id:`u-kowalczyk`,display:`Marta Kowalczyk`},{id:`u-tokano`,display:`戸叶 ひかる`},{id:`u-adeyemi`,display:`Samuel Adeyemi`}],defaultValue:e(K(`memo_value`)),placeholder:e(K(`memo_placeholder`)),rows:3,fullWidth:!0})]})]})]})})})]})}},X=e=>({applied:{id:`root`,combinator:`and`,not:!1,rules:[{id:`a-1`,field:`years`,operator:`>=`,value:1},{id:`a-2`,field:`shift`,operator:`contains`,value:e}]},screening:{id:`root`,combinator:`and`,not:!1,rules:[{id:`s-1`,field:`years`,operator:`>=`,value:2},{id:`s-2`,field:`shift`,operator:`contains`,value:e},{id:`s-g1`,combinator:`or`,not:!1,rules:[{id:`s-3`,field:`commute`,operator:`<=`,value:45},{id:`s-4`,field:`licence`,operator:`=`,value:!0}]}]},interview:{id:`root`,combinator:`and`,not:!1,rules:[{id:`i-1`,field:`licence`,operator:`=`,value:!0},{id:`i-2`,field:`commute`,operator:`<=`,value:30}]}}),Z={render:function(){let{t:e,i18n:n}=a(s),[c,w]=U.useState(`screening`),{matched:i,total:o}={applied:{matched:62,total:184},screening:{matched:27,total:41},interview:{matched:9,total:12}}[c];return W.jsx(ne,{p:`2xl`,children:W.jsxs(p,{gap:`xl`,children:[W.jsxs(p,{gap:`3xs`,children:[W.jsx(g,{tag:`h2`,size:`sm`,children:e(K(`pool_title`))}),W.jsx(_,{size:`xs`,color:`text-tertiary`,children:e(K(`pool_hint`))})]}),W.jsxs(l,{cols:{base:1,sm:`minmax(0, 22rem) auto`},gap:`md`,align:`end`,children:[W.jsx(N,{fullWidth:!0,placeholder:e(K(`pool_search_placeholder`))}),W.jsx(F,{value:c,onChange:w,options:[{label:e(K(`stage_applied`)),value:`applied`},{label:e(K(`stage_screening`)),value:`screening`},{label:e(K(`stage_interview`)),value:`interview`}],size:`sm`})]}),W.jsx(R,{fields:[{name:`applied_on`,label:e(K(`field_applied`)),type:`date`},{name:`years`,label:e(K(`field_years`)),type:`number`},{name:`shift`,label:e(K(`field_shift`)),type:`string`},{name:`commute`,label:e(K(`field_commute`)),type:`number`},{name:`licence`,label:e(K(`field_licence`)),type:`boolean`}],defaultQuery:X(e(K(`shift_early`)))[c]},`${c}-${n.language}`),W.jsxs(l,{cols:{base:1,sm:`auto minmax(0, 20rem)`},gap:`md`,align:`center`,children:[W.jsx(_,{size:`sm`,color:`text-secondary`,children:e(K(`pool_count`),{matched:i,total:o})}),W.jsxs(u,{gap:`sm`,justify:`end`,children:[W.jsx(h,{size:`sm`,variant:`ghost`,children:e(K(`pool_export`))}),W.jsx(h,{size:`sm`,variant:`outline`,children:e(K(`pool_save`))})]})]})]})})}},Q=[`Default`,`TalentPool`],Y.parameters={...Y.parameters,docs:{...Y.parameters?.docs,source:{originalSource:`{
  render: function Render() {
    const { t } = useTranslation(ALL_NAMESPACES);
    const [hours, setHours] = useState<[number, number]>([24, 36]);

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
                  <Stack gap="2xs">
                    <RangeSlider
                      label={t(ns("hours_label"))}
                      min={8}
                      max={40}
                      step={2}
                      value={hours}
                      onChange={setHours}
                    />
                    {/* つまみは値を文字で出さないので、選んでいる範囲をここに書く */}
                    <Text size="sm" color="text-secondary">
                      {t(ns("hours_value"), { from: hours[0], to: hours[1] })}
                    </Text>
                  </Stack>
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
}`,...Y.parameters?.docs?.source},description:{story:`求人票を書く画面。**主役は本文のエディタ**で、右のレールは条件欄。
密度のコントラスト（エディタは疎・レールは密）で視線の起点を作る。`,...Y.parameters?.docs?.description}}},Z.parameters={...Z.parameters,docs:{...Z.parameters?.docs,source:{originalSource:`{
  render: function Render() {
    const { t, i18n } = useTranslation(ALL_NAMESPACES);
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
                入力**で、ツールバーや設定の側。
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
            key={\`\${stage}-\${i18n.language}\`}
            fields={[
              { name: "applied_on", label: t(ns("field_applied")), type: "date" },
              { name: "years", label: t(ns("field_years")), type: "number" },
              { name: "shift", label: t(ns("field_shift")), type: "string" },
              { name: "commute", label: t(ns("field_commute")), type: "number" },
              { name: "licence", label: t(ns("field_licence")), type: "boolean" },
            ]}
            /* \`operator\` は記号で渡す（\`>=\` / \`<=\` / \`=\`）。\`greater_equal\` の
               ような語を渡すと、演算子の Select が**空のまま黙って描画される**。 */
            defaultQuery={makeQueries(t(ns("shift_early")))[stage]}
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
}`,...Z.parameters?.docs?.source},description:{story:`応募者の抽出。**主役は条件式**で、検索欄と選考段階の切替はその入口。
件数は条件と内部整合させる（一致 ≤ 母数、段階が進むほど母数が減る）。`,...Z.parameters?.docs?.description}}}})))()}$();export{Y as Default,Z as TalentPool,Q as __namedExportsOrder,G as default};