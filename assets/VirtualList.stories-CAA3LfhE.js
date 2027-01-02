"use client";
import{n,r}from"./rolldown-runtime-Dxh6kD9_.js";import{An as e,Bn as l,Ir as i,Un as a,Vn as o,zn as s}from"./iframe-D8bTw1uu.js";import{n as c,t}from"./VirtualList-D7AhgJjC.js";var u=r({Default:()=>m,LargeDataset:()=>h,WithCustomItemHeight:()=>g,WithOverscan:()=>_,__namedExportsOrder:()=>v,default:()=>f}),d,f,p,m,h,g,_,v;function y(){return(y=n((()=>{i(),o(),l(),c(),d=e(),f={title:`Components/Data Structures/VirtualList`,component:t,argTypes:{itemHeight:{control:`number`},height:{control:`number`},overscan:{control:`number`}}},p=n=>Array.from({length:n},(n,r)=>({id:r+1,label:`Item ${r+1}`})),m={render:function(n){let{t:r}=a(s),e=p(1e3);return d.jsx(t,{...n,items:e,itemHeight:48,height:300,"aria-label":r(`story.virtuallist_aria_label`),renderItem:n=>d.jsx(`div`,{children:r(`story.virtuallist_ticket`,{id:n.id})})})}},h={render:function(n){let{t:r}=a(s),e=p(1e4);return d.jsx(t,{...n,items:e,itemHeight:40,height:400,"aria-label":r(`story.virtuallist_aria_label`),renderItem:n=>d.jsx(`div`,{children:r(`story.virtuallist_ticket`,{id:n.id})})})}},g={render:function(n){let{t:r}=a(s),e=p(500);return d.jsx(t,{...n,items:e,itemHeight:64,height:320,"aria-label":r(`story.virtuallist_aria_label`),renderItem:n=>d.jsxs(`div`,{style:{padding:`8px 16px`,width:`100%`,borderBottom:`1px solid var(--wim-color-border)`},children:[d.jsx(`div`,{style:{fontWeight:`bold`,color:`var(--wim-color-text-primary)`},children:r(`story.virtuallist_ticket`,{id:n.id})}),d.jsx(`div`,{style:{fontSize:`var(--wim-font-size-sm)`,color:`var(--wim-color-text-secondary)`},children:r(`story.virtuallist_item_sublabel`)})]})})}},_={render:function(n){let{t:r}=a(s),e=p(1e3);return d.jsx(t,{...n,items:e,itemHeight:48,height:300,overscan:10,"aria-label":r(`story.virtuallist_aria_label`),renderItem:n=>d.jsx(`div`,{children:r(`story.virtuallist_ticket`,{id:n.id})})})}},v=[`Default`,`LargeDataset`,`WithCustomItemHeight`,`WithOverscan`],m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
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