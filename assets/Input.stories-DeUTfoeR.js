"use client";
import{a as e,n as t,r}from"./rolldown-runtime-Dxh6kD9_.js";import{An as l,Bn as i,Ir as a,Un as o,Vn as s,zn as c}from"./iframe-D8bTw1uu.js";import{n,t as u}from"./Label-DWx_wDdq.js";import{n as d,t as f}from"./Input-DIneHezY.js";var p=r({Clearable:()=>y,CustomWidth:()=>D,Danger:()=>S,Default:()=>_,Disabled:()=>C,FullWidth:()=>T,Ghost:()=>x,Outline:()=>b,ReadOnly:()=>w,SearchIndicator:()=>E,SelectLike:()=>v,__namedExportsOrder:()=>O,default:()=>g}),m,h,g,_,v,y,b,x,S,C,w,T,E,D,O;function k(){return(k=t((()=>{m=e(a(),1),s(),i(),d(),n(),h=l(),g={title:`Components/Basic Inputs/Input`,component:f,parameters:{layout:`centered`},args:{width:`md`,fullWidth:!1,disabled:!1},argTypes:{variant:{control:`select`,options:[`default`,`outline`,`ghost`]},intent:{control:`select`,options:[`default`,`danger`]},disabled:{control:`boolean`},leftIcon:{control:`select`,options:[`SearchIcon`]},rightIcon:{control:`select`,options:[`ChevronDownIcon`]},leftIconColor:{control:`select`,options:[`primary`,`secondary`,`tertiary`,`danger`,`success`,`warning`,`info`,`disabled`]},rightIconColor:{control:`select`,options:[`primary`,`secondary`,`tertiary`,`danger`,`success`,`warning`,`info`,`disabled`]},width:{control:`select`,options:[`xs`,`sm`,`md`,`lg`,`xl`,`100%`,`200px`,`10ch`]},fullWidth:{control:`boolean`}}},_={render:function(e){let{t}=o(c);return h.jsx(u,{label:t(`story.input_label_name`),children:h.jsx(f,{...e,placeholder:t(`story.input_placeholder_name`)})})}},v={render:function(e){let{t}=o(c),r=()=>alert(`Dropdown or Modal would open here!`);return h.jsx(u,{label:t(`story.input_label_dept`),children:h.jsx(f,{...e,placeholder:t(`story.input_placeholder_dept`),onClick:r,onRightIconClick:e=>{e.stopPropagation(),r()},readOnly:!0,"aria-haspopup":`dialog`,style:{cursor:`pointer`}})})},args:{rightIcon:`ChevronDownIcon`}},y={render:function(e){let{t}=o(c),r=m.useId();return h.jsx(u,{label:h.jsx(`span`,{id:r,children:t(`story.input_label_keyword`)}),children:h.jsx(f,{...e,"aria-labelledby":r,allowClear:!0,placeholder:t(`story.input_placeholder_keyword`),defaultValue:t(`story.input_value_keyword`)})})}},b={render:function(e){let{t}=o(c);return h.jsx(u,{label:t(`story.input_label_company`),children:h.jsx(f,{...e,placeholder:t(`story.input_placeholder_company`)})})},args:{variant:`outline`}},x={render:function(e){let{t}=o(c);return h.jsx(u,{label:t(`story.input_label_remarks`),children:h.jsx(f,{...e,placeholder:t(`story.input_placeholder_remarks`)})})},args:{variant:`ghost`}},S={render:function(e){let{t}=o(c);return h.jsx(f,{...e,label:t(`story.input_label_email`),required:!0,error:t(`story.input_error_email`),placeholder:t(`story.input_placeholder_email`),defaultValue:`invalid-email@`})}},C={render:function(e){let{t}=o(c);return h.jsx(u,{label:t(`story.input_label_userid`),children:h.jsx(f,{...e,placeholder:t(`story.input_placeholder_userid`)})})},args:{disabled:!0}},w={render:function(e){let{t}=o(c);return h.jsx(u,{label:t(`story.input_label_userid`),children:h.jsx(f,{...e,defaultValue:`wim-2048`})})},args:{readOnly:!0}},T={render:function(e){let{t}=o(c);return h.jsx(u,{label:t(`story.input_label_contact`),style:{width:`100%`},children:h.jsx(f,{...e,placeholder:t(`story.input_placeholder_contact`)})})},args:{fullWidth:!0},parameters:{layout:`padded`}},E={render:function(e){let{t}=o(c);return h.jsx(u,{label:t(`story.input_label_search`),children:h.jsx(f,{...e,placeholder:t(`story.input_placeholder_search`)})})},args:{leftIcon:`SearchIcon`}},D={render:function(e){let{t}=o(c);return h.jsxs(`div`,{style:{display:`flex`,flexDirection:`column`,gap:`24px`,width:`100%`,maxWidth:`800px`},children:[h.jsx(u,{label:t(`story.input_width_xs`),children:h.jsx(f,{...e,width:`xs`,placeholder:`000`})}),h.jsx(u,{label:t(`story.input_width_sm`),children:h.jsx(f,{...e,width:`sm`,placeholder:`000-0000`})}),h.jsx(u,{label:t(`story.input_width_md`),children:h.jsx(f,{...e,width:`md`,placeholder:t(`story.input_placeholder_name`)})}),h.jsx(u,{label:t(`story.input_width_lg`),children:h.jsx(f,{...e,width:`lg`,placeholder:t(`story.input_placeholder_company`)})}),h.jsx(u,{label:t(`story.input_width_custom`),children:h.jsx(f,{...e,width:`8ch`,placeholder:`12345678`})})]})}},O=[`Default`,`SelectLike`,`Clearable`,`Outline`,`Ghost`,`Danger`,`Disabled`,`ReadOnly`,`FullWidth`,`SearchIndicator`,`CustomWidth`],_.parameters={..._.parameters,docs:{..._.parameters?.docs,source:{originalSource:`{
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
          // 打てないだけで、押すと選べる欄。印が無いと、読み取り専用の点線の枠になる
          aria-haspopup="dialog"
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
      <Label label={t("story.input_label_userid")}>
        <Input {...args} defaultValue={"wim-2048"} />
      </Label>
    );
  },
  args: {
    readOnly: true,
  },
}`,...w.parameters?.docs?.source}}},T.parameters={...T.parameters,docs:{...T.parameters?.docs,source:{originalSource:`{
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
}`,...T.parameters?.docs?.source}}},E.parameters={...E.parameters,docs:{...E.parameters?.docs,source:{originalSource:`{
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
}`,...E.parameters?.docs?.source}}},D.parameters={...D.parameters,docs:{...D.parameters?.docs,source:{originalSource:`{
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
}`,...D.parameters?.docs?.source}}}})))()}export{T as a,b as c,k as d,C as i,w as l,D as n,x as o,S as r,p as s,y as t,E as u};