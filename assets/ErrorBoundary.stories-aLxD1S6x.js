"use client";
import{a,n,r}from"./rolldown-runtime-Dxh6kD9_.js";import{An as u,Bn as i,Ir as e,Un as o,Vn as s,zn as c}from"./iframe-D8bTw1uu.js";import{n as l,t}from"./Container-DsV5cSVg.js";import{n as d,t as f}from"./Stack-DvKwdXtM.js";import{n as p,t as m}from"./Button-DQ0ARmtm.js";import{n as h,t as g}from"./Alert-CfhQrRNb.js";import{n as _,t as v}from"./ErrorBoundary-CB1cJNFN.js";var y=r({CustomFallback:()=>T,Default:()=>w,__namedExportsOrder:()=>E,default:()=>S}),b,x,S,C,w,T,E;function D(){return(D=n((()=>{b=a(e(),1),s(),i(),h(),p(),l(),_(),d(),x=u(),S={title:`Components/Utilities/ErrorBoundary`,component:v,parameters:{layout:`centered`},tags:[]},C=()=>{let{t:a}=o(c);throw Error(a(`story.errorboundary_throw_msg`))},w={render:function(){let[a,n]=b.useState(!1),{t:r}=o(c);return x.jsx(t,{size:`sm`,py:`xl`,children:x.jsxs(f,{align:`center`,gap:`lg`,children:[x.jsx(`p`,{children:r(`story.errorboundary_desc`)}),x.jsx(m,{onClick:()=>n(!0),variant:`solid`,children:r(`story.errorboundary_btn_trigger`)}),x.jsx(v,{onReset:()=>n(!1),children:a?x.jsx(C,{}):x.jsx(g,{intent:`info`,title:r(`story.errorboundary_status_ok`)})})]})})}},T={render:function(){let[a,n]=b.useState(!1),{t:r}=o(c);return x.jsx(t,{size:`sm`,py:`xl`,children:x.jsxs(f,{align:`center`,gap:`lg`,children:[x.jsx(m,{onClick:()=>n(!0),variant:`solid`,children:r(`story.errorboundary_btn_trigger_custom`)}),x.jsx(v,{onReset:()=>n(!1),fallback:(a,n,u)=>x.jsx(g,{intent:`danger`,title:r(`story.errorboundary_oops`),description:a.message,children:x.jsx(`div`,{style:{marginTop:`1rem`},children:x.jsx(m,{onClick:u,variant:`outline`,size:`sm`,children:r(`story.errorboundary_btn_reset`)})})}),children:a?x.jsx(C,{}):x.jsx(g,{intent:`success`,title:r(`story.errorboundary_status_stable`)})})]})})}},E=[`Default`,`CustomFallback`],w.parameters={...w.parameters,docs:{...w.parameters?.docs,source:{originalSource:`{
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