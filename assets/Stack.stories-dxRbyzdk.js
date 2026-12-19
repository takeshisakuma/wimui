"use client";
import{n as e,r as t}from"./rolldown-runtime-Dxh6kD9_.js";import{Ln as n,On as r,Pr as i,Rn as a,Vn as o,zn as s}from"./iframe-BH5xGdKt.js";import{n as c,t as l}from"./Stack-D_NgbIL9.js";import{r as u,t as d}from"./DemoCell-ChT6GkDd.js";var f=t({Alignment:()=>_,Default:()=>h,Row:()=>g,SpacingTokens:()=>v,__namedExportsOrder:()=>y,default:()=>m}),p,m,h,g,_,v,y;function b(){return(b=e((()=>{i(),s(),a(),c(),u(),p=r(),m={title:`Components/Layout/Stack`,component:l,tags:[],argTypes:{direction:{control:`radio`,options:[`row`,`column`]},gap:{control:`select`,options:[`xs`,`sm`,`md`,`lg`,`xl`,10,20,40]}}},h={render:function(e){let{t}=o(n);return p.jsxs(l,{...e,children:[p.jsx(d,{intent:`primary`,children:t(`story.stack_item_1`,`Build`)}),p.jsx(d,{intent:`success`,children:t(`story.stack_item_2`,`Tests`)}),p.jsx(d,{intent:`warning`,children:t(`story.stack_item_3`,`Publish`)})]})},args:{direction:`column`,gap:`md`}},g={render:function(e){let{t}=o(n);return p.jsxs(l,{...e,children:[p.jsx(d,{intent:`primary`,children:t(`story.stack_item_1`,`Build`)}),p.jsx(d,{intent:`success`,children:t(`story.stack_item_2`,`Tests`)}),p.jsx(d,{intent:`warning`,children:t(`story.stack_item_3`,`Publish`)})]})},args:{direction:`row`,gap:`lg`}},_={render:function(){let{t:e}=o(n);return p.jsx(l,{gap:`lg`,children:[`start`,`center`,`end`].map(t=>p.jsxs(l,{gap:`xs`,children:[p.jsxs(`span`,{children:[e(`story.stack_align`,`Align: `),p.jsx(`code`,{children:t})]}),p.jsxs(l,{direction:`row`,gap:`sm`,align:t,children:[p.jsx(d,{intent:`primary`,p:`xs`,children:e(`story.stack_item_1`,`Build`)}),p.jsx(d,{intent:`success`,p:`lg`,children:e(`story.stack_item_2`,`Tests`)}),p.jsx(d,{intent:`warning`,p:`sm`,children:e(`story.stack_item_3`,`Publish`)})]})]},t))})}},v={render:function(){let{t:e}=o(n);return p.jsxs(l,{gap:`xl`,children:[p.jsxs(d,{intent:`neutral`,p:`sm`,children:[e(`story.stack_gap`,`Gap: `),`xl`]}),p.jsxs(l,{direction:`row`,gap:`xs`,children:[p.jsxs(d,{intent:`primary`,p:`sm`,children:[e(`story.stack_gap`,`Gap: `),`xs`]}),p.jsxs(d,{intent:`primary`,p:`sm`,children:[e(`story.stack_gap`,`Gap: `),`xs`]}),p.jsxs(d,{intent:`primary`,p:`sm`,children:[e(`story.stack_gap`,`Gap: `),`xs`]})]}),p.jsxs(l,{direction:`row`,gap:`lg`,children:[p.jsxs(d,{intent:`success`,p:`sm`,children:[e(`story.stack_gap`,`Gap: `),`lg`]}),p.jsxs(d,{intent:`success`,p:`sm`,children:[e(`story.stack_gap`,`Gap: `),`lg`]}),p.jsxs(d,{intent:`success`,p:`sm`,children:[e(`story.stack_gap`,`Gap: `),`lg`]})]})]})}},y=[`Default`,`Row`,`Alignment`,`SpacingTokens`],h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{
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