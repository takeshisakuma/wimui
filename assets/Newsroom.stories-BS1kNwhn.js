"use client";
import{a as e,n}from"./rolldown-runtime-Dxh6kD9_.js";import{An as l,Bn as R,Ir as i,Un as a,Vn as o,zn as s}from"./iframe-D8bTw1uu.js";import{n as c,t}from"./AppShell-Ctl6gTUK.js";import{n as u,t as d}from"./Box-BVsmZbhA.js";import{n as f,t as p}from"./Group-ClMzt99r.js";import{n as m,t as h}from"./Header-BoJmxHkJ.js";import{n as g,t as _}from"./HamburgerMenu-CWOAPlXM.js";import{n as v,t as y}from"./Stack-DvKwdXtM.js";import{n as b,t as x}from"./Sidebar-BEmCLywp.js";import{n as S,t as C}from"./Icon-DxgMlC1v.js";import{n as w,t as T}from"./Button-DQ0ARmtm.js";import{n as E,t as D}from"./Title-B3awPmsv.js";import{n as O,t as k}from"./Badge-G7Cd6rks.js";import{n as A,t as j}from"./Text-DakNlzSq.js";import{n as M,t as N}from"./VirtualList-D7AhgJjC.js";import{n as P,t as F}from"./TreeView-pO4HIsAQ.js";import{n as I,t as L}from"./Tag-C0AptWTK.js";import{r,t as z}from"./Kanban-N-FAOs_w.js";var B,V,H,U,W,G,K,q,J,Y,X;function Z(){return(Z=n((()=>{B=e(i(),1),o(),R(),c(),O(),u(),w(),f(),g(),m(),S(),r(),b(),v(),I(),A(),E(),P(),M(),V=l(),H={title:`Patterns/Newsroom`,parameters:{docs:{description:{component:"7 枚目の合成画面（T32 / T95 の候補 B）。**狙いは「一覧と編集」の層**で、\nドラッグ（`Kanban` / `SortableList`）・階層（`TreeView`）・割り当て（`Transfer`）・\n仮想化（`VirtualList`）を、無理なく同居する題材に載せる。\n\n**主役は 1 つ ── 進行ボード。** サイドバーの階層もツールバーもクロームなので声量を下げ、\nprimary の面は「入稿」ボタン 1 つだけに置く（DESIGN.md の必須ルール 1 / 6 / 12）。\n\n**7 コンポーネント全部は載せない。** 候補 B には `TransferList` と `SwipeableList` も\n含まれるが、前者は `Transfer` の内側、後者はモバイル固有の操作で、この画面に\n積むと「全部のスロットを埋める」ことになる（禁止パターン）。数は内容から決める。"}},layout:`fullscreen`}},U=e=>`docs_stories_recipes:newsroom.${e}`,W=()=>{let{t:e}=a(s);return B.useMemo(()=>({reporting:[{id:`a-8841`,headline:e(U(`h_ferry`)),reporter:`宮下 玲奈`,due:e(U(`due_1900`))},{id:`a-8836`,headline:e(U(`h_budget`)),due:e(U(`due_tomorrow`))}],writing:[{id:`a-8829`,headline:e(U(`h_election`)),reporter:`Amara Osei`,due:e(U(`due_2130`)),words:1840},{id:`a-8812`,headline:e(U(`h_longform`)),reporter:`河合 拓真`,due:e(U(`due_friday`)),words:4210},{id:`a-8805`,headline:e(U(`h_weather`)),reporter:`Petra Novák`,due:e(U(`due_1700`)),overdue:!0}],desk:[{id:`a-8798`,headline:e(U(`h_transit`)),reporter:`宮下 玲奈`,due:e(U(`due_2000`)),words:920}],done:[{id:`a-8771`,headline:e(U(`h_obituary`)),reporter:`Luis Ferreira`,due:e(U(`due_done`)),words:610},{id:`a-8764`,headline:e(U(`h_market`)),reporter:`河合 拓真`,due:e(U(`due_done`)),words:1130},{id:`a-8752`,headline:e(U(`h_sports`)),reporter:`Amara Osei`,due:e(U(`due_done`)),words:780}]}),[e])},G=({article:e})=>{let{t:n}=a(s);return V.jsxs(y,{gap:`2xs`,children:[V.jsx(j,{size:`sm`,children:e.headline}),V.jsxs(p,{gap:`xs`,align:`center`,children:[V.jsx(j,{size:`xs`,color:e.reporter?`secondary`:`text-tertiary`,children:e.reporter??n(U(`unassigned`))}),e.overdue?V.jsxs(L,{intent:`danger`,variant:`subtle`,size:`sm`,children:[V.jsx(C,{name:`ClockIcon`,size:`sm`}),e.due]}):V.jsx(j,{size:`xs`,color:`text-tertiary`,children:e.due}),e.words?V.jsx(j,{size:`xs`,color:`text-tertiary`,children:n(U(`words`),{count:e.words})}):null]})]})},K=()=>{let{t:e}=a(s);return V.jsxs(F,{defaultExpandedValues:[`news`,`news-local`],"aria-label":e(U(`tree_label`)),children:[V.jsxs(F.Item,{value:`news`,label:e(U(`sec_news`)),children:[V.jsxs(F.Item,{value:`news-local`,label:e(U(`sec_local`)),children:[V.jsx(F.Item,{value:`news-local-city`,label:e(U(`sec_city`))}),V.jsx(F.Item,{value:`news-local-transit`,label:e(U(`sec_transit`))})]}),V.jsx(F.Item,{value:`news-politics`,label:e(U(`sec_politics`))})]}),V.jsx(F.Item,{value:`biz`,label:e(U(`sec_business`)),children:V.jsx(F.Item,{value:`biz-markets`,label:e(U(`sec_markets`))})}),V.jsx(F.Item,{value:`sports`,label:e(U(`sec_sports`))}),V.jsx(F.Item,{value:`obit`,label:e(U(`sec_obituaries`))})]})},q=()=>{let{t:e}=a(s),n=W(),l=[{id:`reporting`,title:e(U(`col_reporting`)),items:n.reporting},{id:`writing`,title:e(U(`col_writing`)),items:n.writing},{id:`desk`,title:e(U(`col_desk`)),items:n.desk},{id:`done`,title:e(U(`col_done`)),items:n.done}].map(e=>({id:e.id,title:e.title,items:e.items.map(e=>({id:e.id,content:V.jsx(G,{article:e})}))}));return V.jsx(z,{columns:l})},J={render:()=>{let{t:e}=a(s),[n,l]=B.useState(!1);return V.jsxs(t,{children:[V.jsx(t.Header,{children:V.jsxs(h,{children:[V.jsx(h.Section,{children:V.jsxs(p,{gap:`sm`,align:`center`,wrap:`nowrap`,children:[V.jsx(_,{size:`sm`,visibleBelow:`md`,open:n,onOpenChange:l}),V.jsx(D,{tag:`h1`,size:`md`,children:e(U(`title`))})]})}),V.jsx(h.Section,{align:`end`,children:V.jsxs(p,{gap:`sm`,align:`center`,children:[V.jsx(j,{size:`sm`,color:`secondary`,children:e(U(`deadline`))}),V.jsx(T,{intent:`default`,variant:`solid`,size:`sm`,children:e(U(`file_copy`))})]})})]})}),V.jsxs(t.Body,{children:[V.jsx(t.Sidebar,{children:V.jsxs(x,{mobileOpen:n,onOverlayClick:()=>l(!1),children:[V.jsx(x.Header,{children:V.jsx(j,{size:`xs`,color:`text-tertiary`,children:e(U(`sections`))})}),V.jsx(x.Content,{children:V.jsx(K,{})})]})}),V.jsx(t.Main,{children:V.jsx(q,{})})]})]})}},Y={render:()=>{let{t:e}=a(s),n=[`宮下 玲奈`,`Amara Osei`,`池田 さやか`,`河合 拓真`,`Rafael Santos`],l=[e(U(`log_edit`)),e(U(`log_move`)),e(U(`log_assign`)),e(U(`log_kill`))],R=[3,11,2,27,5,8,1,19],i=0,o=Array.from({length:420},(a,o)=>(i+=R[o%R.length],{id:`r-${9412-o}`,actor:n[o*3%n.length],action:l[o*5%l.length],ago:e(U(`minutes_ago`),{count:i})}));return V.jsx(d,{p:`lg`,children:V.jsxs(y,{gap:`sm`,children:[V.jsxs(y,{gap:`3xs`,children:[V.jsx(D,{tag:`h2`,size:`sm`,children:e(U(`log_title`))}),V.jsx(j,{size:`xs`,color:`text-tertiary`,children:e(U(`log_count`),{count:o.length})})]}),V.jsx(d,{radius:`md`,style:{border:`var(--wim-border-width-thin) solid var(--wim-color-border)`},children:V.jsx(N,{items:o,height:344,itemHeight:44,"aria-label":e(U(`log_title`)),renderItem:e=>V.jsxs(p,{justify:`between`,align:`center`,wrap:`nowrap`,children:[V.jsxs(p,{gap:`sm`,align:`center`,wrap:`nowrap`,style:{minWidth:0},children:[V.jsx(j,{size:`sm`,truncate:!0,children:e.actor}),V.jsx(j,{size:`sm`,color:`secondary`,truncate:!0,children:e.action}),V.jsx(k,{intent:`neutral`,variant:`subtle`,size:`sm`,children:e.id})]}),V.jsx(j,{size:`xs`,color:`text-tertiary`,nowrap:!0,children:e.ago})]})})})]})})}},X=[`Default`,`RevisionLog`],J.parameters={...J.parameters,docs:{...J.parameters?.docs,source:{originalSource:`{
  render: () => {
    const { t } = useTranslation(ALL_NAMESPACES);
    // 狭い幅（md 未満）では横の帯が画面の外へ退くので、ヘッダーに開く引き金を置く。
    // 以前は無く、狭い幅ではセクションの絞り込みに届く手段が無かった（Sidebar の responsive の文書どおり）
    const [sectionsOpen, setSectionsOpen] = useState(false);
    return (
      <AppShell>
        <AppShell.Header>
          {/* 左右に振るのは \`Header.Section\` の役目（T129）。\`Group justify="between"\`
              で包むと、グループ自体が内容幅に縮んで両端揃えが黙って効かない
              ── ここは見出しが長いので**たまたま**そう見えていただけ。 */}
          <Header>
            <Header.Section>
              <Group gap="sm" align="center" wrap="nowrap">
                <HamburgerMenu
                  size="sm"
                  visibleBelow="md"
                  open={sectionsOpen}
                  onOpenChange={setSectionsOpen}
                />
                <Title tag="h1" size="md">
                  {t(ns("title"))}
                </Title>
              </Group>
            </Header.Section>
            <Header.Section align="end">
              <Group gap="sm" align="center">
                <Text size="sm" color="secondary">
                  {t(ns("deadline"))}
                </Text>
                <Button intent="default" variant="solid" size="sm">
                  {t(ns("file_copy"))}
                </Button>
              </Group>
            </Header.Section>
          </Header>
        </AppShell.Header>
        <AppShell.Body>
          <AppShell.Sidebar>
            <Sidebar mobileOpen={sectionsOpen} onOverlayClick={() => setSectionsOpen(false)}>
              {/* 中身は Sidebar.Content に入れる（既存のストーリーと同じ）。
                  直に置くと縦の余白が無く、上端の境界に貼り付く。
                  横の余白は TreeView の項目側が持つ（SidebarItem と同じ作法で、
                  ホバーの帯が端まで伸びるように容器側は横を空けない）。 */}
              <Sidebar.Header>
                <Text size="xs" color="text-tertiary">
                  {t(ns("sections"))}
                </Text>
              </Sidebar.Header>
              <Sidebar.Content>
                <SectionTree />
              </Sidebar.Content>
            </Sidebar>
          </AppShell.Sidebar>
          <AppShell.Main>
            <Board />
          </AppShell.Main>
        </AppShell.Body>
      </AppShell>
    );
  },
}`,...J.parameters?.docs?.source}}},Y.parameters={...Y.parameters,docs:{...Y.parameters?.docs,source:{originalSource:`{
  render: () => {
    const { t } = useTranslation(ALL_NAMESPACES);
    const actors = [
      "宮下 玲奈",
      "Amara Osei",
      "池田 さやか",
      "河合 拓真",
      "Rafael Santos",
    ];
    const actions = [
      t(ns("log_edit")),
      t(ns("log_move")),
      t(ns("log_assign")),
      t(ns("log_kill")),
    ];
    const gaps = [3, 11, 2, 27, 5, 8, 1, 19];
    let minutes = 0;
    const entries = Array.from({ length: 420 }, (_, i) => {
      minutes += gaps[i % gaps.length];
      return {
        id: \`r-\${9412 - i}\`,
        actor: actors[(i * 3) % actors.length],
        action: actions[(i * 5) % actions.length],
        ago: t(ns("minutes_ago"), { count: minutes }),
      };
    });

    return (
      <Box p="lg">
        <Stack gap="sm">
          <Stack gap="3xs">
            <Title tag="h2" size="sm">
              {t(ns("log_title"))}
            </Title>
            <Text size="xs" color="text-tertiary">
              {t(ns("log_count"), { count: entries.length })}
            </Text>
          </Stack>
          {/* 線で囲み、続きがスクロールで出ると分かるようにする。高さは、行（44px）の文字の途中で切れない値。
              面（Card）を敷くか、先読みの行が画面の下端をまたぐ高さにすると、axe が見えない行の背景を
              決められなくなる */}
          <Box
            radius="md"
            style={{ border: "var(--wim-border-width-thin) solid var(--wim-color-border)" }}
          >
            <VirtualList
              items={entries}
              height={344}
              itemHeight={44}
              aria-label={t(ns("log_title"))}
              renderItem={(entry) => (
                <Group justify="between" align="center" wrap="nowrap">
                  {/* 行は固定高さなので、狭いときは折り返さずに切り詰める。
                      320px では担当名と操作が入りきらず、以前は次の行に重なっていた。 */}
                  <Group gap="sm" align="center" wrap="nowrap" style={{ minWidth: 0 }}>
                    <Text size="sm" truncate>
                      {entry.actor}
                    </Text>
                    <Text size="sm" color="secondary" truncate>
                      {entry.action}
                    </Text>
                    <Badge intent="neutral" variant="subtle" size="sm">
                      {entry.id}
                    </Badge>
                  </Group>
                  <Text size="xs" color="text-tertiary" nowrap>
                    {entry.ago}
                  </Text>
                </Group>
              )}
            />
          </Box>
        </Stack>
      </Box>
    );
  },
}`,...Y.parameters?.docs?.source},description:{story:"版の履歴。件数が多いので `VirtualList`。**等間隔の時刻にしない**\n（DESIGN.md「数値・日付を内部整合させ、規則性を消す」）。",...Y.parameters?.docs?.description}}}})))()}Z();export{J as Default,Y as RevisionLog,X as __namedExportsOrder,H as default};