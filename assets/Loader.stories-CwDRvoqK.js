"use client";
import{n as e,r}from"./rolldown-runtime-Dxh6kD9_.js";import{An as i,Ir as a}from"./iframe-D8bTw1uu.js";import{n,t}from"./Loader-DPXhDMoo.js";var o=r({Colors:()=>d,Default:()=>l,Sizes:()=>f,Variants:()=>u,__namedExportsOrder:()=>p,default:()=>c}),s,c,l,u,d,f,p;function m(){return(m=e((()=>{a(),n(),s=i(),c={title:`Components/Loading States/Loader`,component:t,tags:[],argTypes:{variant:{control:`select`,options:[`bars`,`dots`,`pulse`]},color:{control:`select`,options:[`primary`,`secondary`,`success`,`warning`,`danger`,`neutral`,`currentColor`]},size:{control:`radio`,options:[`sm`,`md`,`lg`]}}},l={args:{variant:`bars`,color:`primary`,size:`md`},render:e=>s.jsx(t,{...e})},u={render:e=>s.jsxs(`div`,{style:{display:`flex`,gap:`48px`,alignItems:`center`},children:[s.jsxs(`div`,{style:{display:`flex`,flexDirection:`column`,alignItems:`center`,gap:`8px`},children:[s.jsx(t,{...e,variant:`bars`}),s.jsx(`span`,{style:{fontSize:`12px`,color:`var(--wim-color-text-secondary)`},children:`bars`})]}),s.jsxs(`div`,{style:{display:`flex`,flexDirection:`column`,alignItems:`center`,gap:`8px`},children:[s.jsx(t,{...e,variant:`dots`}),s.jsx(`span`,{style:{fontSize:`12px`,color:`var(--wim-color-text-secondary)`},children:`dots`})]}),s.jsxs(`div`,{style:{display:`flex`,flexDirection:`column`,alignItems:`center`,gap:`8px`},children:[s.jsx(t,{...e,variant:`pulse`}),s.jsx(`span`,{style:{fontSize:`12px`,color:`var(--wim-color-text-secondary)`},children:`pulse`})]})]})},d={render:e=>s.jsxs(`div`,{style:{display:`flex`,gap:`24px`,alignItems:`center`},children:[s.jsx(t,{...e,color:`primary`}),s.jsx(t,{...e,color:`secondary`}),s.jsx(t,{...e,color:`success`}),s.jsx(t,{...e,color:`warning`}),s.jsx(t,{...e,color:`danger`}),s.jsx(t,{...e,color:`neutral`})]})},f={render:e=>s.jsxs(`div`,{style:{display:`flex`,flexDirection:`column`,gap:`32px`},children:[s.jsxs(`div`,{style:{display:`flex`,gap:`24px`,alignItems:`center`},children:[s.jsx(t,{...e,variant:`bars`,size:`sm`}),s.jsx(t,{...e,variant:`bars`,size:`md`}),s.jsx(t,{...e,variant:`bars`,size:`lg`}),s.jsx(t,{...e,variant:`bars`,size:`xl`})]}),s.jsxs(`div`,{style:{display:`flex`,gap:`24px`,alignItems:`center`},children:[s.jsx(t,{...e,variant:`dots`,size:`sm`}),s.jsx(t,{...e,variant:`dots`,size:`md`}),s.jsx(t,{...e,variant:`dots`,size:`lg`}),s.jsx(t,{...e,variant:`dots`,size:`xl`})]}),s.jsxs(`div`,{style:{display:`flex`,gap:`24px`,alignItems:`center`,minHeight:`48px`},children:[s.jsx(t,{...e,variant:`pulse`,size:`sm`}),s.jsx(t,{...e,variant:`pulse`,size:`md`}),s.jsx(t,{...e,variant:`pulse`,size:`lg`}),s.jsx(t,{...e,variant:`pulse`,size:`xl`})]})]})},p=[`Default`,`Variants`,`Colors`,`Sizes`],l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{
  args: {
    variant: "bars",
    color: "primary",
    size: "md",
  },
  render: (args) => <Loader {...args} />,
}`,...l.parameters?.docs?.source}}},u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`{
  render: (args) => (
    <div style={{ display: "flex", gap: "48px", alignItems: "center" }}>
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: "8px",
        }}
      >
        <Loader {...args} variant="bars" />
        <span style={{ fontSize: "12px", color: "var(--wim-color-text-secondary)" }}>bars</span>
      </div>
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: "8px",
        }}
      >
        <Loader {...args} variant="dots" />
        <span style={{ fontSize: "12px", color: "var(--wim-color-text-secondary)" }}>dots</span>
      </div>
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: "8px",
        }}
      >
        <Loader {...args} variant="pulse" />
        <span style={{ fontSize: "12px", color: "var(--wim-color-text-secondary)" }}>pulse</span>
      </div>
    </div>
  ),
}`,...u.parameters?.docs?.source}}},d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`{
  render: (args) => (
    <div style={{ display: "flex", gap: "24px", alignItems: "center" }}>
      <Loader {...args} color="primary" />
      <Loader {...args} color="secondary" />
      <Loader {...args} color="success" />
      <Loader {...args} color="warning" />
      <Loader {...args} color="danger" />
      <Loader {...args} color="neutral" />
    </div>
  ),
}`,...d.parameters?.docs?.source}}},f.parameters={...f.parameters,docs:{...f.parameters?.docs,source:{originalSource:`{
  render: (args) => (
    <div style={{ display: "flex", flexDirection: "column", gap: "32px" }}>
      <div style={{ display: "flex", gap: "24px", alignItems: "center" }}>
        <Loader {...args} variant="bars" size="sm" />
        <Loader {...args} variant="bars" size="md" />
        <Loader {...args} variant="bars" size="lg" />
        <Loader {...args} variant="bars" size="xl" />
      </div>
      <div style={{ display: "flex", gap: "24px", alignItems: "center" }}>
        <Loader {...args} variant="dots" size="sm" />
        <Loader {...args} variant="dots" size="md" />
        <Loader {...args} variant="dots" size="lg" />
        <Loader {...args} variant="dots" size="xl" />
      </div>
      <div
        style={{
          display: "flex",
          gap: "24px",
          alignItems: "center",
          minHeight: "48px",
        }}
      >
        <Loader {...args} variant="pulse" size="sm" />
        <Loader {...args} variant="pulse" size="md" />
        <Loader {...args} variant="pulse" size="lg" />
        <Loader {...args} variant="pulse" size="xl" />
      </div>
    </div>
  ),
}`,...f.parameters?.docs?.source}}}})))()}export{u as a,f as i,l as n,m as o,o as r,d as t};