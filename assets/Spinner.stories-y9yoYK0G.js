"use client";
import{a as e,n,r}from"./rolldown-runtime-Dxh6kD9_.js";import{An as u,Bn as i,Ir as a,Un as o,Vn as s,zn as c}from"./iframe-D8bTw1uu.js";import{n as l,t}from"./Stack-DvKwdXtM.js";import{n as d,t as f}from"./Button-DQ0ARmtm.js";import{n as p,t as m}from"./Spinner-xxABxj6x.js";var h=r({AppearsAfterAction:()=>w,Colors:()=>b,Default:()=>y,Delay:()=>C,Sizes:()=>x,WithLabel:()=>S,__namedExportsOrder:()=>T,default:()=>v}),g,_,v,y,b,x,S,C,w,T;function E(){return(E=n((()=>{g=e(a(),1),s(),i(),d(),p(),l(),_=u(),v={title:`Components/Loading States/Spinner`,component:m,tags:[],argTypes:{color:{control:`select`,options:[`primary`,`secondary`,`success`,`warning`,`danger`,`neutral`,`currentColor`]},size:{control:`radio`,options:[`sm`,`md`,`lg`]},labelPosition:{control:`radio`,options:[`right`,`bottom`]}}},y={render:function(e){let{t:n}=o(c);return _.jsx(m,{...e,label:n(`story.spinner_label_loading`)})}},b={render:e=>_.jsxs(`div`,{style:{display:`flex`,gap:`24px`,alignItems:`center`},children:[_.jsx(m,{...e,color:`primary`}),_.jsx(m,{...e,color:`secondary`}),_.jsx(m,{...e,color:`success`}),_.jsx(m,{...e,color:`warning`}),_.jsx(m,{...e,color:`danger`}),_.jsx(m,{...e,color:`neutral`})]})},x={render:e=>_.jsxs(`div`,{style:{display:`flex`,gap:`24px`,alignItems:`center`},children:[_.jsx(m,{...e,size:`sm`}),_.jsx(m,{...e,size:`md`}),_.jsx(m,{...e,size:`lg`}),_.jsx(m,{...e,size:`xl`})]})},S={render:function(e){let{t:n}=o(c);return _.jsxs(`div`,{style:{display:`flex`,flexDirection:`column`,gap:`32px`},children:[_.jsx(m,{...e,label:n(`story.spinner_loading_right`),labelPosition:`right`}),_.jsx(m,{...e,label:n(`story.spinner_loading_bottom`),labelPosition:`bottom`})]})}},C={render:function(e){let{t:n}=o(c),[r,u]=g.useState(!1),i=e=>{r||(u(!0),setTimeout(()=>u(!1),e))};return _.jsxs(t,{gap:`md`,align:`start`,children:[_.jsxs(t,{direction:`row`,gap:`sm`,children:[_.jsx(f,{variant:`outline`,onClick:()=>i(100),children:n(`story.spinner_delay_short`)}),_.jsx(f,{variant:`outline`,onClick:()=>i(2e3),children:n(`story.spinner_delay_long`)})]}),r&&_.jsx(m,{...e,label:n(`story.spinner_label_loading`)})]})},args:{delay:300}},w={render:function(e){let{t:n}=o(c),[r,u]=g.useState(!1);return _.jsxs(t,{gap:`md`,align:`start`,children:[_.jsx(f,{onClick:()=>!r&&u(!0),"aria-disabled":r||void 0,children:n(`story.spinner_load_report`)}),r&&_.jsx(m,{...e,label:n(`story.spinner_label_loading`)})]})}},T=[`Default`,`Colors`,`Sizes`,`WithLabel`,`Delay`,`AppearsAfterAction`],y.parameters={...y.parameters,docs:{...y.parameters?.docs,source:{originalSource:`{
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
    const load = (ms: number) => {
      if (loading) return;
      setLoading(true);
      setTimeout(() => setLoading(false), ms);
    };
    return (
      <Stack gap="md" align="start">
        <Stack direction="row" gap="sm">
          <Button variant="outline" onClick={() => load(100)}>{t("story.spinner_delay_short")}</Button>
          <Button variant="outline" onClick={() => load(2000)}>{t("story.spinner_delay_long")}</Button>
        </Stack>
        {loading && <Spinner {...args} label={t("story.spinner_label_loading")} />}
      </Stack>
    );
  },
  args: { delay: 300 },
}`,...C.parameters?.docs?.source},description:{story:"`delay` より早く終わる読み込みでは、何も出ない（T476）。",...C.parameters?.docs?.description}}},w.parameters={...w.parameters,docs:{...w.parameters?.docs,source:{originalSource:`{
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
}`,...w.parameters?.docs?.source}}}})))()}export{h as a,x as i,y as n,S as o,C as r,E as s,b as t};