"use client";
import{n as e,r as t}from"./rolldown-runtime-Dxh6kD9_.js";import{Ln as n,On as r,Rn as i,Vn as a,zn as o}from"./iframe-BH5xGdKt.js";import{n as s,t as c}from"./Icon-wGs-ZwRN.js";import{a as l,c as u,i as d,n as f,o as p,r as m,s as h,t as g}from"./Timeline-BnLFBkEl.js";var _=t({Alternate:()=>x,LeftAligned:()=>b,RightAligned:()=>C,WithIcons:()=>S,__namedExportsOrder:()=>w,default:()=>y}),v,y,b,x,S,C,w;function T(){return(T=e((()=>{o(),i(),s(),u(),v=r(),y={title:`Components/Data Structures/Timeline`,component:g},b={args:{align:`left`},render:function(e){let{t}=a(n);return v.jsxs(g,{...e,children:[v.jsxs(d,{children:[v.jsxs(h,{children:[v.jsx(p,{intent:`primary`}),v.jsx(f,{})]}),v.jsx(m,{children:t(`story.timeline_eat`)})]}),v.jsxs(d,{children:[v.jsxs(h,{children:[v.jsx(p,{intent:`neutral`}),v.jsx(f,{})]}),v.jsx(m,{children:t(`story.timeline_code`)})]}),v.jsxs(d,{children:[v.jsxs(h,{children:[v.jsx(p,{intent:`success`}),v.jsx(f,{})]}),v.jsx(m,{children:t(`story.timeline_sleep`)})]}),v.jsxs(d,{children:[v.jsx(h,{children:v.jsx(p,{})}),v.jsx(m,{children:t(`story.timeline_repeat`)})]})]})}},x={args:{align:`alternate`},render:function(e){let{t}=a(n);return v.jsxs(g,{...e,children:[v.jsxs(d,{children:[v.jsx(l,{children:`09:00 AM`}),v.jsxs(h,{children:[v.jsx(p,{intent:`primary`}),v.jsx(f,{})]}),v.jsx(m,{children:t(`story.timeline_eat`)})]}),v.jsxs(d,{children:[v.jsx(l,{children:`10:00 AM`}),v.jsxs(h,{children:[v.jsx(p,{intent:`neutral`}),v.jsx(f,{})]}),v.jsx(m,{children:t(`story.timeline_code`)})]}),v.jsxs(d,{children:[v.jsx(l,{children:`12:00 PM`}),v.jsxs(h,{children:[v.jsx(p,{intent:`success`}),v.jsx(f,{})]}),v.jsx(m,{children:t(`story.timeline_sleep`)})]})]})}},S={render:function(e){let{t}=a(n);return v.jsxs(g,{...e,children:[v.jsxs(d,{children:[v.jsxs(h,{children:[v.jsx(p,{intent:`primary`,children:v.jsx(c,{name:`CheckIcon`,size:`sm`})}),v.jsx(f,{})]}),v.jsx(m,{children:t(`story.timeline_step1_comp`)})]}),v.jsxs(d,{children:[v.jsxs(h,{children:[v.jsx(p,{intent:`neutral`,children:v.jsx(c,{name:`CircleIcon`,size:`sm`})}),v.jsx(f,{})]}),v.jsx(m,{children:t(`story.timeline_step2_proc`)})]}),v.jsxs(d,{children:[v.jsx(h,{children:v.jsx(p,{intent:`danger`,children:v.jsx(c,{name:`CloseIcon`,size:`sm`})})}),v.jsx(m,{children:t(`story.timeline_step3_err`)})]})]})}},C={...b,args:{align:`right`}},w=[`LeftAligned`,`Alternate`,`WithIcons`,`RightAligned`],b.parameters={...b.parameters,docs:{...b.parameters?.docs,source:{originalSource:`{
  args: {
    align: "left",
  },
  render: function Render(args) {
    const { t } = useTranslation(ALL_NAMESPACES);
    return (
      <Timeline {...args}>
        <TimelineItem>
          <TimelineSeparator>
            <TimelinePoint intent="primary" />
            <TimelineConnector />
          </TimelineSeparator>
          <TimelineContent>{t("story.timeline_eat")}</TimelineContent>
        </TimelineItem>
        <TimelineItem>
          <TimelineSeparator>
            <TimelinePoint intent="neutral" />
            <TimelineConnector />
          </TimelineSeparator>
          <TimelineContent>{t("story.timeline_code")}</TimelineContent>
        </TimelineItem>
        <TimelineItem>
          <TimelineSeparator>
            <TimelinePoint intent="success" />
            <TimelineConnector />
          </TimelineSeparator>
          <TimelineContent>{t("story.timeline_sleep")}</TimelineContent>
        </TimelineItem>
        <TimelineItem>
          <TimelineSeparator>
            <TimelinePoint />
          </TimelineSeparator>
          <TimelineContent>{t("story.timeline_repeat")}</TimelineContent>
        </TimelineItem>
      </Timeline>
    );
  },
}`,...b.parameters?.docs?.source}}},x.parameters={...x.parameters,docs:{...x.parameters?.docs,source:{originalSource:`{
  args: {
    align: "alternate",
  },
  render: function Render(args) {
    const { t } = useTranslation(ALL_NAMESPACES);
    return (
      <Timeline {...args}>
        <TimelineItem>
          <TimelineOppositeContent>09:00 AM</TimelineOppositeContent>
          <TimelineSeparator>
            <TimelinePoint intent="primary" />
            <TimelineConnector />
          </TimelineSeparator>
          <TimelineContent>{t("story.timeline_eat")}</TimelineContent>
        </TimelineItem>
        <TimelineItem>
          <TimelineOppositeContent>10:00 AM</TimelineOppositeContent>
          <TimelineSeparator>
            <TimelinePoint intent="neutral" />
            <TimelineConnector />
          </TimelineSeparator>
          <TimelineContent>{t("story.timeline_code")}</TimelineContent>
        </TimelineItem>
        <TimelineItem>
          <TimelineOppositeContent>12:00 PM</TimelineOppositeContent>
          <TimelineSeparator>
            <TimelinePoint intent="success" />
            <TimelineConnector />
          </TimelineSeparator>
          <TimelineContent>{t("story.timeline_sleep")}</TimelineContent>
        </TimelineItem>
      </Timeline>
    );
  },
}`,...x.parameters?.docs?.source}}},S.parameters={...S.parameters,docs:{...S.parameters?.docs,source:{originalSource:`{
  render: function Render(args) {
    const { t } = useTranslation(ALL_NAMESPACES);
    return (
      <Timeline {...args}>
        <TimelineItem>
          <TimelineSeparator>
            <TimelinePoint intent="primary">
              <Icon name="CheckIcon" size="sm" />
            </TimelinePoint>
            <TimelineConnector />
          </TimelineSeparator>
          <TimelineContent>{t("story.timeline_step1_comp")}</TimelineContent>
        </TimelineItem>
        <TimelineItem>
          <TimelineSeparator>
            <TimelinePoint intent="neutral">
              <Icon name="CircleIcon" size="sm" />
            </TimelinePoint>
            <TimelineConnector />
          </TimelineSeparator>
          <TimelineContent>{t("story.timeline_step2_proc")}</TimelineContent>
        </TimelineItem>
        <TimelineItem>
          <TimelineSeparator>
            <TimelinePoint intent="danger">
              <Icon name="CloseIcon" size="sm" />
            </TimelinePoint>
          </TimelineSeparator>
          <TimelineContent>{t("story.timeline_step3_err")}</TimelineContent>
        </TimelineItem>
      </Timeline>
    );
  },
}`,...S.parameters?.docs?.source}}},C.parameters={...C.parameters,docs:{...C.parameters?.docs,source:{originalSource:`{
  ...LeftAligned,
  args: {
    align: "right",
  },
}`,...C.parameters?.docs?.source}}}})))()}export{T as a,S as i,b as n,_ as r,x as t};