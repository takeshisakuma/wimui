"use client";
import{n,r}from"./rolldown-runtime-Dxh6kD9_.js";import{An as e,Bn as u,Un as d,Vn as l,zn as p}from"./iframe-D8bTw1uu.js";import{n as h,t}from"./Icon-DxgMlC1v.js";import{a,c,i,n as f,o,r as m,s,t as g}from"./Timeline-B30-wbEB.js";var _=r({Alternate:()=>x,LeftAligned:()=>b,RightAligned:()=>C,WithIcons:()=>S,__namedExportsOrder:()=>w,default:()=>y}),v,y,b,x,S,C,w;function T(){return(T=n((()=>{l(),u(),h(),c(),v=e(),y={title:`Components/Data Structures/Timeline`,component:g},b={args:{align:`left`},render:function(n){let{t:r}=d(p);return v.jsxs(g,{...n,children:[v.jsxs(i,{children:[v.jsxs(s,{children:[v.jsx(o,{intent:`primary`}),v.jsx(f,{})]}),v.jsx(m,{children:r(`story.timeline_eat`)})]}),v.jsxs(i,{children:[v.jsxs(s,{children:[v.jsx(o,{intent:`neutral`}),v.jsx(f,{})]}),v.jsx(m,{children:r(`story.timeline_code`)})]}),v.jsxs(i,{children:[v.jsxs(s,{children:[v.jsx(o,{intent:`success`}),v.jsx(f,{})]}),v.jsx(m,{children:r(`story.timeline_sleep`)})]}),v.jsxs(i,{children:[v.jsx(s,{children:v.jsx(o,{})}),v.jsx(m,{children:r(`story.timeline_repeat`)})]})]})}},x={args:{align:`alternate`},render:function(n){let{t:r}=d(p);return v.jsxs(g,{...n,children:[v.jsxs(i,{children:[v.jsx(a,{children:`09:00 AM`}),v.jsxs(s,{children:[v.jsx(o,{intent:`primary`}),v.jsx(f,{})]}),v.jsx(m,{children:r(`story.timeline_eat`)})]}),v.jsxs(i,{children:[v.jsx(a,{children:`10:00 AM`}),v.jsxs(s,{children:[v.jsx(o,{intent:`neutral`}),v.jsx(f,{})]}),v.jsx(m,{children:r(`story.timeline_code`)})]}),v.jsxs(i,{children:[v.jsx(a,{children:`12:00 PM`}),v.jsxs(s,{children:[v.jsx(o,{intent:`success`}),v.jsx(f,{})]}),v.jsx(m,{children:r(`story.timeline_sleep`)})]})]})}},S={render:function(n){let{t:r}=d(p);return v.jsxs(g,{...n,children:[v.jsxs(i,{children:[v.jsxs(s,{children:[v.jsx(o,{intent:`primary`,children:v.jsx(t,{name:`CheckIcon`,size:`sm`})}),v.jsx(f,{})]}),v.jsx(m,{children:r(`story.timeline_step1_comp`)})]}),v.jsxs(i,{children:[v.jsxs(s,{children:[v.jsx(o,{intent:`neutral`,children:v.jsx(t,{name:`CircleIcon`,size:`sm`})}),v.jsx(f,{})]}),v.jsx(m,{children:r(`story.timeline_step2_proc`)})]}),v.jsxs(i,{children:[v.jsx(s,{children:v.jsx(o,{intent:`danger`,children:v.jsx(t,{name:`CloseIcon`,size:`sm`})})}),v.jsx(m,{children:r(`story.timeline_step3_err`)})]})]})}},C={...b,args:{align:`right`}},w=[`LeftAligned`,`Alternate`,`WithIcons`,`RightAligned`],b.parameters={...b.parameters,docs:{...b.parameters?.docs,source:{originalSource:`{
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