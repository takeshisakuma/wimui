"use client";
import{n,r}from"./rolldown-runtime-Dxh6kD9_.js";import{An as e,Bn as u,Ir as i,Un as a,Vn as o,zn as s}from"./iframe-D8bTw1uu.js";import{n as c,r as l,t}from"./SourceCitation-CxCDf4AK.js";var d=r({Default:()=>m,List:()=>_,NoLink:()=>g,WithDescription:()=>h,__namedExportsOrder:()=>v,default:()=>p}),f,p,m,h,g,_,v;function y(){return(y=n((()=>{i(),o(),u(),l(),f=e(),p={title:`Components/AI/SourceCitation`,component:t,parameters:{layout:`centered`}},m={render:n=>{let{t:r}=a(s);return f.jsx(t,{...n,title:n.title||r(`story.sourcecitation_react_docs_title`)})},args:{url:`https://react.dev`,index:1}},h={render:n=>{let{t:r}=a(s);return f.jsx(t,{...n,title:n.title||r(`story.sourcecitation_react_docs_title`),description:n.description||r(`story.sourcecitation_react_docs_desc`)})},args:{url:`https://react.dev`,index:1}},g={render:n=>{let{t:r}=a(s);return f.jsx(t,{...n,title:n.title||r(`story.sourcecitation_internal_guide_title`),description:n.description||r(`story.sourcecitation_internal_guide_desc`)})},args:{index:2}},_={render:()=>{let{t:n}=a(s);return f.jsx(c,{sources:[{title:n(`story.sourcecitation_react_docs_title`),url:`https://react.dev`,description:n(`story.sourcecitation_react_docs_desc`)},{title:n(`story.sourcecitation_mdn_docs_title`),url:`https://developer.mozilla.org`,description:n(`story.sourcecitation_mdn_docs_desc`)},{title:n(`story.sourcecitation_ts_handbook_title`),url:`https://www.typescriptlang.org/docs/`}]})}},v=[`Default`,`WithDescription`,`NoLink`,`List`],m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
  render: (args) => {
    const { t } = useTranslation(ALL_NAMESPACES);
    return (
      <SourceCitation
        {...args}
        title={args.title || t("story.sourcecitation_react_docs_title")}
      />
    );
  },
  args: {
    url: "https://react.dev",
    index: 1,
  },
}`,...m.parameters?.docs?.source}}},h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{
  render: (args) => {
    const { t } = useTranslation(ALL_NAMESPACES);
    return (
      <SourceCitation
        {...args}
        title={args.title || t("story.sourcecitation_react_docs_title")}
        description={args.description || t("story.sourcecitation_react_docs_desc")}
      />
    );
  },
  args: {
    url: "https://react.dev",
    index: 1,
  },
}`,...h.parameters?.docs?.source}}},g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{
  render: (args) => {
    const { t } = useTranslation(ALL_NAMESPACES);
    return (
      <SourceCitation
        {...args}
        title={args.title || t("story.sourcecitation_internal_guide_title")}
        description={args.description || t("story.sourcecitation_internal_guide_desc")}
      />
    );
  },
  args: {
    index: 2,
  },
}`,...g.parameters?.docs?.source}}},_.parameters={..._.parameters,docs:{..._.parameters?.docs,source:{originalSource:`{
  render: () => {
    const { t } = useTranslation(ALL_NAMESPACES);
    return (
      <SourceCitationList
        sources={[
          {
            title: t("story.sourcecitation_react_docs_title"),
            url: "https://react.dev",
            description: t("story.sourcecitation_react_docs_desc"),
          },
          {
            title: t("story.sourcecitation_mdn_docs_title"),
            url: "https://developer.mozilla.org",
            description: t("story.sourcecitation_mdn_docs_desc"),
          },
          {
            title: t("story.sourcecitation_ts_handbook_title"),
            url: "https://www.typescriptlang.org/docs/",
          },
        ]}
      />
    );
  },
}`,..._.parameters?.docs?.source}}}})))()}export{h as a,d as i,_ as n,y as o,g as r,m as t};