"use client";
import{a,n,r}from"./rolldown-runtime-Dxh6kD9_.js";import{An as u,Bn as i,Ir as e,Un as o,Vn as s,zn as c}from"./iframe-D8bTw1uu.js";import{n as l,t}from"./ThreadList-CIZJZ3Hp.js";var d=r({Default:()=>_,Empty:()=>y,WithActions:()=>v,__namedExportsOrder:()=>b,default:()=>m}),f,p,m,h,g,_,v,y,b;function x(){return(x=n((()=>{f=a(e(),1),l(),s(),i(),p=u(),m={title:`Components/AI/ThreadList`,component:t,parameters:{layout:`padded`}},h=()=>{let{t:a}=o(c);return typeof window<`u`&&window.__VRT__?[{id:`1`,title:`Product roadmap Q3`,preview:`Can you outline the milestones?`,timestamp:`2m`},{id:`2`,title:`API error handling`,preview:`Retry with exponential backoff…`,timestamp:`1h`,unread:!0},{id:`3`,title:`Onboarding copy`,preview:`Tone should stay friendly.`,timestamp:`3h`},{id:`4`,title:`Usage quotas`,preview:`Soft limit vs hard limit.`,timestamp:`1d`}]:[{id:`1`,title:a(`story.threadlist_t1_title`),preview:a(`story.threadlist_t1_preview`),timestamp:`2m`},{id:`2`,title:a(`story.threadlist_t2_title`),preview:a(`story.threadlist_t2_preview`),timestamp:`1h`,unread:!0},{id:`3`,title:a(`story.threadlist_t3_title`),preview:a(`story.threadlist_t3_preview`),timestamp:`3h`},{id:`4`,title:a(`story.threadlist_t4_title`),preview:a(`story.threadlist_t4_preview`),timestamp:`1d`}]},g=({children:a})=>p.jsx(`div`,{style:{width:`300px`,border:`1px solid var(--wim-color-border)`,borderRadius:`8px`},children:a}),_={render:()=>{let a=h(),[n,r]=f.useState(`1`);return p.jsx(g,{children:p.jsx(t,{threads:a,activeId:n,onSelect:r})})}},v={render:()=>{let a=h(),[n,r]=f.useState(a),[u,i]=f.useState(`1`);return p.jsx(g,{children:p.jsx(t,{threads:n,activeId:u,onSelect:i,onNewThread:()=>void 0,onDelete:a=>r(n=>n.filter(n=>n.id!==a))})})}},y={render:()=>p.jsx(g,{children:p.jsx(t,{threads:[],onNewThread:()=>void 0})})},b=[`Default`,`WithActions`,`Empty`],_.parameters={..._.parameters,docs:{..._.parameters?.docs,source:{originalSource:`{
  render: () => {
    const threads = useThreads();
    const [active, setActive] = useState("1");
    return (
      <Frame>
        <ThreadList threads={threads} activeId={active} onSelect={setActive} />
      </Frame>
    );
  },
}`,..._.parameters?.docs?.source}}},v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{originalSource:`{
  render: () => {
    const initial = useThreads();
    const [threads, setThreads] = useState(initial);
    const [active, setActive] = useState("1");
    return (
      <Frame>
        <ThreadList
          threads={threads}
          activeId={active}
          onSelect={setActive}
          onNewThread={() => undefined}
          onDelete={(id) => setThreads((prev) => prev.filter((tItem) => tItem.id !== id))}
        />
      </Frame>
    );
  },
}`,...v.parameters?.docs?.source}}},y.parameters={...y.parameters,docs:{...y.parameters?.docs,source:{originalSource:`{
  render: () => (
    <Frame>
      <ThreadList threads={[]} onNewThread={() => undefined} />
    </Frame>
  ),
}`,...y.parameters?.docs?.source}}}})))()}export{x as a,v as i,y as n,d as r,_ as t};