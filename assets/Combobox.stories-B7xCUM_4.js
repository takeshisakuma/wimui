"use client";
import{n,r}from"./rolldown-runtime-Dxh6kD9_.js";import{An as e,Bn as l,Ir as i,Un as a,Vn as o,zn as s}from"./iframe-D8bTw1uu.js";import{n as c,t}from"./Combobox-D8jFMKNp.js";import{n as u,t as d}from"./playOpen-B0Bs2tUK.js";var f=r({Default:()=>g,Disabled:()=>v,Open:()=>y,WithIcon:()=>_,__namedExportsOrder:()=>b,default:()=>m}),p,m,h,g,_,v,y,b;function x(){return(x=n((()=>{i(),o(),l(),c(),d(),p=e(),m={title:`Components/Selection Controls/Combobox`,component:t,args:{disabled:!1},argTypes:{disabled:{control:`boolean`},showSearchIcon:{control:`boolean`}}},h=()=>{let{t:n}=a(s);return[{label:n(`story.fruit_apple`),value:`apple`},{label:n(`story.fruit_banana`),value:`banana`},{label:n(`story.fruit_blueberry`),value:`blueberry`},{label:n(`story.fruit_cherry`),value:`cherry`},{label:n(`story.fruit_grape`),value:`grape`},{label:n(`story.fruit_kiwi`),value:`kiwi`},{label:n(`story.fruit_lemon`),value:`lemon`},{label:n(`story.fruit_mango`),value:`mango`},{label:n(`story.fruit_orange`),value:`orange`},{label:n(`story.fruit_peach`),value:`peach`},{label:n(`story.fruit_pear`),value:`pear`},{label:n(`story.fruit_pineapple`),value:`pineapple`},{label:n(`story.fruit_strawberry`),value:`strawberry`},{label:n(`story.fruit_watermelon`),value:`watermelon`}]},g={render:function(n){let{t:r}=a(s),e=h(),l={noResults:r(`form:combobox.no_results`)};return p.jsx(t,{...n,label:r(`story.combobox_label`),options:e,placeholder:r(`story.combobox_placeholder`),labels:l})}},_={...g,args:{showSearchIcon:!0}},v={...g,args:{disabled:!0,defaultValue:`apple`}},y={...g,play:u},b=[`Default`,`WithIcon`,`Disabled`,`Open`],g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{
  render: function Render(args) {
    const { t } = useTranslation(ALL_NAMESPACES);
    const sampleOptions = useSampleOptions();
    const labels = {
      noResults: t("form:combobox.no_results"),
    };
    return (
      <Combobox
        {...args}
        label={t("story.combobox_label")}
        options={sampleOptions}
        placeholder={t("story.combobox_placeholder")}
        labels={labels}
      />
    );
  },
}`,...g.parameters?.docs?.source}}},_.parameters={..._.parameters,docs:{..._.parameters?.docs,source:{originalSource:`{
  ...Default,
  args: {
    showSearchIcon: true,
  },
}`,..._.parameters?.docs?.source}}},v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{originalSource:`{
  ...Default,
  args: {
    disabled: true,
    defaultValue: "apple",
  },
}`,...v.parameters?.docs?.source}}},y.parameters={...y.parameters,docs:{...y.parameters?.docs,source:{originalSource:`{
  ...Default,
  play: openFirstPopup,
}`,...y.parameters?.docs?.source}}}})))()}export{x as n,f as t};