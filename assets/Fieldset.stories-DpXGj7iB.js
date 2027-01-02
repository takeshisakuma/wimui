"use client";
import{n,r as t}from"./rolldown-runtime-Dxh6kD9_.js";import{An as e,Bn as r,Ir as i,Un as a,Vn as o,zn as s}from"./iframe-D8bTw1uu.js";import{n as c,t as l}from"./Label-DWx_wDdq.js";import{n as u,t as d}from"./Checkbox-Cf45IPi4.js";import{n as f,t as p}from"./CheckboxGroup-9C9KlIum.js";import{n as m,t as h}from"./Input-DIneHezY.js";import{n as g,t as _}from"./Fieldset-C2adthlP.js";import{n as v,t as y}from"./Radio-QWgoyv3g.js";import{n as b,t as x}from"./Switch-CtdGOvaH.js";import{n as S,t as C}from"./Legend-BZE0I8OK.js";var w=t({Default:()=>D,Disabled:()=>A,DisabledControls:()=>j,FullWidth:()=>O,WithCheckboxGroup:()=>k,__namedExportsOrder:()=>M,default:()=>E}),T,E,D,O,k,A,j,M;function N(){return(N=n((()=>{i(),o(),r(),u(),f(),g(),m(),c(),S(),v(),b(),T=e(),E={title:`Components/Form Layout/Fieldset`,component:_,parameters:{layout:`padded`}},D={render:function(n){let{t}=a(s);return T.jsxs(_,{...n,children:[T.jsx(C,{label:t(`story.fieldset_basic`)}),T.jsx(l,{label:t(`story.fieldset_name`),children:T.jsx(h,{placeholder:t(`story.fieldset_name_placeholder`)})}),T.jsx(l,{label:t(`story.header_contact`),children:T.jsx(h,{type:`email`,placeholder:`example@wim.ui`})})]})}},O={render:function(n){let{t}=a(s);return T.jsxs(_,{...n,children:[T.jsx(C,{label:t(`story.fieldset_basic`)}),T.jsx(l,{label:t(`story.fieldset_name`),children:T.jsx(h,{placeholder:t(`story.fieldset_name_placeholder`)})}),T.jsx(l,{label:t(`story.header_contact`),children:T.jsx(h,{type:`email`,placeholder:`example@wim.ui`})})]})},args:{variant:`full-width`}},k={render:function(n){let{t}=a(s);return T.jsxs(_,{...n,children:[T.jsx(C,{label:t(`story.fieldset_notif`)}),T.jsx(p,{options:[{label:t(`story.fieldset_notif_email`),value:`email`},{label:t(`story.fieldset_notif_push`),value:`push`},{label:t(`story.fieldset_notif_sms`),value:`sms`}],defaultValue:[`email`]})]})}},A={args:{disabled:!0},render:function(n){let{t}=a(s);return T.jsxs(_,{...n,children:[T.jsx(C,{label:t(`story.fieldset_disabled_sec`)}),T.jsx(l,{label:t(`story.fieldset_name`),children:T.jsx(h,{placeholder:t(`story.fieldset_disabled_placeholder`)})}),T.jsx(p,{options:[{label:t(`story.fieldset_opt1`),value:`1`},{label:t(`story.fieldset_opt2`),value:`2`}]})]})}},j={args:{disabled:!0},render:function(n){let{t}=a(s);return T.jsxs(_,{...n,children:[T.jsx(C,{label:t(`story.fieldset_disabled_sec`)}),T.jsx(d,{defaultChecked:!0,children:t(`story.checkbox_newsletter`)}),T.jsx(y,{defaultChecked:!0,children:t(`story.fieldset_opt1`)}),T.jsx(x,{defaultChecked:!0,children:t(`story.switch_bluetooth`)})]})}},M=[`Default`,`FullWidth`,`WithCheckboxGroup`,`Disabled`,`DisabledControls`],D.parameters={...D.parameters,docs:{...D.parameters?.docs,source:{originalSource:`{
  render: function Render(args) {
    const { t } = useTranslation(ALL_NAMESPACES);
    return (
      <Fieldset {...args}>
        <Legend label={t("story.fieldset_basic")} />
        <Label label={t("story.fieldset_name")}>
          <Input placeholder={t("story.fieldset_name_placeholder")} />
        </Label>
        <Label label={t("story.header_contact")}>
          <Input type="email" placeholder="example@wim.ui" />
        </Label>
      </Fieldset>
    );
  },
}`,...D.parameters?.docs?.source}}},O.parameters={...O.parameters,docs:{...O.parameters?.docs,source:{originalSource:`{
  render: function Render(args) {
    const { t } = useTranslation(ALL_NAMESPACES);
    return (
      <Fieldset {...args}>
        <Legend label={t("story.fieldset_basic")} />
        <Label label={t("story.fieldset_name")}>
          <Input placeholder={t("story.fieldset_name_placeholder")} />
        </Label>
        <Label label={t("story.header_contact")}>
          <Input type="email" placeholder="example@wim.ui" />
        </Label>
      </Fieldset>
    );
  },
  args: {
    variant: "full-width",
  },
}`,...O.parameters?.docs?.source}}},k.parameters={...k.parameters,docs:{...k.parameters?.docs,source:{originalSource:`{
  render: function Render(args) {
    const { t } = useTranslation(ALL_NAMESPACES);
    return (
      <Fieldset {...args}>
        <Legend label={t("story.fieldset_notif")} />
        <CheckboxGroup
          options={[
            { label: t("story.fieldset_notif_email"), value: "email" },
            { label: t("story.fieldset_notif_push"), value: "push" },
            { label: t("story.fieldset_notif_sms"), value: "sms" },
          ]}
          defaultValue={["email"]}
        />
      </Fieldset>
    );
  },
}`,...k.parameters?.docs?.source}}},A.parameters={...A.parameters,docs:{...A.parameters?.docs,source:{originalSource:`{
  args: {
    disabled: true,
  },
  render: function Render(args) {
    const { t } = useTranslation(ALL_NAMESPACES);
    return (
      <Fieldset {...args}>
        <Legend label={t("story.fieldset_disabled_sec")} />
        <Label label={t("story.fieldset_name")}>
          <Input placeholder={t("story.fieldset_disabled_placeholder")} />
        </Label>
        <CheckboxGroup
          options={[
            { label: t("story.fieldset_opt1"), value: "1" },
            { label: t("story.fieldset_opt2"), value: "2" },
          ]}
        />
      </Fieldset>
    );
  },
}`,...A.parameters?.docs?.source}}},j.parameters={...j.parameters,docs:{...j.parameters?.docs,source:{originalSource:`{
  args: { disabled: true },
  render: function Render(args) {
    const { t } = useTranslation(ALL_NAMESPACES);
    return (
      <Fieldset {...args}>
        <Legend label={t("story.fieldset_disabled_sec")} />
        <Checkbox defaultChecked>{t("story.checkbox_newsletter")}</Checkbox>
        <Radio defaultChecked>{t("story.fieldset_opt1")}</Radio>
        <Switch defaultChecked>{t("story.switch_bluetooth")}</Switch>
      </Fieldset>
    );
  },
}`,...j.parameters?.docs?.source},description:{story:`無効のとき、薄くなるのは全体で 1 回だけ。中の部品がさらに薄くならない`,...j.parameters?.docs?.description}}}})))()}export{O as a,w as i,A as n,k as o,j as r,N as s,D as t};