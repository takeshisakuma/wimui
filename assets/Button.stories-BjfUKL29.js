"use client";
import{a as e,n,r}from"./rolldown-runtime-Dxh6kD9_.js";import{An as f,Bn as i,Ir as a,Lr as o,Rr as s,Un as c,Vn as l,zn as u}from"./iframe-D8bTw1uu.js";import{n as d,t}from"./Button-DQ0ARmtm.js";var p=r({DisabledButton:()=>S,LargePrimaryButton:()=>v,MediumPrimaryInteractiveLoadingButton:()=>T,MediumPrimaryLoadingProcessingButton:()=>C,MediumSecondaryButton:()=>y,MediumSecondaryInteractiveLoadingWithIconButton:()=>E,MediumSecondaryLoadingSavingButton:()=>w,SmallTertiaryButton:()=>b,SmallTertiaryDestructiveWithCircleIconButton:()=>x,WithChildren:()=>D,__namedExportsOrder:()=>O,default:()=>_}),m,h,g,_,v,y,b,x,S,C,w,T,E,D,O;function k(){return(k=n((()=>{o(),m=e(a(),1),l(),i(),d(),h=f(),s(),{fn:g}=__STORYBOOK_MODULE_TEST__,_={title:`Components/Buttons/Button`,component:t,parameters:{layout:`centered`},argTypes:{backgroundColor:{control:`color`}},args:{onClick:g()}},v={render:function(e){let{t:n}=c(u);return h.jsx(t,{...e,children:n(`button.label`)})},args:{size:`lg`,variant:`solid`}},y={render:function(e){let{t:n}=c(u);return h.jsx(t,{...e,children:n(`button.label`)})},args:{size:`md`,variant:`outline`}},b={render:function(e){let{t:n}=c(u);return h.jsx(t,{...e,children:n(`button.label`)})},args:{size:`sm`,variant:`ghost`}},x={render:function(e){let{t:n}=c(u);return h.jsx(t,{...e,children:n(`button.label`)})},args:{size:`sm`,variant:`ghost`,intent:`danger`,icon:`CircleIcon`,iconPosition:`left`,disabled:!0}},S={render:function(e){let{t:n}=c(u);return h.jsx(t,{...e,children:n(`button.label`)})},args:{size:`md`,variant:`solid`,disabled:!0}},C={render:function(e){let{t:n}=c(u);return h.jsx(t,{...e,children:n(`processing`)})},args:{size:`md`,variant:`solid`,loading:!0}},w={render:function(e){let{t:n}=c(u);return h.jsx(t,{...e,children:n(`saving`)})},args:{size:`md`,variant:`outline`,loading:!0}},T={render:function(e){let{t:n}=c(u),[r,f]=m.useState(!1),i=n=>{e.onClick&&e.onClick(n),f(!0),setTimeout(()=>{f(!1)},2e3)};return h.jsx(t,{...e,loading:r,onClick:i,children:n(`button.label`)})},args:{size:`md`,variant:`solid`}},E={render:function(e){let{t:n}=c(u),[r,f]=m.useState(!1),i=n=>{e.onClick&&e.onClick(n),f(!0),setTimeout(()=>{f(!1)},2e3)};return h.jsx(t,{...e,loading:r,onClick:i,icon:`CircleIcon`,iconPosition:`left`,children:n(`button.label`)})},args:{size:`md`,variant:`outline`}},D={render:function(){let{t:e}=c(u);return h.jsx(t,{variant:`solid`,size:`md`,children:e(`story.button_click_me`)})}},O=[`LargePrimaryButton`,`MediumSecondaryButton`,`SmallTertiaryButton`,`SmallTertiaryDestructiveWithCircleIconButton`,`DisabledButton`,`MediumPrimaryLoadingProcessingButton`,`MediumSecondaryLoadingSavingButton`,`MediumPrimaryInteractiveLoadingButton`,`MediumSecondaryInteractiveLoadingWithIconButton`,`WithChildren`],v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{originalSource:`{
  render: function Render(args) {
    const { t } = useTranslation(ALL_NAMESPACES);
    return <Button {...args}>{t("button.label")}</Button>;
  },
  args: {
    size: "lg",
    variant: "solid",
  },
}`,...v.parameters?.docs?.source}}},y.parameters={...y.parameters,docs:{...y.parameters?.docs,source:{originalSource:`{
  render: function Render(args) {
    const { t } = useTranslation(ALL_NAMESPACES);
    return <Button {...args}>{t("button.label")}</Button>;
  },
  args: {
    size: "md",
    variant: "outline",
  },
}`,...y.parameters?.docs?.source}}},b.parameters={...b.parameters,docs:{...b.parameters?.docs,source:{originalSource:`{
  render: function Render(args) {
    const { t } = useTranslation(ALL_NAMESPACES);
    return <Button {...args}>{t("button.label")}</Button>;
  },
  args: {
    size: "sm",
    variant: "ghost",
  },
}`,...b.parameters?.docs?.source}}},x.parameters={...x.parameters,docs:{...x.parameters?.docs,source:{originalSource:`{
  render: function Render(args) {
    const { t } = useTranslation(ALL_NAMESPACES);
    return <Button {...args}>{t("button.label")}</Button>;
  },
  args: {
    size: "sm",
    variant: "ghost",
    intent: "danger",
    icon: "CircleIcon",
    iconPosition: "left",
    disabled: true,
  },
}`,...x.parameters?.docs?.source}}},S.parameters={...S.parameters,docs:{...S.parameters?.docs,source:{originalSource:`{
  render: function Render(args) {
    const { t } = useTranslation(ALL_NAMESPACES);
    return <Button {...args}>{t("button.label")}</Button>;
  },
  args: {
    size: "md",
    variant: "solid",
    disabled: true,
  },
}`,...S.parameters?.docs?.source}}},C.parameters={...C.parameters,docs:{...C.parameters?.docs,source:{originalSource:`{
  render: function Render(args) {
    const { t } = useTranslation(ALL_NAMESPACES);
    return <Button {...args}>{t("processing")}</Button>;
  },
  args: {
    size: "md",
    variant: "solid",
    loading: true,
  },
}`,...C.parameters?.docs?.source}}},w.parameters={...w.parameters,docs:{...w.parameters?.docs,source:{originalSource:`{
  render: function Render(args) {
    const { t } = useTranslation(ALL_NAMESPACES);
    return <Button {...args}>{t("saving")}</Button>;
  },
  args: {
    size: "md",
    variant: "outline",
    loading: true,
  },
}`,...w.parameters?.docs?.source}}},T.parameters={...T.parameters,docs:{...T.parameters?.docs,source:{originalSource:`{
  render: function Render(args) {
    const { t } = useTranslation(ALL_NAMESPACES);
    const [loading, setLoading] = useState(false);

    const handleClick = (e: React.MouseEvent<HTMLButtonElement>) => {
      if (args.onClick) args.onClick(e);
      setLoading(true);
      setTimeout(() => {
        setLoading(false);
      }, 2000);
    };

    return (
      <Button
        {...args}
        loading={loading}
        onClick={handleClick}
      >
        {t("button.label")}
      </Button>
    );
  },
  args: {
    size: "md",
    variant: "solid",
  },
}`,...T.parameters?.docs?.source}}},E.parameters={...E.parameters,docs:{...E.parameters?.docs,source:{originalSource:`{
  render: function Render(args) {
    const { t } = useTranslation(ALL_NAMESPACES);
    const [loading, setLoading] = useState(false);

    const handleClick = (e: React.MouseEvent<HTMLButtonElement>) => {
      if (args.onClick) args.onClick(e);
      setLoading(true);
      setTimeout(() => {
        setLoading(false);
      }, 2000);
    };

    return (
      <Button
        {...args}
        loading={loading}
        onClick={handleClick}
        icon="CircleIcon"
        iconPosition="left"
      >
        {t("button.label")}
      </Button>
    );
  },
  args: {
    size: "md",
    variant: "outline",
  },
}`,...E.parameters?.docs?.source}}},D.parameters={...D.parameters,docs:{...D.parameters?.docs,source:{originalSource:`{
  render: function Render() {
    const { t } = useTranslation(ALL_NAMESPACES);
    return (
      <Button variant="solid" size="md">
        {t("story.button_click_me")}
      </Button>
    );
  },
}`,...D.parameters?.docs?.source},description:{story:`children を使ったボタン（label prop の代替）`,...D.parameters?.docs?.description}}}})))()}export{k as n,p as t};