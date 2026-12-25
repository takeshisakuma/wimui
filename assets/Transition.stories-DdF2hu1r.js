"use client";
import{a as e,n as t,r as n}from"./rolldown-runtime-Dxh6kD9_.js";import{Ln as r,On as i,Pr as a,Rn as o,Vn as s,zn as c}from"./iframe-CvmJBRe3.js";import{n as l,t as u}from"./Container-N2R3GMvb.js";import{n as d,t as f}from"./Transition-D-tsavcb.js";import{n as p,t as m}from"./Stack-CClPRfWx.js";import{n as h,t as g}from"./Button-D-xQ7ihI.js";import{n as _,t as v}from"./Card-O721pBic.js";var y=n({Fade:()=>C,Slide:()=>w,__namedExportsOrder:()=>T,default:()=>S}),b,x,S,C,w,T;function E(){return(E=t((()=>{b=e(a(),1),c(),o(),h(),_(),l(),p(),d(),x=i(),S={title:`Components/Internal/Transition`,component:f,parameters:{layout:`centered`}},C={render:()=>{let[e,t]=b.useState(!1),{t:n}=s(r);return x.jsx(u,{size:`sm`,children:x.jsxs(m,{align:`center`,gap:`xl`,py:`xl`,children:[x.jsx(g,{animateWidth:!0,variant:`solid`,onClick:()=>t(!e),children:n(e?`story.transition_hide_content`:`story.transition_show_content`)}),x.jsx(m,{h:100,align:`center`,justify:`center`,children:x.jsx(f,{show:e,enter:`fade-enter`,enterFrom:`fade-enter-from`,enterTo:`fade-enter-to`,leave:`fade-leave`,leaveFrom:`fade-leave-from`,leaveTo:`fade-leave-to`,children:x.jsx(v,{variant:`elevated`,padding:`lg`,style:{backgroundColor:`var(--wim-color-surface)`,border:`2px solid`,borderColor:`var(--wim-color-primary)`,color:`var(--wim-color-text-primary)`,fontWeight:`bold`,minWidth:`150px`,textAlign:`center`},children:n(`story.transition_fade_content`)})})})]})})}},w={render:()=>{let[e,t]=b.useState(!1),{t:n}=s(r);return x.jsx(u,{size:`sm`,children:x.jsxs(m,{align:`center`,gap:`xl`,py:`xl`,children:[x.jsx(`style`,{children:`
                    .slide-enter { transition: all 300ms ease-out; }
                    .slide-enter-from { opacity: 0; transform: translateY(-20px); }
                    .slide-enter-to { opacity: 1; transform: translateY(0); }
                    .slide-leave { transition: all 200ms ease-in; }
                    .slide-leave-from { opacity: 1; transform: translateY(0); }
                    .slide-leave-to { opacity: 0; transform: translateY(20px); }
                `}),x.jsx(g,{animateWidth:!0,variant:`solid`,onClick:()=>t(!e),children:n(e?`story.transition_hide_slide`:`story.transition_show_slide`)}),x.jsx(m,{h:100,align:`center`,justify:`center`,children:x.jsx(f,{show:e,enter:`slide-enter`,enterFrom:`slide-enter-from`,enterTo:`slide-enter-to`,leave:`slide-leave`,leaveFrom:`slide-leave-from`,leaveTo:`slide-leave-to`,children:x.jsx(v,{variant:`outline`,padding:`md`,children:n(`story.transition_slide_content`)})})})]})})}},T=[`Fade`,`Slide`],C.parameters={...C.parameters,docs:{...C.parameters?.docs,source:{originalSource:`{
  render: () => {
    const [show, setShow] = useState(false);
    const { t } = useTranslation(ALL_NAMESPACES);
    return (
      <Container size="sm">
        <Stack align="center" gap="xl" py="xl">
          <Button
            animateWidth
            variant="solid"
            onClick={() => setShow(!show)}

          >{show ? t("story.transition_hide_content") : t("story.transition_show_content")}</Button>
          <Stack h={100} align="center" justify="center">
            <Transition
              show={show}
              enter="fade-enter"
              enterFrom="fade-enter-from"
              enterTo="fade-enter-to"
              leave="fade-leave"
              leaveFrom="fade-leave-from"
              leaveTo="fade-leave-to"
            >
              <Card
                variant="elevated"
                padding="lg"
                style={{
                  backgroundColor: "var(--wim-color-surface)",
                  border: "2px solid", borderColor: "var(--wim-color-primary)",
                  color: "var(--wim-color-text-primary)",
                  fontWeight: "bold",
                  minWidth: "150px",
                  textAlign: "center",
                }}
              >
                {t("story.transition_fade_content")}
              </Card>
            </Transition>
          </Stack>
        </Stack>
      </Container>
    );
  },
}`,...C.parameters?.docs?.source}}},w.parameters={...w.parameters,docs:{...w.parameters?.docs,source:{originalSource:`{
  render: () => {
    const [show, setShow] = useState(false);
    const { t } = useTranslation(ALL_NAMESPACES);
    return (
      <Container size="sm">
        <Stack align="center" gap="xl" py="xl">
          <style>{\`
                    .slide-enter { transition: all 300ms ease-out; }
                    .slide-enter-from { opacity: 0; transform: translateY(-20px); }
                    .slide-enter-to { opacity: 1; transform: translateY(0); }
                    .slide-leave { transition: all 200ms ease-in; }
                    .slide-leave-from { opacity: 1; transform: translateY(0); }
                    .slide-leave-to { opacity: 0; transform: translateY(20px); }
                \`}</style>
          <Button
            animateWidth
            variant="solid"
            onClick={() => setShow(!show)}

          >{show ? t("story.transition_hide_slide") : t("story.transition_show_slide")}</Button>
          <Stack h={100} align="center" justify="center">
            <Transition
              show={show}
              enter="slide-enter"
              enterFrom="slide-enter-from"
              enterTo="slide-enter-to"
              leave="slide-leave"
              leaveFrom="slide-leave-from"
              leaveTo="slide-leave-to"
            >
              <Card variant="outline" padding="md">
                {t("story.transition_slide_content")}
              </Card>
            </Transition>
          </Stack>
        </Stack>
      </Container>
    );
  },
}`,...w.parameters?.docs?.source}}}})))()}export{E as i,w as n,y as r,C as t};