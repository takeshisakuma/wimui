"use client";
import{n as e,r}from"./rolldown-runtime-Dxh6kD9_.js";import{An as s,Bn as c,Un as w,Vn as C,zn as o}from"./iframe-D8bTw1uu.js";import{n,t}from"./Stack-DvKwdXtM.js";import{n as l,t as u}from"./VisuallyHidden-4rw00l4j.js";import{n as d,t as f}from"./Button-DQ0ARmtm.js";import{n as p,t as m}from"./IconButton-Bq_W5p-k.js";import{n as h,t as g}from"./OverflowList-m9o9ZcAg.js";import{n as _,t as v}from"./Text-DakNlzSq.js";import{n as y,t as b}from"./Tag-C0AptWTK.js";import{n as x,t as S}from"./Link-BjVuojZT.js";import{a,i,r as T,t as E}from"./Popover-CSCwsNEz.js";import{n as D,t as O}from"./Span-B_yJhw7E.js";var k=r({CollapseFromStart:()=>L,ContainerWidths:()=>F,Default:()=>P,__namedExportsOrder:()=>R,default:()=>j}),A,j,M,N,P,F,I,L,R;function z(){return(z=e((()=>{C(),h(),y(),d(),p(),l(),x(),n(),_(),D(),a(),c(),A=s(),j={title:`Components/Layout/OverflowList`,component:g,parameters:{layout:`centered`},argTypes:{asChild:{control:`boolean`},collapseFrom:{control:`radio`,options:[`end`,`start`]},minVisibleItems:{control:`number`},alwaysRenderOverflow:{control:`boolean`},gap:{control:`select`,options:[`2xs`,`xs`,`sm`,`md`,`lg`]}}},M=[`wifi`,`breakfast`,`parking`,`late_checkout`,`pets`,`shuttle`,`kitchen`,`laundry`],N=e=>{let{t:r}=w(o),s=M.map(e=>r(`story.overflowlist_amenity_${e}`));return A.jsx(g,{"aria-label":r(`story.overflowlist_amenities`),role:`group`,...e,items:s,renderItem:e=>A.jsx(b,{intent:`neutral`,variant:`subtle`,size:`sm`,children:e}),renderOverflow:e=>A.jsxs(E,{placement:`bottom-start`,children:[A.jsx(i,{asChild:!0,children:A.jsxs(f,{size:`sm`,variant:`ghost`,children:[`+`,e.length,A.jsxs(u,{children:[` `,r(`story.overflowlist_more_amenities`)]})]})}),A.jsx(T,{children:A.jsx(t,{gap:`xs`,align:`start`,children:e.map(e=>A.jsx(b,{intent:`neutral`,variant:`subtle`,size:`sm`,children:e},e))})})]})})},P={render:e=>A.jsx(`div`,{style:{width:`var(--wim-width-md)`},children:A.jsx(N,{...e})})},F={render:function(){let{t:e}=w(o);return A.jsx(t,{gap:`xl`,children:[{token:`var(--wim-width-xl)`,label:`640px`},{token:`var(--wim-width-md)`,label:`320px`},{token:`var(--wim-width-sm)`,label:`180px`}].map(({token:r,label:s})=>A.jsxs(t,{gap:`xs`,children:[A.jsx(v,{size:`sm`,color:`text-secondary`,children:e(`story.overflowlist_container_width`,{width:s})}),A.jsx(`div`,{style:{width:`min(${r}, 100vw - 2rem)`},"data-testid":`overflow-list-${s}`,children:A.jsx(N,{})})]},s))})}},I=[`shared`,`household`,`year`,`tax`,`receipts`],L={render:function(){let{t:e}=w(o),r=I.map(r=>e(`story.overflowlist_folder_${r}`)),s=r.length-1;return A.jsx(`nav`,{"aria-label":e(`story.overflowlist_path`),style:{width:`var(--wim-width-md)`},children:A.jsx(g,{collapseFrom:`start`,minVisibleItems:1,gap:`xs`,items:r,renderItem:(e,r)=>A.jsxs(O,{size:`sm`,color:r===s?`text-primary`:`text-secondary`,children:[r>0&&A.jsx(`span`,{"aria-hidden":`true`,children:`/ `}),r===s?A.jsx(`span`,{"aria-current":`page`,children:e}):A.jsx(S,{href:`#`,size:`sm`,priority:`secondary`,children:e})]}),renderOverflow:r=>A.jsxs(E,{placement:`bottom-start`,children:[A.jsx(i,{asChild:!0,children:A.jsx(m,{iconName:`MoreHorizontalIcon`,size:`sm`,variant:`ghost`,"aria-label":e(`story.overflowlist_hidden_folders`,{count:r.length})})}),A.jsx(T,{children:A.jsx(t,{gap:`xs`,children:r.map(e=>A.jsx(S,{href:`#`,size:`sm`,priority:`secondary`,children:e},e))})})]})})})}},R=[`Default`,`ContainerWidths`,`CollapseFromStart`],P.parameters={...P.parameters,docs:{...P.parameters?.docs,source:{originalSource:`{
  render: (args) => (
    <div style={{ width: "var(--wim-width-md)" }}>
      <AmenityList {...(args as Partial<React.ComponentProps<typeof OverflowList<string>>>)} />
    </div>
  ),
}`,...P.parameters?.docs?.source},description:{story:`宿の一覧の 1 行。幅は器（320px）が決め、入らない設備は「+N」から開いて読む`,...P.parameters?.docs?.description}}},F.parameters={...F.parameters,docs:{...F.parameters?.docs,source:{originalSource:`{
  render: function Render() {
    const { t } = useTranslation(ALL_NAMESPACES);
    return (
      <Stack gap="xl">
        {[
          { token: "var(--wim-width-xl)", label: "640px" },
          { token: "var(--wim-width-md)", label: "320px" },
          { token: "var(--wim-width-sm)", label: "180px" },
        ].map(({ token, label }) => (
          <Stack key={label} gap="xs">
            <Text size="sm" color="text-secondary">
              {t("story.overflowlist_container_width", { width: label })}
            </Text>
            {/* 狭い画面では、器のほうを画面に収める（640px の器が 390px の画面からはみ出した）。
                100% ではなく画面幅で抑える ── 親の Stack は中身で幅が決まるので、100% が循環し、
                部品の望む幅（全項目の幅）で親が広がって、ブロック全体が左へずれた */}
            <div style={{ width: \`min(\${token}, 100vw - 2rem)\` }} data-testid={\`overflow-list-\${label}\`}>
              <AmenityList />
            </div>
          </Stack>
        ))}
      </Stack>
    );
  },
}`,...F.parameters?.docs?.source},description:{story:`同じ設備の並びを、3 つの幅の器に置く。畳んだ数と「+N」の数は、幅ごとに一致する`,...F.parameters?.docs?.description}}},L.parameters={...L.parameters,docs:{...L.parameters?.docs,source:{originalSource:`{
  render: function Render() {
    const { t } = useTranslation(ALL_NAMESPACES);
    const folders = FOLDER_KEYS.map((key) => t(\`story.overflowlist_folder_\${key}\`));
    const last = folders.length - 1;
    return (
      <nav aria-label={t("story.overflowlist_path")} style={{ width: "var(--wim-width-md)" }}>
        <OverflowList
          collapseFrom="start"
          minVisibleItems={1}
          gap="xs"
          items={folders}
          renderItem={(folder, index) => (
            <Span size="sm" color={index === last ? "text-primary" : "text-secondary"}>
              {index > 0 && <span aria-hidden="true">/ </span>}
              {index === last ? (
                <span aria-current="page">{folder}</span>
              ) : (
                <Link href="#" size="sm" priority="secondary">
                  {folder}
                </Link>
              )}
            </Span>
          )}
          renderOverflow={(hidden) => (
            <Popover placement="bottom-start">
              <PopoverTrigger asChild>
                <IconButton
                  iconName="MoreHorizontalIcon"
                  size="sm"
                  variant="ghost"
                  aria-label={t("story.overflowlist_hidden_folders", { count: hidden.length })}
                />
              </PopoverTrigger>
              <PopoverContent>
                <Stack gap="xs">
                  {hidden.map((folder) => (
                    <Link key={folder} href="#" size="sm" priority="secondary">
                      {folder}
                    </Link>
                  ))}
                </Stack>
              </PopoverContent>
            </Popover>
          )}
        />
      </nav>
    );
  },
}`,...L.parameters?.docs?.source},description:{story:`先頭から畳む。今いるフォルダ（最後）を残し、上の階層を「…」にまとめる`,...L.parameters?.docs?.description}}}})))()}export{z as a,k as i,F as n,P as r,L as t};