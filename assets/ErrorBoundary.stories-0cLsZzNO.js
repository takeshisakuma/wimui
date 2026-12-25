"use client";
import{a as e,n as t,r as n}from"./rolldown-runtime-Dxh6kD9_.js";import{Ln as r,On as i,Pr as a,Rn as o,Vn as s,zn as c}from"./iframe-CvmJBRe3.js";import{n as l,t as u}from"./Container-N2R3GMvb.js";import{n as d,t as f}from"./Stack-CClPRfWx.js";import{n as p,t as m}from"./Button-D-xQ7ihI.js";import{n as h,t as g}from"./Alert-ByGh83mV.js";import{n as _,t as v}from"./ErrorBoundary-CG49B-wt.js";var y=n({CustomFallback:()=>T,Default:()=>w,__namedExportsOrder:()=>E,default:()=>S}),b,x,S,C,w,T,E;function D(){return(D=t((()=>{b=e(a(),1),c(),o(),h(),p(),l(),_(),d(),x=i(),S={title:`Components/Utilities/ErrorBoundary`,component:v,parameters:{layout:`centered`},tags:[]},C=()=>{let{t:e}=s(r);throw Error(e(`story.errorboundary_throw_msg`))},w={render:function(){let[e,t]=b.useState(!1),{t:n}=s(r);return x.jsx(u,{size:`sm`,py:`xl`,children:x.jsxs(f,{align:`center`,gap:`lg`,children:[x.jsx(`p`,{children:n(`story.errorboundary_desc`)}),x.jsx(m,{onClick:()=>t(!0),variant:`solid`,children:n(`story.errorboundary_btn_trigger`)}),x.jsx(v,{onReset:()=>t(!1),children:e?x.jsx(C,{}):x.jsx(g,{intent:`info`,title:n(`story.errorboundary_status_ok`)})})]})})}},T={render:function(){let[e,t]=b.useState(!1),{t:n}=s(r);return x.jsx(u,{size:`sm`,py:`xl`,children:x.jsxs(f,{align:`center`,gap:`lg`,children:[x.jsx(m,{onClick:()=>t(!0),variant:`solid`,children:n(`story.errorboundary_btn_trigger_custom`)}),x.jsx(v,{onReset:()=>t(!1),fallback:(e,t,r)=>x.jsx(g,{intent:`danger`,title:n(`story.errorboundary_oops`),description:e.message,children:x.jsx(`div`,{style:{marginTop:`1rem`},children:x.jsx(m,{onClick:r,variant:`outline`,size:`sm`,children:n(`story.errorboundary_btn_reset`)})})}),children:e?x.jsx(C,{}):x.jsx(g,{intent:`success`,title:n(`story.errorboundary_status_stable`)})})]})})}},E=[`Default`,`CustomFallback`],w.parameters={...w.parameters,docs:{...w.parameters?.docs,source:{originalSource:`{
  render: function Render() {
    const [shouldThrow, setShouldThrow] = useState(false);
    const { t } = useTranslation(ALL_NAMESPACES);
    return (
      <Container size="sm" py="xl">
        <Stack align="center" gap="lg">
          <p>{t("story.errorboundary_desc")}</p>
          <Button
            onClick={() => setShouldThrow(true)}
            variant="solid"

          >{t("story.errorboundary_btn_trigger")}</Button>
          <ErrorBoundary onReset={() => setShouldThrow(false)}>
            {shouldThrow ? (
              <BuggyComponent />
            ) : (
              <Alert intent="info" title={t("story.errorboundary_status_ok")} />
            )}
          </ErrorBoundary>
        </Stack>
      </Container>
    );
  },
}`,...w.parameters?.docs?.source}}},T.parameters={...T.parameters,docs:{...T.parameters?.docs,source:{originalSource:`{
  render: function Render() {
    const [shouldThrow, setShouldThrow] = useState(false);
    const { t } = useTranslation(ALL_NAMESPACES);
    return (
      <Container size="sm" py="xl">
        <Stack align="center" gap="lg">
          <Button
            onClick={() => setShouldThrow(true)}
            variant="solid"

          >{t("story.errorboundary_btn_trigger_custom")}</Button>
          <ErrorBoundary
            onReset={() => setShouldThrow(false)}
            fallback={(error, _info, reset) => (
              <Alert
                intent="danger"
                title={t("story.errorboundary_oops")}
                description={error.message}
              >
                <div style={{ marginTop: "1rem" }}>
                  <Button onClick={reset} variant="outline"
                    size="sm">{t("story.errorboundary_btn_reset")}</Button>
                </div>
              </Alert>
            )}
          >
            {shouldThrow ? (
              <BuggyComponent />
            ) : (
              <Alert intent="success" title={t("story.errorboundary_status_stable")} />
            )}
          </ErrorBoundary>
        </Stack>
      </Container>
    );
  },
}`,...T.parameters?.docs?.source}}}})))()}export{D as i,w as n,y as r,T as t};