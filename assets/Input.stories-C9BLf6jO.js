"use client";
import{a as e,n as t,r as n}from"./rolldown-runtime-Dxh6kD9_.js";import{Ln as r,On as i,Pr as a,Rn as o,Vn as s,zn as c}from"./iframe-BH5xGdKt.js";import{n as l,t as u}from"./Label-C55SnJzJ.js";import{n as d,t as f}from"./Input-CKkn34sT.js";var p=n({Clearable:()=>y,CustomWidth:()=>E,Danger:()=>S,Default:()=>_,Disabled:()=>C,FullWidth:()=>w,Ghost:()=>x,Outline:()=>b,SearchIndicator:()=>T,SelectLike:()=>v,__namedExportsOrder:()=>D,default:()=>g}),m,h,g,_,v,y,b,x,S,C,w,T,E,D;function O(){return(O=t((()=>{m=e(a(),1),c(),o(),d(),l(),h=i(),g={title:`Components/Basic Inputs/Input`,component:f,parameters:{layout:`centered`},args:{width:`md`,fullWidth:!1,disabled:!1},argTypes:{variant:{control:`select`,options:[`default`,`outline`,`ghost`]},intent:{control:`select`,options:[`default`,`danger`]},disabled:{control:`boolean`},leftIcon:{control:`select`,options:[`SearchIcon`]},rightIcon:{control:`select`,options:[`ChevronDownIcon`]},leftIconColor:{control:`select`,options:[`primary`,`secondary`,`tertiary`,`danger`,`success`,`warning`,`info`,`disabled`]},rightIconColor:{control:`select`,options:[`primary`,`secondary`,`tertiary`,`danger`,`success`,`warning`,`info`,`disabled`]},width:{control:`select`,options:[`xs`,`sm`,`md`,`lg`,`xl`,`100%`,`200px`,`10ch`]},fullWidth:{control:`boolean`}}},_={render:function(e){let{t}=s(r);return h.jsx(u,{label:t(`story.input_label_name`),children:h.jsx(f,{...e,placeholder:t(`story.input_placeholder_name`)})})}},v={render:function(e){let{t}=s(r),n=()=>alert(`Dropdown or Modal would open here!`);return h.jsx(u,{label:t(`story.input_label_dept`),children:h.jsx(f,{...e,placeholder:t(`story.input_placeholder_dept`),onClick:n,onRightIconClick:e=>{e.stopPropagation(),n()},readOnly:!0,style:{cursor:`pointer`}})})},args:{rightIcon:`ChevronDownIcon`}},y={render:function(e){let{t}=s(r),n=m.useId();return h.jsx(u,{label:h.jsx(`span`,{id:n,children:t(`story.input_label_keyword`)}),children:h.jsx(f,{...e,"aria-labelledby":n,allowClear:!0,placeholder:t(`story.input_placeholder_keyword`),defaultValue:t(`story.input_value_keyword`)})})}},b={render:function(e){let{t}=s(r);return h.jsx(u,{label:t(`story.input_label_company`),children:h.jsx(f,{...e,placeholder:t(`story.input_placeholder_company`)})})},args:{variant:`outline`}},x={render:function(e){let{t}=s(r);return h.jsx(u,{label:t(`story.input_label_remarks`),children:h.jsx(f,{...e,placeholder:t(`story.input_placeholder_remarks`)})})},args:{variant:`ghost`}},S={render:function(e){let{t}=s(r);return h.jsx(f,{...e,label:t(`story.input_label_email`),required:!0,error:t(`story.input_error_email`),placeholder:t(`story.input_placeholder_email`),defaultValue:`invalid-email@`})}},C={render:function(e){let{t}=s(r);return h.jsx(u,{label:t(`story.input_label_userid`),children:h.jsx(f,{...e,placeholder:t(`story.input_placeholder_userid`)})})},args:{disabled:!0}},w={render:function(e){let{t}=s(r);return h.jsx(u,{label:t(`story.input_label_contact`),style:{width:`100%`},children:h.jsx(f,{...e,placeholder:t(`story.input_placeholder_contact`)})})},args:{fullWidth:!0},parameters:{layout:`padded`}},T={render:function(e){let{t}=s(r);return h.jsx(u,{label:t(`story.input_label_search`),children:h.jsx(f,{...e,placeholder:t(`story.input_placeholder_search`)})})},args:{leftIcon:`SearchIcon`}},E={render:function(e){let{t}=s(r);return h.jsxs(`div`,{style:{display:`flex`,flexDirection:`column`,gap:`24px`,width:`100%`,maxWidth:`800px`},children:[h.jsx(u,{label:t(`story.input_width_xs`),children:h.jsx(f,{...e,width:`xs`,placeholder:`000`})}),h.jsx(u,{label:t(`story.input_width_sm`),children:h.jsx(f,{...e,width:`sm`,placeholder:`000-0000`})}),h.jsx(u,{label:t(`story.input_width_md`),children:h.jsx(f,{...e,width:`md`,placeholder:t(`story.input_placeholder_name`)})}),h.jsx(u,{label:t(`story.input_width_lg`),children:h.jsx(f,{...e,width:`lg`,placeholder:t(`story.input_placeholder_company`)})}),h.jsx(u,{label:t(`story.input_width_custom`),children:h.jsx(f,{...e,width:`8ch`,placeholder:`12345678`})})]})}},D=[`Default`,`SelectLike`,`Clearable`,`Outline`,`Ghost`,`Danger`,`Disabled`,`FullWidth`,`SearchIndicator`,`CustomWidth`],_.parameters={..._.parameters,docs:{..._.parameters?.docs,source:{originalSource:`{
  render: function Render(args) {
    const { t } = useTranslation(ALL_NAMESPACES);
    return (
      <Label label={t("story.input_label_name")}>
        <Input {...args} placeholder={t("story.input_placeholder_name")} />
      </Label>
    );
  },
}`,..._.parameters?.docs?.source}}},v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{originalSource:`{
  render: function Render(args) {
    const { t } = useTranslation(ALL_NAMESPACES);
    const handleClick = () => alert("Dropdown or Modal would open here!");
    return (
      <Label label={t("story.input_label_dept")}>
        <Input
          {...args}
          placeholder={t("story.input_placeholder_dept")}
          onClick={handleClick}
          onRightIconClick={(e: React.MouseEvent) => {
            e.stopPropagation(); // Prevent duplicate alert
            handleClick();
          }}
          readOnly={true}
          style={{ cursor: "pointer" }}
        />
      </Label>
    );
  },
  args: {
    rightIcon: "ChevronDownIcon",
  },
}`,...v.parameters?.docs?.source}}},y.parameters={...y.parameters,docs:{...y.parameters?.docs,source:{originalSource:`{
  render: function Render(args) {
    const { t } = useTranslation(ALL_NAMESPACES);
    // 消すボタンを持つ入力欄を Label で囲むと、ボタンの名前まで入力欄の名前に入る（「Keyword Clear」）。
    // 見出しの文字だけを aria-labelledby で指す（T442）
    const labelId = React.useId();
    return (
      <Label label={<span id={labelId}>{t("story.input_label_keyword")}</span>}>
        <Input
          {...args}
          aria-labelledby={labelId}
          allowClear
          placeholder={t("story.input_placeholder_keyword")}
          defaultValue={t("story.input_value_keyword")}
        />
      </Label>
    );
  },
}`,...y.parameters?.docs?.source}}},b.parameters={...b.parameters,docs:{...b.parameters?.docs,source:{originalSource:`{
  render: function Render(args) {
    const { t } = useTranslation(ALL_NAMESPACES);
    return (
      <Label label={t("story.input_label_company")}>
        <Input {...args} placeholder={t("story.input_placeholder_company")} />
      </Label>
    );
  },
  args: {
    variant: "outline",
  },
}`,...b.parameters?.docs?.source}}},x.parameters={...x.parameters,docs:{...x.parameters?.docs,source:{originalSource:`{
  render: function Render(args) {
    const { t } = useTranslation(ALL_NAMESPACES);
    return (
      <Label label={t("story.input_label_remarks")}>
        <Input {...args} placeholder={t("story.input_placeholder_remarks")} />
      </Label>
    );
  },
  args: {
    variant: "ghost",
  },
}`,...x.parameters?.docs?.source}}},S.parameters={...S.parameters,docs:{...S.parameters?.docs,source:{originalSource:`{
  render: function Render(args) {
    const { t } = useTranslation(ALL_NAMESPACES);
    return (
      // エラー文は \`error\` で渡す。入力欄の \`aria-describedby\` がエラー文を指し、\`aria-invalid\` が付く。
      // Label ＋ Input ＋ 別に置いた FieldError、という組み方だと、見た目は同じでも入力欄から辿れない（T316）。
      <Input
        {...args}
        label={t("story.input_label_email")}
        required
        error={t("story.input_error_email")}
        placeholder={t("story.input_placeholder_email")}
        defaultValue="invalid-email@"
      />
    );
  },
}`,...S.parameters?.docs?.source}}},C.parameters={...C.parameters,docs:{...C.parameters?.docs,source:{originalSource:`{
  render: function Render(args) {
    const { t } = useTranslation(ALL_NAMESPACES);
    return (
      <Label label={t("story.input_label_userid")}>
        <Input {...args} placeholder={t("story.input_placeholder_userid")} />
      </Label>
    );
  },
  args: {
    disabled: true,
  },
}`,...C.parameters?.docs?.source}}},w.parameters={...w.parameters,docs:{...w.parameters?.docs,source:{originalSource:`{
  render: function Render(args) {
    const { t } = useTranslation(ALL_NAMESPACES);
    return (
      <Label label={t("story.input_label_contact")} style={{ width: "100%" }}>
        <Input {...args} placeholder={t("story.input_placeholder_contact")} />
      </Label>
    );
  },
  args: {
    fullWidth: true,
  },
  parameters: {
    layout: "padded",
  },
}`,...w.parameters?.docs?.source}}},T.parameters={...T.parameters,docs:{...T.parameters?.docs,source:{originalSource:`{
  render: function Render(args) {
    const { t } = useTranslation(ALL_NAMESPACES);
    return (
      <Label label={t("story.input_label_search")}>
        <Input {...args} placeholder={t("story.input_placeholder_search")} />
      </Label>
    );
  },
  args: {
    leftIcon: "SearchIcon",
  },
}`,...T.parameters?.docs?.source}}},E.parameters={...E.parameters,docs:{...E.parameters?.docs,source:{originalSource:`{
  render: function Render(args) {
    const { t } = useTranslation(ALL_NAMESPACES);
    return (
      <div style={{ display: "flex", flexDirection: "column", gap: "24px", width: "100%", maxWidth: "800px" }}>
        <Label label={t("story.input_width_xs")}>
          <Input {...args} width="xs" placeholder="000" />
        </Label>
        <Label label={t("story.input_width_sm")}>
          <Input {...args} width="sm" placeholder="000-0000" />
        </Label>
        <Label label={t("story.input_width_md")}>
          <Input {...args} width="md" placeholder={t("story.input_placeholder_name")} />
        </Label>
        <Label label={t("story.input_width_lg")}>
          <Input {...args} width="lg" placeholder={t("story.input_placeholder_company")} />
        </Label>
        <Label label={t("story.input_width_custom")}>
          <Input {...args} width="8ch" placeholder="12345678" />
        </Label>
      </div>
    );
  },
}`,...E.parameters?.docs?.source}}}})))()}export{w as a,b as c,C as i,T as l,E as n,x as o,S as r,p as s,y as t,O as u};