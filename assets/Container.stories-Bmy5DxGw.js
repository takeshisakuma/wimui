"use client";
import{n,r}from"./rolldown-runtime-Dxh6kD9_.js";import{An as e,Bn as l,Ir as i,Un as a,Vn as o,zn as s}from"./iframe-D8bTw1uu.js";import{n as c,t}from"./Box-BVsmZbhA.js";import{n as u,t as d}from"./Container-DsV5cSVg.js";var f=r({Default:()=>h,Fluid:()=>_,Sizes:()=>g,__namedExportsOrder:()=>v,default:()=>m}),p,m,h,g,_,v;function y(){return(y=n((()=>{i(),o(),l(),c(),u(),p=e(),m={title:`Components/Layout/Container`,component:d,tags:[],argTypes:{size:{control:`radio`,options:[`xs`,`sm`,`md`,`lg`,`xl`]}}},h={render:function(n){let{t:r}=a(s);return p.jsx(d,{...n,children:p.jsx(t,{bg:`var(--wim-color-surface)`,p:20,style:{border:`1px solid var(--wim-color-border)`},children:r(`story.container_content`)})})},args:{bg:`var(--wim-color-surface-variant)`}},g={render:function(){let{t:n}=a(s);return p.jsx(`div`,{style:{display:`flex`,flexDirection:`column`,gap:`20px`},children:[`xs`,`sm`,`md`,`lg`,`xl`].map(r=>p.jsx(d,{size:r,bg:`var(--wim-color-surface-variant)`,p:10,children:p.jsxs(t,{bg:`var(--wim-color-surface)`,p:10,style:{textAlign:`center`,border:`1px solid var(--wim-color-border)`},children:[n(`story.container_size`),`: `,r]})},r))})}},_={render:function(n){let{t:r}=a(s);return p.jsx(d,{...n,fluid:!0,children:p.jsx(t,{bg:`var(--wim-color-surface)`,p:20,style:{textAlign:`center`,border:`1px solid var(--wim-color-border)`},children:r(`story.container_fluid`)})})},args:{bg:`var(--wim-color-surface-variant)`}},v=[`Default`,`Sizes`,`Fluid`],h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{
  render: function Render(args) {
    const { t } = useTranslation(ALL_NAMESPACES);
    return (
      <Container {...args}>
        <Box bg="var(--wim-color-surface)" p={20} style={{ border: "1px solid var(--wim-color-border)" }}>
          {t("story.container_content")}
        </Box>
      </Container>
    );
  },
  args: {
    bg: "var(--wim-color-surface-variant)",
  },
}`,...h.parameters?.docs?.source}}},g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{
  render: function Render() {
    const { t } = useTranslation(ALL_NAMESPACES);
    return (
      <div style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
        {(["xs", "sm", "md", "lg", "xl"] as const).map((size) => (
          <Container key={size} size={size} bg="var(--wim-color-surface-variant)" p={10}>
            <Box
              bg="var(--wim-color-surface)"
              p={10}
              style={{ textAlign: "center", border: "1px solid var(--wim-color-border)" }}
            >
              {t("story.container_size")}: {size}
            </Box>
          </Container>
        ))}
      </div>
    );
  },
}`,...g.parameters?.docs?.source}}},_.parameters={..._.parameters,docs:{..._.parameters?.docs,source:{originalSource:`{
  render: function Render(args) {
    const { t } = useTranslation(ALL_NAMESPACES);
    return (
      <Container {...args} fluid>
        <Box
          bg="var(--wim-color-surface)"
          p={20}
          style={{ textAlign: "center", border: "1px solid var(--wim-color-border)" }}
        >
          {t("story.container_fluid")}
        </Box>
      </Container>
    );
  },
  args: {
    bg: "var(--wim-color-surface-variant)",
  },
}`,..._.parameters?.docs?.source}}}})))()}export{y as a,g as i,h as n,_ as r,f as t};