"use client";
import{n,r}from"./rolldown-runtime-Dxh6kD9_.js";import{An as e,Bn as l,Ir as i,Un as a,Vn as o,zn as s}from"./iframe-D8bTw1uu.js";import{n as c,t}from"./Label-DWx_wDdq.js";import{n as u,t as d}from"./CreditCardInput-CFh62Yo-.js";var f=r({Amex:()=>_,Default:()=>h,Ghost:()=>v,Visa:()=>g,__namedExportsOrder:()=>y,default:()=>m}),p,m,h,g,_,v,y;function b(){return(b=n((()=>{i(),o(),l(),c(),u(),p=e(),m={title:`Components/Basic Inputs/CreditCardInput`,component:d,parameters:{layout:`centered`},argTypes:{asChild:{control:`boolean`}}},h={render:function(n){let{t:r}=a(s);return p.jsx(t,{label:r(`story.credit_card_label`),children:p.jsx(d,{...n,placeholder:r(`story.credit_card_placeholder`)})})}},g={render:n=>{let{t:r}=a(s);return p.jsx(t,{label:r(`story.credit_card_visa_label`),children:p.jsx(d,{...n})})},args:{defaultValue:`4111111111111111`}},_={render:n=>{let{t:r}=a(s);return p.jsx(t,{label:r(`story.credit_card_amex_label`),children:p.jsx(d,{...n})})},args:{defaultValue:`341234567890123`}},v={...h,args:{...h.args,variant:`ghost`}},y=[`Default`,`Visa`,`Amex`,`Ghost`],h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{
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