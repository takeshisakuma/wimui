"use client";
import{a as e,n as t,r as n}from"./rolldown-runtime-Dxh6kD9_.js";import{Ln as r,On as i,Pr as a,Rn as o,Vn as s,zn as c}from"./iframe-CvmJBRe3.js";import{n as l,t as u}from"./Label-CIu_yimF.js";import{n as d,t as f}from"./PasswordInput-BaLQTxJq.js";var p=n({Default:()=>_,Ghost:()=>v,__namedExportsOrder:()=>y,default:()=>g}),m,h,g,_,v,y;function b(){return(b=t((()=>{m=e(a(),1),c(),o(),l(),d(),h=i(),g={title:`Components/Basic Inputs/PasswordInput`,component:f,tags:[],args:{disabled:!1},argTypes:{disabled:{control:`boolean`}}},_={render:function(e){let{t}=s(r),n=m.useId();return h.jsx(u,{label:h.jsx(`span`,{id:n,children:t(`story.passwordinput_label`)}),children:h.jsx(f,{...e,"aria-labelledby":n})})}},v={..._,args:{..._.args,variant:`ghost`}},y=[`Default`,`Ghost`],_.parameters={..._.parameters,docs:{..._.parameters?.docs,source:{originalSource:`{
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