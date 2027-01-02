"use client";
import{a,n,r}from"./rolldown-runtime-Dxh6kD9_.js";import{An as u,Bn as i,Ir as e,Un as o,Vn as s,zn as c}from"./iframe-D8bTw1uu.js";import{n as l,t}from"./StreamingText-BV57wEE_.js";var d=r({Default:()=>h,Streaming:()=>g,WithCursor:()=>_,__namedExportsOrder:()=>v,default:()=>m}),f,p,m,h,g,_,v;function y(){return(y=n((()=>{f=a(e(),1),s(),i(),l(),p=u(),m={title:`Components/AI/StreamingText`,component:t,parameters:{layout:`centered`},argTypes:{isStreaming:{control:`boolean`},content:{control:`text`}}},h={render:function(a){let{t:n}=o(c);return p.jsx(`div`,{style:{width:`min(560px, 100vw - 2rem)`},children:p.jsx(t,{...a,content:a.content??n(`story.streamingtext_sample`)})})},args:{isStreaming:!1}},g={render:function(a){let{t:n}=o(c),[r,u]=f.useState(``),i=a.content??n(`story.streamingtext_sample`);f.useEffect(()=>{if(typeof window<`u`&&window.__VRT__){u(i);return}u(``);let a=0,n=setInterval(()=>{a+=3,u(i.slice(0,a)),a>=i.length&&clearInterval(n)},30);return()=>clearInterval(n)},[i]);let e=r.length<i.length;return p.jsx(`div`,{style:{width:`min(560px, 100vw - 2rem)`},children:p.jsx(t,{...a,content:r,isStreaming:e})})},args:{}},_={render:function(a){let{t:n}=o(c);return p.jsx(`div`,{style:{width:`min(560px, 100vw - 2rem)`},children:p.jsx(t,{...a,content:a.content??n(`story.streamingtext_thinking`)})})},args:{isStreaming:!0}},v=[`Default`,`Streaming`,`WithCursor`],h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{
  render: function Render(args) {
    const { t } = useTranslation(ALL_NAMESPACES);
    return (
      <div style={{ width: "min(560px, 100vw - 2rem)" }}>
        <StreamingText {...args} content={args.content ?? t("story.streamingtext_sample")} />
      </div>
    );
  },
  args: {
    isStreaming: false,
  },
}`,...h.parameters?.docs?.source}}},g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{
  render: function Render(args) {
    const { t } = useTranslation(ALL_NAMESPACES);
    const [displayed, setDisplayed] = useState("");
    const full = args.content ?? t("story.streamingtext_sample");

    useEffect(() => {
      // @ts-expect-error: __VRT__ is a custom global flag for testing
      if (typeof window !== "undefined" && window.__VRT__) {
        setDisplayed(full);
        return;
      }
      setDisplayed("");
      let i = 0;
      const timer = setInterval(() => {
        i += 3;
        setDisplayed(full.slice(0, i));
        if (i >= full.length) clearInterval(timer);
      }, 30);
      return () => clearInterval(timer);
    }, [full]);

    const isStreaming = displayed.length < full.length;
    return (
      <div style={{ width: "min(560px, 100vw - 2rem)" }}>
        <StreamingText {...args} content={displayed} isStreaming={isStreaming} />
      </div>
    );
  },
  args: {},
}`,...g.parameters?.docs?.source}}},_.parameters={..._.parameters,docs:{..._.parameters?.docs,source:{originalSource:`{
  render: function Render(args) {
    const { t } = useTranslation(ALL_NAMESPACES);
    return (
      <div style={{ width: "min(560px, 100vw - 2rem)" }}>
        <StreamingText {...args} content={args.content ?? t("story.streamingtext_thinking")} />
      </div>
    );
  },
  args: {
    isStreaming: true,
  },
}`,..._.parameters?.docs?.source}}}})))()}export{y as a,_ as i,g as n,d as r,h as t};