"use client";
import{a as e,n as t,r as n}from"./rolldown-runtime-Dxh6kD9_.js";import{Ln as r,On as i,Pr as a,Rn as o,Vn as s,zn as c}from"./iframe-BH5xGdKt.js";import{n as l,t as u}from"./Container-DkAVWIcW.js";import{n as d,t as f}from"./FocusTrap-eJIp5l6D.js";import{n as p,t as m}from"./Stack-D_NgbIL9.js";import{n as h,t as g}from"./Button-BuF4krjw.js";import{n as _,t as v}from"./Card-DiDZWqdH.js";import{n as y,t as b}from"./Input-CKkn34sT.js";var x=n({Default:()=>T,InitialFocus:()=>E,__namedExportsOrder:()=>D,default:()=>w}),S,C,w,T,E,D;function O(){return(O=t((()=>{S=e(a(),1),c(),o(),h(),_(),l(),d(),y(),p(),C=i(),w={title:`Components/Internal/FocusTrap`,component:f,tags:[],parameters:{layout:`centered`}},T={render:e=>{let[t,n]=S.useState(!1),{t:i}=s(r);return C.jsx(u,{size:`sm`,py:`xl`,children:C.jsxs(m,{gap:`xl`,align:`center`,children:[C.jsx(g,{onClick:()=>n(!t),variant:`solid`,children:i(t?`story.focustrap_deactivate`:`story.focustrap_activate`)}),C.jsxs(v,{variant:`outline`,style:{width:`100%`},children:[C.jsx(v.Header,{children:C.jsx(`strong`,{children:i(`story.focustrap_outside_title`)})}),C.jsx(v.Body,{children:C.jsxs(m,{gap:`md`,children:[C.jsx(`p`,{children:i(`story.focustrap_outside_desc`)}),C.jsx(g,{variant:`outline`,children:i(`story.focustrap_outside_btn`)})]})})]}),t&&C.jsx(f,{...e,active:t,children:C.jsxs(v,{variant:`elevated`,style:{width:`100%`,border:`2px solid`,borderColor:`var(--wim-color-primary)`},children:[C.jsx(v.Header,{children:C.jsx(`strong`,{style:{color:`var(--wim-color-text-accent)`},children:i(`story.focustrap_trapped_title`)})}),C.jsx(v.Body,{children:C.jsxs(m,{gap:`md`,children:[C.jsx(`p`,{children:i(`story.focustrap_trapped_desc`)}),C.jsx(b,{defaultValue:i(`story.focustrap_input_first`),fullWidth:!0}),C.jsx(b,{defaultValue:i(`story.focustrap_input_second`),fullWidth:!0}),C.jsx(g,{onClick:()=>n(!1),variant:`solid`,children:i(`story.focustrap_btn_close`)})]})})]})})]})})}},E={args:{initialFocus:!0},render:e=>{let[t,n]=S.useState(!1),{t:i}=s(r);return C.jsx(u,{size:`sm`,py:`xl`,children:C.jsxs(m,{gap:`xl`,align:`center`,children:[C.jsx(g,{onClick:()=>n(!t),variant:`solid`,children:i(t?`story.focustrap_deactivate_short`:`story.focustrap_activate_autofocus`)}),t&&C.jsx(f,{...e,active:t,children:C.jsxs(v,{variant:`elevated`,style:{width:`100%`,border:`2px solid`,borderColor:`var(--wim-color-success)`},children:[C.jsx(v.Header,{children:C.jsx(`strong`,{style:{color:`var(--wim-color-text-success)`},children:i(`story.focustrap_autofocus_title`)})}),C.jsx(v.Body,{children:C.jsxs(m,{gap:`md`,children:[C.jsx(b,{defaultValue:i(`story.focustrap_input_autofocus`),fullWidth:!0}),C.jsx(g,{variant:`outline`,children:i(`story.focustrap_btn_another`)}),C.jsx(g,{onClick:()=>n(!1),variant:`solid`,children:i(`story.focustrap_btn_close_short`)})]})})]})})]})})}},D=[`Default`,`InitialFocus`],T.parameters={...T.parameters,docs:{...T.parameters?.docs,source:{originalSource:`{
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