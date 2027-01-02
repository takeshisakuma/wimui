"use client";
import{n,r}from"./rolldown-runtime-Dxh6kD9_.js";import{An as e,Bn as l,Ir as i,Un as a,Vn as o,zn as s}from"./iframe-D8bTw1uu.js";import{n as c,t}from"./Stack-DvKwdXtM.js";import{r as u,t as d}from"./DemoCell-BgnzMZrB.js";var f=r({Alignment:()=>_,Default:()=>h,Row:()=>g,SpacingTokens:()=>v,__namedExportsOrder:()=>y,default:()=>m}),p,m,h,g,_,v,y;function b(){return(b=n((()=>{i(),o(),l(),c(),u(),p=e(),m={title:`Components/Layout/Stack`,component:t,tags:[],argTypes:{direction:{control:`radio`,options:[`row`,`column`]},gap:{control:`select`,options:[`xs`,`sm`,`md`,`lg`,`xl`,10,20,40]}}},h={render:function(n){let{t:r}=a(s);return p.jsxs(t,{...n,children:[p.jsx(d,{intent:`primary`,children:r(`story.stack_item_1`,`Build`)}),p.jsx(d,{intent:`success`,children:r(`story.stack_item_2`,`Tests`)}),p.jsx(d,{intent:`warning`,children:r(`story.stack_item_3`,`Publish`)})]})},args:{direction:`column`,gap:`md`}},g={render:function(n){let{t:r}=a(s);return p.jsxs(t,{...n,children:[p.jsx(d,{intent:`primary`,children:r(`story.stack_item_1`,`Build`)}),p.jsx(d,{intent:`success`,children:r(`story.stack_item_2`,`Tests`)}),p.jsx(d,{intent:`warning`,children:r(`story.stack_item_3`,`Publish`)})]})},args:{direction:`row`,gap:`lg`}},_={render:function(){let{t:n}=a(s);return p.jsx(t,{gap:`lg`,children:[`start`,`center`,`end`].map(r=>p.jsxs(t,{gap:`xs`,children:[p.jsxs(`span`,{children:[n(`story.stack_align`,`Align: `),p.jsx(`code`,{children:r})]}),p.jsxs(t,{direction:`row`,gap:`sm`,align:r,children:[p.jsx(d,{intent:`primary`,p:`xs`,children:n(`story.stack_item_1`,`Build`)}),p.jsx(d,{intent:`success`,p:`lg`,children:n(`story.stack_item_2`,`Tests`)}),p.jsx(d,{intent:`warning`,p:`sm`,children:n(`story.stack_item_3`,`Publish`)})]})]},r))})}},v={render:function(){let{t:n}=a(s);return p.jsxs(t,{gap:`xl`,children:[p.jsxs(d,{intent:`neutral`,p:`sm`,children:[n(`story.stack_gap`,`Gap: `),`xl`]}),p.jsxs(t,{direction:`row`,gap:`xs`,children:[p.jsxs(d,{intent:`primary`,p:`sm`,children:[n(`story.stack_gap`,`Gap: `),`xs`]}),p.jsxs(d,{intent:`primary`,p:`sm`,children:[n(`story.stack_gap`,`Gap: `),`xs`]}),p.jsxs(d,{intent:`primary`,p:`sm`,children:[n(`story.stack_gap`,`Gap: `),`xs`]})]}),p.jsxs(t,{direction:`row`,gap:`lg`,children:[p.jsxs(d,{intent:`success`,p:`sm`,children:[n(`story.stack_gap`,`Gap: `),`lg`]}),p.jsxs(d,{intent:`success`,p:`sm`,children:[n(`story.stack_gap`,`Gap: `),`lg`]}),p.jsxs(d,{intent:`success`,p:`sm`,children:[n(`story.stack_gap`,`Gap: `),`lg`]})]})]})}},y=[`Default`,`Row`,`Alignment`,`SpacingTokens`],h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{
  render: function Render(args) {
    const { t } = useTranslation(ALL_NAMESPACES);
    return (
      <Stack {...args}>
        <DemoCell intent="primary">{t("story.stack_item_1", "Build")}</DemoCell>
        <DemoCell intent="success">{t("story.stack_item_2", "Tests")}</DemoCell>
        <DemoCell intent="warning">{t("story.stack_item_3", "Publish")}</DemoCell>
      </Stack>
    );
  },
  args: {
    direction: "column",
    gap: "md",
  },
}`,...h.parameters?.docs?.source}}},g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{
  render: function Render(args) {
    const { t } = useTranslation(ALL_NAMESPACES);
    return (
      <Stack {...args}>
        <DemoCell intent="primary">{t("story.stack_item_1", "Build")}</DemoCell>
        <DemoCell intent="success">{t("story.stack_item_2", "Tests")}</DemoCell>
        <DemoCell intent="warning">{t("story.stack_item_3", "Publish")}</DemoCell>
      </Stack>
    );
  },
  args: {
    direction: "row",
    gap: "lg",
  },
}`,...g.parameters?.docs?.source}}},_.parameters={..._.parameters,docs:{..._.parameters?.docs,source:{originalSource:`{
  render: function Render() {
    const { t } = useTranslation(ALL_NAMESPACES);
    return (
      <Stack gap="lg">
        {(["start", "center", "end"] as const).map((align) => (
          <Stack key={align} gap="xs">
            <span>
              {t("story.stack_align", "Align: ")}
              <code>{align}</code>
            </span>
            <Stack direction="row" gap="sm" align={align}>
              <DemoCell intent="primary" p="xs">{t("story.stack_item_1", "Build")}</DemoCell>
              <DemoCell intent="success" p="lg">{t("story.stack_item_2", "Tests")}</DemoCell>
              <DemoCell intent="warning" p="sm">{t("story.stack_item_3", "Publish")}</DemoCell>
            </Stack>
          </Stack>
        ))}
      </Stack>
    );
  },
}`,..._.parameters?.docs?.source},description:{story:"`align` は交差軸の揃え。高さの違うセルを横に並べると差が見える。\n`end` はどのストーリーにも写っておらず、変えても VRT が鳴らなかった（2026-12-14 の点検 6）。",..._.parameters?.docs?.description}}},v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{originalSource:`{
  render: function Render() {
    const { t } = useTranslation(ALL_NAMESPACES);
    return (
      <Stack gap="xl">
        <DemoCell intent="neutral" p="sm">
          {t("story.stack_gap", "Gap: ")}xl
        </DemoCell>
        <Stack direction="row" gap="xs">
          <DemoCell intent="primary" p="sm">{t("story.stack_gap", "Gap: ")}xs</DemoCell>
          <DemoCell intent="primary" p="sm">{t("story.stack_gap", "Gap: ")}xs</DemoCell>
          <DemoCell intent="primary" p="sm">{t("story.stack_gap", "Gap: ")}xs</DemoCell>
        </Stack>
        <Stack direction="row" gap="lg">
          <DemoCell intent="success" p="sm">{t("story.stack_gap", "Gap: ")}lg</DemoCell>
          <DemoCell intent="success" p="sm">{t("story.stack_gap", "Gap: ")}lg</DemoCell>
          <DemoCell intent="success" p="sm">{t("story.stack_gap", "Gap: ")}lg</DemoCell>
        </Stack>
      </Stack>
    );
  },
}`,...v.parameters?.docs?.source}}}})))()}export{f as a,v as i,h as n,b as o,g as r,_ as t};