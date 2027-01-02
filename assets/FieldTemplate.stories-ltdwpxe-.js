"use client";
import{a,n,r}from"./rolldown-runtime-Dxh6kD9_.js";import{An as u,Bn as i,Ir as e,Un as o,Vn as s,zn as c}from"./iframe-D8bTw1uu.js";import{n as l,t}from"./FieldTemplate-CPr7eJxv.js";import{n as d,t as f}from"./Input-DIneHezY.js";var p=r({Default:()=>_,Horizontal:()=>v,NoLabel:()=>b,WithError:()=>y,__namedExportsOrder:()=>x,default:()=>g}),m,h,g,_,v,y,b,x;function S(){return(S=n((()=>{m=a(e(),1),s(),i(),l(),d(),h=u(),g={title:`Components/Form Layout/FieldTemplate`,component:t},_={render:function(a){let{t:n}=o(c),r=m.useId();return h.jsx(t,{...a,label:a.label||n(`doc.ft_email_label`),htmlFor:r,children:h.jsx(f,{id:r,placeholder:`example@example.com`,fullWidth:!0})})},args:{required:!0}},v={render:function(a){let{t:n}=o(c),r=m.useId();return h.jsx(t,{...a,label:n(`doc.ft_email_label`),layout:`horizontal`,htmlFor:r,children:h.jsx(f,{id:r,placeholder:`example@example.com`,fullWidth:!0})})},args:{..._.args}},y={render:function(a){let{t:n}=o(c),r=m.useId(),u=m.useId();return h.jsx(t,{...a,label:n(`doc.ft_email_label`),error:n(`doc.ft_email_error`),htmlFor:r,errorId:u,children:h.jsx(f,{id:r,placeholder:`example@example.com`,fullWidth:!0,intent:`danger`,"aria-describedby":u})})},args:{..._.args}},b={render:function(a){let{t:n}=o(c);return h.jsx(t,{...a,children:h.jsx(f,{placeholder:n(`doc.ft_no_label`),fullWidth:!0})})},args:{}},x=[`Default`,`Horizontal`,`WithError`,`NoLabel`],_.parameters={..._.parameters,docs:{..._.parameters?.docs,source:{originalSource:`{
  render: function Render(args) {
    const { t } = useTranslation(ALL_NAMESPACES);
    const fieldId = useId();
    return (
      // FieldTemplate は枠だけで、中の入力欄を知らない。ラベルは \`htmlFor\` と入力欄の \`id\` で結ぶ
      // （結ばないと、入力欄の名前がプレースホルダだけになる）。
      <FieldTemplate {...args} label={args.label || t("doc.ft_email_label")} htmlFor={fieldId}>
        <Input id={fieldId} placeholder="example@example.com" fullWidth />
      </FieldTemplate>
    );
  },
  args: {
    required: true,
  },
}`,..._.parameters?.docs?.source}}},v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{originalSource:`{
  render: function Render(args) {
    const { t } = useTranslation(ALL_NAMESPACES);
    const fieldId = useId();
    return (
      <FieldTemplate {...args} label={t("doc.ft_email_label")} layout="horizontal" htmlFor={fieldId}>
        <Input id={fieldId} placeholder="example@example.com" fullWidth />
      </FieldTemplate>
    );
  },
  args: {
    ...Default.args,
  },
}`,...v.parameters?.docs?.source}}},y.parameters={...y.parameters,docs:{...y.parameters?.docs,source:{originalSource:`{
  render: function Render(args) {
    const { t } = useTranslation(ALL_NAMESPACES);
    const fieldId = useId();
    const errorId = useId();
    return (
      // FieldTemplate は枠だけなので、中の入力欄とラベル・エラー文は自分で結ぶ: \`htmlFor\` と \`id\`、\`errorId\` を渡し、
      // 入力欄の \`aria-describedby\` に同じ id を、\`intent="danger"\`（\`aria-invalid\`）と一緒に付ける（T316）。
      <FieldTemplate {...args} label={t("doc.ft_email_label")} error={t("doc.ft_email_error")} htmlFor={fieldId} errorId={errorId}>
        <Input id={fieldId} placeholder="example@example.com" fullWidth intent="danger" aria-describedby={errorId} />
      </FieldTemplate>
    );
  },
  args: {
    ...Default.args,
  },
}`,...y.parameters?.docs?.source}}},b.parameters={...b.parameters,docs:{...b.parameters?.docs,source:{originalSource:`{
  render: function Render(args) {
    const { t } = useTranslation(ALL_NAMESPACES);
    return (
      <FieldTemplate {...args}>
        <Input placeholder={t("doc.ft_no_label")} fullWidth />
      </FieldTemplate>
    );
  },
  args: {},
}`,...b.parameters?.docs?.source}}}})))()}export{y as a,b as i,p as n,S as o,v as r,_ as t};