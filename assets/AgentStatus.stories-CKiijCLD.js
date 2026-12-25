"use client";
import{a as e,n as t,r as n}from"./rolldown-runtime-Dxh6kD9_.js";import{Ln as r,On as i,Pr as a,Rn as o,Vn as s,zn as c}from"./iframe-CvmJBRe3.js";import{n as l,t as u}from"./AgentStatus-CJh_wG4X.js";var d=n({AllStatuses:()=>g,Cycling:()=>x,Default:()=>h,DoneState:()=>C,ErrorState:()=>S,Sizes:()=>v,WithCustomMessage:()=>_,WithoutLabel:()=>y,__namedExportsOrder:()=>w,default:()=>m}),f,p,m,h,g,_,v,y,b,x,S,C,w;function T(){return(T=t((()=>{f=e(a(),1),l(),c(),o(),p=i(),m={title:`Components/AI/AgentStatus`,component:u,parameters:{layout:`padded`},args:{status:`idle`,showLabel:!0,size:`md`}},h={},g={render:()=>p.jsx(`div`,{style:{display:`flex`,flexDirection:`column`,gap:`12px`},children:[`idle`,`thinking`,`running`,`waiting`,`done`,`error`].map(e=>p.jsx(u,{status:e},e))})},_={render:()=>{let{t:e}=s(r);return p.jsxs(`div`,{style:{display:`flex`,flexDirection:`column`,gap:`12px`},children:[p.jsx(u,{status:`thinking`,message:e(`story.agent_status_thinking_msg`)}),p.jsx(u,{status:`running`,message:e(`story.agent_status_running_msg`)}),p.jsx(u,{status:`waiting`,message:e(`story.agent_status_waiting_msg`)})]})}},v={render:()=>p.jsxs(`div`,{style:{display:`flex`,flexDirection:`column`,gap:`12px`},children:[p.jsx(u,{status:`running`,size:`sm`}),p.jsx(u,{status:`running`,size:`md`}),p.jsx(u,{status:`running`,size:`lg`})]})},y={args:{showLabel:!1,status:`thinking`}},b=[`idle`,`thinking`,`running`,`waiting`,`done`],x={render:()=>{let[e,t]=f.useState(0);return f.useEffect(()=>{if(typeof window<`u`&&window.__VRT__)return;let e=setInterval(()=>{t(e=>(e+1)%b.length)},1800);return()=>clearInterval(e)},[]),p.jsx(u,{status:b[e]})}},S={args:{status:`error`}},C={args:{status:`done`}},w=[`Default`,`AllStatuses`,`WithCustomMessage`,`Sizes`,`WithoutLabel`,`Cycling`,`ErrorState`,`DoneState`],h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{}`,...h.parameters?.docs?.source}}},g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{
  render: () => {
    const statuses: AgentStatusValue[] = ["idle", "thinking", "running", "waiting", "done", "error"];
    return (
      <div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
        {statuses.map((s) => (
          <AgentStatus key={s} status={s} />
        ))}
      </div>
    );
  },
}`,...g.parameters?.docs?.source}}},_.parameters={..._.parameters,docs:{..._.parameters?.docs,source:{originalSource:`{
  render: () => {
    const { t } = useTranslation(ALL_NAMESPACES);
    return (
      <div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
        <AgentStatus status="thinking" message={t("story.agent_status_thinking_msg")} />
        <AgentStatus status="running" message={t("story.agent_status_running_msg")} />
        <AgentStatus status="waiting" message={t("story.agent_status_waiting_msg")} />
      </div>
    );
  },
}`,..._.parameters?.docs?.source}}},v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{originalSource:`{
  render: () => (
    <div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
      <AgentStatus status="running" size="sm" />
      <AgentStatus status="running" size="md" />
      <AgentStatus status="running" size="lg" />
    </div>
  ),
}`,...v.parameters?.docs?.source}}},y.parameters={...y.parameters,docs:{...y.parameters?.docs,source:{originalSource:`{
  args: {
    showLabel: false,
    status: "thinking",
  },
}`,...y.parameters?.docs?.source}}},x.parameters={...x.parameters,docs:{...x.parameters?.docs,source:{originalSource:`{
  render: () => {
    const [index, setIndex] = useState(0);

    useEffect(() => {
      // @ts-expect-error: __VRT__ is a custom global flag for testing
      if (typeof window !== "undefined" && window.__VRT__) return;
      const id = setInterval(() => {
        setIndex((i) => (i + 1) % CYCLE_SEQUENCE.length);
      }, 1800);
      return () => clearInterval(id);
    }, []);

    return <AgentStatus status={CYCLE_SEQUENCE[index]} />;
  },
}`,...x.parameters?.docs?.source}}},S.parameters={...S.parameters,docs:{...S.parameters?.docs,source:{originalSource:`{
  args: {
    status: "error",
  },
}`,...S.parameters?.docs?.source}}},C.parameters={...C.parameters,docs:{...C.parameters?.docs,source:{originalSource:`{
  args: {
    status: "done",
  },
}`,...C.parameters?.docs?.source}}}})))()}export{_ as a,v as i,g as n,y as o,x as r,T as s,d as t};