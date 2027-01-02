"use client";
import{a as e,n,r}from"./rolldown-runtime-Dxh6kD9_.js";import{An as h,Bn as i,Ir as a,Un as o,Vn as s,zn as u}from"./iframe-D8bTw1uu.js";import{c,d,l,p,v}from"./graphEdgeTypes-CfjTxXtF.js";import{n as m,t}from"./NodeGraph-DnSaTVxf.js";var g=r({Default:()=>S,ReadOnly:()=>w,Selected:()=>T,WithMiniMap:()=>C,__namedExportsOrder:()=>E,default:()=>b});function _({initialNodes:e,initialEdges:n,...r}){let[h,,i]=c(e),[a,o,s]=l(n),u=f.useCallback(e=>{o(n=>v(e,n))},[o]);return y.jsx(t,{nodes:h,edges:a,onNodesChange:i,onEdgesChange:s,onConnect:u,...r})}var f,y,b,x,S,C,w,T,E;function D(){return(D=n((()=>{f=e(a(),1),s(),i(),m(),p(),y=h(),b={title:`Components/Visualization/NodeGraph`,component:t,parameters:{layout:`fullscreen`},argTypes:{showMiniMap:{control:`boolean`},showControls:{control:`boolean`},nodesDraggable:{control:`boolean`},nodesConnectable:{control:`boolean`},deleteKeyCode:{control:!1},backgroundVariant:{control:`radio`,options:[d.Dots,d.Lines,d.Cross]}}},x=()=>{let{t:e,i18n:n}=o(u),r=n.language;return{nodes:f.useMemo(()=>[{id:`1`,position:{x:100,y:100},data:{label:e(`story.nodegraph_label_start`)},type:`input`},{id:`2`,position:{x:300,y:100},data:{label:e(`story.nodegraph_label_process`)}},{id:`3`,position:{x:500,y:100},data:{label:e(`story.nodegraph_label_end`)},type:`output`},{id:`4`,position:{x:300,y:250},data:{label:e(`story.nodegraph_label_error`)}}],[r]),edges:f.useMemo(()=>[{id:`e1-2`,source:`1`,target:`2`,label:e(`story.nodegraph_edge_trigger`)},{id:`e2-3`,source:`2`,target:`3`,label:e(`story.nodegraph_edge_success`)},{id:`e2-4`,source:`2`,target:`4`,label:e(`story.nodegraph_edge_error`)}],[r]),lang:r}},S={render:function(e){let{nodes:n,edges:r,lang:h}=x();return y.jsx(`div`,{style:{width:`100%`,height:`500px`},children:y.jsx(_,{initialNodes:n,initialEdges:r,...e},h)})},args:{showControls:!0,showMiniMap:!1}},C={render:function(e){let{nodes:n,edges:r,lang:h}=x();return y.jsx(`div`,{style:{width:`100%`,height:`500px`},children:y.jsx(_,{initialNodes:n,initialEdges:r,...e},h)})},args:{showMiniMap:!0,showControls:!0}},w={render:function(e){let{nodes:n,edges:r,lang:h}=x();return y.jsx(`div`,{style:{width:`100%`,height:`500px`},children:y.jsx(_,{initialNodes:n,initialEdges:r,...e},h)})},args:{nodesDraggable:!1,nodesConnectable:!1,deleteKeyCode:null,showControls:!0}},T={render:function(e){let{nodes:n,edges:r,lang:h}=x(),i=n.map((e,n)=>n===1?{...e,selected:!0}:e);return y.jsx(`div`,{style:{width:`100%`,height:`500px`},children:y.jsx(_,{initialNodes:i,initialEdges:r,...e},h)})},args:{showControls:!0,showMiniMap:!1}},E=[`Default`,`WithMiniMap`,`ReadOnly`,`Selected`],S.parameters={...S.parameters,docs:{...S.parameters?.docs,source:{originalSource:`{
  render: function Render(args) {
    const { nodes, edges, lang } = useInitialData();
    return (
      <div style={{ width: "100%", height: "500px" }}>
        <NodeGraphWithState
          key={lang}
          initialNodes={nodes}
          initialEdges={edges}
          {...args}
        />
      </div>
    );
  },
  args: {
    showControls: true,
    showMiniMap: false,
  },
}`,...S.parameters?.docs?.source}}},C.parameters={...C.parameters,docs:{...C.parameters?.docs,source:{originalSource:`{
  render: function Render(args) {
    const { nodes, edges, lang } = useInitialData();
    return (
      <div style={{ width: "100%", height: "500px" }}>
        <NodeGraphWithState
          key={lang}
          initialNodes={nodes}
          initialEdges={edges}
          {...args}
        />
      </div>
    );
  },
  args: {
    showMiniMap: true,
    showControls: true,
  },
}`,...C.parameters?.docs?.source}}},w.parameters={...w.parameters,docs:{...w.parameters?.docs,source:{originalSource:`{
  render: function Render(args) {
    const { nodes, edges, lang } = useInitialData();
    return (
      <div style={{ width: "100%", height: "500px" }}>
        <NodeGraphWithState
          key={lang}
          initialNodes={nodes}
          initialEdges={edges}
          {...args}
        />
      </div>
    );
  },
  args: {
    nodesDraggable: false,
    nodesConnectable: false,
    deleteKeyCode: null,
    showControls: true,
  },
}`,...w.parameters?.docs?.source}}},T.parameters={...T.parameters,docs:{...T.parameters?.docs,source:{originalSource:`{
  render: function Render(args) {
    const { nodes, edges, lang } = useInitialData();
    const selectedNodes = nodes.map((node, index) =>
      index === 1 ? { ...node, selected: true } : node,
    );
    return (
      <div style={{ width: "100%", height: "500px" }}>
        <NodeGraphWithState
          key={lang}
          initialNodes={selectedNodes}
          initialEdges={edges}
          {...args}
        />
      </div>
    );
  },
  args: {
    showControls: true,
    showMiniMap: false,
  },
}`,...T.parameters?.docs?.source},description:{story:`T199: キャンバス上の追加と、選択があると押せる削除。`,...T.parameters?.docs?.description}}}})))()}export{g as n,D as r,S as t};