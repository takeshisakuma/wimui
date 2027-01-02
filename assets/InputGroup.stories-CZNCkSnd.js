"use client";
import{n,r}from"./rolldown-runtime-Dxh6kD9_.js";import{An as e,Bn as l,Ir as i,Un as a,Vn as o,zn as s}from"./iframe-D8bTw1uu.js";import{n as c,t}from"./Button-DQ0ARmtm.js";import{n as u,t as d}from"./Input-DIneHezY.js";import{n as f,r as p,t as m}from"./InputGroup-DHVCnLO4.js";var h=r({Basic:()=>v,Disabled:()=>S,FullWidth:()=>C,MultipleAddons:()=>x,Suffix:()=>b,WithButton:()=>y,__namedExportsOrder:()=>w,default:()=>_}),g,_,v,y,b,x,S,C,w;function T(){return(T=n((()=>{i(),c(),u(),p(),o(),l(),g=e(),_={title:`Components/Form Layout/InputGroup`,component:m,parameters:{layout:`centered`}},v={render:n=>g.jsxs(m,{...n,children:[g.jsx(f,{children:`@`}),g.jsx(d,{placeholder:`username`})]})},y={render:function(n){let{t:r}=a(s);return g.jsxs(m,{...n,children:[g.jsx(d,{placeholder:r(`story.inputgroup_placeholder_subject`)}),g.jsx(t,{variant:`solid`,icon:`SearchIcon`,children:r(`action.search`)})]})}},b={render:function(n){let{t:r}=a(s);return g.jsxs(m,{...n,children:[g.jsx(d,{placeholder:r(`story.inputgroup_placeholder_username`)}),g.jsx(f,{children:`@example.com`})]})}},x={render:function(n){let{t:r}=a(s);return g.jsxs(m,{...n,children:[g.jsx(f,{children:`$`}),g.jsx(f,{children:`0.00`}),g.jsx(d,{placeholder:r(`story.inputgroup_placeholder_price`)}),g.jsx(f,{children:`.00`})]})}},S={render:function(n){let{t:r}=a(s);return g.jsxs(m,{...n,children:[g.jsx(f,{children:`@`}),g.jsx(d,{placeholder:r(`story.inputgroup_placeholder_username`),defaultValue:`johndoe`,disabled:!0})]})}},C={args:{fullWidth:!0},render:function(n){let{t:r}=a(s);return g.jsx(`div`,{style:{width:`100%`,maxWidth:`600px`},children:g.jsxs(m,{...n,children:[g.jsx(f,{children:r(`action.search`)}),g.jsx(d,{placeholder:r(`story.inputgroup_placeholder_message`)}),g.jsx(t,{variant:`solid`,children:r(`story.inputgroup_go`)})]})})}},w=[`Basic`,`WithButton`,`Suffix`,`MultipleAddons`,`Disabled`,`FullWidth`],v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{originalSource:`{
  render: (args) => (
    <InputGroup {...args}>
      <InputGroupText>@</InputGroupText>
      <Input placeholder="username" />
    </InputGroup>
  ),
}`,...v.parameters?.docs?.source}}},y.parameters={...y.parameters,docs:{...y.parameters?.docs,source:{originalSource:`{
  render: function Render(args) {
    const { t } = useTranslation(ALL_NAMESPACES);
    return (
      <InputGroup {...args}>
        <Input placeholder={t("story.inputgroup_placeholder_subject")} />
        <Button variant="solid" icon="SearchIcon">{t("action.search")}</Button>
      </InputGroup>
    );
  },
}`,...y.parameters?.docs?.source}}},b.parameters={...b.parameters,docs:{...b.parameters?.docs,source:{originalSource:`{
  render: function Render(args) {
    const { t } = useTranslation(ALL_NAMESPACES);
    return (
      <InputGroup {...args}>
        <Input placeholder={t("story.inputgroup_placeholder_username")} />
        <InputGroupText>@example.com</InputGroupText>
      </InputGroup>
    );
  },
}`,...b.parameters?.docs?.source}}},x.parameters={...x.parameters,docs:{...x.parameters?.docs,source:{originalSource:`{
  render: function Render(args) {
    const { t } = useTranslation(ALL_NAMESPACES);
    return (
      <InputGroup {...args}>
        <InputGroupText>$</InputGroupText>
        <InputGroupText>0.00</InputGroupText>
        <Input placeholder={t("story.inputgroup_placeholder_price")} />
        <InputGroupText>.00</InputGroupText>
      </InputGroup>
    );
  },
}`,...x.parameters?.docs?.source}}},S.parameters={...S.parameters,docs:{...S.parameters?.docs,source:{originalSource:`{
  render: function Render(args) {
    const { t } = useTranslation(ALL_NAMESPACES);
    return (
      <InputGroup {...args}>
        <InputGroupText>@</InputGroupText>
        <Input
          placeholder={t("story.inputgroup_placeholder_username")}
          defaultValue="johndoe"
          disabled
        />
      </InputGroup>
    );
  },
}`,...S.parameters?.docs?.source}}},C.parameters={...C.parameters,docs:{...C.parameters?.docs,source:{originalSource:`{
  args: {
    fullWidth: true,
  },
  render: function Render(args) {
    const { t } = useTranslation(ALL_NAMESPACES);
    return (
      <div style={{ width: "100%", maxWidth: "600px" }}>
        <InputGroup {...args}>
          <InputGroupText>{t("action.search")}</InputGroupText>
          <Input placeholder={t("story.inputgroup_placeholder_message")} />
          <Button variant="solid">{t("story.inputgroup_go")}</Button>
        </InputGroup>
      </div>
    );
  },
}`,...C.parameters?.docs?.source}}}})))()}export{b as a,x as i,C as n,y as o,h as r,T as s,v as t};