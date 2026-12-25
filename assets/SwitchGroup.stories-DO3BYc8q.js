"use client";
import{n as e,r as t}from"./rolldown-runtime-Dxh6kD9_.js";import{Ln as n,On as r,Pr as i,Rn as a,Vn as o,zn as s}from"./iframe-CvmJBRe3.js";import{n as c,t as l}from"./SwitchGroup-Cp36_OTA.js";var u=t({Default:()=>m,Horizontal:()=>h,WithDisabledOption:()=>g,__namedExportsOrder:()=>_,default:()=>f}),d,f,p,m,h,g,_;function v(){return(v=e((()=>{i(),s(),a(),c(),d=r(),f={title:`Components/Selection Controls/SwitchGroup`,component:l,parameters:{layout:`centered`},argTypes:{disabled:{control:`boolean`},direction:{control:`radio`,options:[`vertical`,`horizontal`]}}},p=()=>{let{t:e}=o(n);return[{label:e(`story.switch_wifi`),value:`wifi`},{label:e(`story.switch_bluetooth`),value:`bluetooth`},{label:e(`story.switch_airplane`),value:`airplane`}]},m={render:function(e){let t=p();return d.jsx(l,{...e,options:t,defaultValue:[`wifi`]})}},h={render:function(e){let t=p();return d.jsx(l,{...e,options:t,direction:`horizontal`,defaultValue:[`wifi`]})}},g={render:function(e){let{t}=o(n),r=p();return d.jsx(l,{...e,options:[...r,{label:`${t(`story.mobile_data`)} ${t(`story.option_disabled`)}`,value:`mobile_data`,disabled:!0}],defaultValue:[`wifi`]})}},_=[`Default`,`Horizontal`,`WithDisabledOption`],m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
  render: function Render(args) {
    const options = useOptions();
    return <SwitchGroup {...args} options={options} defaultValue={["wifi"]} />;
  },
}`,...m.parameters?.docs?.source}}},h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{
  render: function Render(args) {
    const options = useOptions();
    return (
      <SwitchGroup
        {...args}
        options={options}
        direction="horizontal"
        defaultValue={["wifi"]}
      />
    );
  },
}`,...h.parameters?.docs?.source}}},g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{
  render: function Render(args) {
    const { t } = useTranslation(ALL_NAMESPACES);
    const options = useOptions();
    return (
      <SwitchGroup
        {...args}
        options={[
          ...options,
          {
            label: \`\${t("story.mobile_data")} \${t("story.option_disabled")}\`,
            value: "mobile_data",
            disabled: true,
          },
        ]}
        defaultValue={["wifi"]}
      />
    );
  },
}`,...g.parameters?.docs?.source}}}})))()}export{v as a,g as i,h as n,u as r,m as t};