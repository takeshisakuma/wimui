"use client";
import{a as n,n as U,r as e}from"./rolldown-runtime-Dxh6kD9_.js";import{An as x,Bn as i,Ir as a,Un as o,Vn as s,zn as c}from"./iframe-D8bTw1uu.js";import{t as l}from"./classnames-CNnCuON2.js";import{n as u,t as d}from"./useWimTranslation-KoqX3-0w.js";import{n as f,t as p}from"./useMergedRef-7lov12Ep.js";import{n as m,t as h}from"./useScrollTabStop-7c--VV-e.js";import{n as g,t as _}from"./common-BD5aKCKy.js";import{n as v,t as y}from"./composeEventHandlers-BtGeSdhz.js";import{n as b,t as ee}from"./layout-Dkpqy_uH.js";import{r,t as S}from"./DemoCell-BgnzMZrB.js";var C,w,T,E,D,O,k,A;function j(){return(j=U((()=>{C=`_root_czftf_34`,w=`_horizontal_czftf_40`,T=`_vertical_czftf_43`,E=`_resizing_czftf_46`,D=`_panel_czftf_53`,O=`_handle_czftf_64`,k=`_active_czftf_77`,A={root:C,horizontal:w,vertical:T,resizing:E,panel:D,handle:O,active:k}})))()}var M,N,P,F,I,L,R,z,B,V;function H(){return(H=U((()=>{M=n(a(),1),d(),g(),ee(),N=n(l(),1),j(),v(),h(),p(),P=x(),F=5,I=M.createContext(null),L=()=>{let e=M.useContext(I);if(!e)throw Error(`Splitter components must be used within Splitter`);return e},R=({orientation:e=`horizontal`,className:t,children:n,...x})=>{let i=M.useRef(null),a=M.useMemo(()=>M.Children.toArray(n),[n]),o=M.useMemo(()=>a.filter(e=>e.type===z),[a]),[s,c]=M.useState([]),[l,u]=M.useState(0);if(o.length!==l){u(o.length);let e=o.map(e=>e.props.defaultSize??100/(o.length||1)),t=e.reduce((e,t)=>e+t,0)||1;c(e.map(e=>e/t*100))}let[d,f]=M.useState(null),p=M.useCallback((e,t,n)=>{let x=[...e],i=e[t]+e[t+1],a=o[t],s=o[t+1],c=a.props.minSize??0,l=a.props.maxSize??100,u=s.props.minSize??0,d=s.props.maxSize??100,f=Math.max(c,Math.min(n,l,i)),p=i-f;return p<u?(p=u,f=i-p):p>d&&(p=d,f=i-p),x[t]=f,x[t+1]=p,x},[o]),m=M.useCallback((e,t)=>{f(e),t.preventDefault()},[]),h=M.useCallback(t=>{if(d===null||!i.current)return;let n=i.current.getBoundingClientRect(),x=e===`horizontal`?n.width:n.height,a=e===`horizontal`?n.left:n.top,o=((`touches`in t?e===`horizontal`?t.touches[0].clientX:t.touches[0].clientY:e===`horizontal`?t.clientX:t.clientY)-a)/x*100;c(e=>{let t=0;for(let n=0;n<d;n++)t+=e[n];return p(e,d,o-t)})},[d,e,p]),g=M.useCallback((e,t)=>{c(n=>{if(n[e]===void 0||n[e+1]===void 0)return n;let x=t===`min`?0:t===`max`?100:n[e]+t;return p(n,e,x)})},[p]),_=M.useCallback(()=>{f(null)},[]);M.useEffect(()=>{if(d!==null)return window.addEventListener(`mousemove`,h),window.addEventListener(`mouseup`,_),window.addEventListener(`touchmove`,h,{passive:!1}),window.addEventListener(`touchend`,_),window.addEventListener(`touchcancel`,_),()=>{window.removeEventListener(`mousemove`,h),window.removeEventListener(`mouseup`,_),window.removeEventListener(`touchmove`,h),window.removeEventListener(`touchend`,_),window.removeEventListener(`touchcancel`,_)}},[d,h,_]);let v=0,y=0,b=a.map(e=>{if(e.type===z){let t=v++;return M.cloneElement(e,{size:s[t]})}if(e.type===B){let t=y++,n=s.slice(0,t).reduce((e,t)=>e+t,0),x=s[t+1]!==void 0,i=e=>Math.round(n+e),a=i(s[t]??0);return M.cloneElement(e,{index:t,active:d===t,"aria-valuenow":a,"aria-valuemin":x?i(p(s,t,0)[t]):0,"aria-valuemax":x?i(p(s,t,100)[t]):100})}return e});return P.jsx(I.Provider,{value:{orientation:e,onResizeStart:m,onResizeBy:g},children:P.jsx(`div`,{ref:i,className:(0,N.default)(`wim-splitter`,A.root,A[e],d!==null&&A.resizing,t),"data-testid":`splitter-root`,...x,children:b})})},z=({defaultSize:e,minSize:t,maxSize:n,size:x,style:i,className:a,children:o,...s})=>{let{ref:c}=s,l=M.useRef(null),d=f(c,l),p=m(l,{watchChildren:!0}),{t:h}=u(b),g=!!(s[`aria-label`]||s[`aria-labelledby`]);return P.jsx(`div`,{className:(0,N.default)(A.panel,a),"data-testid":`splitter-panel`,style:{...i,flex:x===void 0?`1 1 0%`:`0 0 ${x}%`},tabIndex:p,role:p===0||g?`group`:void 0,"aria-label":p===0&&!s[`aria-labelledby`]?h(`scroll_area.label`):void 0,...s,ref:d,children:o})},z.displayName=`Splitter.Panel`,B=({index:e,active:t,className:n,ariaLabel:x,...i})=>{let{t:a}=u(_),o=x??a(`a11y.resize_panel`),{onResizeStart:s,onResizeBy:c,orientation:l}=L();return P.jsx(`div`,{role:`separator`,"aria-orientation":l,"aria-label":o,tabIndex:0,className:(0,N.default)(A.handle,t&&A.active,n),"data-testid":`splitter-handle`,...i,onMouseDown:y(i.onMouseDown,t=>e!==void 0&&s(e,t)),onTouchStart:y(i.onTouchStart,t=>e!==void 0&&s(e,t)),onKeyDown:y(i.onKeyDown,t=>{if(e===void 0)return;let[n,x]=l===`horizontal`?[`ArrowLeft`,`ArrowRight`]:[`ArrowUp`,`ArrowDown`],i=t.key===n?-5:t.key===x?F:t.key===`Home`?`min`:t.key===`End`?`max`:null;i!==null&&(t.preventDefault(),c(e,i))})})},B.displayName=`Splitter.Handle`,R.displayName=`Splitter`,V=R,V.Panel=z,V.Handle=B})))()}var t=e({Constraints:()=>Z,Horizontal:()=>q,MultiplePanels:()=>Y,Nested:()=>X,Vertical:()=>J,__namedExportsOrder:()=>Q,default:()=>G}),W,G,K,q,J,Y,X,Z,Q;function $(){return($=U((()=>{a(),s(),i(),H(),r(),W=x(),G={title:`Components/Layout/Splitter`,component:V,parameters:{layout:`fullscreen`}},K=({children:e,intent:t=`primary`})=>W.jsx(S,{intent:t,h:`100%`,radius:0,style:{fontSize:`var(--wim-font-size-2xl)`},children:e}),q={render:function(){let{t:e}=o(c);return W.jsx(`div`,{style:{height:`400px`,border:`1px solid`,borderColor:`var(--wim-color-border)`,"--wim-splitter-handle-color":`var(--wim-color-border)`,"--wim-splitter-handle-width":`1px`},children:W.jsxs(V,{orientation:`horizontal`,children:[W.jsx(V.Panel,{defaultSize:30,children:W.jsx(K,{intent:`primary`,children:e(`story.splitter_left`,`Left Panel`)})}),W.jsx(V.Handle,{}),W.jsx(V.Panel,{defaultSize:70,children:W.jsx(K,{intent:`neutral`,children:e(`story.splitter_right`,`Right Panel`)})})]})})}},J={render:function(){let{t:e}=o(c);return W.jsx(`div`,{style:{height:`400px`,border:`1px solid`,borderColor:`var(--wim-color-border)`,"--wim-splitter-handle-color":`var(--wim-color-border)`,"--wim-splitter-handle-width":`1px`},children:W.jsxs(V,{orientation:`vertical`,children:[W.jsx(V.Panel,{defaultSize:40,children:W.jsx(K,{intent:`primary`,children:e(`story.splitter_top`,`Top Panel`)})}),W.jsx(V.Handle,{}),W.jsx(V.Panel,{defaultSize:60,children:W.jsx(K,{intent:`neutral`,children:e(`story.splitter_bottom`,`Bottom Panel`)})})]})})}},Y={render:function(){let{t:e}=o(c);return W.jsx(`div`,{style:{height:`400px`,border:`1px solid`,borderColor:`var(--wim-color-border)`,"--wim-splitter-handle-color":`var(--wim-color-border)`,"--wim-splitter-handle-width":`1px`},children:W.jsxs(V,{orientation:`horizontal`,children:[W.jsx(V.Panel,{defaultSize:20,children:W.jsx(K,{intent:`primary`,children:e(`story.splitter_panel_1`,`Files`)})}),W.jsx(V.Handle,{}),W.jsx(V.Panel,{defaultSize:60,children:W.jsx(K,{intent:`neutral`,children:e(`story.splitter_panel_2`,`Editor`)})}),W.jsx(V.Handle,{}),W.jsx(V.Panel,{defaultSize:20,children:W.jsx(K,{intent:`neutral`,children:e(`story.splitter_panel_3`,`Preview`)})})]})})}},X={render:function(){let{t:e}=o(c);return W.jsx(`div`,{style:{height:`600px`,border:`1px solid`,borderColor:`var(--wim-color-border)`,"--wim-splitter-handle-color":`var(--wim-color-border)`,"--wim-splitter-handle-width":`1px`},children:W.jsxs(V,{orientation:`horizontal`,children:[W.jsx(V.Panel,{defaultSize:25,children:W.jsx(K,{intent:`primary`,children:e(`story.splitter_sidebar`,`Sidebar`)})}),W.jsx(V.Handle,{}),W.jsx(V.Panel,{defaultSize:75,children:W.jsxs(V,{orientation:`vertical`,children:[W.jsx(V.Panel,{defaultSize:70,children:W.jsx(K,{intent:`neutral`,children:e(`story.splitter_main`,`Main Content`)})}),W.jsx(V.Handle,{}),W.jsx(V.Panel,{defaultSize:30,children:W.jsx(K,{intent:`neutral`,children:e(`story.splitter_logs`,`Console / Logs`)})})]})})]})})}},Z={render:function(){let{t:e}=o(c);return W.jsx(`div`,{style:{height:`400px`,border:`1px solid`,borderColor:`var(--wim-color-border)`,"--wim-splitter-handle-color":`var(--wim-color-border)`,"--wim-splitter-handle-width":`1px`},children:W.jsxs(V,{orientation:`horizontal`,children:[W.jsx(V.Panel,{minSize:20,maxSize:50,defaultSize:30,children:W.jsx(K,{intent:`primary`,children:e(`story.splitter_minmax`,`Min: 20%, Max: 50%`)})}),W.jsx(V.Handle,{}),W.jsx(V.Panel,{children:W.jsx(K,{intent:`neutral`,children:e(`story.splitter_flexible`,`Flexible Panel`)})})]})})}},Q=[`Horizontal`,`Vertical`,`MultiplePanels`,`Nested`,`Constraints`],q.parameters={...q.parameters,docs:{...q.parameters?.docs,source:{originalSource:`{
  render: function Render() {
    const { t } = useTranslation(ALL_NAMESPACES);
    return (
      <div
        style={{
          height: "400px",
          border: "1px solid", borderColor: "var(--wim-color-border)",
          "--wim-splitter-handle-color": "var(--wim-color-border)",
          "--wim-splitter-handle-width": "1px",
        } as React.CSSProperties}
      >
        <Splitter orientation="horizontal">
          <Splitter.Panel defaultSize={30}>
            <PanelContent intent="primary">{t("story.splitter_left", "Left Panel")}</PanelContent>
          </Splitter.Panel>
          <Splitter.Handle />
          <Splitter.Panel defaultSize={70}>
            <PanelContent intent="neutral">{t("story.splitter_right", "Right Panel")}</PanelContent>
          </Splitter.Panel>
        </Splitter>
      </div>
    );
  },
}`,...q.parameters?.docs?.source}}},J.parameters={...J.parameters,docs:{...J.parameters?.docs,source:{originalSource:`{
  render: function Render() {
    const { t } = useTranslation(ALL_NAMESPACES);
    return (
      <div
        style={{
          height: "400px",
          border: "1px solid", borderColor: "var(--wim-color-border)",
          "--wim-splitter-handle-color": "var(--wim-color-border)",
          "--wim-splitter-handle-width": "1px",
        } as React.CSSProperties}
      >
        <Splitter orientation="vertical">
          <Splitter.Panel defaultSize={40}>
            <PanelContent intent="primary">{t("story.splitter_top", "Top Panel")}</PanelContent>
          </Splitter.Panel>
          <Splitter.Handle />
          <Splitter.Panel defaultSize={60}>
            <PanelContent intent="neutral">{t("story.splitter_bottom", "Bottom Panel")}</PanelContent>
          </Splitter.Panel>
        </Splitter>
      </div>
    );
  },
}`,...J.parameters?.docs?.source}}},Y.parameters={...Y.parameters,docs:{...Y.parameters?.docs,source:{originalSource:`{
  render: function Render() {
    const { t } = useTranslation(ALL_NAMESPACES);
    return (
      <div
        style={{
          height: "400px",
          border: "1px solid", borderColor: "var(--wim-color-border)",
          "--wim-splitter-handle-color": "var(--wim-color-border)",
          "--wim-splitter-handle-width": "1px",
        } as React.CSSProperties}
      >
        <Splitter orientation="horizontal">
          <Splitter.Panel defaultSize={20}>
            <PanelContent intent="primary">{t("story.splitter_panel_1", "Files")}</PanelContent>
          </Splitter.Panel>
          <Splitter.Handle />
          <Splitter.Panel defaultSize={60}>
            <PanelContent intent="neutral">{t("story.splitter_panel_2", "Editor")}</PanelContent>
          </Splitter.Panel>
          <Splitter.Handle />
          <Splitter.Panel defaultSize={20}>
            <PanelContent intent="neutral">{t("story.splitter_panel_3", "Preview")}</PanelContent>
          </Splitter.Panel>
        </Splitter>
      </div>
    );
  },
}`,...Y.parameters?.docs?.source}}},X.parameters={...X.parameters,docs:{...X.parameters?.docs,source:{originalSource:`{
  render: function Render() {
    const { t } = useTranslation(ALL_NAMESPACES);
    return (
      <div
        style={{
          height: "600px",
          border: "1px solid", borderColor: "var(--wim-color-border)",
          "--wim-splitter-handle-color": "var(--wim-color-border)",
          "--wim-splitter-handle-width": "1px",
        } as React.CSSProperties}
      >
        <Splitter orientation="horizontal">
          <Splitter.Panel defaultSize={25}>
            <PanelContent intent="primary">{t("story.splitter_sidebar", "Sidebar")}</PanelContent>
          </Splitter.Panel>
          <Splitter.Handle />
          <Splitter.Panel defaultSize={75}>
            <Splitter orientation="vertical">
              <Splitter.Panel defaultSize={70}>
                <PanelContent intent="neutral">{t("story.splitter_main", "Main Content")}</PanelContent>
              </Splitter.Panel>
              <Splitter.Handle />
              <Splitter.Panel defaultSize={30}>
                <PanelContent intent="neutral">{t("story.splitter_logs", "Console / Logs")}</PanelContent>
              </Splitter.Panel>
            </Splitter>
          </Splitter.Panel>
        </Splitter>
      </div>
    );
  },
}`,...X.parameters?.docs?.source}}},Z.parameters={...Z.parameters,docs:{...Z.parameters?.docs,source:{originalSource:`{
  render: function Render() {
    const { t } = useTranslation(ALL_NAMESPACES);
    return (
      <div
        style={{
          height: "400px",
          border: "1px solid", borderColor: "var(--wim-color-border)",
          "--wim-splitter-handle-color": "var(--wim-color-border)",
          "--wim-splitter-handle-width": "1px",
        } as React.CSSProperties}
      >
        <Splitter orientation="horizontal">
          <Splitter.Panel minSize={20} maxSize={50} defaultSize={30}>
            <PanelContent intent="primary">{t("story.splitter_minmax", "Min: 20%, Max: 50%")}</PanelContent>
          </Splitter.Panel>
          <Splitter.Handle />
          <Splitter.Panel>
            <PanelContent intent="neutral">{t("story.splitter_flexible", "Flexible Panel")}</PanelContent>
          </Splitter.Panel>
        </Splitter>
      </div>
    );
  },
}`,...Z.parameters?.docs?.source}}}})))()}export{t as a,X as i,q as n,J as o,Y as r,$ as s,Z as t};