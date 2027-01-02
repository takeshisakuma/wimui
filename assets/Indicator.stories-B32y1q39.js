"use client";
import{n,r}from"./rolldown-runtime-Dxh6kD9_.js";import{An as e,Bn as l,Ir as i,Un as a,Vn as o,zn as s}from"./iframe-D8bTw1uu.js";import{n as c,t}from"./Icon-DxgMlC1v.js";import{n as u,t as d}from"./Indicator-Cy1V9xwS.js";import{n as f,t as p}from"./Avatar-NYrouexf.js";var m=r({Colors:()=>v,Default:()=>_,Inline:()=>b,Positions:()=>C,Pulse:()=>y,Sizes:()=>x,WithIcons:()=>S,__namedExportsOrder:()=>w,default:()=>g}),h,g,_,v,y,b,x,S,C,w;function T(){return(T=n((()=>{o(),i(),l(),f(),c(),u(),h=e(),g={title:`Components/Data Indicators/Indicator`,component:d,argTypes:{color:{control:`select`,options:[`primary`,`secondary`,`success`,`warning`,`danger`,`info`,`neutral`]},size:{control:`radio`,options:[`sm`,`md`,`lg`]},position:{control:`select`,options:[`top-right`,`top-left`,`bottom-right`,`bottom-left`]}}},_={args:{children:h.jsx(p,{initials:`JD`}),color:`primary`,position:`bottom-right`}},v={render:n=>h.jsxs(`div`,{style:{display:`flex`,gap:`20px`},children:[h.jsx(d,{...n,color:`primary`,children:h.jsx(p,{initials:`P`})}),h.jsx(d,{...n,color:`success`,children:h.jsx(p,{initials:`S`})}),h.jsx(d,{...n,color:`warning`,children:h.jsx(p,{initials:`W`})}),h.jsx(d,{...n,color:`danger`,children:h.jsx(p,{initials:`E`})}),h.jsx(d,{...n,color:`neutral`,children:h.jsx(p,{initials:`N`})})]})},y={args:{children:h.jsx(p,{initials:`AL`}),color:`success`,pulse:!0,position:`bottom-right`}},b={render:function(n){let{t:r}=a(s);return h.jsxs(`div`,{style:{display:`flex`,alignItems:`center`,gap:`8px`},children:[h.jsx(d,{...n,color:`success`,inline:!0}),h.jsx(`span`,{children:r(`story.indicator_online`)})]})}},x={render:n=>h.jsxs(`div`,{style:{display:`flex`,alignItems:`center`,gap:`20px`},children:[h.jsx(d,{...n,size:`sm`,inline:!0}),h.jsx(d,{...n,size:`md`,inline:!0}),h.jsx(d,{...n,size:`lg`,inline:!0})]})},S={render:n=>h.jsx(`div`,{style:{display:`flex`,gap:`20px`},children:h.jsx(d,{...n,color:`danger`,children:h.jsx(`div`,{style:{padding:`8px`,background:`var(--wim-color-surface-variant)`,borderRadius:`8px`},children:h.jsx(t,{name:`BellIcon`})})})})},C={render:n=>h.jsxs(`div`,{style:{display:`flex`,gap:`20px`},children:[h.jsx(d,{...n,color:`danger`,position:`top-left`,children:h.jsx(p,{initials:`TL`})}),h.jsx(d,{...n,color:`danger`,position:`bottom-left`,children:h.jsx(p,{initials:`BL`})})]})},w=[`Default`,`Colors`,`Pulse`,`Inline`,`Sizes`,`WithIcons`,`Positions`],_.parameters={..._.parameters,docs:{..._.parameters?.docs,source:{originalSource:`{
  args: {
    children: <Avatar initials="JD" />,
    color: "primary",
    position: "bottom-right",
  },
}`,..._.parameters?.docs?.source}}},v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{originalSource:`{
  render: (args) => (
    <div style={{ display: "flex", gap: "20px" }}>
      <Indicator {...args} color="primary">
        <Avatar initials="P" />
      </Indicator>
      <Indicator {...args} color="success">
        <Avatar initials="S" />
      </Indicator>
      <Indicator {...args} color="warning">
        <Avatar initials="W" />
      </Indicator>
      <Indicator {...args} color="danger">
        <Avatar initials="E" />
      </Indicator>
      <Indicator {...args} color="neutral">
        <Avatar initials="N" />
      </Indicator>
    </div>
  ),
}`,...v.parameters?.docs?.source}}},y.parameters={...y.parameters,docs:{...y.parameters?.docs,source:{originalSource:`{
  args: {
    children: <Avatar initials="AL" />,
    color: "success",
    pulse: true,
    position: "bottom-right",
  },
}`,...y.parameters?.docs?.source}}},b.parameters={...b.parameters,docs:{...b.parameters?.docs,source:{originalSource:`{
  render: function Render(args) {
    const { t } = useTranslation(ALL_NAMESPACES);
    return (
      <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
        <Indicator {...args} color="success" inline />
        <span>{t("story.indicator_online")}</span>
      </div>
    );
  },
}`,...b.parameters?.docs?.source}}},x.parameters={...x.parameters,docs:{...x.parameters?.docs,source:{originalSource:`{
  render: (args) => (
    <div style={{ display: "flex", alignItems: "center", gap: "20px" }}>
      <Indicator {...args} size="sm" inline />
      <Indicator {...args} size="md" inline />
      <Indicator {...args} size="lg" inline />
    </div>
  ),
}`,...x.parameters?.docs?.source}}},S.parameters={...S.parameters,docs:{...S.parameters?.docs,source:{originalSource:`{
  render: (args) => (
    <div style={{ display: "flex", gap: "20px" }}>
      <Indicator {...args} color="danger">
        <div
          style={{ padding: "8px", background: "var(--wim-color-surface-variant)", borderRadius: "8px" }}
        >
          <Icon name="BellIcon" />
        </div>
      </Indicator>
    </div>
  ),
}`,...S.parameters?.docs?.source}}},C.parameters={...C.parameters,docs:{...C.parameters?.docs,source:{originalSource:`{
  render: (args) => (
    <div style={{ display: "flex", gap: "20px" }}>
      <Indicator {...args} color="danger" position="top-left">
        <Avatar initials="TL" />
      </Indicator>
      <Indicator {...args} color="danger" position="bottom-left">
        <Avatar initials="BL" />
      </Indicator>
    </div>
  ),
}`,...C.parameters?.docs?.source}}}})))()}export{y as a,b as i,_ as n,x as o,m as r,T as s,v as t};