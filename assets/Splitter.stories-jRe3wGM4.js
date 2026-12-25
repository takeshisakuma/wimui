"use client";
import{a as e,n as t,r as n}from"./rolldown-runtime-Dxh6kD9_.js";import{Ln as r,On as i,Pr as a,Rn as o,Vn as s,zn as c}from"./iframe-CvmJBRe3.js";import{t as l}from"./classnames-CNnCuON2.js";import{n as u,t as d}from"./useWimTranslation-BXM5aynp.js";import{n as f,t as p}from"./useMergedRef-DvYgeC6N.js";import{n as m,t as h}from"./useScrollTabStop-BTVRamMH.js";import{n as g,t as _}from"./common-DqOVU_Fh.js";import{n as v,t as y}from"./composeEventHandlers-CtMLX6ew.js";import{r as b,t as x}from"./DemoCell-BzQ4ppWZ.js";var S,C,w,T,E,D,O,k;function A(){return(A=t((()=>{S=`_root_czftf_34`,C=`_horizontal_czftf_40`,w=`_vertical_czftf_43`,T=`_resizing_czftf_46`,E=`_panel_czftf_53`,D=`_handle_czftf_64`,O=`_active_czftf_77`,k={root:S,horizontal:C,vertical:w,resizing:T,panel:E,handle:D,active:O}})))()}var j,M,N,P,F,I,L,R,z,B;function V(){return(V=t((()=>{j=e(a(),1),d(),g(),M=e(l(),1),A(),v(),h(),p(),N=i(),P=5,F=j.createContext(null),I=()=>{let e=j.useContext(F);if(!e)throw Error(`Splitter components must be used within Splitter`);return e},L=({orientation:e=`horizontal`,className:t,children:n,...r})=>{let i=j.useRef(null),a=j.useMemo(()=>j.Children.toArray(n),[n]),o=j.useMemo(()=>a.filter(e=>e.type===R),[a]),[s,c]=j.useState([]),[l,u]=j.useState(0);if(o.length!==l){u(o.length);let e=o.map(e=>e.props.defaultSize??100/(o.length||1)),t=e.reduce((e,t)=>e+t,0)||1;c(e.map(e=>e/t*100))}let[d,f]=j.useState(null),p=j.useCallback((e,t,n)=>{let r=[...e],i=e[t]+e[t+1],a=o[t],s=o[t+1],c=a.props.minSize??0,l=a.props.maxSize??100,u=s.props.minSize??0,d=s.props.maxSize??100,f=Math.max(c,Math.min(n,l,i)),p=i-f;return p<u?(p=u,f=i-p):p>d&&(p=d,f=i-p),r[t]=f,r[t+1]=p,r},[o]),m=j.useCallback((e,t)=>{f(e),t.preventDefault()},[]),h=j.useCallback(t=>{if(d===null||!i.current)return;let n=i.current.getBoundingClientRect(),r=e===`horizontal`?n.width:n.height,a=e===`horizontal`?n.left:n.top,o=((`touches`in t?e===`horizontal`?t.touches[0].clientX:t.touches[0].clientY:e===`horizontal`?t.clientX:t.clientY)-a)/r*100;c(e=>{let t=0;for(let n=0;n<d;n++)t+=e[n];return p(e,d,o-t)})},[d,e,p]),g=j.useCallback((e,t)=>{c(n=>{if(n[e]===void 0||n[e+1]===void 0)return n;let r=t===`min`?0:t===`max`?100:n[e]+t;return p(n,e,r)})},[p]),_=j.useCallback(()=>{f(null)},[]);j.useEffect(()=>{if(d!==null)return window.addEventListener(`mousemove`,h),window.addEventListener(`mouseup`,_),window.addEventListener(`touchmove`,h,{passive:!1}),window.addEventListener(`touchend`,_),()=>{window.removeEventListener(`mousemove`,h),window.removeEventListener(`mouseup`,_),window.removeEventListener(`touchmove`,h),window.removeEventListener(`touchend`,_)}},[d,h,_]);let v=0,y=0,b=a.map(e=>{if(e.type===R){let t=v++;return j.cloneElement(e,{size:s[t]})}if(e.type===z){let t=y++,n=Math.round(s.slice(0,t+1).reduce((e,t)=>e+t,0));return j.cloneElement(e,{index:t,active:d===t,"aria-valuenow":n,"aria-valuemin":0,"aria-valuemax":100})}return e});return N.jsx(F.Provider,{value:{orientation:e,onResizeStart:m,onResizeBy:g},children:N.jsx(`div`,{ref:i,className:(0,M.default)(`wim-splitter`,k.root,k[e],d!==null&&k.resizing,t),"data-testid":`splitter-root`,...r,children:b})})},R=({defaultSize:e,minSize:t,maxSize:n,size:r,style:i,className:a,children:o,...s})=>{let{ref:c}=s,l=j.useRef(null),u=f(c,l),d=m(l,{watchChildren:!0});return N.jsx(`div`,{className:(0,M.default)(k.panel,a),"data-testid":`splitter-panel`,style:{...i,flex:r===void 0?`1 1 0%`:`0 0 ${r}%`},tabIndex:d,...s,ref:u,children:o})},R.displayName=`Splitter.Panel`,z=({index:e,active:t,className:n,ariaLabel:r,...i})=>{let{t:a}=u(_),o=r??a(`a11y.resize_panel`),{onResizeStart:s,onResizeBy:c,orientation:l}=I();return N.jsx(`div`,{role:`separator`,"aria-orientation":l,"aria-label":o,tabIndex:0,className:(0,M.default)(k.handle,t&&k.active,n),"data-testid":`splitter-handle`,...i,onMouseDown:y(i.onMouseDown,t=>e!==void 0&&s(e,t)),onTouchStart:y(i.onTouchStart,t=>e!==void 0&&s(e,t)),onKeyDown:y(i.onKeyDown,t=>{if(e===void 0)return;let[n,r]=l===`horizontal`?[`ArrowLeft`,`ArrowRight`]:[`ArrowUp`,`ArrowDown`],i=t.key===n?-5:t.key===r?P:t.key===`Home`?`min`:t.key===`End`?`max`:null;i!==null&&(t.preventDefault(),c(e,i))})})},z.displayName=`Splitter.Handle`,L.displayName=`Splitter`,B=L,B.Panel=R,B.Handle=z})))()}var H=n({Constraints:()=>X,Horizontal:()=>K,MultiplePanels:()=>J,Nested:()=>Y,Vertical:()=>q,__namedExportsOrder:()=>Z,default:()=>W}),U,W,G,K,q,J,Y,X,Z;function Q(){return(Q=t((()=>{a(),c(),o(),V(),b(),U=i(),W={title:`Components/Layout/Splitter`,component:B,parameters:{layout:`fullscreen`}},G=({children:e,intent:t=`primary`})=>U.jsx(x,{intent:t,h:`100%`,radius:0,style:{fontSize:`var(--wim-font-size-2xl)`},children:e}),K={render:function(){let{t:e}=s(r);return U.jsx(`div`,{style:{height:`400px`,border:`1px solid`,borderColor:`var(--wim-color-border)`,"--wim-splitter-handle-color":`var(--wim-color-border)`,"--wim-splitter-handle-width":`1px`},children:U.jsxs(B,{orientation:`horizontal`,children:[U.jsx(B.Panel,{defaultSize:30,children:U.jsx(G,{intent:`primary`,children:e(`story.splitter_left`,`Left Panel`)})}),U.jsx(B.Handle,{}),U.jsx(B.Panel,{defaultSize:70,children:U.jsx(G,{intent:`neutral`,children:e(`story.splitter_right`,`Right Panel`)})})]})})}},q={render:function(){let{t:e}=s(r);return U.jsx(`div`,{style:{height:`400px`,border:`1px solid`,borderColor:`var(--wim-color-border)`,"--wim-splitter-handle-color":`var(--wim-color-border)`,"--wim-splitter-handle-width":`1px`},children:U.jsxs(B,{orientation:`vertical`,children:[U.jsx(B.Panel,{defaultSize:40,children:U.jsx(G,{intent:`primary`,children:e(`story.splitter_top`,`Top Panel`)})}),U.jsx(B.Handle,{}),U.jsx(B.Panel,{defaultSize:60,children:U.jsx(G,{intent:`neutral`,children:e(`story.splitter_bottom`,`Bottom Panel`)})})]})})}},J={render:function(){let{t:e}=s(r);return U.jsx(`div`,{style:{height:`400px`,border:`1px solid`,borderColor:`var(--wim-color-border)`,"--wim-splitter-handle-color":`var(--wim-color-border)`,"--wim-splitter-handle-width":`1px`},children:U.jsxs(B,{orientation:`horizontal`,children:[U.jsx(B.Panel,{defaultSize:20,children:U.jsx(G,{intent:`primary`,children:e(`story.splitter_panel_1`,`Files`)})}),U.jsx(B.Handle,{}),U.jsx(B.Panel,{defaultSize:60,children:U.jsx(G,{intent:`neutral`,children:e(`story.splitter_panel_2`,`Editor`)})}),U.jsx(B.Handle,{}),U.jsx(B.Panel,{defaultSize:20,children:U.jsx(G,{intent:`neutral`,children:e(`story.splitter_panel_3`,`Preview`)})})]})})}},Y={render:function(){let{t:e}=s(r);return U.jsx(`div`,{style:{height:`600px`,border:`1px solid`,borderColor:`var(--wim-color-border)`,"--wim-splitter-handle-color":`var(--wim-color-border)`,"--wim-splitter-handle-width":`1px`},children:U.jsxs(B,{orientation:`horizontal`,children:[U.jsx(B.Panel,{defaultSize:25,children:U.jsx(G,{intent:`primary`,children:e(`story.splitter_sidebar`,`Sidebar`)})}),U.jsx(B.Handle,{}),U.jsx(B.Panel,{defaultSize:75,children:U.jsxs(B,{orientation:`vertical`,children:[U.jsx(B.Panel,{defaultSize:70,children:U.jsx(G,{intent:`neutral`,children:e(`story.splitter_main`,`Main Content`)})}),U.jsx(B.Handle,{}),U.jsx(B.Panel,{defaultSize:30,children:U.jsx(G,{intent:`neutral`,children:e(`story.splitter_logs`,`Console / Logs`)})})]})})]})})}},X={render:function(){let{t:e}=s(r);return U.jsx(`div`,{style:{height:`400px`,border:`1px solid`,borderColor:`var(--wim-color-border)`,"--wim-splitter-handle-color":`var(--wim-color-border)`,"--wim-splitter-handle-width":`1px`},children:U.jsxs(B,{orientation:`horizontal`,children:[U.jsx(B.Panel,{minSize:20,maxSize:50,defaultSize:30,children:U.jsx(G,{intent:`primary`,children:e(`story.splitter_minmax`,`Min: 20%, Max: 50%`)})}),U.jsx(B.Handle,{}),U.jsx(B.Panel,{children:U.jsx(G,{intent:`neutral`,children:e(`story.splitter_flexible`,`Flexible Panel`)})})]})})}},Z=[`Horizontal`,`Vertical`,`MultiplePanels`,`Nested`,`Constraints`],K.parameters={...K.parameters,docs:{...K.parameters?.docs,source:{originalSource:`{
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
}`,...K.parameters?.docs?.source}}},q.parameters={...q.parameters,docs:{...q.parameters?.docs,source:{originalSource:`{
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
}`,...J.parameters?.docs?.source}}},Y.parameters={...Y.parameters,docs:{...Y.parameters?.docs,source:{originalSource:`{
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
}`,...Y.parameters?.docs?.source}}},X.parameters={...X.parameters,docs:{...X.parameters?.docs,source:{originalSource:`{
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
}`,...X.parameters?.docs?.source}}}})))()}export{H as a,Y as i,K as n,q as o,J as r,Q as s,X as t};