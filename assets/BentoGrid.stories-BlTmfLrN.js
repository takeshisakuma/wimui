"use client";
import{n as e,r as t}from"./rolldown-runtime-Dxh6kD9_.js";import{Ln as n,On as r,Pr as i,Rn as a,Vn as o,zn as s}from"./iframe-BH5xGdKt.js";import{n as c,r as l,t as u}from"./BentoGrid-Tu-WlGBb.js";import{n as d,t as f}from"./Icon-wGs-ZwRN.js";import{n as p,t as m}from"./Badge-wCDquCv_.js";import{n as h,t as g}from"./Progress-DOwC3LTq.js";import{n as _,t as v}from"./Avatar-D9hJXwVo.js";import{n as y,t as b}from"./AvatarGroup-BtHFRrGY.js";import{n as x,t as S}from"./Sparkline-CPnwQyqx.js";var C=t({Default:()=>D,__namedExportsOrder:()=>O,default:()=>T}),w,T,E,D,O;function k(){return(k=e((()=>{i(),s(),a(),l(),d(),_(),y(),p(),h(),x(),w=r(),T={title:`Components/Layout/BentoGrid`,component:u,tags:[]},E={display:`flex`,height:`100%`,minHeight:`6rem`,padding:`var(--wim-spacing-sm)`},D={render:function(e){let{t}=o(n),r=[{title:t(`story.bento_ai_title`,`Draft assist`),description:t(`story.bento_ai_desc`,`Classify, extract, summarize, and translate the same draft.`),header:w.jsxs(`div`,{style:{...E,flexWrap:`wrap`,alignContent:`center`,gap:`var(--wim-spacing-xs)`},children:[w.jsx(m,{intent:`neutral`,variant:`subtle`,children:t(`story.bento_ai_cap_summarize`)}),w.jsx(m,{intent:`neutral`,variant:`subtle`,children:t(`story.bento_ai_cap_classify`)}),w.jsx(m,{intent:`neutral`,variant:`subtle`,children:t(`story.bento_ai_cap_extract`)}),w.jsx(m,{intent:`neutral`,variant:`subtle`,children:t(`story.bento_ai_cap_translate`)})]}),span:2,icon:w.jsx(f,{name:`CircleIcon`})},{title:t(`story.bento_collab_title`,`Live co-editing`),description:t(`story.bento_collab_desc`,`Five teammates are editing the same brief right now.`),header:w.jsxs(`div`,{style:{...E,alignItems:`center`,gap:`var(--wim-spacing-sm)`},children:[w.jsxs(b,{max:4,size:`sm`,children:[w.jsx(v,{initials:`AM`}),w.jsx(v,{initials:`RK`}),w.jsx(v,{initials:`SÖ`}),w.jsx(v,{initials:`JW`}),w.jsx(v,{initials:`LP`})]}),w.jsx(`span`,{style:{fontSize:`var(--wim-font-size-sm)`,color:`var(--wim-color-text-secondary)`},children:t(`story.bento_collab_editing`)})]}),span:1,icon:w.jsx(f,{name:`SquareIcon`})},{title:t(`story.bento_analytics_title`,`Signup trends`),description:t(`story.bento_analytics_desc`,`See which campaigns drove the most signups this week.`),header:w.jsxs(`div`,{style:{...E,flexDirection:`column`,justifyContent:`flex-end`,gap:`var(--wim-spacing-2xs)`},children:[w.jsx(`span`,{style:{fontSize:`var(--wim-font-size-xs)`,color:`var(--wim-color-text-secondary)`},children:t(`story.bento_analytics_metric`)}),w.jsx(S,{data:[82,140,118,173,156,201,264],type:`area`,width:`100%`,height:44,ariaLabel:t(`story.bento_analytics_chart`)})]}),span:1,icon:w.jsx(f,{name:`ChevronDownIcon`})},{title:t(`story.bento_cloud_title`,`Hosting usage`),description:t(`story.bento_cloud_desc`,`Apps share 2 TB storage and 8 Gbps bandwidth this month.`),header:w.jsxs(`div`,{style:{...E,flexDirection:`column`,justifyContent:`center`,gap:`var(--wim-spacing-sm)`},children:[w.jsx(g,{value:68,label:t(`story.bento_cloud_storage`),showValue:!0,size:`sm`}),w.jsx(g,{value:41,label:t(`story.bento_cloud_bandwidth`),showValue:!0,size:`sm`})]}),span:2,icon:w.jsx(f,{name:`ExternalLinkIcon`})}];return w.jsx(u,{...e,children:r.map((e,t)=>w.jsx(c,{title:e.title,description:e.description,header:e.header,span:e.span,icon:e.icon},t))})}},O=[`Default`],D.parameters={...D.parameters,docs:{...D.parameters?.docs,source:{originalSource:`{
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
}`,...D.parameters?.docs?.source}}}})))()}export{D as n,k as r,C as t};