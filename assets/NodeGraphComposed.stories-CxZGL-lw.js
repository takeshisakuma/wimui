"use client";
import{a as e,n as t}from"./rolldown-runtime-Dxh6kD9_.js";import{Ln as n,On as r,Pr as i,Rn as a,Vn as o,zn as s}from"./iframe-CvmJBRe3.js";import{n as c,t as l}from"./Stack-CClPRfWx.js";import{n as u,t as d}from"./Button-D-xQ7ihI.js";import{n as f,t as p}from"./Badge-DUZF5b3E.js";import{n as m,t as h}from"./Text-BEOToWRc.js";import{d as g,f as _,h as v,n as y,r as b,s as x}from"./style-CypnNRnQ.js";import{n as S,t as C}from"./NodeGraph-DVcCRogz.js";var w,T,E;function D(){return(D=t((()=>{w=`_frame_mti92_1`,T=`_body_mti92_6`,E={frame:w,body:T}})))()}function O({data:e}){return N.jsxs(N.Fragment,{children:[N.jsx(g,{type:`target`,position:v.Left}),N.jsxs(l,{className:E.body,gap:`xs`,p:`sm`,align:`start`,children:[N.jsx(p,{intent:`warning`,size:`sm`,children:e.badge}),N.jsx(h,{size:`sm`,truncate:!0,children:e.title})]}),N.jsx(g,{type:`source`,position:v.Right})]})}function k({data:e}){return N.jsxs(N.Fragment,{children:[N.jsx(g,{type:`target`,position:v.Left}),N.jsx(l,{className:E.body,gap:`xs`,p:`sm`,align:`start`,children:N.jsx(h,{size:`sm`,children:e.body})}),N.jsx(g,{type:`source`,position:v.Right})]})}function A({data:e}){return N.jsxs(N.Fragment,{children:[N.jsx(g,{type:`target`,position:v.Left}),N.jsxs(l,{className:E.body,gap:`xs`,p:`sm`,align:`start`,children:[N.jsx(h,{size:`sm`,children:e.line}),N.jsx(d,{className:`nodrag nopan`,size:`sm`,type:`button`,children:e.call})]})]})}function j({initialNodes:e,initialEdges:t}){let[n,,r]=y(e),[i,a,o]=b(t),s=M.useCallback(e=>a(t=>_(e,t)),[a]);return N.jsx(`div`,{className:E.frame,children:N.jsx(C,{nodes:n,edges:i,onNodesChange:r,onEdgesChange:o,onConnect:s,nodeTypes:F})})}var M,N,P,F,I,L;function R(){return(R=t((()=>{M=e(i(),1),s(),a(),S(),f(),u(),c(),m(),x(),D(),N=r(),P={title:`Components/Visualization/NodeGraph`,component:C,parameters:{docs:{description:{component:`Look-see: WIM 部品を nodeTypes でノードの中に置く。
T199 の Realistic 単体（Selected）とは別。カタログに残す。`}},layout:`fullscreen`}},F={counter:O,note:k,desk:A},I={args:{showControls:!0,showMiniMap:!1},render:function(){let{t:e,i18n:t}=o(n),r=t.language,i=M.useMemo(()=>[{id:`counter`,type:`counter`,position:{x:48,y:120},data:{title:e(`story.nodegraph_composed_counter`),badge:e(`story.nodegraph_composed_badge`)}},{id:`note`,type:`note`,position:{x:340,y:40},data:{body:e(`story.nodegraph_composed_note`)}},{id:`desk`,type:`desk`,position:{x:340,y:240},data:{line:e(`story.nodegraph_composed_desk`),call:e(`story.nodegraph_composed_call`)}}],[r]),a=M.useMemo(()=>[{id:`e-counter-note`,source:`counter`,target:`note`,label:e(`story.nodegraph_composed_edge_note`)},{id:`e-counter-desk`,source:`counter`,target:`desk`,label:e(`story.nodegraph_composed_edge_desk`)}],[r]);return N.jsx(j,{initialNodes:i,initialEdges:a},r)}},L=[`Composed`],I.parameters={...I.parameters,docs:{...I.parameters?.docs,source:{originalSource:`{
  args: {
    showControls: true,
    showMiniMap: false,
  },
  render: function Render() {
    const { t, i18n } = useTranslation(ALL_NAMESPACES);
    const lang = i18n.language;
    const nodes: Node[] = useMemo(
      () => [
        {
          id: "counter",
          type: "counter",
          position: { x: 48, y: 120 },
          data: {
            title: t("story.nodegraph_composed_counter"),
            badge: t("story.nodegraph_composed_badge"),
          },
        },
        {
          id: "note",
          type: "note",
          position: { x: 340, y: 40 },
          data: { body: t("story.nodegraph_composed_note") },
        },
        {
          id: "desk",
          type: "desk",
          position: { x: 340, y: 240 },
          data: {
            line: t("story.nodegraph_composed_desk"),
            call: t("story.nodegraph_composed_call"),
          },
        },
      ],
      // eslint-disable-next-line react-hooks/exhaustive-deps
      [lang],
    );
    const edges: Edge[] = useMemo(
      () => [
        {
          id: "e-counter-note",
          source: "counter",
          target: "note",
          label: t("story.nodegraph_composed_edge_note"),
        },
        {
          id: "e-counter-desk",
          source: "counter",
          target: "desk",
          label: t("story.nodegraph_composed_edge_desk"),
        },
      ],
      // eslint-disable-next-line react-hooks/exhaustive-deps
      [lang],
    );

    return <Graph key={lang} initialNodes={nodes} initialEdges={edges} />;
  },
}`,...I.parameters?.docs?.source}}}})))()}R();export{I as Composed,L as __namedExportsOrder,P as default};