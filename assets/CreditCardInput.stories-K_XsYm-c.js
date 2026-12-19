"use client";
import{n as e,r as t}from"./rolldown-runtime-Dxh6kD9_.js";import{Ln as n,On as r,Pr as i,Rn as a,Vn as o,zn as s}from"./iframe-BH5xGdKt.js";import{n as c,t as l}from"./Label-C55SnJzJ.js";import{n as u,t as d}from"./CreditCardInput-BVRa2kC3.js";var f=t({Amex:()=>_,Default:()=>h,Ghost:()=>v,Visa:()=>g,__namedExportsOrder:()=>y,default:()=>m}),p,m,h,g,_,v,y;function b(){return(b=e((()=>{i(),s(),a(),c(),u(),p=r(),m={title:`Components/Basic Inputs/CreditCardInput`,component:d,parameters:{layout:`centered`},argTypes:{asChild:{control:`boolean`}}},h={render:function(e){let{t}=o(n);return p.jsx(l,{label:t(`story.credit_card_label`),children:p.jsx(d,{...e,placeholder:t(`story.credit_card_placeholder`)})})}},g={render:e=>{let{t}=o(n);return p.jsx(l,{label:t(`story.credit_card_visa_label`),children:p.jsx(d,{...e})})},args:{defaultValue:`4111111111111111`}},_={render:e=>{let{t}=o(n);return p.jsx(l,{label:t(`story.credit_card_amex_label`),children:p.jsx(d,{...e})})},args:{defaultValue:`341234567890123`}},v={...h,args:{...h.args,variant:`ghost`}},y=[`Default`,`Visa`,`Amex`,`Ghost`],h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{
  render: function Render(args) {
    const { t } = useTranslation(ALL_NAMESPACES);
    return (
      <Label label={t("story.credit_card_label")}>
        <CreditCardInput
          {...args}
          placeholder={t("story.credit_card_placeholder")}
        />
      </Label>
    );
  },
}`,...h.parameters?.docs?.source}}},g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{
  render: (args) => {
    const { t } = useTranslation(ALL_NAMESPACES);
    return (
      <Label label={t("story.credit_card_visa_label")}>
        <CreditCardInput {...args} />
      </Label>
    );
  },
  args: {
    defaultValue: "4111111111111111",
  },
}`,...g.parameters?.docs?.source}}},_.parameters={..._.parameters,docs:{..._.parameters?.docs,source:{originalSource:`{
  render: (args) => {
    const { t } = useTranslation(ALL_NAMESPACES);
    return (
      <Label label={t("story.credit_card_amex_label")}>
        <CreditCardInput {...args} />
      </Label>
    );
  },
  args: {
    defaultValue: "341234567890123",
  },
}`,..._.parameters?.docs?.source}}},v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{originalSource:`{
  ...Default,
  args: { ...Default.args, variant: "ghost" },
}`,...v.parameters?.docs?.source}}}})))()}export{b as a,g as i,f as n,v as r,_ as t};