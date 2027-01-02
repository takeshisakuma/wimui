"use client";
import{a,n,r}from"./rolldown-runtime-Dxh6kD9_.js";import{An as l,Bn as v,Ir as e,Un as _,Vn as s,zn as c}from"./iframe-D8bTw1uu.js";import{t}from"./classnames-CNnCuON2.js";import{a as x,f,g,h,i,m,n as d,o,p,r as y,t as b,u}from"./graphEdgeTypes-CfjTxXtF.js";var S,C,w,T;function E(){return(E=n((()=>{S=`_root_1rykg_7`,C=`_minimap_1rykg_28`,w=`_controls_1rykg_41`,T={root:S,minimap:C,controls:w}})))()}var D,O,k,A,j,M;function N(){return(N=n((()=>{D=a(e(),1),p(),O=a(t(),1),x(),y(),b(),E(),k=l(),A={canSelect:!1,canMove:!1,canDelete:!1},j=({nodes:a,edges:n,height:r=500,width:l=`100%`,className:v,showGrid:e=!0,showMiniMap:_=!0,showControls:s=!0})=>{let c=o(A),t=D.useRef(null);i(t,a,n);let x=d(),f=D.useMemo(()=>({height:r,width:l}),[r,l]);return k.jsx(`div`,{ref:t,className:(0,O.default)(`wim-interactive-graph`,T.root,v),style:f,children:k.jsxs(m,{nodes:a,edges:n,edgeTypes:x,fitView:!0,ariaLabelConfig:c,children:[e&&k.jsx(h,{}),_&&k.jsx(u,{className:T.minimap}),s&&k.jsx(g,{className:T.controls})]})})},M=a=>k.jsx(f,{children:k.jsx(j,{...a})}),M.displayName=`InteractiveGraph`})))()}var P=r({Default:()=>L,__namedExportsOrder:()=>R,default:()=>I}),F,I,L,R;function z(){return(z=n((()=>{e(),N(),s(),v(),F=l(),I={title:`Components/AI/InteractiveGraph`,component:M,parameters:{layout:`fullscreen`}},L={render:function(){let{t:a}=_(c),n=[{id:`1`,position:{x:200,y:0},data:{label:a(`story.interactive_graph_node1`)}},{id:`2`,position:{x:200,y:150},data:{label:a(`story.interactive_graph_node2`)}},{id:`3`,position:{x:200,y:300},data:{label:a(`story.interactive_graph_node3`)}}];return F.jsx(`div`,{style:{width:`100%`,height:`500px`,padding:`20px`,boxSizing:`border-box`},children:F.jsx(`div`,{style:{width:`100%`,height:`100%`,border:`1px solid var(--wim-color-border)`,borderRadius:`8px`,overflow:`hidden`},children:F.jsx(M,{nodes:n,edges:[{id:`e1-2`,source:`1`,target:`2`,animated:!0},{id:`e2-3`,source:`2`,target:`3`,animated:!0}],height:`100%`})})})}},R=[`Default`],L.parameters={...L.parameters,docs:{...L.parameters?.docs,source:{originalSource:`{
  render: function Render() {
    const { t } = useTranslation(ALL_NAMESPACES);

    const graphNodes = [
      { id: "1", position: { x: 200, y: 0 }, data: { label: t("story.interactive_graph_node1") } },
      { id: "2", position: { x: 200, y: 150 }, data: { label: t("story.interactive_graph_node2") } },
      { id: "3", position: { x: 200, y: 300 }, data: { label: t("story.interactive_graph_node3") } },
    ];

    const graphEdges = [
      { id: "e1-2", source: "1", target: "2", animated: true },
      { id: "e2-3", source: "2", target: "3", animated: true },
    ];

    return (
      <div style={{ width: "100%", height: "500px", padding: "20px", boxSizing: "border-box" }}>
        <div style={{ width: "100%", height: "100%", border: "1px solid var(--wim-color-border)", borderRadius: "8px", overflow: "hidden" }}>
          <InteractiveGraph nodes={graphNodes} edges={graphEdges} height="100%" />
        </div>
      </div>
    );
  },
}`,...L.parameters?.docs?.source}}}})))()}export{P as n,z as r,L as t};