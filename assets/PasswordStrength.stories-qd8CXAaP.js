"use client";
import{a,n,r}from"./rolldown-runtime-Dxh6kD9_.js";import{An as u,Bn as i,Ir as e,Un as o,Vn as s,zn as c}from"./iframe-D8bTw1uu.js";import{n as l,t}from"./FieldTemplate-CPr7eJxv.js";import{n as d,t as f}from"./PasswordInput-CthNZga6.js";import{n as p,t as m}from"./PasswordStrength-DKMW8EoE.js";var h=r({Default:()=>y,Levels:()=>b,WithPasswordInput:()=>x,__namedExportsOrder:()=>S,default:()=>v}),g,_,v,y,b,x,S;function C(){return(C=n((()=>{g=a(e(),1),s(),i(),p(),d(),l(),_=u(),v={title:`Components/Basic Inputs/PasswordStrength`,component:m,parameters:{layout:`centered`},argTypes:{score:{control:{type:`number`,min:0,max:4,step:1}},showLabel:{control:`boolean`}}},y={decorators:[a=>_.jsx(`div`,{style:{width:280},children:_.jsx(a,{})})],args:{score:0}},b={render:()=>_.jsx(`div`,{style:{width:280,display:`grid`,gap:`var(--wim-spacing-lg)`},children:[1,2,3,4].map(a=>_.jsx(m,{score:a},a))})},x={render:function(){let{t:a}=o(c),[n,r]=g.useState(``);return _.jsx(`div`,{style:{width:`320px`},children:_.jsx(t,{label:a(`common.password`),htmlFor:`password-input`,children:_.jsxs(`div`,{style:{display:`flex`,flexDirection:`column`,gap:`8px`},children:[_.jsx(f,{id:`password-input`,value:n,onChange:a=>r(a.target.value)}),_.jsx(m,{score:(a=>{if(!a)return 0;let n=0;return a.length>8&&n++,/[A-Z]/.test(a)&&n++,/[0-9]/.test(a)&&n++,/[^A-Za-z0-9]/.test(a)&&n++,n})(n),password:n})]})})})}},S=[`Default`,`Levels`,`WithPasswordInput`],y.parameters={...y.parameters,docs:{...y.parameters?.docs,source:{originalSource:`{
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
  render: () => (
    <div style={{ width: 280, display: "grid", gap: "var(--wim-spacing-lg)" }}>
      {([1, 2, 3, 4] as const).map((score) => (
        <PasswordStrength key={score} score={score} />
      ))}
    </div>
  ),
}`,...b.parameters?.docs?.source},description:{story:"強さごとの棒。`Default` は 0 で、点いた棒が 1 本も無い",...b.parameters?.docs?.description}}},x.parameters={...x.parameters,docs:{...x.parameters?.docs,source:{originalSource:`{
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
}`,...x.parameters?.docs?.source}}}})))()}export{C as a,x as i,b as n,h as r,y as t};