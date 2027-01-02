"use client";
import{a,n,r}from"./rolldown-runtime-Dxh6kD9_.js";import{An as u,Bn as i,Ir as e,Un as o,Vn as s,zn as c}from"./iframe-D8bTw1uu.js";import{n as l,t}from"./OtpInput-DTMYUuFB.js";var d=r({Controlled:()=>y,Danger:()=>v,Default:()=>h,Disabled:()=>_,Length6:()=>g,__namedExportsOrder:()=>b,default:()=>m}),f,p,m,h,g,_,v,y,b;function x(){return(x=n((()=>{f=a(e(),1),s(),i(),l(),p=u(),m={title:`Components/Basic Inputs/OtpInput`,component:t,args:{disabled:!1},argTypes:{disabled:{control:`boolean`},onChange:{action:`changed`}},render:a=>{let{t:n}=o(`form`),r={digitAriaLabel:a=>n(`form:otp.digit`,{index:a})};return p.jsx(t,{...a,labels:r})}},h={args:{length:4}},g={args:{length:6}},_={args:{length:4,disabled:!0,value:`1234`}},v={args:{length:6,error:`Invalid code`,value:`123456`}},y=()=>{let{t:a}=o(c),[n,r]=f.useState(``);return p.jsxs(`div`,{children:[p.jsx(t,{value:n,onChange:r,length:6,labels:{digitAriaLabel:n=>a(`form:otp.digit`,{index:n})}}),p.jsxs(`p`,{style:{marginTop:`1rem`},children:[a(`story.otp_current_value`),`: `,n]}),p.jsx(`button`,{onClick:()=>r(``),style:{marginTop:`0.5rem`,color:`var(--wim-color-text-primary)`,backgroundColor:`var(--wim-color-surface)`,border:`1px solid var(--wim-color-border)`},children:a(`story.otp_clear`)})]})},b=[`Default`,`Length6`,`Disabled`,`Danger`,`Controlled`],h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{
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