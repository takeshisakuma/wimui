"use client";
import{a,n,r}from"./rolldown-runtime-Dxh6kD9_.js";import{An as u,Bn as i,Ir as e,Un as o,Vn as s,zn as c}from"./iframe-D8bTw1uu.js";import{n as l,t}from"./Checkbox-Cf45IPi4.js";var d=r({Checked:()=>g,Controlled:()=>b,Default:()=>h,Disabled:()=>_,DisabledChecked:()=>v,Indeterminate:()=>y,LongLabel:()=>x,__namedExportsOrder:()=>S,default:()=>m}),f,p,m,h,g,_,v,y,b,x,S;function C(){return(C=n((()=>{f=a(e(),1),s(),i(),l(),p=u(),m={title:`Components/Selection Controls/Checkbox`,component:t,argTypes:{checked:{control:`boolean`},disabled:{control:`boolean`},indeterminate:{control:`boolean`}}},h={render:function(a){let{t:n}=o(c);return p.jsx(t,{...a,children:n(`story.checkbox_accept`)})}},g={render:function(a){let{t:n}=o(c);return p.jsx(t,{...a,onChange:a.onChange??(()=>{}),children:n(`story.checkbox_newsletter`)})},args:{checked:!0}},_={render:function(a){let{t:n}=o(c);return p.jsx(t,{...a,children:n(`story.checkbox_disabled`)})},args:{disabled:!0}},v={render:function(a){let{t:n}=o(c);return p.jsx(t,{...a,onChange:a.onChange??(()=>{}),children:n(`story.checkbox_dis_checked`)})},args:{disabled:!0,checked:!0}},y={render:function(a){let{t:n}=o(c);return p.jsx(t,{...a,onChange:a.onChange??(()=>{}),children:n(`story.checkbox_indeterminate`)})},args:{indeterminate:!0,checked:!0}},b=()=>{let{t:a}=o(c),[n,r]=f.useState(!1);return p.jsx(t,{checked:n,onChange:a=>r(a.target.checked),children:`${a(`story.checkbox_controlled`)}: ${a(n?`story.checkbox_on`:`story.checkbox_off`)}`})},x={render:function(a){let{t:n}=o(c);return p.jsx(t,{...a,children:n(`story.checkbox_long_label`)})}},S=[`Default`,`Checked`,`Disabled`,`DisabledChecked`,`Indeterminate`,`Controlled`,`LongLabel`],h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{
  render: function Render(args) {
    const { t } = useTranslation(ALL_NAMESPACES);
    return <Checkbox {...args}>{t("story.checkbox_accept")}</Checkbox>;
  },
}`,...h.parameters?.docs?.source}}},g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{
  render: function Render(args) {
    const { t } = useTranslation(ALL_NAMESPACES);
    return (
      <Checkbox
        {...args}
        onChange={args.onChange ?? (() => {})}
      >
        {t("story.checkbox_newsletter")}
      </Checkbox>
    );
  },
  args: {
    checked: true,
  },
}`,...g.parameters?.docs?.source}}},_.parameters={..._.parameters,docs:{..._.parameters?.docs,source:{originalSource:`{
  render: function Render(args) {
    const { t } = useTranslation(ALL_NAMESPACES);
    return <Checkbox {...args}>{t("story.checkbox_disabled")}</Checkbox>;
  },
  args: {
    disabled: true,
  },
}`,..._.parameters?.docs?.source}}},v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{originalSource:`{
  render: function Render(args) {
    const { t } = useTranslation(ALL_NAMESPACES);
    return (
      <Checkbox
        {...args}
        onChange={args.onChange ?? (() => {})}
      >
        {t("story.checkbox_dis_checked")}
      </Checkbox>
    );
  },
  args: {
    disabled: true,
    checked: true,
  },
}`,...v.parameters?.docs?.source}}},y.parameters={...y.parameters,docs:{...y.parameters?.docs,source:{originalSource:`{
  render: function Render(args) {
    const { t } = useTranslation(ALL_NAMESPACES);
    return (
      <Checkbox
        {...args}
        onChange={args.onChange ?? (() => {})}
      >
        {t("story.checkbox_indeterminate")}
      </Checkbox>
    );
  },
  args: {
    indeterminate: true,
    checked: true,
  },
}`,...y.parameters?.docs?.source}}},b.parameters={...b.parameters,docs:{...b.parameters?.docs,source:{originalSource:`() => {
  const { t } = useTranslation(ALL_NAMESPACES);
  const [checked, setChecked] = useState(false);
  return (
    <Checkbox
      checked={checked}
      onChange={(e) => setChecked(e.target.checked)}
    >
      {\`\${t("story.checkbox_controlled")}: \${
        checked ? t("story.checkbox_on") : t("story.checkbox_off")
      }\`}
    </Checkbox>
  );
}`,...b.parameters?.docs?.source}}},x.parameters={...x.parameters,docs:{...x.parameters?.docs,source:{originalSource:`{
  render: function Render(args) {
    const { t } = useTranslation(ALL_NAMESPACES);
    return <Checkbox {...args}>{t("story.checkbox_long_label")}</Checkbox>;
  },
}`,...x.parameters?.docs?.source}}}})))()}export{y as a,v as i,g as n,C as o,_ as r,d as t};