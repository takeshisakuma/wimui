"use client";
import{a as e,n as t,r as n}from"./rolldown-runtime-Dxh6kD9_.js";import{Ln as r,On as i,Pr as a,Rn as o,Vn as s,zn as c}from"./iframe-CvmJBRe3.js";import{t as l}from"./classnames-CNnCuON2.js";import{c as u,i as d,l as f,o as p,s as m,u as h}from"./style-CypnNRnQ.js";var g,_,v,y;function b(){return(b=t((()=>{g=`_root_eo42r_4`,_=`_minimap_eo42r_25`,v=`_controls_eo42r_38`,y={root:g,minimap:_,controls:v}})))()}var x,S,C,w,T;function E(){return(E=t((()=>{x=e(a(),1),m(),S=e(l(),1),b(),C=i(),w=({nodes:e,edges:t,height:n=500,width:r=`100%`,className:i,showGrid:a=!0,showMiniMap:o=!0,showControls:s=!0})=>{let c=x.useMemo(()=>({height:n,width:r}),[n,r]);return C.jsx(`div`,{className:(0,S.default)(`wim-interactive-graph`,y.root,i),style:c,children:C.jsxs(u,{nodes:e,edges:t,fitView:!0,children:[a&&C.jsx(f,{}),o&&C.jsx(d,{className:y.minimap}),s&&C.jsx(h,{className:y.controls})]})})},T=e=>C.jsx(p,{children:C.jsx(w,{...e})}),T.displayName=`InteractiveGraph`})))()}var D=n({Default:()=>A,__namedExportsOrder:()=>j,default:()=>k}),O,k,A,j;function M(){return(M=t((()=>{a(),E(),c(),o(),O=i(),k={title:`Components/AI/InteractiveGraph`,component:T,parameters:{layout:`fullscreen`}},A={render:function(){let{t:e}=s(r),t=[{id:`1`,position:{x:200,y:0},data:{label:e(`story.interactive_graph_node1`)}},{id:`2`,position:{x:200,y:150},data:{label:e(`story.interactive_graph_node2`)}},{id:`3`,position:{x:200,y:300},data:{label:e(`story.interactive_graph_node3`)}}];return O.jsx(`div`,{style:{width:`100%`,height:`500px`,padding:`20px`,boxSizing:`border-box`},children:O.jsx(`div`,{style:{width:`100%`,height:`100%`,border:`1px solid var(--wim-color-border)`,borderRadius:`8px`,overflow:`hidden`},children:O.jsx(T,{nodes:t,edges:[{id:`e1-2`,source:`1`,target:`2`,animated:!0},{id:`e2-3`,source:`2`,target:`3`,animated:!0}],height:`100%`})})})}},j=[`Default`],A.parameters={...A.parameters,docs:{...A.parameters?.docs,source:{originalSource:`{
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
}`,...A.parameters?.docs?.source}}}})))()}export{D as n,M as r,A as t};