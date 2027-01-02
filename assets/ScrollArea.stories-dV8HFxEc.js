"use client";
import{a,n as t,r}from"./rolldown-runtime-Dxh6kD9_.js";import{An as u,Bn as i,Ir as e,Un as o,Vn as s,zn as c}from"./iframe-D8bTw1uu.js";import{t as l}from"./classnames-CNnCuON2.js";import{n,t as d}from"./useWimTranslation-KoqX3-0w.js";import{n as f,t as p}from"./layout-Dkpqy_uH.js";var m,h;function g(){return(g=t((()=>{m=`_root_nspzl_2`,h={root:m}})))()}var _,v,y;function b(){return(b=t((()=>{e(),_=a(l(),1),d(),p(),g(),v=u(),y=({text:a,children:t,scrollAxis:r=`y`,maxHeight:u=`10rem`,style:i,className:e,...o})=>{let{t:s}=n(f),c={maxHeight:u,overflowX:r===`x`||r===`both`?`auto`:`hidden`,overflowY:r===`y`||r===`both`?`auto`:`hidden`,...i};return v.jsx(`div`,{className:(0,_.default)(`wim-scroll-area`,h.root,e),style:c,tabIndex:0,role:`group`,"aria-label":o[`aria-labelledby`]?void 0:s(`scroll_area.label`),...o,children:t||a})}})))()}var x=r({Both:()=>D,Default:()=>w,HorizontalScroll:()=>T,WithChildren:()=>E,__namedExportsOrder:()=>O,default:()=>C}),S,C,w,T,E,D,O;function k(){return(k=t((()=>{e(),s(),i(),b(),S=u(),C={title:`Components/Utilities/ScrollArea`,component:y,parameters:{layout:`centered`},argTypes:{scrollAxis:{control:`select`,options:[`x`,`y`,`both`]},maxHeight:{control:`text`}}},w={args:{scrollAxis:`y`,maxHeight:`10rem`},render:function(a){let{t}=o(c);return S.jsx(y,{...a,children:S.jsxs(`div`,{style:{padding:`var(--wim-spacing-md)`},children:[S.jsx(`p`,{children:t(`story.scrollarea_custom_desc`)}),S.jsx(`ul`,{children:[...Array(10)].map((a,r)=>S.jsx(`li`,{children:t(`story.scrollarea_row`,{count:r+1})},r))}),S.jsx(`p`,{children:t(`story.scrollarea_scrolling_works`)})]})})}},T={render:function(a){let{t}=o(c);return S.jsx(y,{...a,scrollAxis:`x`,style:{width:`100%`,maxWidth:`80vw`},children:S.jsxs(`div`,{style:{width:`150rem`,background:`var(--wim-color-primary)`,padding:`var(--wim-spacing-md)`,color:`var(--wim-color-text-on-primary)`},children:[t(`story.scrollarea_wide_content`),` `,t(`story.scrollarea_wide_content_2`),` `,t(`story.scrollarea_wide_content`),` `,t(`story.scrollarea_wide_content_2`),` `,t(`story.scrollarea_wide_content`),` `,t(`story.scrollarea_wide_content_2`)]})})}},E={args:{scrollAxis:`y`,maxHeight:`12rem`},render:function(a){let{t}=o(c);return S.jsx(y,{...a,children:S.jsxs(`div`,{style:{padding:`var(--wim-spacing-md)`},children:[S.jsx(`h4`,{style:{margin:`0 0 1rem 0`},children:t(`story.scrollarea_custom_title`)}),S.jsx(`p`,{children:t(`story.scrollarea_custom_desc`)}),S.jsxs(`ul`,{children:[S.jsx(`li`,{children:t(`story.scrollarea_row`,{count:1})}),S.jsx(`li`,{children:t(`story.scrollarea_row`,{count:2})}),S.jsx(`li`,{children:t(`story.scrollarea_row`,{count:3})}),S.jsx(`li`,{children:t(`story.scrollarea_row`,{count:4})}),S.jsx(`li`,{children:t(`story.scrollarea_row`,{count:5})})]}),S.jsx(`p`,{children:t(`story.scrollarea_scrolling_works`)})]})})}},D={args:{scrollAxis:`both`,maxHeight:`20rem`,style:{width:`100%`,maxWidth:`80vw`}},render:function(a){let{t}=o(c);return S.jsx(y,{...a,children:S.jsxs(`div`,{style:{width:`150rem`,height:`40rem`,background:`var(--wim-color-glass-bg)`,padding:`var(--wim-spacing-md)`},children:[S.jsx(`h4`,{style:{color:`var(--wim-color-text-primary)`},children:t(`story.scrollarea_both_title`)}),S.jsx(`p`,{style:{color:`var(--wim-color-text-secondary)`},children:t(`story.scrollarea_both_desc`)}),S.jsx(`div`,{style:{marginTop:`var(--wim-spacing-lg)`,display:`grid`,gridTemplateColumns:`repeat(15, 8rem)`,gap:`var(--wim-spacing-md)`},children:[...Array(30)].map((a,r)=>S.jsx(`div`,{style:{background:`var(--wim-color-surface)`,padding:`var(--wim-spacing-md)`,borderRadius:`var(--wim-radius-md)`},children:t(`story.scrollarea_seat`,{count:r+1})},r))})]})})}},O=[`Default`,`HorizontalScroll`,`WithChildren`,`Both`],w.parameters={...w.parameters,docs:{...w.parameters?.docs,source:{originalSource:`{
  args: {
    scrollAxis: "y",
    maxHeight: "10rem",
  },
  render: function Render(args) {
    const { t } = useTranslation(ALL_NAMESPACES);
    return (
      <ScrollArea {...args}>
        <div style={{ padding: "var(--wim-spacing-md)" }}>
          <p>{t("story.scrollarea_custom_desc")}</p>
          <ul>
            {[...Array(10)].map((_, i) => (
              <li key={i}>{t("story.scrollarea_row", { count: i + 1 })}</li>
            ))}
          </ul>
          <p>{t("story.scrollarea_scrolling_works")}</p>
        </div>
      </ScrollArea>
    );
  },
}`,...w.parameters?.docs?.source}}},T.parameters={...T.parameters,docs:{...T.parameters?.docs,source:{originalSource:`{
  render: function Render(args) {
    const { t } = useTranslation(ALL_NAMESPACES);
    return (
      <ScrollArea
        {...args}
        scrollAxis="x"
        style={{ width: "100%", maxWidth: "80vw" }}
      >
        <div
          style={{
            width: "150rem",
            background: "var(--wim-color-primary)",
            padding: "var(--wim-spacing-md)",
            color: "var(--wim-color-text-on-primary)",
          }}
        >
          {/* 埋め草は Select の選択肢を借りていた（T255 でその文言が
              「週 1 回（Business プラン）」に変わり、ここだけ意味が通らなくなった）。
              画面に属する文として、この story 専用のキーを 2 つ交互に置く。 */}
          {t("story.scrollarea_wide_content")} {t("story.scrollarea_wide_content_2")}{" "}
          {t("story.scrollarea_wide_content")} {t("story.scrollarea_wide_content_2")}{" "}
          {t("story.scrollarea_wide_content")} {t("story.scrollarea_wide_content_2")}
        </div>
      </ScrollArea>
    );
  },
}`,...T.parameters?.docs?.source}}},E.parameters={...E.parameters,docs:{...E.parameters?.docs,source:{originalSource:`{
  args: {
    scrollAxis: "y",
    maxHeight: "12rem",
  },
  render: function Render(args) {
    const { t } = useTranslation(ALL_NAMESPACES);
    return (
      <ScrollArea {...args}>
        <div style={{ padding: "var(--wim-spacing-md)" }}>
          <h4 style={{ margin: "0 0 1rem 0" }}>{t("story.scrollarea_custom_title")}</h4>
          <p>{t("story.scrollarea_custom_desc")}</p>
          <ul>
            <li>{t("story.scrollarea_row", { count: 1 })}</li>
            <li>{t("story.scrollarea_row", { count: 2 })}</li>
            <li>{t("story.scrollarea_row", { count: 3 })}</li>
            <li>{t("story.scrollarea_row", { count: 4 })}</li>
            <li>{t("story.scrollarea_row", { count: 5 })}</li>
          </ul>
          <p>{t("story.scrollarea_scrolling_works")}</p>
        </div>
      </ScrollArea>
    );
  },
}`,...E.parameters?.docs?.source}}},D.parameters={...D.parameters,docs:{...D.parameters?.docs,source:{originalSource:`{
  args: {
    scrollAxis: "both",
    maxHeight: "20rem",
    style: { width: "100%", maxWidth: "80vw" },
  },
  render: function Render(args) {
    const { t } = useTranslation(ALL_NAMESPACES);
    return (
      <ScrollArea {...args}>
        <div
          style={{
            width: "150rem",
            height: "40rem",
            background: "var(--wim-color-glass-bg)",
            padding: "var(--wim-spacing-md)",
          }}
        >
          <h4 style={{ color: "var(--wim-color-text-primary)" }}>{t("story.scrollarea_both_title")}</h4>
          <p style={{ color: "var(--wim-color-text-secondary)" }}>
            {t("story.scrollarea_both_desc")}
          </p>
          <div
            style={{
              marginTop: "var(--wim-spacing-lg)",
              display: "grid",
              gridTemplateColumns: "repeat(15, 8rem)",
              gap: "var(--wim-spacing-md)",
            }}
          >
            {[...Array(30)].map((_, i) => (
              <div
                key={i}
                style={{
                  background: "var(--wim-color-surface)",
                  padding: "var(--wim-spacing-md)",
                  borderRadius: "var(--wim-radius-md)",
                }}
              >
                {t("story.scrollarea_seat", { count: i + 1 })}
              </div>
            ))}
          </div>
        </div>
      </ScrollArea>
    );
  },
}`,...D.parameters?.docs?.source}}}})))()}export{E as a,x as i,w as n,k as o,T as r,D as t};