"use client";
import{a,n,r}from"./rolldown-runtime-Dxh6kD9_.js";import{An as u,Bn as i,Ir as e,Un as o,Vn as s,zn as c}from"./iframe-D8bTw1uu.js";import{n as l,t}from"./AgentStatus-DUCJuVR3.js";var d=r({AllStatuses:()=>g,Cycling:()=>x,Default:()=>h,DoneState:()=>C,ErrorState:()=>S,Sizes:()=>v,WithCustomMessage:()=>_,WithoutLabel:()=>y,__namedExportsOrder:()=>w,default:()=>m}),f,p,m,h,g,_,v,y,b,x,S,C,w;function T(){return(T=n((()=>{f=a(e(),1),l(),s(),i(),p=u(),m={title:`Components/AI/AgentStatus`,component:t,parameters:{layout:`padded`},args:{status:`idle`,showLabel:!0,size:`md`}},h={},g={render:()=>p.jsx(`div`,{style:{display:`flex`,flexDirection:`column`,gap:`12px`},children:[`idle`,`thinking`,`running`,`waiting`,`done`,`error`].map(a=>p.jsx(t,{status:a},a))})},_={render:()=>{let{t:a}=o(c);return p.jsxs(`div`,{style:{display:`flex`,flexDirection:`column`,gap:`12px`},children:[p.jsx(t,{status:`thinking`,message:a(`story.agent_status_thinking_msg`)}),p.jsx(t,{status:`running`,message:a(`story.agent_status_running_msg`)}),p.jsx(t,{status:`waiting`,message:a(`story.agent_status_waiting_msg`)})]})}},v={render:()=>p.jsxs(`div`,{style:{display:`flex`,flexDirection:`column`,gap:`12px`},children:[p.jsx(t,{status:`running`,size:`sm`}),p.jsx(t,{status:`running`,size:`md`}),p.jsx(t,{status:`running`,size:`lg`})]})},y={args:{showLabel:!1,status:`thinking`}},b=[`idle`,`thinking`,`running`,`waiting`,`done`],x={render:()=>{let[a,n]=f.useState(0);return f.useEffect(()=>{if(typeof window<`u`&&window.__VRT__)return;let a=setInterval(()=>{n(a=>(a+1)%b.length)},1800);return()=>clearInterval(a)},[]),p.jsx(t,{status:b[a]})}},S={args:{status:`error`}},C={args:{status:`done`}},w=[`Default`,`AllStatuses`,`WithCustomMessage`,`Sizes`,`WithoutLabel`,`Cycling`,`ErrorState`,`DoneState`],h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{}`,...h.parameters?.docs?.source}}},g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{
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