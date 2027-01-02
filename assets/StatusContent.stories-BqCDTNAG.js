"use client";
import{n,r}from"./rolldown-runtime-Dxh6kD9_.js";import{An as e,Bn as l,Ir as i,Un as a,Vn as o,zn as s}from"./iframe-D8bTw1uu.js";import{n as c,t}from"./Icon-DxgMlC1v.js";import{n as u,t as d}from"./Button-DQ0ARmtm.js";import{n as f,t as p}from"./StatusContent-DlVU4T8q.js";var m=r({Default:()=>_,__namedExportsOrder:()=>v,default:()=>g}),h,g,_,v;function y(){return(y=n((()=>{i(),o(),f(),u(),c(),l(),h=e(),g={title:`Components/Internal/StatusContent`,component:p,parameters:{layout:`centered`}},_={render:n=>{let{t:r}=a(s);return h.jsx(p,{...n,icon:h.jsx(t,{name:`CheckCircleIcon`,size:`lg`}),title:r(`story.statuscontent_title`),description:r(`story.statuscontent_desc`),actions:h.jsxs(h.Fragment,{children:[h.jsx(d,{variant:`solid`,children:r(`story.statuscontent_continue`)}),h.jsx(d,{variant:`outline`,children:r(`story.statuscontent_back`)})]})})}},v=[`Default`],_.parameters={..._.parameters,docs:{..._.parameters?.docs,source:{originalSource:`{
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