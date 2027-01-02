"use client";
import{a,n,r}from"./rolldown-runtime-Dxh6kD9_.js";import{An as u,Bn as i,Ir as e,Un as o,Vn as s,zn as c}from"./iframe-D8bTw1uu.js";import{n as l,t}from"./Label-DWx_wDdq.js";import{n as d,t as f}from"./PasswordInput-CthNZga6.js";var p=r({Default:()=>_,Ghost:()=>v,__namedExportsOrder:()=>y,default:()=>g}),m,h,g,_,v,y;function b(){return(b=n((()=>{m=a(e(),1),s(),i(),l(),d(),h=u(),g={title:`Components/Basic Inputs/PasswordInput`,component:f,tags:[],args:{disabled:!1},argTypes:{disabled:{control:`boolean`}}},_={render:function(a){let{t:n}=o(c),r=m.useId();return h.jsx(t,{label:h.jsx(`span`,{id:r,children:n(`story.passwordinput_label`)}),children:h.jsx(f,{...a,"aria-labelledby":r})})}},v={..._,args:{..._.args,variant:`ghost`}},y=[`Default`,`Ghost`],_.parameters={..._.parameters,docs:{..._.parameters?.docs,source:{originalSource:`{
  render: function Render(args) {
    const { t } = useTranslation(ALL_NAMESPACES);
    // 表示の切り替えボタンを持つので、Label で囲むとボタンの名前まで入力欄の名前に入る（「Password Show password」）。
    // 見出しの文字だけを aria-labelledby で指す（T442）
    const labelId = React.useId();
    return (
      <Label label={<span id={labelId}>{t("story.passwordinput_label")}</span>}>
        <PasswordInput {...args} aria-labelledby={labelId} />
      </Label>
    );
  },
}`,..._.parameters?.docs?.source}}},v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{originalSource:`{
  ...Default,
  args: { ...Default.args, variant: "ghost" },
}`,...v.parameters?.docs?.source}}}})))()}export{b as n,p as t};