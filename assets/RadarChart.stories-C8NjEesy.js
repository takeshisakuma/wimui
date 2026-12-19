"use client";
import{n as e,r as t}from"./rolldown-runtime-Dxh6kD9_.js";import{Ln as n,On as r,Rn as i,Vn as a,zn as o}from"./iframe-BH5xGdKt.js";import{n as s,t as c}from"./RadarChart-OYS9SgQP.js";var l=t({Default:()=>f,__namedExportsOrder:()=>p,default:()=>d}),u,d,f,p;function m(){return(m=e((()=>{o(),i(),s(),u=r(),d={title:`Components/Visualization/RadarChart`,component:c},f={args:{indexKey:`subject`,keys:[`A`,`B`]},render:function(e){let{t}=a(n),r=[{subject:t(`story.radar_subject_system_design`),A:120,B:110},{subject:t(`story.radar_subject_debugging`),A:98,B:130},{subject:t(`story.radar_subject_testing`),A:86,B:130},{subject:t(`story.radar_subject_review`),A:99,B:100},{subject:t(`story.radar_subject_docs`),A:85,B:90},{subject:t(`story.radar_subject_mentoring`),A:65,B:85}];return u.jsx(c,{...e,data:r,title:t(`story.chart_user_skills`)})}},p=[`Default`],f.parameters={...f.parameters,docs:{...f.parameters?.docs,source:{originalSource:`{
  args: {
    indexKey: "subject",
    keys: ["A", "B"],
  },
  render: function Render(args) {
    const { t } = useTranslation(ALL_NAMESPACES);
    // 軸は「何を比べているのか」が読める実在の評価軸にする（DESIGN.md realism）。
    const data = [
      { subject: t("story.radar_subject_system_design"), A: 120, B: 110 },
      { subject: t("story.radar_subject_debugging"), A: 98, B: 130 },
      { subject: t("story.radar_subject_testing"), A: 86, B: 130 },
      { subject: t("story.radar_subject_review"), A: 99, B: 100 },
      { subject: t("story.radar_subject_docs"), A: 85, B: 90 },
      { subject: t("story.radar_subject_mentoring"), A: 65, B: 85 },
    ];
    return <RadarChart {...args} data={data} title={t("story.chart_user_skills")} />;
  },
}`,...f.parameters?.docs?.source}}}})))()}export{m as n,l as t};