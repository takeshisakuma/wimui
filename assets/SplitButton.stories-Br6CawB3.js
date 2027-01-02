"use client";
import{n,r}from"./rolldown-runtime-Dxh6kD9_.js";import{An as e,Bn as c,Un as i,Vn as a,zn as o}from"./iframe-D8bTw1uu.js";import{n as s,t}from"./Group-ClMzt99r.js";import{n as l,t as u}from"./SplitButton-BeR3p8w9.js";import{n as d,t as f}from"./playOpen-B0Bs2tUK.js";var p=r({Default:()=>_,Disabled:()=>b,Intents:()=>x,Open:()=>S,Sizes:()=>y,Variants:()=>v,__namedExportsOrder:()=>C,default:()=>g});function m(){let{t:n}=i(o);return[{label:n(`story.splitbutton_draft`)},{label:n(`story.splitbutton_close`)},{label:n(`story.splitbutton_template`)}]}var h,g,_,v,y,b,x,S,C;function w(){return(w=n((()=>{a(),c(),s(),l(),f(),h=e(),g={title:`Components/Buttons/SplitButton`,component:u,tags:[],argTypes:{variant:{control:`radio`,options:[`solid`,`outline`,`ghost`]},intent:{control:`radio`,options:[`default`,`danger`,`success`]},size:{control:`radio`,options:[`sm`,`md`,`lg`]}}},_={render:function(n){let{t:r}=i(o);return h.jsx(u,{...n,actions:m(),toggleLabel:r(`story.splitbutton_toggle`),children:r(`story.splitbutton_main`)})}},v={render:function(n){let{t:r}=i(o),e=m(),c=r(`story.splitbutton_toggle`);return h.jsx(t,{gap:`lg`,align:`center`,children:[`solid`,`outline`,`ghost`].map(i=>h.jsx(u,{...n,variant:i,actions:e,toggleLabel:c,children:r(`story.splitbutton_main`)},i))})}},y={render:function(n){let{t:r}=i(o),e=m(),c=r(`story.splitbutton_toggle`);return h.jsx(t,{gap:`lg`,align:`center`,children:[`sm`,`md`,`lg`].map(i=>h.jsx(u,{...n,size:i,actions:e,toggleLabel:c,children:r(`story.splitbutton_main`)},i))})}},b={args:{disabled:!0},render:function(n){let{t:r}=i(o);return h.jsx(u,{...n,actions:m(),toggleLabel:r(`story.splitbutton_toggle`),children:r(`story.splitbutton_main`)})}},x={render:function(n){let{t:r}=i(o),e=m(),c=r(`story.splitbutton_toggle`);return h.jsx(t,{gap:`lg`,align:`center`,children:[`default`,`danger`,`success`].map(i=>h.jsx(u,{...n,intent:i,actions:e,toggleLabel:c,children:r(`story.splitbutton_main`)},i))})}},S={..._,play:d},C=[`Default`,`Variants`,`Sizes`,`Disabled`,`Intents`,`Open`],_.parameters={..._.parameters,docs:{..._.parameters?.docs,source:{originalSource:`{
  render: function Render(args) {
    const { t } = useTranslation(ALL_NAMESPACES);
    return (
      <SplitButton
        {...args}
        actions={useActions()}
        toggleLabel={t("story.splitbutton_toggle")}
      >
        {t("story.splitbutton_main")}
      </SplitButton>
    );
  },
}`,..._.parameters?.docs?.source}}},v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{originalSource:`{
  render: function Render(args) {
    const { t } = useTranslation(ALL_NAMESPACES);
    const actions = useActions();
    const toggleLabel = t("story.splitbutton_toggle");
    return (
      <Group gap="lg" align="center">
        {(["solid", "outline", "ghost"] as const).map((variant) => (
          <SplitButton
            key={variant}
            {...args}
            variant={variant}
            actions={actions}
            toggleLabel={toggleLabel}
          >
            {t("story.splitbutton_main")}
          </SplitButton>
        ))}
      </Group>
    );
  },
}`,...v.parameters?.docs?.source}}},y.parameters={...y.parameters,docs:{...y.parameters?.docs,source:{originalSource:`{
  render: function Render(args) {
    const { t } = useTranslation(ALL_NAMESPACES);
    const actions = useActions();
    const toggleLabel = t("story.splitbutton_toggle");
    return (
      <Group gap="lg" align="center">
        {(["sm", "md", "lg"] as const).map((size) => (
          <SplitButton
            key={size}
            {...args}
            size={size}
            actions={actions}
            toggleLabel={toggleLabel}
          >
            {t("story.splitbutton_main")}
          </SplitButton>
        ))}
      </Group>
    );
  },
}`,...y.parameters?.docs?.source}}},b.parameters={...b.parameters,docs:{...b.parameters?.docs,source:{originalSource:`{
  args: { disabled: true },
  render: function Render(args) {
    const { t } = useTranslation(ALL_NAMESPACES);
    return (
      <SplitButton
        {...args}
        actions={useActions()}
        toggleLabel={t("story.splitbutton_toggle")}
      >
        {t("story.splitbutton_main")}
      </SplitButton>
    );
  },
}`,...b.parameters?.docs?.source}}},x.parameters={...x.parameters,docs:{...x.parameters?.docs,source:{originalSource:`{
  render: function Render(args) {
    const { t } = useTranslation(ALL_NAMESPACES);
    const actions = useActions();
    const toggleLabel = t("story.splitbutton_toggle");
    return (
      <Group gap="lg" align="center">
        {(["default", "danger", "success"] as const).map((intent) => (
          <SplitButton key={intent} {...args} intent={intent} actions={actions} toggleLabel={toggleLabel}>
            {t("story.splitbutton_main")}
          </SplitButton>
        ))}
      </Group>
    );
  },
}`,...x.parameters?.docs?.source}}},S.parameters={...S.parameters,docs:{...S.parameters?.docs,source:{originalSource:`{
  ...Default,
  play: openFirstPopup,
}`,...S.parameters?.docs?.source}}}})))()}export{w as i,x as n,p as r,_ as t};