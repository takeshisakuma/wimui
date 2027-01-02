"use client";
import{a,n}from"./rolldown-runtime-Dxh6kD9_.js";import{An as b,Bn as r,Ir as i,Un as e,Vn as o,zn as s}from"./iframe-D8bTw1uu.js";import{n as g,t}from"./Stack-DvKwdXtM.js";import{n as u,t as d}from"./Button-DQ0ARmtm.js";import{n as f,t as y}from"./Badge-G7Cd6rks.js";import{n as m,t as h}from"./Text-DakNlzSq.js";import{_,c,l,p,v,x}from"./graphEdgeTypes-CfjTxXtF.js";import{n as S,t as C}from"./NodeGraph-DnSaTVxf.js";var w,T,E;function D(){return(D=n((()=>{w=`_frame_mti92_1`,T=`_body_mti92_6`,E={frame:w,body:T}})))()}function O({data:a}){return N.jsxs(N.Fragment,{children:[N.jsx(_,{type:`target`,position:x.Left}),N.jsxs(t,{className:E.body,gap:`xs`,p:`sm`,align:`start`,children:[N.jsx(y,{intent:`warning`,size:`sm`,children:a.badge}),N.jsx(h,{size:`sm`,truncate:!0,children:a.title})]}),N.jsx(_,{type:`source`,position:x.Right})]})}function k({data:a}){return N.jsxs(N.Fragment,{children:[N.jsx(_,{type:`target`,position:x.Left}),N.jsx(t,{className:E.body,gap:`xs`,p:`sm`,align:`start`,children:N.jsx(h,{size:`sm`,children:a.body})}),N.jsx(_,{type:`source`,position:x.Right})]})}function A({data:a}){return N.jsxs(N.Fragment,{children:[N.jsx(_,{type:`target`,position:x.Left}),N.jsxs(t,{className:E.body,gap:`xs`,p:`sm`,align:`start`,children:[N.jsx(h,{size:`sm`,children:a.line}),N.jsx(d,{className:`nodrag nopan`,size:`sm`,type:`button`,children:a.call})]})]})}function j({initialNodes:a,initialEdges:n}){let[b,,r]=c(a),[i,e,o]=l(n),s=M.useCallback(a=>e(n=>v(a,n)),[e]);return N.jsx(`div`,{className:E.frame,children:N.jsx(C,{nodes:b,edges:i,onNodesChange:r,onEdgesChange:o,onConnect:s,nodeTypes:F})})}var M,N,P,F,I,L;function R(){return(R=n((()=>{M=a(i(),1),o(),r(),S(),f(),u(),g(),m(),p(),D(),N=b(),P={title:`Components/Visualization/NodeGraph`,component:C,parameters:{docs:{description:{component:`Look-see: WIM 部品を nodeTypes でノードの中に置く。
T199 の Realistic 単体（Selected）とは別。カタログに残す。`}},layout:`fullscreen`}},F={counter:O,note:k,desk:A},I={args:{showControls:!0,showMiniMap:!1},render:function(){let{t:a,i18n:n}=e(s),b=n.language,r=M.useMemo(()=>[{id:`counter`,type:`counter`,position:{x:48,y:120},data:{title:a(`story.nodegraph_composed_counter`),badge:a(`story.nodegraph_composed_badge`)}},{id:`note`,type:`note`,position:{x:340,y:40},data:{body:a(`story.nodegraph_composed_note`)}},{id:`desk`,type:`desk`,position:{x:340,y:240},data:{line:a(`story.nodegraph_composed_desk`),call:a(`story.nodegraph_composed_call`)}}],[b]),i=M.useMemo(()=>[{id:`e-counter-note`,source:`counter`,target:`note`,label:a(`story.nodegraph_composed_edge_note`)},{id:`e-counter-desk`,source:`counter`,target:`desk`,label:a(`story.nodegraph_composed_edge_desk`)}],[b]);return N.jsx(j,{initialNodes:r,initialEdges:i},b)}},L=[`Composed`],I.parameters={...I.parameters,docs:{...I.parameters?.docs,source:{originalSource:`{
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