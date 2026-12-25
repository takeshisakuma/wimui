"use client";
import{n as e,r as t}from"./rolldown-runtime-Dxh6kD9_.js";import{Ln as n,On as r,Pr as i,Rn as a,Vn as o,zn as s}from"./iframe-CvmJBRe3.js";import{n as c,t as l}from"./Stack-CClPRfWx.js";import{n as u,t as d}from"./Label-CIu_yimF.js";import{n as f,t as p}from"./Input-B96GbmNH.js";import{n as m,t as h}from"./MultiSelect-2jz4n_91.js";import{n as g,t as _}from"./Select-CLW2Ibzi.js";import{n as v,t as y}from"./TagInput-CcExFOIt.js";var b=t({AroundCompositeFields:()=>E,Default:()=>C,Optional:()=>T,Required:()=>w,__namedExportsOrder:()=>D,default:()=>S}),x,S,C,w,T,E,D;function O(){return(O=e((()=>{i(),s(),a(),f(),u(),m(),g(),c(),v(),x=r(),S={title:`Components/Form Layout/Label`,component:d,parameters:{layout:`centered`},decorators:[e=>x.jsx(`div`,{style:{maxWidth:`90vw`,width:`100%`,boxSizing:`border-box`},children:x.jsx(e,{})})]},C={args:{label:`Username`,children:x.jsx(p,{placeholder:`johndoe`})}},w={args:{required:!0,children:x.jsx(p,{type:`email`,placeholder:`email@example.com`})},render:function(e){let{t}=o(n);return x.jsx(d,{...e,label:t(`story.label_email_address`)})}},T={args:{showOptional:!0,children:x.jsx(p,{type:`tel`,placeholder:`000-0000-0000`})},render:function(e){let{t}=o(n);return x.jsx(d,{...e,label:t(`story.label_phone_number`)})}},E={render:function(){let{t:e}=o(n);return x.jsxs(l,{gap:`lg`,children:[x.jsx(d,{label:e(`story.label_notify_about`),children:x.jsx(_,{allowClear:!0,defaultValue:`opt1`,options:[{label:e(`story.select_opt1`),value:`opt1`},{label:e(`story.select_opt2`),value:`opt2`}]})}),x.jsx(d,{label:e(`story.multiselect_favorites`),children:x.jsx(h,{defaultValue:[`apple`,`orange`],options:[{label:e(`story.multiselect_apple`),value:`apple`},{label:e(`story.multiselect_orange`),value:`orange`}]})}),x.jsx(d,{label:e(`story.label_topics`),children:x.jsx(y,{defaultValue:[`React`,`SCSS`]})})]})}},D=[`Default`,`Required`,`Optional`,`AroundCompositeFields`],C.parameters={...C.parameters,docs:{...C.parameters?.docs,source:{originalSource:`{
  args: {
    label: "Username",
    children: <Input placeholder="johndoe" />,
  },
}`,...C.parameters?.docs?.source}}},w.parameters={...w.parameters,docs:{...w.parameters?.docs,source:{originalSource:`{
  args: {
    required: true,
    children: <Input type="email" placeholder="email@example.com" />,
  },
  render: function Render(args) {
    const { t } = useTranslation(ALL_NAMESPACES);
    return <Label {...args} label={t("story.label_email_address")} />;
  },
}`,...w.parameters?.docs?.source}}},T.parameters={...T.parameters,docs:{...T.parameters?.docs,source:{originalSource:`{
  args: {
    showOptional: true,
    children: <Input type="tel" placeholder="000-0000-0000" />,
  },
  render: function Render(args) {
    const { t } = useTranslation(ALL_NAMESPACES);
    return <Label {...args} label={t("story.label_phone_number")} />;
  },
}`,...T.parameters?.docs?.source}}},E.parameters={...E.parameters,docs:{...E.parameters?.docs,source:{originalSource:`{
  render: function Render() {
    const { t } = useTranslation(ALL_NAMESPACES);
    return (
      <Stack gap="lg">
        <Label label={t("story.label_notify_about")}>
          <Select
            allowClear
            defaultValue="opt1"
            options={[
              { label: t("story.select_opt1"), value: "opt1" },
              { label: t("story.select_opt2"), value: "opt2" },
            ]}
          />
        </Label>
        <Label label={t("story.multiselect_favorites")}>
          <MultiSelect
            defaultValue={["apple", "orange"]}
            options={[
              { label: t("story.multiselect_apple"), value: "apple" },
              { label: t("story.multiselect_orange"), value: "orange" },
            ]}
          />
        </Label>
        <Label label={t("story.label_topics")}>
          {/* タグの値は見本のデータ */}
          <TagInput defaultValue={["React", "SCSS"]} />
        </Label>
      </Stack>
    );
  },
}`,...E.parameters?.docs?.source},description:{story:`中にボタンを持つ欄。ラベルの文字を押したとき、ブラウザは中の最初のボタンを対象に選ぶので、
消去や項目の削除が押されていた（T459）。E2E（vrt/label-click.e2e.spec.ts）がこの画面で確かめる。`,...E.parameters?.docs?.description}}}})))()}export{w as a,T as i,C as n,O as o,b as r,E as t};