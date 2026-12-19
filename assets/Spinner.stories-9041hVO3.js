"use client";
import{a as e,n as t,r as n}from"./rolldown-runtime-Dxh6kD9_.js";import{Ln as r,On as i,Pr as a,Rn as o,Vn as s,zn as c}from"./iframe-BH5xGdKt.js";import{n as l,t as u}from"./Stack-D_NgbIL9.js";import{n as d,t as f}from"./Button-BuF4krjw.js";import{n as p,t as m}from"./Spinner-D8BtAYDn.js";var h=n({AppearsAfterAction:()=>C,Colors:()=>b,Default:()=>y,Sizes:()=>x,WithLabel:()=>S,__namedExportsOrder:()=>w,default:()=>v}),g,_,v,y,b,x,S,C,w;function T(){return(T=t((()=>{g=e(a(),1),c(),o(),d(),p(),l(),_=i(),v={title:`Components/Loading States/Spinner`,component:m,tags:[],argTypes:{color:{control:`select`,options:[`primary`,`secondary`,`success`,`warning`,`danger`,`neutral`,`currentColor`]},size:{control:`radio`,options:[`sm`,`md`,`lg`]},labelPosition:{control:`radio`,options:[`right`,`bottom`]}}},y={render:function(e){let{t}=s(r);return _.jsx(m,{...e,label:t(`story.spinner_label_loading`)})}},b={render:e=>_.jsxs(`div`,{style:{display:`flex`,gap:`24px`,alignItems:`center`},children:[_.jsx(m,{...e,color:`primary`}),_.jsx(m,{...e,color:`secondary`}),_.jsx(m,{...e,color:`success`}),_.jsx(m,{...e,color:`warning`}),_.jsx(m,{...e,color:`danger`}),_.jsx(m,{...e,color:`neutral`})]})},x={render:e=>_.jsxs(`div`,{style:{display:`flex`,gap:`24px`,alignItems:`center`},children:[_.jsx(m,{...e,size:`sm`}),_.jsx(m,{...e,size:`md`}),_.jsx(m,{...e,size:`lg`}),_.jsx(m,{...e,size:`xl`})]})},S={render:function(e){let{t}=s(r);return _.jsxs(`div`,{style:{display:`flex`,flexDirection:`column`,gap:`32px`},children:[_.jsx(m,{...e,label:t(`story.spinner_loading_right`),labelPosition:`right`}),_.jsx(m,{...e,label:t(`story.spinner_loading_bottom`),labelPosition:`bottom`})]})}},C={render:function(e){let{t}=s(r),[n,i]=g.useState(!1);return _.jsxs(u,{gap:`md`,align:`start`,children:[_.jsx(f,{onClick:()=>!n&&i(!0),"aria-disabled":n||void 0,children:t(`story.spinner_load_report`)}),n&&_.jsx(m,{...e,label:t(`story.spinner_label_loading`)})]})}},w=[`Default`,`Colors`,`Sizes`,`WithLabel`,`AppearsAfterAction`],y.parameters={...y.parameters,docs:{...y.parameters?.docs,source:{originalSource:`{
  render: function Render(args) {
    const { t } = useTranslation(ALL_NAMESPACES);
    return <Spinner {...args} label={t("story.spinner_label_loading")} />;
  },
}`,...y.parameters?.docs?.source}}},b.parameters={...b.parameters,docs:{...b.parameters?.docs,source:{originalSource:`{
  render: (args) => (
    <div style={{ display: "flex", gap: "24px", alignItems: "center" }}>
      <Spinner {...args} color="primary" />
      <Spinner {...args} color="secondary" />
      <Spinner {...args} color="success" />
      <Spinner {...args} color="warning" />
      <Spinner {...args} color="danger" />
      <Spinner {...args} color="neutral" />
    </div>
  ),
}`,...b.parameters?.docs?.source}}},x.parameters={...x.parameters,docs:{...x.parameters?.docs,source:{originalSource:`{
  render: (args) => (
    <div style={{ display: "flex", gap: "24px", alignItems: "center" }}>
      <Spinner {...args} size="sm" />
      <Spinner {...args} size="md" />
      <Spinner {...args} size="lg" />
      <Spinner {...args} size="xl" />
    </div>
  ),
}`,...x.parameters?.docs?.source}}},S.parameters={...S.parameters,docs:{...S.parameters?.docs,source:{originalSource:`{
  render: function Render(args) {
    const { t } = useTranslation(ALL_NAMESPACES);
    return (
    <div style={{ display: "flex", flexDirection: "column", gap: "32px" }}>
      <Spinner {...args} label={t("story.spinner_loading_right")} labelPosition="right" />
      <Spinner {...args} label={t("story.spinner_loading_bottom")} labelPosition="bottom" />
    </div>
    );
  },
}`,...S.parameters?.docs?.source}}},C.parameters={...C.parameters,docs:{...C.parameters?.docs,source:{originalSource:`{
  render: function Render(args) {
    const { t } = useTranslation(ALL_NAMESPACES);
    const [loading, setLoading] = React.useState(false);
    return (
      <Stack gap="md" align="start">
        {/* 押したボタンを disabled にすると、フォーカスが文書へ落ち、ナレーターがページの題名を
            読み直して告知を消した（T353）。押せない状態は aria-disabled で示し、フォーカスは残す */}
        <Button onClick={() => !loading && setLoading(true)} aria-disabled={loading || undefined}>
          {t("story.spinner_load_report")}
        </Button>
        {loading && <Spinner {...args} label={t("story.spinner_label_loading")} />}
      </Stack>
    );
  },
}`,...C.parameters?.docs?.source}}}})))()}export{S as a,h as i,y as n,T as o,x as r,b as t};