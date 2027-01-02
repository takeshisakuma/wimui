"use client";
import{a,n as t,r}from"./rolldown-runtime-Dxh6kD9_.js";import{An as u,Bn as i,Ir as e,Un as o,Vn as s,zn as c}from"./iframe-D8bTw1uu.js";import{t as l}from"./classnames-CNnCuON2.js";import{n,t as d}from"./Icon-DxgMlC1v.js";import{n as f,t as p}from"./Badge-G7Cd6rks.js";import{n as m,t as h}from"./Progress-dk_ytwaV.js";import{n as g,t as _}from"./Avatar-NYrouexf.js";import{n as v,t as y}from"./AvatarGroup-CnEswq0F.js";import{n as b,t as x}from"./Sparkline-B1zZ-4XG.js";var S,C,w,T,E,D,O,k,A,j;function M(){return(M=t((()=>{S=`_container_1o8b8_7`,C=`_root_1o8b8_19`,w=`_item_1o8b8_61`,T=`_itemHeader_1o8b8_75`,E=`_itemContent_1o8b8_87`,D=`_itemIcon_1o8b8_92`,O=`_itemText_1o8b8_95`,k=`_itemTitle_1o8b8_99`,A=`_itemDescription_1o8b8_104`,j={container:S,root:C,"span-1":`_span-1_1o8b8_42`,"span-2":`_span-2_1o8b8_45`,"span-3":`_span-3_1o8b8_48`,"span-4":`_span-4_1o8b8_51`,"row-1":`_row-1_1o8b8_54`,"row-2":`_row-2_1o8b8_57`,item:w,itemHeader:T,itemContent:E,itemIcon:D,itemText:O,itemTitle:k,itemDescription:A}})))()}var N,P,F,I,L,R;function z(){return(z=t((()=>{N=a(e(),1),P=a(l(),1),M(),F=u(),I=N.createContext(3),L=({className:a,children:t,columns:r=3,rowHeight:u,style:i,...e})=>F.jsx(`div`,{className:j.container,children:F.jsx(`div`,{className:(0,P.default)(`wim-bento-grid`,j.root,a),style:{...i,"--wim-bento-columns":r,...u?{"--wim-bento-row-height":u}:null},...e,children:F.jsx(I.Provider,{value:r,children:t})})}),L.displayName=`BentoGrid`,R=({className:a,title:t,description:r,header:u,icon:i,span:e=1,rowSpan:o=1,...s})=>{let c=N.useContext(I),l=Math.min(e,c);return F.jsxs(`div`,{className:(0,P.default)(j.item,j[`span-${l}`],j[`row-${o}`],a),...s,children:[u&&F.jsx(`div`,{className:j.itemHeader,children:u}),F.jsxs(`div`,{className:j.itemContent,children:[i&&F.jsx(`div`,{className:j.itemIcon,children:i}),F.jsxs(`div`,{className:j.itemText,children:[t&&F.jsx(`div`,{className:j.itemTitle,children:t}),r&&F.jsx(`div`,{className:j.itemDescription,children:r})]})]})]})},R.displayName=`BentoGridItem`})))()}var B=r({Default:()=>W,__namedExportsOrder:()=>G,default:()=>H}),V,H,U,W,G;function K(){return(K=t((()=>{e(),s(),i(),z(),n(),g(),v(),f(),m(),b(),V=u(),H={title:`Components/Layout/BentoGrid`,component:L,tags:[]},U={display:`flex`,height:`100%`,minHeight:`6rem`,padding:`var(--wim-spacing-sm)`},W={render:function(a){let{t}=o(c),r=[{title:t(`story.bento_ai_title`,`Draft assist`),description:t(`story.bento_ai_desc`,`Classify, extract, summarize, and translate the same draft.`),header:V.jsxs(`div`,{style:{...U,flexWrap:`wrap`,alignContent:`center`,gap:`var(--wim-spacing-xs)`},children:[V.jsx(p,{intent:`neutral`,variant:`subtle`,children:t(`story.bento_ai_cap_summarize`)}),V.jsx(p,{intent:`neutral`,variant:`subtle`,children:t(`story.bento_ai_cap_classify`)}),V.jsx(p,{intent:`neutral`,variant:`subtle`,children:t(`story.bento_ai_cap_extract`)}),V.jsx(p,{intent:`neutral`,variant:`subtle`,children:t(`story.bento_ai_cap_translate`)})]}),span:2,icon:V.jsx(d,{name:`CircleIcon`})},{title:t(`story.bento_collab_title`,`Live co-editing`),description:t(`story.bento_collab_desc`,`Five teammates are editing the same brief right now.`),header:V.jsxs(`div`,{style:{...U,alignItems:`center`,gap:`var(--wim-spacing-sm)`},children:[V.jsxs(y,{max:4,size:`sm`,children:[V.jsx(_,{initials:`AM`}),V.jsx(_,{initials:`RK`}),V.jsx(_,{initials:`SÖ`}),V.jsx(_,{initials:`JW`}),V.jsx(_,{initials:`LP`})]}),V.jsx(`span`,{style:{fontSize:`var(--wim-font-size-sm)`,color:`var(--wim-color-text-secondary)`},children:t(`story.bento_collab_editing`)})]}),span:1,icon:V.jsx(d,{name:`SquareIcon`})},{title:t(`story.bento_analytics_title`,`Signup trends`),description:t(`story.bento_analytics_desc`,`See which campaigns drove the most signups this week.`),header:V.jsxs(`div`,{style:{...U,flexDirection:`column`,justifyContent:`flex-end`,gap:`var(--wim-spacing-2xs)`},children:[V.jsx(`span`,{style:{fontSize:`var(--wim-font-size-xs)`,color:`var(--wim-color-text-secondary)`},children:t(`story.bento_analytics_metric`)}),V.jsx(x,{data:[82,140,118,173,156,201,264],type:`area`,width:`100%`,height:44,ariaLabel:t(`story.bento_analytics_chart`)})]}),span:1,icon:V.jsx(d,{name:`ChevronDownIcon`})},{title:t(`story.bento_cloud_title`,`Hosting usage`),description:t(`story.bento_cloud_desc`,`Apps share 2 TB storage and 8 Gbps bandwidth this month.`),header:V.jsxs(`div`,{style:{...U,flexDirection:`column`,justifyContent:`center`,gap:`var(--wim-spacing-sm)`},children:[V.jsx(h,{value:68,label:t(`story.bento_cloud_storage`),showValue:!0,size:`sm`}),V.jsx(h,{value:41,label:t(`story.bento_cloud_bandwidth`),showValue:!0,size:`sm`})]}),span:2,icon:V.jsx(d,{name:`ExternalLinkIcon`})}];return V.jsx(L,{...a,children:r.map((a,t)=>V.jsx(R,{title:a.title,description:a.description,header:a.header,span:a.span,icon:a.icon},t))})}},G=[`Default`],W.parameters={...W.parameters,docs:{...W.parameters?.docs,source:{originalSource:`{
  render: function Render(args) {
    const { t } = useTranslation(ALL_NAMESPACES);
    const items = [
      {
        // AI: 対応できる操作を Badge チップで示す（ブランド名は使わない）
        title: t("story.bento_ai_title", "Draft assist"),
        description: t(
          "story.bento_ai_desc",
          "Classify, extract, summarize, and translate the same draft.",
        ),
        header: (
          <div style={{ ...fillHeader, flexWrap: "wrap", alignContent: "center", gap: "var(--wim-spacing-xs)" }}>
            <Badge intent="neutral" variant="subtle">{t("story.bento_ai_cap_summarize")}</Badge>
            <Badge intent="neutral" variant="subtle">{t("story.bento_ai_cap_classify")}</Badge>
            <Badge intent="neutral" variant="subtle">{t("story.bento_ai_cap_extract")}</Badge>
            <Badge intent="neutral" variant="subtle">{t("story.bento_ai_cap_translate")}</Badge>
          </div>
        ),
        span: 2 as const,
        icon: <Icon name="CircleIcon" />,
      },
      {
        // Collaboration: 実在感のある多様な頭文字の AvatarGroup + 編集中の人数
        title: t("story.bento_collab_title", "Live co-editing"),
        description: t(
          "story.bento_collab_desc",
          "Five teammates are editing the same brief right now.",
        ),
        header: (
          <div style={{ ...fillHeader, alignItems: "center", gap: "var(--wim-spacing-sm)" }}>
            <AvatarGroup max={4} size="sm">
              <Avatar initials="AM" />
              <Avatar initials="RK" />
              <Avatar initials="SÖ" />
              <Avatar initials="JW" />
              <Avatar initials="LP" />
            </AvatarGroup>
            <span style={{ fontSize: "var(--wim-font-size-sm)", color: "var(--wim-color-text-secondary)" }}>
              {t("story.bento_collab_editing")}
            </span>
          </div>
        ),
        span: 1 as const,
        icon: <Icon name="SquareIcon" />,
      },
      {
        // Analytics: 現実的にギザついた推移の Sparkline
        title: t("story.bento_analytics_title", "Signup trends"),
        description: t(
          "story.bento_analytics_desc",
          "See which campaigns drove the most signups this week.",
        ),
        header: (
          <div style={{ ...fillHeader, flexDirection: "column", justifyContent: "flex-end", gap: "var(--wim-spacing-2xs)" }}>
            <span style={{ fontSize: "var(--wim-font-size-xs)", color: "var(--wim-color-text-secondary)" }}>
              {t("story.bento_analytics_metric")}
            </span>
            <Sparkline
              data={[82, 140, 118, 173, 156, 201, 264]}
              type="area"
              width="100%"
              height={44}
              // 上の文字（指標の名前）を繰り返さず、線が何を描いているかを言う。同じ名前が並ぶと 2 回読まれる（T447）
              ariaLabel={t("story.bento_analytics_chart")}
            />
          </div>
        ),
        span: 1 as const,
        icon: <Icon name="ChevronDownIcon" />,
      },
      {
        // Cloud: リソース使用率を Progress で（実測的な半端な %）
        title: t("story.bento_cloud_title", "Hosting usage"),
        description: t(
          "story.bento_cloud_desc",
          "Apps share 2 TB storage and 8 Gbps bandwidth this month.",
        ),
        header: (
          <div style={{ ...fillHeader, flexDirection: "column", justifyContent: "center", gap: "var(--wim-spacing-sm)" }}>
            <Progress value={68} label={t("story.bento_cloud_storage")} showValue size="sm" />
            <Progress value={41} label={t("story.bento_cloud_bandwidth")} showValue size="sm" />
          </div>
        ),
        span: 2 as const,
        icon: <Icon name="ExternalLinkIcon" />,
      },
    ];
    return (
      <BentoGrid {...args}>
        {items.map((item, i) => (
          <BentoGridItem
            key={i}
            title={item.title}
            description={item.description}
            header={item.header}
            span={item.span}
            icon={item.icon}
          />
        ))}
      </BentoGrid>
    );
  },
}`,...W.parameters?.docs?.source}}}})))()}export{W as n,K as r,B as t};