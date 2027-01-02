"use client";
import{n,r}from"./rolldown-runtime-Dxh6kD9_.js";import{An as e,Bn as l,Ir as i,Un as a,Vn as o,zn as s}from"./iframe-D8bTw1uu.js";import{n as c,t}from"./SwitchGroup-0n84ZL3Y.js";var u=r({Default:()=>m,Horizontal:()=>h,WithDisabledOption:()=>g,__namedExportsOrder:()=>_,default:()=>f}),d,f,p,m,h,g,_;function v(){return(v=n((()=>{i(),o(),l(),c(),d=e(),f={title:`Components/Selection Controls/SwitchGroup`,component:t,parameters:{layout:`centered`},argTypes:{disabled:{control:`boolean`},direction:{control:`radio`,options:[`vertical`,`horizontal`]}}},p=()=>{let{t:n}=a(s);return[{label:n(`story.switch_wifi`),value:`wifi`},{label:n(`story.switch_bluetooth`),value:`bluetooth`},{label:n(`story.switch_airplane`),value:`airplane`}]},m={render:function(n){let r=p();return d.jsx(t,{...n,options:r,defaultValue:[`wifi`]})}},h={render:function(n){let r=p();return d.jsx(t,{...n,options:r,direction:`horizontal`,defaultValue:[`wifi`]})}},g={render:function(n){let{t:r}=a(s),e=p();return d.jsx(t,{...n,options:[...e,{label:`${r(`story.mobile_data`)} ${r(`story.option_disabled`)}`,value:`mobile_data`,disabled:!0}],defaultValue:[`wifi`]})}},_=[`Default`,`Horizontal`,`WithDisabledOption`],m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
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