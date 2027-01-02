"use client";
import{n,r as t}from"./rolldown-runtime-Dxh6kD9_.js";import{An as e,Bn as r,Ir as i,Un as a,Vn as o,zn as s}from"./iframe-D8bTw1uu.js";import{n as c,t as l}from"./Label-DWx_wDdq.js";import{n as u,t as d}from"./FieldError-DqJWrxHU.js";import{n as f,t as p}from"./Textarea-DPgRp8Fs.js";var m=t({Basic:()=>_,Danger:()=>y,Disabled:()=>b,FieldSizingContent:()=>C,FormPattern:()=>w,FullWidth:()=>S,Ghost:()=>v,ReadOnly:()=>x,__namedExportsOrder:()=>T,default:()=>g}),h,g,_,v,y,b,x,S,C,w,T;function E(){return(E=n((()=>{i(),o(),r(),u(),c(),f(),h=e(),g={title:`Components/Basic Inputs/Textarea`,component:p,args:{disabled:!1},argTypes:{disabled:{control:`boolean`},intent:{control:`select`,options:[`default`,`danger`]},variant:{control:`select`,options:[`outline`,`ghost`]},fullWidth:{control:`boolean`},fieldSizing:{control:`select`,options:[`fixed`,`content`]},width:{control:`select`,options:[`xs`,`sm`,`md`,`lg`,`xl`,`100%`,`200px`,`10ch`]}}},_={render:function(n){let{t}=a(s);return h.jsx(l,{label:t(`story.textarea_label_inquiry`),children:h.jsx(p,{...n,placeholder:t(`story.textarea_placeholder_forgot`)})})}},v={render:function(n){let{t}=a(s);return h.jsx(l,{label:t(`story.textarea_label_feedback`),children:h.jsx(p,{...n,placeholder:t(`story.textarea_placeholder_slow`)})})},args:{variant:`ghost`}},y={render:function(n){let{t}=a(s);return h.jsx(p,{...n,label:t(`story.textarea_label_details`),error:t(`story.textarea_error_10chars`),placeholder:t(`story.textarea_placeholder_error`)})}},b={render:function(n){let{t}=a(s);return h.jsx(l,{label:t(`story.textarea_label_remarks`),children:h.jsx(p,{...n,placeholder:t(`story.textarea_placeholder_asap`)})})},args:{disabled:!0}},x={render:function(n){let{t}=a(s);return h.jsx(l,{label:t(`story.textarea_label_remarks`),children:h.jsx(p,{...n,defaultValue:t(`story.textarea_readonly_value`)})})},args:{readOnly:!0}},S={render:function(n){let{t}=a(s);return h.jsx(l,{label:t(`story.textarea_label_message`),children:h.jsx(p,{...n,placeholder:t(`story.textarea_placeholder_thanks`)})})},args:{fullWidth:!0}},C={render:function(n){let{t}=a(s);return h.jsx(l,{label:t(`story.textarea_label_remarks`),children:h.jsx(p,{...n,placeholder:t(`story.textarea_placeholder_urgent`)})})},args:{fieldSizing:`content`}},w={render:function(n){let{t}=a(s);return h.jsxs(`div`,{style:{display:`flex`,flexDirection:`column`,gap:`24px`,maxWidth:`500px`},children:[h.jsxs(`div`,{style:{display:`flex`,flexDirection:`column`,gap:`8px`},children:[h.jsx(l,{htmlFor:`description`,required:!0,label:t(`story.textarea_label_intro`)}),h.jsx(p,{id:`description`,...n,placeholder:t(`story.textarea_placeholder_engineer`),rows:3,fullWidth:!0})]}),h.jsxs(`div`,{style:{display:`flex`,flexDirection:`column`,gap:`8px`},children:[h.jsx(l,{htmlFor:`notes`,label:t(`story.textarea_label_remarks`),showOptional:!0}),h.jsx(p,{id:`notes`,...n,placeholder:t(`story.textarea_placeholder_phone`),rows:2,fullWidth:!0})]}),h.jsxs(`div`,{style:{display:`flex`,flexDirection:`column`,gap:`8px`},children:[h.jsx(l,{htmlFor:`motivation`,required:!0,label:t(`story.textarea_label_motivation`),children:h.jsx(p,{id:`motivation`,...n,intent:`danger`,defaultValue:t(`story.textarea_value_none`),rows:3,fullWidth:!0})}),h.jsx(d,{content:t(`story.textarea_error_long`)})]})]})}},T=[`Basic`,`Ghost`,`Danger`,`Disabled`,`ReadOnly`,`FullWidth`,`FieldSizingContent`,`FormPattern`],_.parameters={..._.parameters,docs:{..._.parameters?.docs,source:{originalSource:`{
  render: function Render(args) {
    const { t } = useTranslation(ALL_NAMESPACES);
    return (
      <Label label={t("story.textarea_label_inquiry")}>
        <Textarea {...args} placeholder={t("story.textarea_placeholder_forgot")} />
      </Label>
    );
  },
}`,..._.parameters?.docs?.source}}},v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{originalSource:`{
  render: function Render(args) {
    const { t } = useTranslation(ALL_NAMESPACES);
    return (
      <Label label={t("story.textarea_label_feedback")}>
        <Textarea {...args} placeholder={t("story.textarea_placeholder_slow")} />
      </Label>
    );
  },
  args: {
    variant: "ghost",
  },
}`,...v.parameters?.docs?.source}}},y.parameters={...y.parameters,docs:{...y.parameters?.docs,source:{originalSource:`{
  render: function Render(args) {
    const { t } = useTranslation(ALL_NAMESPACES);
    return (
      // エラー文は \`error\` で渡す（入力欄から \`aria-describedby\` で辿れる。T316）
      <Textarea
        {...args}
        label={t("story.textarea_label_details")}
        error={t("story.textarea_error_10chars")}
        placeholder={t("story.textarea_placeholder_error")}
      />
    );
  },
}`,...y.parameters?.docs?.source}}},b.parameters={...b.parameters,docs:{...b.parameters?.docs,source:{originalSource:`{
  render: function Render(args) {
    const { t } = useTranslation(ALL_NAMESPACES);
    return (
      <Label label={t("story.textarea_label_remarks")}>
        <Textarea {...args} placeholder={t("story.textarea_placeholder_asap")} />
      </Label>
    );
  },
  args: {
    disabled: true,
  },
}`,...b.parameters?.docs?.source}}},x.parameters={...x.parameters,docs:{...x.parameters?.docs,source:{originalSource:`{
  render: function Render(args) {
    const { t } = useTranslation(ALL_NAMESPACES);
    return (
      <Label label={t("story.textarea_label_remarks")}>
        <Textarea {...args} defaultValue={t("story.textarea_readonly_value")} />
      </Label>
    );
  },
  args: {
    readOnly: true,
  },
}`,...x.parameters?.docs?.source}}},S.parameters={...S.parameters,docs:{...S.parameters?.docs,source:{originalSource:`{
  render: function Render(args) {
    const { t } = useTranslation(ALL_NAMESPACES);
    return (
      <Label label={t("story.textarea_label_message")}>
        <Textarea {...args} placeholder={t("story.textarea_placeholder_thanks")} />
      </Label>
    );
  },
  args: {
    fullWidth: true,
  },
}`,...S.parameters?.docs?.source}}},C.parameters={...C.parameters,docs:{...C.parameters?.docs,source:{originalSource:`{
  render: function Render(args) {
    const { t } = useTranslation(ALL_NAMESPACES);
    return (
      <Label label={t("story.textarea_label_remarks")}>
        <Textarea
          {...args}
          placeholder={t("story.textarea_placeholder_urgent")}
        />
      </Label>
    );
  },
  args: {
    fieldSizing: "content",
  },
}`,...C.parameters?.docs?.source}}},w.parameters={...w.parameters,docs:{...w.parameters?.docs,source:{originalSource:`{
  render: function Render(args) {
    const { t } = useTranslation(ALL_NAMESPACES);
    return (
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          gap: "24px",
          maxWidth: "500px",
        }}
      >
        <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
          <Label htmlFor="description" required label={t("story.textarea_label_intro")} />
          <Textarea
            id="description"
            {...args}
            placeholder={t("story.textarea_placeholder_engineer")}
            rows={3}
            fullWidth
          />
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
          <Label htmlFor="notes" label={t("story.textarea_label_remarks")} showOptional />
          <Textarea
            id="notes"
            {...args}
            placeholder={t("story.textarea_placeholder_phone")}
            rows={2}
            fullWidth
          />
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
          <Label htmlFor="motivation" required label={t("story.textarea_label_motivation")}>
            <Textarea
              id="motivation"
              {...args}
              intent="danger"
              defaultValue={t("story.textarea_value_none")}
              rows={3}
              fullWidth
            />
          </Label>
          <FieldError content={t("story.textarea_error_long")} />
        </div>
      </div>
    );
  },
}`,...w.parameters?.docs?.source}}}})))()}export{v as a,E as c,S as i,y as n,x as o,b as r,m as s,_ as t};