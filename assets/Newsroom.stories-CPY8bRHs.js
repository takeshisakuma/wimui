"use client";
import{a as e,n as t}from"./rolldown-runtime-Dxh6kD9_.js";import{Ln as n,On as r,Pr as i,Rn as a,Vn as o,zn as s}from"./iframe-CvmJBRe3.js";import{n as c,t as l}from"./AppShell-DTK94Zw6.js";import{n as u,t as d}from"./Box-CavVxTkV.js";import{n as ee,t as f}from"./Group-pHKWxQy3.js";import{n as p,t as m}from"./Header-CAiR28j3.js";import{n as h,t as g}from"./HamburgerMenu-BSyj5k1P.js";import{a as _,c as te,i as ne,o as re,r as ie,s as ae,t as oe,u as se}from"./Drawer-DDHWpKRl.js";import{n as v,t as y}from"./Stack-CClPRfWx.js";import{n as ce,t as b}from"./Sidebar-CDZTuGLn.js";import{n as le,t as ue}from"./Icon-B54jEslf.js";import{n as de,t as x}from"./Button-D-xQ7ihI.js";import{n as et,t as S}from"./Title-bEoCNorp.js";import{n as C,t as w}from"./Badge-DUZF5b3E.js";import{n as T,t as E}from"./Text-BEOToWRc.js";import{n as D,t as O}from"./VirtualList-BFPOQekC.js";import{n as k,t as A}from"./Transfer-DORSuacl.js";import{n as j,t as M}from"./TreeView-DoQKbcZM.js";import{l as N,n as P}from"./Dialog-CWudtUq1.js";import{n as F,t as I}from"./Tag-hFPgz8M9.js";import{r as L,t as tt}from"./Kanban-ExTJnNdb.js";import{n as R,t as z}from"./SortableList-CDixALSh.js";var B,V,H,U,W,G,K,q,J,Y,X,Z,Q;function $(){return($=t((()=>{B=e(i(),1),s(),a(),c(),C(),u(),de(),N(),se(),ee(),h(),p(),le(),L(),ce(),R(),v(),F(),T(),et(),k(),j(),D(),V=r(),H={title:`Patterns/Newsroom`,parameters:{docs:{description:{component:"7 枚目の合成画面（T32 / T95 の候補 B）。**狙いは「一覧と編集」の層**で、\nドラッグ（`Kanban` / `SortableList`）・階層（`TreeView`）・割り当て（`Transfer`）・\n仮想化（`VirtualList`）を、無理なく同居する題材に載せる。\n\n**主役は 1 つ ── 進行ボード。** サイドバーの階層もツールバーもクロームなので声量を下げ、\nprimary の面は「入稿」ボタン 1 つだけに置く（DESIGN.md の必須ルール 1 / 6 / 12）。\n\n**7 コンポーネント全部は載せない。** 候補 B には `TransferList` と `SwipeableList` も\n含まれるが、前者は `Transfer` の内側、後者はモバイル固有の操作で、この画面に\n積むと「全部のスロットを埋める」ことになる（禁止パターン）。数は内容から決める。"}},layout:`fullscreen`}},U=e=>`docs_stories_recipes:newsroom.${e}`,W=()=>{let{t:e}=o(n);return B.useMemo(()=>({reporting:[{id:`a-8841`,headline:e(U(`h_ferry`)),reporter:`宮下 玲奈`,due:e(U(`due_1900`))},{id:`a-8836`,headline:e(U(`h_budget`)),due:e(U(`due_tomorrow`))}],writing:[{id:`a-8829`,headline:e(U(`h_election`)),reporter:`Amara Osei`,due:e(U(`due_2130`)),words:1840},{id:`a-8812`,headline:e(U(`h_longform`)),reporter:`河合 拓真`,due:e(U(`due_friday`)),words:4210},{id:`a-8805`,headline:e(U(`h_weather`)),reporter:`Petra Novák`,due:e(U(`due_1700`)),overdue:!0}],desk:[{id:`a-8798`,headline:e(U(`h_transit`)),reporter:`宮下 玲奈`,due:e(U(`due_2000`)),words:920}],done:[{id:`a-8771`,headline:e(U(`h_obituary`)),reporter:`Luis Ferreira`,due:e(U(`due_done`)),words:610},{id:`a-8764`,headline:e(U(`h_market`)),reporter:`河合 拓真`,due:e(U(`due_done`)),words:1130},{id:`a-8752`,headline:e(U(`h_sports`)),reporter:`Amara Osei`,due:e(U(`due_done`)),words:780}]}),[e])},G=({article:e})=>{let{t}=o(n);return V.jsxs(y,{gap:`2xs`,children:[V.jsx(E,{size:`sm`,children:e.headline}),V.jsxs(f,{gap:`xs`,align:`center`,children:[V.jsx(E,{size:`xs`,color:e.reporter?`secondary`:`tertiary`,children:e.reporter??t(U(`unassigned`))}),e.overdue?V.jsxs(I,{intent:`danger`,variant:`subtle`,size:`sm`,children:[V.jsx(ue,{name:`ClockIcon`,size:`sm`}),e.due]}):V.jsx(E,{size:`xs`,color:`text-tertiary`,children:e.due}),e.words?V.jsx(E,{size:`xs`,color:`text-tertiary`,children:t(U(`words`),{count:e.words})}):null]})]})},K=()=>{let{t:e}=o(n);return V.jsxs(M,{defaultExpandedValues:[`news`,`news-local`],"aria-label":e(U(`tree_label`)),children:[V.jsxs(M.Item,{value:`news`,label:e(U(`sec_news`)),children:[V.jsxs(M.Item,{value:`news-local`,label:e(U(`sec_local`)),children:[V.jsx(M.Item,{value:`news-local-city`,label:e(U(`sec_city`))}),V.jsx(M.Item,{value:`news-local-transit`,label:e(U(`sec_transit`))})]}),V.jsx(M.Item,{value:`news-politics`,label:e(U(`sec_politics`))})]}),V.jsx(M.Item,{value:`biz`,label:e(U(`sec_business`)),children:V.jsx(M.Item,{value:`biz-markets`,label:e(U(`sec_markets`))})}),V.jsx(M.Item,{value:`sports`,label:e(U(`sec_sports`))}),V.jsx(M.Item,{value:`obit`,label:e(U(`sec_obituaries`))})]})},q=()=>{let{t:e}=o(n),t=W(),r=[{id:`reporting`,title:e(U(`col_reporting`)),items:t.reporting},{id:`writing`,title:e(U(`col_writing`)),items:t.writing},{id:`desk`,title:e(U(`col_desk`)),items:t.desk},{id:`done`,title:e(U(`col_done`)),items:t.done}].map(e=>({id:e.id,title:e.title,items:e.items.map(e=>({id:e.id,content:V.jsx(G,{article:e})}))}));return V.jsx(tt,{columns:r})},J={render:()=>{let{t:e}=o(n),[t,r]=B.useState(!1);return V.jsxs(l,{children:[V.jsx(l.Header,{children:V.jsxs(m,{children:[V.jsx(m.Section,{children:V.jsxs(f,{gap:`sm`,align:`center`,wrap:`nowrap`,children:[V.jsx(g,{size:`sm`,visibleBelow:`md`,open:t,onOpenChange:r}),V.jsx(S,{tag:`h1`,size:`md`,children:e(U(`title`))})]})}),V.jsx(m.Section,{align:`end`,children:V.jsxs(f,{gap:`sm`,align:`center`,children:[V.jsx(E,{size:`sm`,color:`secondary`,children:e(U(`deadline`))}),V.jsx(x,{intent:`default`,variant:`solid`,size:`sm`,children:e(U(`file_copy`))})]})})]})}),V.jsxs(l.Body,{children:[V.jsx(l.Sidebar,{children:V.jsxs(b,{mobileOpen:t,onOverlayClick:()=>r(!1),children:[V.jsx(b.Header,{children:V.jsx(E,{size:`xs`,color:`text-tertiary`,children:e(U(`sections`))})}),V.jsx(b.Content,{children:V.jsx(K,{})})]})}),V.jsx(l.Main,{children:V.jsx(q,{})})]})]})}},Y={render:()=>{let{t:e}=o(n),[t,r]=B.useState([`d-ikeda`,`d-santos`]),i=[{key:`d-ikeda`,title:`池田 さやか`,description:e(U(`desk_city`))},{key:`d-santos`,title:`Rafael Santos`,description:e(U(`desk_politics`))},{key:`d-tanabe`,title:`田辺 一志`,description:e(U(`desk_markets`))},{key:`d-oyelaran`,title:`Bisi Oyelaran`,description:e(U(`desk_sports`))},{key:`d-mori`,title:`森 千夏`,description:e(U(`desk_night`)),disabled:!0}];return V.jsx(d,{p:`lg`,children:V.jsx(P,{open:!0,onOpenChange:()=>void 0,children:V.jsxs(P.Content,{children:[V.jsxs(P.Header,{children:[V.jsx(P.Title,{children:e(U(`assign_title`))}),V.jsx(P.Description,{children:e(U(`assign_desc`))})]}),V.jsx(A,{dataSource:i,targetKeys:t,onChange:r}),V.jsxs(P.Footer,{children:[V.jsx(x,{variant:`ghost`,children:e(U(`cancel`))}),V.jsx(x,{variant:`solid`,children:e(U(`assign_save`))})]})]})})})}},X={render:()=>{let{t:e}=o(n),[t,r]=B.useState([{id:`a-8829`,label:e(U(`h_election`)),slot:e(U(`slot_lead`))},{id:`a-8798`,label:e(U(`h_transit`)),slot:e(U(`slot_second`))},{id:`a-8812`,label:e(U(`h_longform`)),slot:e(U(`slot_feature`))},{id:`a-8764`,label:e(U(`h_market`)),slot:e(U(`slot_below`))}]);return V.jsx(d,{p:`lg`,children:V.jsx(ie,{open:!0,onOpenChange:()=>void 0,children:V.jsxs(ne,{children:[V.jsxs(ae,{children:[V.jsx(te,{children:e(U(`front_title`))}),V.jsx(_,{children:e(U(`front_desc`))})]}),V.jsx(oe,{children:V.jsx(z,{onSortEnd:(e,t)=>r(n=>{let r=[...n],[i]=r.splice(e,1);return r.splice(t,0,i),r}),children:t.map((e,t)=>V.jsxs(z.Item,{index:t,children:[V.jsx(z.DragHandle,{}),V.jsxs(y,{gap:`2xs`,children:[V.jsx(E,{size:`sm`,children:e.label}),V.jsx(E,{size:`xs`,color:`text-tertiary`,children:e.slot})]})]},e.id))})}),V.jsxs(re,{children:[V.jsx(x,{variant:`ghost`,children:e(U(`cancel`))}),V.jsx(x,{variant:`solid`,children:e(U(`front_lock`))})]})]})})})}},Z={render:()=>{let{t:e}=o(n),t=[`宮下 玲奈`,`Amara Osei`,`池田 さやか`,`河合 拓真`,`Rafael Santos`],r=[e(U(`log_edit`)),e(U(`log_move`)),e(U(`log_assign`)),e(U(`log_kill`))],i=[3,11,2,27,5,8,1,19],a=0,s=Array.from({length:420},(n,o)=>(a+=i[o%i.length],{id:`r-${9412-o}`,actor:t[o*3%t.length],action:r[o*5%r.length],ago:e(U(`minutes_ago`),{count:a})}));return V.jsx(d,{p:`lg`,children:V.jsxs(y,{gap:`sm`,children:[V.jsx(S,{tag:`h2`,size:`sm`,children:e(U(`log_title`))}),V.jsx(O,{items:s,height:320,itemHeight:44,"aria-label":e(U(`log_title`)),renderItem:e=>V.jsxs(f,{justify:`between`,align:`center`,wrap:`nowrap`,children:[V.jsxs(f,{gap:`sm`,align:`center`,wrap:`nowrap`,style:{minWidth:0},children:[V.jsx(E,{size:`sm`,truncate:!0,children:e.actor}),V.jsx(E,{size:`sm`,color:`secondary`,truncate:!0,children:e.action}),V.jsx(w,{intent:`neutral`,variant:`subtle`,size:`sm`,children:e.id})]}),V.jsx(E,{size:`xs`,color:`text-tertiary`,nowrap:!0,children:e.ago})]})})]})})}},Q=[`Default`,`AssignDesk`,`FrontPageOrder`,`RevisionLog`],J.parameters={...J.parameters,docs:{...J.parameters?.docs,source:{originalSource:`{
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
    const [targetKeys, setTargetKeys] = useState<string[]>([
      "d-ikeda",
      "d-santos",
    ]);
    const dataSource = [
      { key: "d-ikeda", title: "池田 さやか", description: t(ns("desk_city")) },
      {
        key: "d-santos",
        title: "Rafael Santos",
        description: t(ns("desk_politics")),
      },
      {
        key: "d-tanabe",
        title: "田辺 一志",
        description: t(ns("desk_markets")),
      },
      {
        key: "d-oyelaran",
        title: "Bisi Oyelaran",
        description: t(ns("desk_sports")),
      },
      {
        key: "d-mori",
        title: "森 千夏",
        description: t(ns("desk_night")),
        disabled: true,
      },
    ];

    return (
      <Box p="lg">
        <Dialog open onOpenChange={() => undefined}>
          <Dialog.Content>
            <Dialog.Header>
              <Dialog.Title>{t(ns("assign_title"))}</Dialog.Title>
              <Dialog.Description>{t(ns("assign_desc"))}</Dialog.Description>
            </Dialog.Header>
            <Transfer
              dataSource={dataSource}
              targetKeys={targetKeys}
              onChange={setTargetKeys}
            />
            <Dialog.Footer>
              <Button variant="ghost">{t(ns("cancel"))}</Button>
              <Button variant="solid">{t(ns("assign_save"))}</Button>
            </Dialog.Footer>
          </Dialog.Content>
        </Dialog>
      </Box>
    );
  },
}`,...Y.parameters?.docs?.source},description:{story:"校閲の割り当て。`Transfer` は「候補から選ぶ」形が本来の用途なので、\nボードから離してダイアログに置く（画面の主役を割らない）。",...Y.parameters?.docs?.description}}},X.parameters={...X.parameters,docs:{...X.parameters?.docs,source:{originalSource:`{
  render: () => {
    const { t } = useTranslation(ALL_NAMESPACES);
    const [order, setOrder] = useState([
      { id: "a-8829", label: t(ns("h_election")), slot: t(ns("slot_lead")) },
      { id: "a-8798", label: t(ns("h_transit")), slot: t(ns("slot_second")) },
      { id: "a-8812", label: t(ns("h_longform")), slot: t(ns("slot_feature")) },
      { id: "a-8764", label: t(ns("h_market")), slot: t(ns("slot_below")) },
    ]);

    return (
      <Box p="lg">
        <Drawer open onOpenChange={() => undefined}>
          <DrawerContent>
            <DrawerHeader>
              <DrawerTitle>{t(ns("front_title"))}</DrawerTitle>
              <DrawerDescription>{t(ns("front_desc"))}</DrawerDescription>
            </DrawerHeader>
            <DrawerBody>
              <SortableList
                onSortEnd={(from, to) =>
                  setOrder((prev) => {
                    const next = [...prev];
                    const [moved] = next.splice(from, 1);
                    next.splice(to, 0, moved);
                    return next;
                  })
                }
              >
                {order.map((item, index) => (
                  <SortableList.Item key={item.id} index={index}>
                    {/* ハンドルは項目の先頭に置く（SortableList 自身のストーリーと同じ）。
                        末尾に置くと掴む場所が行ごとに右端へ散り、テキストが右へ寄って見える。 */}
                    <SortableList.DragHandle />
                    <Stack gap="2xs">
                      <Text size="sm">{item.label}</Text>
                      <Text size="xs" color="text-tertiary">
                        {item.slot}
                      </Text>
                    </Stack>
                  </SortableList.Item>
                ))}
              </SortableList>
            </DrawerBody>
            <DrawerFooter>
              <Button variant="ghost">{t(ns("cancel"))}</Button>
              <Button variant="solid">{t(ns("front_lock"))}</Button>
            </DrawerFooter>
          </DrawerContent>
        </Drawer>
      </Box>
    );
  },
}`,...X.parameters?.docs?.source},description:{story:"1 面の組み。順序そのものが情報なので `SortableList` を使う。\n**Drawer に置くのは、ボードと同時に主役を張らせないため。**",...X.parameters?.docs?.description}}},Z.parameters={...Z.parameters,docs:{...Z.parameters?.docs,source:{originalSource:`{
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
          <Title tag="h2" size="sm">
            {t(ns("log_title"))}
          </Title>
          <VirtualList
            items={entries}
            height={320}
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
        </Stack>
      </Box>
    );
  },
}`,...Z.parameters?.docs?.source},description:{story:"版の履歴。件数が多いので `VirtualList`。**等間隔の時刻にしない**\n（DESIGN.md「数値・日付を内部整合させ、規則性を消す」）。",...Z.parameters?.docs?.description}}}})))()}$();export{Y as AssignDesk,J as Default,X as FrontPageOrder,Z as RevisionLog,Q as __namedExportsOrder,H as default};