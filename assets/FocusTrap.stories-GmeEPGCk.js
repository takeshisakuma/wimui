"use client";
import{a,n,r}from"./rolldown-runtime-Dxh6kD9_.js";import{An as u,Bn as i,Ir as e,Un as o,Vn as s,zn as c}from"./iframe-D8bTw1uu.js";import{n as l,t}from"./Container-DsV5cSVg.js";import{n as d,t as f}from"./FocusTrap-BCCeuNmb.js";import{n as p,t as m}from"./Stack-DvKwdXtM.js";import{n as h,t as g}from"./Button-DQ0ARmtm.js";import{n as _,t as v}from"./Card-DFtHEr78.js";import{n as y,t as b}from"./Input-DIneHezY.js";var x=r({Default:()=>T,InitialFocus:()=>E,__namedExportsOrder:()=>D,default:()=>w}),S,C,w,T,E,D;function O(){return(O=n((()=>{S=a(e(),1),s(),i(),h(),_(),l(),d(),y(),p(),C=u(),w={title:`Components/Internal/FocusTrap`,component:f,tags:[],parameters:{layout:`centered`}},T={render:a=>{let[n,r]=S.useState(!1),{t:u}=o(c);return C.jsx(t,{size:`sm`,py:`xl`,children:C.jsxs(m,{gap:`xl`,align:`center`,children:[C.jsx(g,{onClick:()=>r(!n),variant:`solid`,children:u(n?`story.focustrap_deactivate`:`story.focustrap_activate`)}),C.jsxs(v,{variant:`outline`,style:{width:`100%`},children:[C.jsx(v.Header,{children:C.jsx(`strong`,{children:u(`story.focustrap_outside_title`)})}),C.jsx(v.Body,{children:C.jsxs(m,{gap:`md`,children:[C.jsx(`p`,{children:u(`story.focustrap_outside_desc`)}),C.jsx(g,{variant:`outline`,children:u(`story.focustrap_outside_btn`)})]})})]}),n&&C.jsx(f,{...a,active:n,children:C.jsxs(v,{variant:`elevated`,style:{width:`100%`,border:`2px solid`,borderColor:`var(--wim-color-primary)`},children:[C.jsx(v.Header,{children:C.jsx(`strong`,{style:{color:`var(--wim-color-text-accent)`},children:u(`story.focustrap_trapped_title`)})}),C.jsx(v.Body,{children:C.jsxs(m,{gap:`md`,children:[C.jsx(`p`,{children:u(`story.focustrap_trapped_desc`)}),C.jsx(b,{defaultValue:u(`story.focustrap_input_first`),fullWidth:!0}),C.jsx(b,{defaultValue:u(`story.focustrap_input_second`),fullWidth:!0}),C.jsx(g,{onClick:()=>r(!1),variant:`solid`,children:u(`story.focustrap_btn_close`)})]})})]})})]})})}},E={args:{initialFocus:!0},render:a=>{let[n,r]=S.useState(!1),{t:u}=o(c);return C.jsx(t,{size:`sm`,py:`xl`,children:C.jsxs(m,{gap:`xl`,align:`center`,children:[C.jsx(g,{onClick:()=>r(!n),variant:`solid`,children:u(n?`story.focustrap_deactivate_short`:`story.focustrap_activate_autofocus`)}),n&&C.jsx(f,{...a,active:n,children:C.jsxs(v,{variant:`elevated`,style:{width:`100%`,border:`2px solid`,borderColor:`var(--wim-color-success)`},children:[C.jsx(v.Header,{children:C.jsx(`strong`,{style:{color:`var(--wim-color-text-success)`},children:u(`story.focustrap_autofocus_title`)})}),C.jsx(v.Body,{children:C.jsxs(m,{gap:`md`,children:[C.jsx(b,{defaultValue:u(`story.focustrap_input_autofocus`),fullWidth:!0}),C.jsx(g,{variant:`outline`,children:u(`story.focustrap_btn_another`)}),C.jsx(g,{onClick:()=>r(!1),variant:`solid`,children:u(`story.focustrap_btn_close_short`)})]})})]})})]})})}},D=[`Default`,`InitialFocus`],T.parameters={...T.parameters,docs:{...T.parameters?.docs,source:{originalSource:`{
  render: (args) => {
    const [active, setActive] = useState(false);
    const { t } = useTranslation(ALL_NAMESPACES);

    return (
      <Container size="sm" py="xl">
        <Stack gap="xl" align="center">
          <Button onClick={() => setActive(!active)} variant="solid">
            {active ? t("story.focustrap_deactivate") : t("story.focustrap_activate")}
          </Button>

          <Card variant="outline" style={{ width: "100%" }}>
            <Card.Header>
              <strong>{t("story.focustrap_outside_title")}</strong>
            </Card.Header>
            <Card.Body>
              <Stack gap="md">
                <p>{t("story.focustrap_outside_desc")}</p>
                <Button variant="outline">{t("story.focustrap_outside_btn")}</Button>
              </Stack>
            </Card.Body>
          </Card>

          {active && (
            <FocusTrap {...args} active={active}>
              <Card
                variant="elevated"
                style={{
                  width: "100%",
                  border: "2px solid", borderColor: "var(--wim-color-primary)",
                }}
              >
                <Card.Header>
                  <strong style={{ color: "var(--wim-color-text-accent)" }}>
                    {t("story.focustrap_trapped_title")}
                  </strong>
                </Card.Header>
                <Card.Body>
                  <Stack gap="md">
                    <p>
                      {t("story.focustrap_trapped_desc")}
                    </p>
                    <Input defaultValue={t("story.focustrap_input_first")} fullWidth />
                    <Input defaultValue={t("story.focustrap_input_second")} fullWidth />
                    <Button onClick={() => setActive(false)} variant="solid">
                      {t("story.focustrap_btn_close")}
                    </Button>
                  </Stack>
                </Card.Body>
              </Card>
            </FocusTrap>
          )}
        </Stack>
      </Container>
    );
  },
}`,...T.parameters?.docs?.source}}},E.parameters={...E.parameters,docs:{...E.parameters?.docs,source:{originalSource:`{
  args: {
    initialFocus: true,
  },
  render: (args) => {
    const [active, setActive] = useState(false);
    const { t } = useTranslation(ALL_NAMESPACES);

    return (
      <Container size="sm" py="xl">
        <Stack gap="xl" align="center">
          <Button onClick={() => setActive(!active)} variant="solid">
            {active ? t("story.focustrap_deactivate_short") : t("story.focustrap_activate_autofocus")}
          </Button>

          {active && (
            <FocusTrap {...args} active={active}>
              <Card
                variant="elevated"
                style={{
                  width: "100%",
                  border: "2px solid", borderColor: "var(--wim-color-success)",
                }}
              >
                <Card.Header>
                  <strong style={{ color: "var(--wim-color-text-success)" }}>
                    {t("story.focustrap_autofocus_title")}
                  </strong>
                </Card.Header>
                <Card.Body>
                  <Stack gap="md">
                    <Input defaultValue={t("story.focustrap_input_autofocus")} fullWidth />
                    <Button variant="outline">{t("story.focustrap_btn_another")}</Button>
                    <Button onClick={() => setActive(false)} variant="solid">
                      {t("story.focustrap_btn_close_short")}
                    </Button>
                  </Stack>
                </Card.Body>
              </Card>
            </FocusTrap>
          )}
        </Stack>
      </Container>
    );
  },
}`,...E.parameters?.docs?.source}}}})))()}export{O as i,x as n,E as r,T as t};