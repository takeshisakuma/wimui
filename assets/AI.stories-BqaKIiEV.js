"use client";
import{a,n as t,r}from"./rolldown-runtime-Dxh6kD9_.js";import{An as I,Bn as i,Ir as e,Un as L,Vn as s,zn as c}from"./iframe-D8bTw1uu.js";import{n,t as u}from"./Box-BVsmZbhA.js";import{n as d,t as f}from"./Flex-C-_ntv1j.js";import{n as p,t as m}from"./Stack-DvKwdXtM.js";import{n as h,t as g}from"./Icon-DxgMlC1v.js";import{n as _,t as v}from"./Button-DQ0ARmtm.js";import{n as y,t as b}from"./IconButton-Bq_W5p-k.js";import{n as x,t as S}from"./Card-DFtHEr78.js";import{n as C,t as w}from"./Title-B3awPmsv.js";import{n as T,t as E}from"./Badge-G7Cd6rks.js";import{n as D,t as O}from"./Text-DakNlzSq.js";import{a as k,r as A}from"./Tabs-CCDETpYq.js";import{n as j,t as M}from"./Avatar-NYrouexf.js";import{n as N,t as P}from"./CodeBlock-DarzAGgx.js";import{a as F,l,o,r as R}from"./ChatUI-CNuOHbp5.js";var z=r({ArtifactsCanvas:()=>U,__namedExportsOrder:()=>W,default:()=>H}),B,V,H,U,W;function G(){return(G=t((()=>{B=a(e(),1),s(),i(),n(),_(),x(),l(),N(),d(),h(),y(),p(),k(),D(),C(),j(),T(),V=I(),H={title:`Patterns/AI`,parameters:{layout:`fullscreen`}},U={render:function(a){let{t}=L([...c,`docs_stories_recipes`]),[r,I]=B.useState(`preview`),[i,e]=B.useState(`chat`),[s,n]=B.useState(!1),d=a?.isMobile===void 0?s:a.isMobile;B.useEffect(()=>{if(a?.isMobile!==void 0)return;let t=()=>n(window.innerWidth<1200);return t(),window.addEventListener(`resize`,t),()=>window.removeEventListener(`resize`,t)},[a?.isMobile]);let p=!d||i===`chat`,h=!d||i===`canvas`,_=`import React from 'react';
import { Card, Title, Text, Stack } from 'wimui';

export default function WelcomeCard() {
  return (
    <Card variant="glass" padding="xl">
      <Stack gap="md">
        <Title tag="h2" size="lg">${t(`docs_stories_recipes:artifacts.hello_title`)}</Title>
        <Text>${t(`docs_stories_recipes:artifacts.hello_desc`)}</Text>
      </Stack>
    </Card>
  );
}`;return V.jsxs(`div`,{className:d?`artifacts-screen is-mobile`:`artifacts-screen`,children:[V.jsx(`style`,{children:`
          .artifacts-screen { display: flex; height: 100vh; overflow: hidden; background: var(--wim-color-surface); }
          .artifacts-chat { display: flex; flex: 0 0 400px; flex-direction: column; border-right: var(--wim-border-width-thin) solid var(--wim-color-border); }
          .artifacts-canvas { display: grid; flex: 1; min-width: 0; }
          .artifacts-tabs { height: 100%; border: none; border-radius: 0; }
          .artifacts-bar { flex-shrink: 0; padding: var(--wim-spacing-md) var(--wim-spacing-lg); border-bottom: var(--wim-border-width-thin) solid var(--wim-color-border); }
          .artifacts-foot { flex-shrink: 0; padding: var(--wim-spacing-md) var(--wim-spacing-lg); border-top: var(--wim-border-width-thin) solid var(--wim-color-border); }
          .artifacts-input { flex-shrink: 0; padding: var(--wim-spacing-md); }
          .artifacts-messages { flex: 1; padding: var(--wim-spacing-md); }
          .artifacts-stage { flex: 1; overflow: auto; padding: var(--wim-spacing-4xl); background: var(--wim-color-surface-variant); }
          /* CodeBlock は内容の幅を持たないので、幅はこちらで決める */
          .artifacts-sheet { width: 100%; max-width: 800px; margin: auto; }
          .artifacts-file { flex: 1; min-width: 0; }
          .artifacts-file h2 { overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
          .is-mobile .artifacts-chat { flex: 1; border-right: none; }
        `}),p&&V.jsxs(`div`,{className:`artifacts-chat`,children:[V.jsxs(f,{className:`artifacts-bar`,align:`center`,justify:`between`,gap:`md`,children:[V.jsx(w,{tag:`h1`,size:`sm`,children:t(`chat.ai_assistant`)}),d&&V.jsx(v,{variant:`ghost`,size:`sm`,icon:`ChevronRightIcon`,iconPosition:`right`,onClick:()=>e(`canvas`),children:t(`docs_stories_recipes:artifacts.canvas`)})]}),V.jsxs(o,{className:`artifacts-messages`,children:[V.jsxs(F,{position:`left`,senderName:`AI`,avatar:V.jsx(M,{size:`sm`,intent:`info`,initials:`AI`}),children:[V.jsx(O,{size:`sm`,children:t(`docs_stories_recipes:artifacts.assistant_message`)}),V.jsx(u,{mt:`sm`,children:V.jsx(S,{variant:`outline`,padding:`sm`,children:V.jsxs(f,{align:`center`,gap:`sm`,children:[V.jsx(g,{name:`DocumentIcon`,size:`sm`,color:`text-secondary`}),V.jsxs(`div`,{children:[V.jsx(O,{size:`xs`,weight:`bold`,children:`WelcomeCard.tsx`}),V.jsx(O,{size:`xs`,color:`text-secondary`,children:t(`docs_stories_recipes:artifacts.react_component`)})]})]})})})]}),V.jsx(F,{position:`right`,senderName:`You`,avatar:V.jsx(M,{size:`sm`,intent:`primary`,initials:`ME`}),children:V.jsx(O,{size:`sm`,children:t(`docs_stories_recipes:artifacts.user_reply`)})}),V.jsx(F,{isTyping:!0,position:`left`})]}),V.jsx(`div`,{className:`artifacts-input`,children:V.jsx(R,{placeholder:t(`docs_stories_recipes:artifacts.chat_placeholder`),showAttach:!0})})]}),h&&V.jsx(`div`,{className:`artifacts-canvas`,children:V.jsxs(A,{className:`artifacts-tabs`,value:r,onChange:I,children:[V.jsxs(f,{className:`artifacts-bar`,align:`center`,gap:`md`,children:[d&&V.jsx(v,{variant:`ghost`,size:`sm`,icon:`ChevronLeftIcon`,onClick:()=>e(`chat`),children:t(`docs_stories_recipes:artifacts.chat`)}),V.jsxs(f,{className:`artifacts-file`,align:`center`,gap:`md`,children:[V.jsx(w,{tag:`h2`,size:`sm`,children:`WelcomeCard.tsx`}),!d&&V.jsx(E,{content:`v3`,intent:`neutral`,size:`sm`,variant:`subtle`})]}),V.jsx(b,{variant:`ghost`,size:`sm`,iconName:`CopyIcon`,"aria-label":t(`docs_stories_recipes:artifacts.btn_copy`)}),V.jsx(b,{variant:`ghost`,size:`sm`,iconName:`DownloadIcon`,"aria-label":t(`docs_stories_recipes:artifacts.btn_download`)}),V.jsx(v,{variant:`solid`,size:`sm`,children:t(`docs_stories_recipes:artifacts.btn_publish`)})]}),V.jsxs(A.List,{children:[V.jsx(A.Trigger,{value:`preview`,children:t(`docs_stories_recipes:artifacts.tab_preview`)}),V.jsx(A.Trigger,{value:`code`,children:t(`docs_stories_recipes:artifacts.tab_code`)})]}),V.jsx(A.Content,{value:`preview`,className:`artifacts-stage`,children:V.jsx(S,{className:`artifacts-sheet`,variant:`glass`,padding:`xl`,children:V.jsxs(m,{gap:`md`,children:[V.jsx(w,{tag:`h3`,size:`lg`,children:t(`docs_stories_recipes:artifacts.hello_title`)}),V.jsx(O,{children:t(`docs_stories_recipes:artifacts.hello_desc`)})]})})}),V.jsx(A.Content,{value:`code`,className:`artifacts-stage`,children:V.jsx(`div`,{className:`artifacts-sheet`,children:V.jsx(P,{code:_,language:`tsx`,showLineNumbers:!0})})}),V.jsxs(f,{className:`artifacts-foot`,justify:`between`,gap:`md`,children:[V.jsx(O,{size:`xs`,color:`text-secondary`,children:t(`docs_stories_recipes:artifacts.status_updated`)}),V.jsx(O,{size:`xs`,color:`text-secondary`,children:t(`docs_stories_recipes:artifacts.published`)})]})]})})]})}},W=[`ArtifactsCanvas`],U.parameters={...U.parameters,docs:{...U.parameters?.docs,source:{originalSource:`{
  render: function Render(args: ArtifactsCanvasArgs) {
    const { t } = useTranslation([...ALL_NAMESPACES, "docs_stories_recipes"]);
    const [activeTab, setActiveTab] = useState("preview");
    const [activeView, setActiveView] = useState<"chat" | "canvas">("chat");
    const [isMobileInternal, setIsMobileInternal] = useState(false);
    
    const isMobile = args?.isMobile !== undefined ? args.isMobile : isMobileInternal;

    useEffect(() => {
      if (args?.isMobile !== undefined) return;
      
      const checkMobile = () => setIsMobileInternal(window.innerWidth < 1200);
      checkMobile();
      window.addEventListener("resize", checkMobile);
      return () => window.removeEventListener("resize", checkMobile);
    }, [args?.isMobile]);

    const showChat = !isMobile || activeView === "chat";
    const showCanvas = !isMobile || activeView === "canvas";

    const SAMPLE_REACT_CODE = \`import React from 'react';
import { Card, Title, Text, Stack } from 'wimui';

export default function WelcomeCard() {
  return (
    <Card variant="glass" padding="xl">
      <Stack gap="md">
        <Title tag="h2" size="lg">\${t("docs_stories_recipes:artifacts.hello_title")}</Title>
        <Text>\${t("docs_stories_recipes:artifacts.hello_desc")}</Text>
      </Stack>
    </Card>
  );
}\`;

    return (
      <div className={isMobile ? "artifacts-screen is-mobile" : "artifacts-screen"}>
        <style>{\`
          .artifacts-screen { display: flex; height: 100vh; overflow: hidden; background: var(--wim-color-surface); }
          .artifacts-chat { display: flex; flex: 0 0 400px; flex-direction: column; border-right: var(--wim-border-width-thin) solid var(--wim-color-border); }
          .artifacts-canvas { display: grid; flex: 1; min-width: 0; }
          .artifacts-tabs { height: 100%; border: none; border-radius: 0; }
          .artifacts-bar { flex-shrink: 0; padding: var(--wim-spacing-md) var(--wim-spacing-lg); border-bottom: var(--wim-border-width-thin) solid var(--wim-color-border); }
          .artifacts-foot { flex-shrink: 0; padding: var(--wim-spacing-md) var(--wim-spacing-lg); border-top: var(--wim-border-width-thin) solid var(--wim-color-border); }
          .artifacts-input { flex-shrink: 0; padding: var(--wim-spacing-md); }
          .artifacts-messages { flex: 1; padding: var(--wim-spacing-md); }
          .artifacts-stage { flex: 1; overflow: auto; padding: var(--wim-spacing-4xl); background: var(--wim-color-surface-variant); }
          /* CodeBlock は内容の幅を持たないので、幅はこちらで決める */
          .artifacts-sheet { width: 100%; max-width: 800px; margin: auto; }
          .artifacts-file { flex: 1; min-width: 0; }
          .artifacts-file h2 { overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
          .is-mobile .artifacts-chat { flex: 1; border-right: none; }
        \`}</style>

        {showChat && (
          <div className="artifacts-chat">
            <Flex className="artifacts-bar" align="center" justify="between" gap="md">
              <Title tag="h1" size="sm">
                {t("chat.ai_assistant")}
              </Title>
              {isMobile && (
                <Button variant="ghost" size="sm" icon="ChevronRightIcon" iconPosition="right" onClick={() => setActiveView("canvas")}>
                  {t("docs_stories_recipes:artifacts.canvas")}
                </Button>
              )}
            </Flex>

            <ChatMessageList className="artifacts-messages">
              <ChatMessage
                position="left"
                senderName="AI"
                avatar={<Avatar size="sm" intent="info" initials="AI" />}
              >
                <Text size="sm">{t("docs_stories_recipes:artifacts.assistant_message")}</Text>
                <Box mt="sm">
                  <Card variant="outline" padding="sm">
                    <Flex align="center" gap="sm">
                      <Icon name="DocumentIcon" size="sm" color="text-secondary" />
                      <div>
                        <Text size="xs" weight="bold">
                          WelcomeCard.tsx
                        </Text>
                        <Text size="xs" color="text-secondary">
                          {t("docs_stories_recipes:artifacts.react_component")}
                        </Text>
                      </div>
                    </Flex>
                  </Card>
                </Box>
              </ChatMessage>
              <ChatMessage
                position="right"
                senderName="You"
                avatar={<Avatar size="sm" intent="primary" initials="ME" />}
              >
                <Text size="sm">{t("docs_stories_recipes:artifacts.user_reply")}</Text>
              </ChatMessage>
              <ChatMessage isTyping position="left" />
            </ChatMessageList>

            <div className="artifacts-input">
              <ChatInput placeholder={t("docs_stories_recipes:artifacts.chat_placeholder")} showAttach />
            </div>
          </div>
        )}

        {showCanvas && (
          <div className="artifacts-canvas">
            <Tabs className="artifacts-tabs" value={activeTab} onChange={setActiveTab}>
              <Flex className="artifacts-bar" align="center" gap="md">
                {isMobile && (
                  <Button variant="ghost" size="sm" icon="ChevronLeftIcon" onClick={() => setActiveView("chat")}>
                    {t("docs_stories_recipes:artifacts.chat")}
                  </Button>
                )}
                <Flex className="artifacts-file" align="center" gap="md">
                  <Title tag="h2" size="sm">
                    WelcomeCard.tsx
                  </Title>
                  {!isMobile && <Badge content="v3" intent="neutral" size="sm" variant="subtle" />}
                </Flex>
                <IconButton variant="ghost" size="sm" iconName="CopyIcon" aria-label={t("docs_stories_recipes:artifacts.btn_copy")} />
                <IconButton variant="ghost" size="sm" iconName="DownloadIcon" aria-label={t("docs_stories_recipes:artifacts.btn_download")} />
                <Button variant="solid" size="sm">
                  {t("docs_stories_recipes:artifacts.btn_publish")}
                </Button>
              </Flex>
              <Tabs.List>
                <Tabs.Trigger value="preview">{t("docs_stories_recipes:artifacts.tab_preview")}</Tabs.Trigger>
                <Tabs.Trigger value="code">{t("docs_stories_recipes:artifacts.tab_code")}</Tabs.Trigger>
              </Tabs.List>

              <Tabs.Content value="preview" className="artifacts-stage">
                {/* 出来上がりは、下の「コード」と同じ組み立て */}
                <Card className="artifacts-sheet" variant="glass" padding="xl">
                  <Stack gap="md">
                    <Title tag="h3" size="lg">
                      {t("docs_stories_recipes:artifacts.hello_title")}
                    </Title>
                    <Text>{t("docs_stories_recipes:artifacts.hello_desc")}</Text>
                  </Stack>
                </Card>
              </Tabs.Content>
              <Tabs.Content value="code" className="artifacts-stage">
                <div className="artifacts-sheet">
                  <CodeBlock code={SAMPLE_REACT_CODE} language="tsx" showLineNumbers />
                </div>
              </Tabs.Content>

              <Flex className="artifacts-foot" justify="between" gap="md">
                <Text size="xs" color="text-secondary">
                  {t("docs_stories_recipes:artifacts.status_updated")}
                </Text>
                <Text size="xs" color="text-secondary">
                  {t("docs_stories_recipes:artifacts.published")}
                </Text>
              </Flex>
            </Tabs>
          </div>
        )}
      </div>
    );
  },
}`,...U.parameters?.docs?.source}}}})))()}export{U as n,G as r,z as t};