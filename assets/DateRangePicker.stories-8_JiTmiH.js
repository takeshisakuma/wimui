"use client";
import{n,r}from"./rolldown-runtime-Dxh6kD9_.js";import{An as e,Bn as l,Ir as i,Un as a,Vn as o,zn as s}from"./iframe-D8bTw1uu.js";import{n as c,t}from"./DateRangePicker-Dh2jZYXs.js";import{n as u,t as d}from"./playOpen-B0Bs2tUK.js";var f=r({Default:()=>h,Disabled:()=>g,Open:()=>_,__namedExportsOrder:()=>v,default:()=>m}),p,m,h,g,_,v;function y(){return(y=n((()=>{i(),o(),l(),c(),d(),p=e(),m={title:`Components/Pickers & Sliders/DateRangePicker`,component:t,tags:[]},h={render:function(n){let{t:r}=a(s);return p.jsx(t,{...n,startProps:{placeholder:r(`story.daterangepicker_start`),...n.startProps},endProps:{placeholder:r(`story.daterangepicker_end`),...n.endProps}})}},g={...h,args:{disabled:!0}},_={...h,play:u},v=[`Default`,`Disabled`,`Open`],h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{
  render: function Render(args) {
    const { t } = useTranslation(ALL_NAMESPACES);
    return (
      <DateRangePicker
        {...args}
        startProps={{
          placeholder: t("story.daterangepicker_start"),
          ...args.startProps,
        }}
        endProps={{
          placeholder: t("story.daterangepicker_end"),
          ...args.endProps,
        }}
      />
    );
  },
}`,...h.parameters?.docs?.source}}},g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{
  ...Default,
  args: { disabled: true },
}`,...g.parameters?.docs?.source}}},_.parameters={..._.parameters,docs:{..._.parameters?.docs,source:{originalSource:`{
  ...Default,
  play: openFirstPopup,
}`,..._.parameters?.docs?.source}}}})))()}export{y as i,h as n,g as r,f as t};