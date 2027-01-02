"use client";
import{n,r}from"./rolldown-runtime-Dxh6kD9_.js";import{An as e,Bn as l,Ir as i,Un as a,Vn as o,zn as s}from"./iframe-D8bTw1uu.js";import{n as c,t}from"./ToggleGroup-qPWCMNum.js";var u=r({DisabledOptions:()=>y,FullWidth:()=>v,IconOnly:()=>g,MultipleSelection:()=>h,SingleSelection:()=>m,Sizes:()=>_,__namedExportsOrder:()=>b,default:()=>f}),d,f,p,m,h,g,_,v,y,b;function x(){return(x=n((()=>{i(),o(),l(),c(),d=e(),f={title:`Components/Selection Controls/ToggleGroup`,component:t,argTypes:{disabled:{control:`boolean`},selectionMode:{control:`select`,options:[`single`,`multiple`]},size:{control:`radio`,options:[`sm`,`md`,`lg`]}}},p=()=>{let{t:n}=a(s);return[{label:n(`story.toggle_left`),value:`left`,iconName:`CircleIcon`},{label:n(`story.toggle_center`),value:`center`,iconName:`SquareIcon`},{label:n(`story.toggle_right`),value:`right`,iconName:`LoadingIcon`}]},m={render:function(n){let r=p();return d.jsx(t,{...n,options:r,selectionMode:`single`,defaultValue:`left`})}},h={render:function(n){let r=p();return d.jsx(t,{...n,options:r,selectionMode:`multiple`,defaultValue:[`left`,`right`]})}},g={args:{options:[{value:`bold`,iconName:`CircleIcon`},{value:`italic`,iconName:`SquareIcon`},{value:`underline`,iconName:`LoadingIcon`}],selectionMode:`multiple`,defaultValue:[`bold`]}},_={render:function(n){let r=p();return d.jsxs(`div`,{style:{display:`flex`,flexDirection:`column`,gap:`1rem`,alignItems:`flex-start`},children:[d.jsx(t,{...n,options:r,size:`sm`}),d.jsx(t,{...n,options:r,size:`md`}),d.jsx(t,{...n,options:r,size:`lg`})]})},args:{selectionMode:`single`,defaultValue:`center`}},v={render:function(n){let r=p();return d.jsx(t,{...n,options:r,selectionMode:`single`,defaultValue:`center`,fullWidth:!0})}},y={render:function(n){let{t:r}=a(s);return d.jsx(t,{...n,options:[{label:r(`story.toggle_available`),value:`avail`},{label:r(`story.toggle_disabled`),value:`disabled`,disabled:!0},{label:r(`story.toggle_selected_disabled`),value:`sel-disabled`,disabled:!0}],selectionMode:`multiple`,defaultValue:[`sel-disabled`]})}},b=[`SingleSelection`,`MultipleSelection`,`IconOnly`,`Sizes`,`FullWidth`,`DisabledOptions`],m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
  render: function Render(args) {
    const options = useDefaultOptions();
    return (
      <ToggleGroup
        {...args}
        options={options}
        selectionMode="single"
        defaultValue="left"
      />
    );
  },
}`,...m.parameters?.docs?.source}}},h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{
  render: function Render(args) {
    const options = useDefaultOptions();
    return (
      <ToggleGroup
        {...args}
        options={options}
        selectionMode="multiple"
        defaultValue={["left", "right"]}
      />
    );
  },
}`,...h.parameters?.docs?.source}}},g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{
  args: {
    options: [
      { value: "bold", iconName: "CircleIcon" },
      { value: "italic", iconName: "SquareIcon" },
      { value: "underline", iconName: "LoadingIcon" },
    ] satisfies Option[],
    selectionMode: "multiple",
    defaultValue: ["bold"],
  },
}`,...g.parameters?.docs?.source}}},_.parameters={..._.parameters,docs:{..._.parameters?.docs,source:{originalSource:`{
  render: function Render(args) {
    const options = useDefaultOptions();
    return (
      <div style={{ display: "flex", flexDirection: "column", gap: "1rem", alignItems: "flex-start" }}>
        <ToggleGroup {...args} options={options} size="sm" />
        <ToggleGroup {...args} options={options} size="md" />
        <ToggleGroup {...args} options={options} size="lg" />
      </div>
    );
  },
  args: {
    selectionMode: "single",
    defaultValue: "center",
  },
}`,..._.parameters?.docs?.source}}},v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{originalSource:`{
  render: function Render(args) {
    const options = useDefaultOptions();
    return (
      <ToggleGroup
        {...args}
        options={options}
        selectionMode="single"
        defaultValue="center"
        fullWidth={true}
      />
    );
  },
}`,...v.parameters?.docs?.source}}},y.parameters={...y.parameters,docs:{...y.parameters?.docs,source:{originalSource:`{
  render: function Render(args) {
    const { t } = useTranslation(ALL_NAMESPACES);
    return (
      <ToggleGroup
        {...args}
        options={[
          { label: t("story.toggle_available"), value: "avail" },
          { label: t("story.toggle_disabled"), value: "disabled", disabled: true },
          {
            label: t("story.toggle_selected_disabled"),
            value: "sel-disabled",
            disabled: true,
          },
        ]}
        selectionMode="multiple"
        defaultValue={["sel-disabled"]}
      />
    );
  },
}`,...y.parameters?.docs?.source}}}})))()}export{m as a,x as c,h as i,v as n,_ as o,g as r,u as s,y as t};