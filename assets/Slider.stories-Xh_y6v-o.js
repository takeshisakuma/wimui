"use client";
import{n,r}from"./rolldown-runtime-Dxh6kD9_.js";import{An as e,Bn as l,Ir as i,Un as a,Vn as o,zn as s}from"./iframe-D8bTw1uu.js";import{n as c,t}from"./Slider-C23y1A9i.js";var u=r({Controlled:()=>v,Default:()=>m,Disabled:()=>h,MinMax:()=>g,Step:()=>_,__namedExportsOrder:()=>y,default:()=>p}),d,f,p,m,h,g,_,v,y;function b(){return(b=n((()=>{d=i(),o(),l(),c(),f=e(),p={title:`Components/Pickers & Sliders/Slider`,component:t,argTypes:{onChange:{action:`changed`},onAfterChange:{action:`afterChanged`}}},m={render:function(n){let{t:r}=a(s);return f.jsx(t,{...n,label:r(`story.slider_default`)})},args:{defaultValue:50}},h={render:function(n){let{t:r}=a(s);return f.jsx(t,{...n,label:r(`story.slider_disabled`)})},args:{defaultValue:30,disabled:!0}},g={render:function(n){let{t:r}=a(s);return f.jsx(t,{...n,label:r(`story.slider_minmax`)})},args:{min:-50,max:50,defaultValue:0}},_={render:function(n){let{t:r}=a(s);return f.jsx(t,{...n,label:r(`story.slider_step`)})},args:{min:0,max:100,step:10,defaultValue:20}},v=()=>{let{t:n}=a(s),[r,e]=d.useState(25);return f.jsx(t,{label:`${n(`story.slider_default`)} (${n(`story.dialog_curr_state`)}: ${r})`,value:r,onChange:e})},y=[`Default`,`Disabled`,`MinMax`,`Step`,`Controlled`],m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
  render: function Render(args) {
    const { t } = useTranslation(ALL_NAMESPACES);
    return <Slider {...args} label={t("story.slider_default")} />;
  },
  args: {
    defaultValue: 50,
  },
}`,...m.parameters?.docs?.source}}},h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{
  render: function Render(args) {
    const { t } = useTranslation(ALL_NAMESPACES);
    return <Slider {...args} label={t("story.slider_disabled")} />;
  },
  args: {
    defaultValue: 30,
    disabled: true,
  },
}`,...h.parameters?.docs?.source}}},g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{
  render: function Render(args) {
    const { t } = useTranslation(ALL_NAMESPACES);
    return <Slider {...args} label={t("story.slider_minmax")} />;
  },
  args: {
    min: -50,
    max: 50,
    defaultValue: 0,
  },
}`,...g.parameters?.docs?.source}}},_.parameters={..._.parameters,docs:{..._.parameters?.docs,source:{originalSource:`{
  render: function Render(args) {
    const { t } = useTranslation(ALL_NAMESPACES);
    return <Slider {...args} label={t("story.slider_step")} />;
  },
  args: {
    min: 0,
    max: 100,
    step: 10,
    defaultValue: 20,
  },
}`,..._.parameters?.docs?.source}}},v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{originalSource:`() => {
  const { t } = useTranslation(ALL_NAMESPACES);
  const [val, setVal] = useState(25);
  return (
    <Slider
      label={\`\${t("story.slider_default")} (\${t("story.dialog_curr_state")}: \${val})\`}
      value={val}
      onChange={setVal}
    />
  );
}`,...v.parameters?.docs?.source}}}})))()}export{u as a,g as i,m as n,_ as o,h as r,b as s,v as t};