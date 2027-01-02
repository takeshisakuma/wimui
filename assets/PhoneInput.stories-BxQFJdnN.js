"use client";
import{a,n,r}from"./rolldown-runtime-Dxh6kD9_.js";import{An as u,Bn as i,Ir as e,Un as o,Vn as s,zn as c}from"./iframe-D8bTw1uu.js";import{n as l,t}from"./PhoneInput-B3Ez2jNx.js";import{n as d,t as f}from"./playOpen-B0Bs2tUK.js";var p=r({Default:()=>_,Disabled:()=>y,Open:()=>b,WithError:()=>v,__namedExportsOrder:()=>x,default:()=>g}),m,h,g,_,v,y,b,x;function S(){return(S=n((()=>{m=a(e(),1),s(),i(),l(),f(),h=u(),g={title:`Components/Basic Inputs/PhoneInput`,component:t,args:{disabled:!1},argTypes:{disabled:{control:`boolean`}},tags:[]},_={render:function(a){let{t:n}=o(c),[r,u]=m.useState(``),[i,e]=m.useState(`US`);return h.jsx(t,{...a,label:n(`story.phoneinput_label`),placeholder:n(`story.phoneinput_placeholder`),value:r,onChange:u,countryCode:i,onCountryChange:e})}},v={render:function(a){let{t:n}=o(c),[r,u]=m.useState(`abc`),[i,e]=m.useState(`US`);return h.jsx(t,{...a,label:n(`story.phoneinput_label`),placeholder:n(`story.phoneinput_placeholder`),value:r,onChange:u,countryCode:i,onCountryChange:e,error:n(`story.phoneinput_error`)})}},y={render:function(a){let{t:n}=o(c);return h.jsx(t,{...a,label:n(`story.phoneinput_label`),placeholder:n(`story.phoneinput_placeholder`),value:`090-1234-5678`,countryCode:`JP`,disabled:!0})}},b={..._,play:d},x=[`Default`,`WithError`,`Disabled`,`Open`],_.parameters={..._.parameters,docs:{..._.parameters?.docs,source:{originalSource:`{
  render: function Render(args) {
    const { t } = useTranslation(ALL_NAMESPACES);
    const [value, setValue] = useState("");
    const [countryCode, setCountryCode] = useState("US");
    return (
      <PhoneInput
        {...args}
        label={t("story.phoneinput_label")}
        placeholder={t("story.phoneinput_placeholder")}
        value={value}
        onChange={setValue}
        countryCode={countryCode}
        onCountryChange={setCountryCode}
      />
    );
  },
}`,..._.parameters?.docs?.source}}},v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{originalSource:`{
  render: function Render(args) {
    const { t } = useTranslation(ALL_NAMESPACES);
    const [value, setValue] = useState("abc");
    const [countryCode, setCountryCode] = useState("US");
    return (
      <PhoneInput
        {...args}
        label={t("story.phoneinput_label")}
        placeholder={t("story.phoneinput_placeholder")}
        value={value}
        onChange={setValue}
        countryCode={countryCode}
        onCountryChange={setCountryCode}
        error={t("story.phoneinput_error")}
      />
    );
  },
}`,...v.parameters?.docs?.source}}},y.parameters={...y.parameters,docs:{...y.parameters?.docs,source:{originalSource:`{
  render: function Render(args) {
    const { t } = useTranslation(ALL_NAMESPACES);
    return (
      <PhoneInput
        {...args}
        label={t("story.phoneinput_label")}
        placeholder={t("story.phoneinput_placeholder")}
        value="090-1234-5678"
        countryCode="JP"
        disabled
      />
    );
  },
}`,...y.parameters?.docs?.source}}},b.parameters={...b.parameters,docs:{...b.parameters?.docs,source:{originalSource:`{
  ...Default,
  play: openFirstPopup,
}`,...b.parameters?.docs?.source}}}})))()}export{S as n,p as t};