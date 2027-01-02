"use client";
import{n,r}from"./rolldown-runtime-Dxh6kD9_.js";import{An as e,Bn as d,Ir as i,Lr as a,Rr as o,Un as s,Vn as c,zn as l}from"./iframe-D8bTw1uu.js";import{n as u,t}from"./Text-DakNlzSq.js";var f=r({BoldText:()=>x,ExLargeText:()=>g,ExSmallText:()=>b,HighlightText:()=>C,LargeText:()=>_,LineClamp:()=>w,MediumText:()=>v,SmallText:()=>y,StrikethroughText:()=>S,__namedExportsOrder:()=>T,default:()=>h}),p,m,h,g,_,v,y,b,x,S,C,w,T;function E(){return(E=n((()=>{a(),i(),c(),d(),u(),p=e(),o(),{fn:m}=__STORYBOOK_MODULE_TEST__,h={title:`Components/Typography & Icons/Text`,component:t,parameters:{layout:`centered`},argTypes:{color:{control:`select`,options:[`black`,`deepgray`,`gray`,`lightgray`,`white`,`danger`,`primary`,`success`,`warning`,`info`]}},args:{onClick:m()}},g={render:n=>{let{t:r}=s(l);return p.jsx(t,{...n,content:r(`story.paragraph_exlarge`)})},args:{size:`xl`,weight:`normal`,lineHeight:`normal-latn`,fontStyle:`normal`}},_={render:n=>{let{t:r}=s(l);return p.jsx(t,{...n,content:r(`story.paragraph_large`)})},args:{size:`lg`,weight:`normal`,lineHeight:`normal-latn`,fontStyle:`normal`}},v={render:n=>{let{t:r}=s(l);return p.jsx(t,{...n,content:r(`story.paragraph_medium`)})},args:{size:`md`,weight:`normal`,lineHeight:`normal-latn`,fontStyle:`normal`}},y={render:n=>{let{t:r}=s(l);return p.jsx(t,{...n,content:r(`story.paragraph_small`)})},args:{size:`sm`,weight:`normal`,lineHeight:`normal-latn`,fontStyle:`normal`}},b={render:n=>{let{t:r}=s(l);return p.jsx(t,{...n,content:r(`story.paragraph_exsmall`)})},args:{size:`xs`,weight:`normal`,lineHeight:`normal-latn`,fontStyle:`normal`}},x={render:n=>{let{t:r}=s(l);return p.jsx(t,{...n,content:r(`story.paragraph_bold`)})},args:{size:`md`,weight:`bold`}},S={render:n=>{let{t:r}=s(l);return p.jsx(t,{...n,content:r(`story.paragraph_strikethrough`)})},args:{size:`md`,decoration:`line-through`}},C={render:n=>{let{t:r}=s(l);return p.jsx(t,{...n,content:r(`story.paragraph_highlight`)})},args:{size:`md`,decoration:`highlight`}},w={render:n=>{let{t:r}=s(l);return p.jsx(`div`,{style:{maxWidth:`22rem`},children:p.jsx(t,{...n,content:r(`story.paragraph_clamp_body`)})})},args:{size:`md`,lineClamp:3}},T=[`ExLargeText`,`LargeText`,`MediumText`,`SmallText`,`ExSmallText`,`BoldText`,`StrikethroughText`,`HighlightText`,`LineClamp`],g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{
  render: (args: React.ComponentProps<typeof Text>) => {
    const { t } = useTranslation(ALL_NAMESPACES);
    return <Text {...args} content={t('story.paragraph_exlarge')} />;
  },
  args: {
    size: "xl",
    weight: \`normal\`,
    lineHeight: \`normal-latn\`,
    fontStyle: \`normal\`,
  }
}`,...g.parameters?.docs?.source}}},_.parameters={..._.parameters,docs:{..._.parameters?.docs,source:{originalSource:`{
  render: (args: React.ComponentProps<typeof Text>) => {
    const { t } = useTranslation(ALL_NAMESPACES);
    return <Text {...args} content={t('story.paragraph_large')} />;
  },
  args: {
    size: "lg",
    weight: \`normal\`,
    lineHeight: \`normal-latn\`,
    fontStyle: \`normal\`,
  }
}`,..._.parameters?.docs?.source}}},v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{originalSource:`{
  render: (args: React.ComponentProps<typeof Text>) => {
    const { t } = useTranslation(ALL_NAMESPACES);
    return <Text {...args} content={t('story.paragraph_medium')} />;
  },
  args: {
    size: "md",
    weight: \`normal\`,
    lineHeight: \`normal-latn\`,
    fontStyle: \`normal\`,
  }
}`,...v.parameters?.docs?.source}}},y.parameters={...y.parameters,docs:{...y.parameters?.docs,source:{originalSource:`{
  render: (args: React.ComponentProps<typeof Text>) => {
    const { t } = useTranslation(ALL_NAMESPACES);
    return <Text {...args} content={t('story.paragraph_small')} />;
  },
  args: {
    size: "sm",
    weight: \`normal\`,
    lineHeight: \`normal-latn\`,
    fontStyle: \`normal\`,
  }
}`,...y.parameters?.docs?.source}}},b.parameters={...b.parameters,docs:{...b.parameters?.docs,source:{originalSource:`{
  render: (args: React.ComponentProps<typeof Text>) => {
    const { t } = useTranslation(ALL_NAMESPACES);
    return <Text {...args} content={t('story.paragraph_exsmall')} />;
  },
  args: {
    size: "xs",
    weight: \`normal\`,
    lineHeight: \`normal-latn\`,
    fontStyle: \`normal\`,
  }
}`,...b.parameters?.docs?.source}}},x.parameters={...x.parameters,docs:{...x.parameters?.docs,source:{originalSource:`{
  render: (args: React.ComponentProps<typeof Text>) => {
    const { t } = useTranslation(ALL_NAMESPACES);
    return <Text {...args} content={t('story.paragraph_bold')} />;
  },
  args: {
    size: "md",
    weight: "bold",
  }
}`,...x.parameters?.docs?.source}}},S.parameters={...S.parameters,docs:{...S.parameters?.docs,source:{originalSource:`{
  render: (args: React.ComponentProps<typeof Text>) => {
    const { t } = useTranslation(ALL_NAMESPACES);
    return <Text {...args} content={t('story.paragraph_strikethrough')} />;
  },
  args: {
    size: "md",
    decoration: "line-through",
  }
}`,...S.parameters?.docs?.source}}},C.parameters={...C.parameters,docs:{...C.parameters?.docs,source:{originalSource:`{
  render: (args: React.ComponentProps<typeof Text>) => {
    const { t } = useTranslation(ALL_NAMESPACES);
    return <Text {...args} content={t('story.paragraph_highlight')} />;
  },
  args: {
    size: "md",
    decoration: "highlight",
  }
}`,...C.parameters?.docs?.source}}},w.parameters={...w.parameters,docs:{...w.parameters?.docs,source:{originalSource:`{
  render: (args: React.ComponentProps<typeof Text>) => {
    const { t } = useTranslation(ALL_NAMESPACES);
    return (
      <div style={{ maxWidth: "22rem" }}>
        <Text {...args} content={t("story.paragraph_clamp_body")} />
      </div>
    );
  },
  args: {
    size: "md",
    lineClamp: 3,
  },
}`,...w.parameters?.docs?.source}}}})))()}export{y as a,E as c,v as i,C as n,S as o,_ as r,f as s,g as t};