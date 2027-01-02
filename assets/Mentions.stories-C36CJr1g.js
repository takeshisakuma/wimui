"use client";
import{n,r}from"./rolldown-runtime-Dxh6kD9_.js";import{An as e,Bn as l,Ir as i,Un as a,Vn as o,zn as s}from"./iframe-D8bTw1uu.js";import{n as c,t}from"./Label-DWx_wDdq.js";import{n as u,t as d}from"./Mentions-D3lEcUbe.js";var f=r({CustomTrigger:()=>_,Default:()=>g,__namedExportsOrder:()=>v,default:()=>m}),p,m,h,g,_,v;function y(){return(y=n((()=>{i(),o(),l(),c(),u(),p=e(),m={title:`Components/Basic Inputs/Mentions`,component:d,parameters:{layout:`padded`},args:{disabled:!1},argTypes:{disabled:{control:`boolean`}}},h=[{id:1,display:`Alex`},{id:2,display:`Jordan`},{id:3,display:`WimUI_Admin`},{id:4,display:`Designer_K`},{id:5,display:`Frontend_Dev`},{id:6,display:`Google_Deepmind`}],g={render:function(n){let{t:r}=a(s);return p.jsx(t,{label:r(`story.mentions_label_user`),children:p.jsx(d,{...n,options:h,placeholder:r(`story.mentions_placeholder_user`),fullWidth:!0,rows:4})})}},_={render:function(n){let{t:r}=a(s);return p.jsxs(`div`,{style:{display:`flex`,flexDirection:`column`,gap:`24px`},children:[p.jsx(t,{label:r(`story.mentions_label_char`),children:p.jsx(d,{...n,fullWidth:!0,rows:3,trigger:`#`,placeholder:r(`story.mentions_placeholder_char`),options:[{id:1,display:`SuperMario`},{id:2,display:`Luigi`},{id:3,display:`Peach`}]})}),p.jsx(t,{label:r(`story.mentions_label_cmd`),children:p.jsx(d,{...n,fullWidth:!0,rows:3,trigger:`/`,placeholder:r(`story.mentions_placeholder_cmd`),options:[{id:1,display:`help`},{id:2,display:`settings`},{id:3,display:`logout`}]})})]})}},v=[`Default`,`CustomTrigger`],g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{
  render: function Render(args) {
    const { t } = useTranslation(ALL_NAMESPACES);
    return (
      <Label label={t("story.mentions_label_user")}>
        <Mentions {...args} options={mockUsers} placeholder={t("story.mentions_placeholder_user")} fullWidth rows={4} />
      </Label>
    );
  },
}`,...g.parameters?.docs?.source}}},_.parameters={..._.parameters,docs:{..._.parameters?.docs,source:{originalSource:`{
  render: function Render(args) {
    const { t } = useTranslation(ALL_NAMESPACES);
    return (
      <div style={{ display: "flex", flexDirection: "column", gap: "24px" }}>
        <Label label={t("story.mentions_label_char")}>
          <Mentions
            {...args}
            fullWidth
            rows={3}
            trigger="#"
            placeholder={t("story.mentions_placeholder_char")}
            options={[
              { id: 1, display: "SuperMario" },
              { id: 2, display: "Luigi" },
              { id: 3, display: "Peach" },
            ]}
          />
        </Label>
        <Label label={t("story.mentions_label_cmd")}>
          <Mentions
            {...args}
            fullWidth
            rows={3}
            trigger="/"
            placeholder={t("story.mentions_placeholder_cmd")}
            options={[
              { id: 1, display: "help" },
              { id: 2, display: "settings" },
              { id: 3, display: "logout" },
            ]}
          />
        </Label>
      </div>
    );
  },
}`,..._.parameters?.docs?.source}}}})))()}export{y as i,g as n,f as r,_ as t};