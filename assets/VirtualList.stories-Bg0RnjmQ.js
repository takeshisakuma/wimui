"use client";
import{n as e,r as t}from"./rolldown-runtime-Dxh6kD9_.js";import{Ln as n,On as r,Pr as i,Rn as a,Vn as o,zn as s}from"./iframe-BH5xGdKt.js";import{n as c,t as l}from"./VirtualList-CklKuxd4.js";var u=t({Default:()=>m,LargeDataset:()=>h,WithCustomItemHeight:()=>g,WithOverscan:()=>_,__namedExportsOrder:()=>v,default:()=>f}),d,f,p,m,h,g,_,v;function y(){return(y=e((()=>{i(),s(),a(),c(),d=r(),f={title:`Components/Data Structures/VirtualList`,component:l,argTypes:{itemHeight:{control:`number`},height:{control:`number`},overscan:{control:`number`}}},p=e=>Array.from({length:e},(e,t)=>({id:t+1,label:`Item ${t+1}`})),m={render:function(e){let{t}=o(n),r=p(1e3);return d.jsx(l,{...e,items:r,itemHeight:48,height:300,"aria-label":t(`story.virtuallist_aria_label`),renderItem:e=>d.jsx(`div`,{children:t(`story.virtuallist_ticket`,{id:e.id})})})}},h={render:function(e){let{t}=o(n),r=p(1e4);return d.jsx(l,{...e,items:r,itemHeight:40,height:400,"aria-label":t(`story.virtuallist_aria_label`),renderItem:e=>d.jsx(`div`,{children:t(`story.virtuallist_ticket`,{id:e.id})})})}},g={render:function(e){let{t}=o(n),r=p(500);return d.jsx(l,{...e,items:r,itemHeight:64,height:320,"aria-label":t(`story.virtuallist_aria_label`),renderItem:e=>d.jsxs(`div`,{style:{padding:`8px 16px`,width:`100%`,borderBottom:`1px solid var(--wim-color-border)`},children:[d.jsx(`div`,{style:{fontWeight:`bold`,color:`var(--wim-color-text-primary)`},children:t(`story.virtuallist_ticket`,{id:e.id})}),d.jsx(`div`,{style:{fontSize:`var(--wim-font-size-sm)`,color:`var(--wim-color-text-secondary)`},children:t(`story.virtuallist_item_sublabel`)})]})})}},_={render:function(e){let{t}=o(n),r=p(1e3);return d.jsx(l,{...e,items:r,itemHeight:48,height:300,overscan:10,"aria-label":t(`story.virtuallist_aria_label`),renderItem:e=>d.jsx(`div`,{children:t(`story.virtuallist_ticket`,{id:e.id})})})}},v=[`Default`,`LargeDataset`,`WithCustomItemHeight`,`WithOverscan`],m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
  render: function Render(args) {
    const { t } = useTranslation(ALL_NAMESPACES);
    const items = generateItems(1000);
    return (
      <VirtualList
        {...args}
        items={items}
        itemHeight={48}
        height={300}
        aria-label={t("story.virtuallist_aria_label")}
        renderItem={(item) => (
          <div>
            {t("story.virtuallist_ticket", { id: item.id })}
          </div>
        )}
      />
    );
  },
}`,...m.parameters?.docs?.source}}},h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{
  render: function Render(args) {
    const { t } = useTranslation(ALL_NAMESPACES);
    const items = generateItems(10000);
    return (
      <VirtualList
        {...args}
        items={items}
        itemHeight={40}
        height={400}
        aria-label={t("story.virtuallist_aria_label")}
        renderItem={(item) => (
          <div>
            {t("story.virtuallist_ticket", { id: item.id })}
          </div>
        )}
      />
    );
  },
}`,...h.parameters?.docs?.source}}},g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{
  render: function Render(args) {
    const { t } = useTranslation(ALL_NAMESPACES);
    const items = generateItems(500);
    return (
      <VirtualList
        {...args}
        items={items}
        itemHeight={64}
        height={320}
        aria-label={t("story.virtuallist_aria_label")}
        renderItem={(item) => (
          <div
            style={{
              padding: "8px 16px",
              width: "100%",
              borderBottom: "1px solid var(--wim-color-border)",
            }}
          >
            <div style={{ fontWeight: "bold", color: "var(--wim-color-text-primary)" }}>
              {t("story.virtuallist_ticket", { id: item.id })}
            </div>
            <div style={{ fontSize: "var(--wim-font-size-sm)", color: "var(--wim-color-text-secondary)" }}>
              {t("story.virtuallist_item_sublabel")}
            </div>
          </div>
        )}
      />
    );
  },
}`,...g.parameters?.docs?.source}}},_.parameters={..._.parameters,docs:{..._.parameters?.docs,source:{originalSource:`{
  render: function Render(args) {
    const { t } = useTranslation(ALL_NAMESPACES);
    const items = generateItems(1000);
    return (
      <VirtualList
        {...args}
        items={items}
        itemHeight={48}
        height={300}
        overscan={10}
        aria-label={t("story.virtuallist_aria_label")}
        renderItem={(item) => (
          <div>
            {t("story.virtuallist_ticket", { id: item.id })}
          </div>
        )}
      />
    );
  },
}`,..._.parameters?.docs?.source}}}})))()}export{_ as a,g as i,h as n,y as o,u as r,m as t};