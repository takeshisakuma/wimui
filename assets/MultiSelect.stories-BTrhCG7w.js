"use client";
import{n,r as t}from"./rolldown-runtime-Dxh6kD9_.js";import{An as e,Bn as r,Ir as i,Lr as a,Rr as o,Un as s,Vn as c,zn as l}from"./iframe-D8bTw1uu.js";import{n as u,t as d}from"./MultiSelect-D98_tze3.js";import{n as f,t as p}from"./playOpen-B0Bs2tUK.js";var m=t({Default:()=>b,Disabled:()=>C,MultipleSelected:()=>S,Open:()=>T,WithClearButton:()=>w,WithLabel:()=>x,__namedExportsOrder:()=>E,default:()=>y}),h,g,_,v,y,b,x,S,C,w,T,E;function D(){return(D=n((()=>{a(),i(),c(),r(),u(),p(),h=e(),o(),{expect:g,userEvent:_,within:v}=__STORYBOOK_MODULE_TEST__,y={title:`Components/Selection Controls/MultiSelect`,component:d,parameters:{layout:`centered`},args:{disabled:!1},tags:[],argTypes:{disabled:{control:`boolean`},onChange:{action:`changed`}}},b={render:function(n){let{t}=s(l),e=[{label:t(`story.multiselect_apple`),value:`apple`},{label:t(`story.multiselect_banana`),value:`banana`},{label:t(`story.multiselect_orange`),value:`orange`},{label:t(`story.multiselect_grape`),value:`grape`},{label:t(`story.select_opt4`),value:`disabled`,disabled:!0}];return h.jsx(d,{...n,options:e,placeholder:t(`story.multiselect_fruits`)})}},x={render:function(n){let{t}=s(l),e=[{label:t(`story.multiselect_apple`),value:`apple`},{label:t(`story.multiselect_banana`),value:`banana`},{label:t(`story.multiselect_orange`),value:`orange`},{label:t(`story.multiselect_grape`),value:`grape`},{label:t(`story.select_opt4`),value:`disabled`,disabled:!0}];return h.jsx(d,{...n,label:t(`story.multiselect_favorites`),options:e,placeholder:t(`story.select_placeholder`)})}},S={render:function(n){let{t}=s(l),e=[{label:t(`story.multiselect_apple`),value:`apple`},{label:t(`story.multiselect_banana`),value:`banana`},{label:t(`story.multiselect_orange`),value:`orange`},{label:t(`story.multiselect_grape`),value:`grape`},{label:t(`story.select_opt4`),value:`disabled`,disabled:!0}];return h.jsx(d,{...n,options:e,label:t(`story.multiselect_favorites`),defaultValue:[`apple`,`orange`]})}},C={render:function(n){let{t}=s(l),e=[{label:t(`story.multiselect_apple`),value:`apple`},{label:t(`story.multiselect_banana`),value:`banana`},{label:t(`story.multiselect_orange`),value:`orange`},{label:t(`story.multiselect_grape`),value:`grape`},{label:t(`story.select_opt4`),value:`disabled`,disabled:!0}];return h.jsx(d,{...n,options:e,label:t(`story.multiselect_favorites`),disabled:!0,defaultValue:[`banana`]})}},w={render:function(n){let{t}=s(l),e=[{label:t(`story.multiselect_apple`),value:`apple`},{label:t(`story.multiselect_banana`),value:`banana`},{label:t(`story.multiselect_orange`),value:`orange`},{label:t(`story.multiselect_grape`),value:`grape`},{label:t(`story.select_opt4`),value:`disabled`,disabled:!0}];return h.jsx(d,{...n,options:e,allowClear:!0,defaultValue:[`apple`,`banana`],placeholder:t(`story.multiselect_fruits`)})},play:async({canvasElement:n})=>{let t=v(n);await g(t.getByText(`Apple`)).toBeInTheDocument(),await g(t.getByText(`Banana`)).toBeInTheDocument();let e=t.getByRole(`button`,{name:/clear/i});await _.click(e),await g(t.queryByText(`Apple`)).not.toBeInTheDocument(),await g(t.queryByText(`Banana`)).not.toBeInTheDocument()}},T={...b,play:f},E=[`Default`,`WithLabel`,`MultipleSelected`,`Disabled`,`WithClearButton`,`Open`],b.parameters={...b.parameters,docs:{...b.parameters?.docs,source:{originalSource:`{
  render: function Render(args) {
    const { t } = useTranslation(ALL_NAMESPACES);
    const options = [
      { label: t("story.multiselect_apple"), value: "apple" },
      { label: t("story.multiselect_banana"), value: "banana" },
      { label: t("story.multiselect_orange"), value: "orange" },
      { label: t("story.multiselect_grape"), value: "grape" },
      { label: t("story.select_opt4"), value: "disabled", disabled: true },
    ];
    return <MultiSelect {...args} options={options} placeholder={t("story.multiselect_fruits")} />;
  },
}`,...b.parameters?.docs?.source}}},x.parameters={...x.parameters,docs:{...x.parameters?.docs,source:{originalSource:`{
  render: function Render(args) {
    const { t } = useTranslation(ALL_NAMESPACES);
    const options = [
      { label: t("story.multiselect_apple"), value: "apple" },
      { label: t("story.multiselect_banana"), value: "banana" },
      { label: t("story.multiselect_orange"), value: "orange" },
      { label: t("story.multiselect_grape"), value: "grape" },
      { label: t("story.select_opt4"), value: "disabled", disabled: true },
    ];
    return (
      <MultiSelect
        {...args}
        label={t("story.multiselect_favorites")}
        options={options}
        placeholder={t("story.select_placeholder")}
      />
    );
  },
}`,...x.parameters?.docs?.source}}},S.parameters={...S.parameters,docs:{...S.parameters?.docs,source:{originalSource:`{
  render: function Render(args) {
    const { t } = useTranslation(ALL_NAMESPACES);
    const options = [
      { label: t("story.multiselect_apple"), value: "apple" },
      { label: t("story.multiselect_banana"), value: "banana" },
      { label: t("story.multiselect_orange"), value: "orange" },
      { label: t("story.multiselect_grape"), value: "grape" },
      { label: t("story.select_opt4"), value: "disabled", disabled: true },
    ];
    return <MultiSelect {...args} options={options} label={t("story.multiselect_favorites")} defaultValue={["apple", "orange"]} />;
  },
}`,...S.parameters?.docs?.source}}},C.parameters={...C.parameters,docs:{...C.parameters?.docs,source:{originalSource:`{
  render: function Render(args) {
    const { t } = useTranslation(ALL_NAMESPACES);
    const options = [
      { label: t("story.multiselect_apple"), value: "apple" },
      { label: t("story.multiselect_banana"), value: "banana" },
      { label: t("story.multiselect_orange"), value: "orange" },
      { label: t("story.multiselect_grape"), value: "grape" },
      { label: t("story.select_opt4"), value: "disabled", disabled: true },
    ];
    return <MultiSelect {...args} options={options} label={t("story.multiselect_favorites")} disabled={true} defaultValue={["banana"]} />;
  },
}`,...C.parameters?.docs?.source}}},w.parameters={...w.parameters,docs:{...w.parameters?.docs,source:{originalSource:`{
  render: function Render(args) {
    const { t } = useTranslation(ALL_NAMESPACES);
    const options = [
      { label: t("story.multiselect_apple"), value: "apple" },
      { label: t("story.multiselect_banana"), value: "banana" },
      { label: t("story.multiselect_orange"), value: "orange" },
      { label: t("story.multiselect_grape"), value: "grape" },
      { label: t("story.select_opt4"), value: "disabled", disabled: true },
    ];
    return (
      <MultiSelect
        {...args}
        options={options}
        allowClear={true}
        defaultValue={["apple", "banana"]}
        placeholder={t("story.multiselect_fruits")}
      />
    );
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);

    // Check initial chips
    await expect(canvas.getByText("Apple")).toBeInTheDocument();
    await expect(canvas.getByText("Banana")).toBeInTheDocument();

    // Click clear button (this depends on how InputBase renders the clear button, usually it's a button with an icon)
    // Looking at InputBase, it's a button with "Clear selection" aria-label usually? 
    // Wait, let's check InputBase.tsx
    const clearButton = canvas.getByRole("button", { name: /clear/i });
    await userEvent.click(clearButton);

    // Check if chips are gone
    await expect(canvas.queryByText("Apple")).not.toBeInTheDocument();
    await expect(canvas.queryByText("Banana")).not.toBeInTheDocument();
  },
}`,...w.parameters?.docs?.source}}},T.parameters={...T.parameters,docs:{...T.parameters?.docs,source:{originalSource:`{
  ...Default,
  play: openFirstPopup,
}`,...T.parameters?.docs?.source}}}})))()}export{D as a,x as i,m as n,S as r,C as t};