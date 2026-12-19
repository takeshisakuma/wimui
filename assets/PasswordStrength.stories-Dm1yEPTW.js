"use client";
import{a as e,n as t,r as n}from"./rolldown-runtime-Dxh6kD9_.js";import{Ln as r,On as i,Pr as a,Rn as o,Vn as s,zn as c}from"./iframe-BH5xGdKt.js";import{n as l,t as u}from"./FieldTemplate-D6hRhUEt.js";import{n as d,t as f}from"./PasswordInput-DGcNFHj3.js";import{n as p,t as m}from"./PasswordStrength-Df6gU21-.js";var h=n({Default:()=>y,WithPasswordInput:()=>b,__namedExportsOrder:()=>x,default:()=>v}),g,_,v,y,b,x;function S(){return(S=t((()=>{g=e(a(),1),c(),o(),p(),d(),l(),_=i(),v={title:`Components/Basic Inputs/PasswordStrength`,component:m,parameters:{layout:`centered`},argTypes:{score:{control:{type:`number`,min:0,max:4,step:1}},showLabel:{control:`boolean`}}},y={decorators:[e=>_.jsx(`div`,{style:{width:280},children:_.jsx(e,{})})],args:{score:0}},b={render:function(){let{t:e}=s(r),[t,n]=g.useState(``);return _.jsx(`div`,{style:{width:`320px`},children:_.jsx(u,{label:e(`common.password`),htmlFor:`password-input`,children:_.jsxs(`div`,{style:{display:`flex`,flexDirection:`column`,gap:`8px`},children:[_.jsx(f,{id:`password-input`,value:t,onChange:e=>n(e.target.value)}),_.jsx(m,{score:(e=>{if(!e)return 0;let t=0;return e.length>8&&t++,/[A-Z]/.test(e)&&t++,/[0-9]/.test(e)&&t++,/[^A-Za-z0-9]/.test(e)&&t++,t})(t),password:t})]})})})}},x=[`Default`,`WithPasswordInput`],y.parameters={...y.parameters,docs:{...y.parameters?.docs,source:{originalSource:`{
  decorators: [
    (Story) => (
      <div style={{ width: 280 }}>
        <Story />
      </div>
    ),
  ],
  args: {
    score: 0,
  },
}`,...y.parameters?.docs?.source}}},b.parameters={...b.parameters,docs:{...b.parameters?.docs,source:{originalSource:`{
  render: function Render() {
    const { t } = useTranslation(ALL_NAMESPACES);
    const [password, setPassword] = React.useState("");

    // Simple strength calculation logic for demo
    const calculateScore = (pwd: string) => {
      if (!pwd) return 0;
      let s = 0;
      if (pwd.length > 8) s++;
      if (/[A-Z]/.test(pwd)) s++;
      if (/[0-9]/.test(pwd)) s++;
      if (/[^A-Za-z0-9]/.test(pwd)) s++;
      return s as 0 | 1 | 2 | 3 | 4;
    };

    return (
      <div style={{ width: "320px" }}>
        <FieldTemplate label={t("common.password")} htmlFor="password-input">
          <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
            <PasswordInput
              id="password-input"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
            <PasswordStrength score={calculateScore(password)} password={password} />
          </div>
        </FieldTemplate>
      </div>
    );
  },
}`,...b.parameters?.docs?.source}}}})))()}export{S as i,h as n,b as r,y as t};