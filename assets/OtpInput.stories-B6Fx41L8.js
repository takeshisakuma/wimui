"use client";
import{a as e,n as t,r as n}from"./rolldown-runtime-Dxh6kD9_.js";import{Ln as r,On as i,Pr as a,Rn as o,Vn as s,zn as c}from"./iframe-CvmJBRe3.js";import{n as l,t as u}from"./OtpInput-Bqub71_X.js";var d=n({Controlled:()=>y,Danger:()=>v,Default:()=>h,Disabled:()=>_,Length6:()=>g,__namedExportsOrder:()=>b,default:()=>m}),f,p,m,h,g,_,v,y,b;function x(){return(x=t((()=>{f=e(a(),1),c(),o(),l(),p=i(),m={title:`Components/Basic Inputs/OtpInput`,component:u,args:{disabled:!1},argTypes:{disabled:{control:`boolean`},onChange:{action:`changed`}},render:e=>{let{t}=s(`form`),n={digitAriaLabel:e=>t(`form:otp.digit`,{index:e})};return p.jsx(u,{...e,labels:n})}},h={args:{length:4}},g={args:{length:6}},_={args:{length:4,disabled:!0,value:`1234`}},v={args:{length:6,error:`Invalid code`,value:`123456`}},y=()=>{let{t:e}=s(r),[t,n]=f.useState(``);return p.jsxs(`div`,{children:[p.jsx(u,{value:t,onChange:n,length:6,labels:{digitAriaLabel:t=>e(`form:otp.digit`,{index:t})}}),p.jsxs(`p`,{style:{marginTop:`1rem`},children:[e(`story.otp_current_value`),`: `,t]}),p.jsx(`button`,{onClick:()=>n(``),style:{marginTop:`0.5rem`,color:`var(--wim-color-text-primary)`,backgroundColor:`var(--wim-color-surface)`,border:`1px solid var(--wim-color-border)`},children:e(`story.otp_clear`)})]})},b=[`Default`,`Length6`,`Disabled`,`Danger`,`Controlled`],h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{
  args: {
    length: 4,
  },
}`,...h.parameters?.docs?.source}}},g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{
  args: {
    length: 6,
  },
}`,...g.parameters?.docs?.source}}},_.parameters={..._.parameters,docs:{..._.parameters?.docs,source:{originalSource:`{
  args: {
    length: 4,
    disabled: true,
    value: "1234",
  },
}`,..._.parameters?.docs?.source}}},v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{originalSource:`{
  args: {
    length: 6,
    error: "Invalid code",
    value: "123456",
  },
}`,...v.parameters?.docs?.source}}},y.parameters={...y.parameters,docs:{...y.parameters?.docs,source:{originalSource:`() => {
  const { t } = useTranslation(ALL_NAMESPACES);
  const [value, setValue] = useState("");
  const labels = {
    digitAriaLabel: (index: number) => t("form:otp.digit", { index }),
  };
  return (
    <div>
      <OtpInput value={value} onChange={setValue} length={6} labels={labels} />
      <p style={{ marginTop: "1rem" }}>
        {t("story.otp_current_value")}: {value}
      </p>
      <button onClick={() => setValue("")} style={{ marginTop: "0.5rem", color: "var(--wim-color-text-primary)", backgroundColor: "var(--wim-color-surface)", border: "1px solid var(--wim-color-border)" }}>
        {t("story.otp_clear")}
      </button>
    </div>
  );
}`,...y.parameters?.docs?.source}}}})))()}export{d as a,g as i,h as n,x as o,_ as r,v as t};