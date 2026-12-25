"use client";
import{n as e,r as t}from"./rolldown-runtime-Dxh6kD9_.js";import{Ln as n,On as r,Pr as i,Rn as a,Vn as o,zn as s}from"./iframe-CvmJBRe3.js";import{n as c,t as l}from"./Icon-B54jEslf.js";import{n as u,t as d}from"./Button-D-xQ7ihI.js";import{n as f,t as p}from"./StatusContent-BrjtYzVN.js";var m=t({Default:()=>_,__namedExportsOrder:()=>v,default:()=>g}),h,g,_,v;function y(){return(y=e((()=>{i(),s(),f(),u(),c(),a(),h=r(),g={title:`Components/Internal/StatusContent`,component:p,parameters:{layout:`centered`}},_={render:e=>{let{t}=o(n);return h.jsx(p,{...e,icon:h.jsx(l,{name:`CheckCircleIcon`,size:`lg`}),title:t(`story.statuscontent_title`),description:t(`story.statuscontent_desc`),actions:h.jsxs(h.Fragment,{children:[h.jsx(d,{variant:`solid`,children:t(`story.statuscontent_continue`)}),h.jsx(d,{variant:`outline`,children:t(`story.statuscontent_back`)})]})})}},v=[`Default`],_.parameters={..._.parameters,docs:{..._.parameters?.docs,source:{originalSource:`{
  render: (args) => {
    const { t } = useTranslation(ALL_NAMESPACES);
    return (
      <StatusContent
        {...args}
        icon={<Icon name="CheckCircleIcon" size="lg" />}
        title={t("story.statuscontent_title")}
        description={t("story.statuscontent_desc")}
        actions={
          <>
            <Button variant="solid">{t("story.statuscontent_continue")}</Button>
            <Button variant="outline">{t("story.statuscontent_back")}</Button>
          </>
        }
      />
    );
  },
}`,..._.parameters?.docs?.source}}}})))()}export{m as n,y as r,_ as t};