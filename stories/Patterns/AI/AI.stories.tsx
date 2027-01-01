import type { Meta, StoryObj } from "@storybook/react-vite";
import React, { useState, useEffect } from "react";
import { useTranslation } from "react-i18next";
import { ALL_NAMESPACES } from "../../i18nConstants";
import {
  Box,
  Button,
  Card,
  ChatInput,
  ChatMessage,
  ChatMessageList,
  CodeBlock,
  Flex,
  Icon,
  IconButton,
  Stack,
  Tabs,
  Text,
  Title,
  Avatar,
  Badge,
} from "../../../src";

const meta: Meta = {
  title: "Patterns/AI",
  parameters: {
    layout: "fullscreen",
  },
};

export default meta;

interface ArtifactsCanvasArgs {
  isMobile?: boolean;
}

export const ArtifactsCanvas: StoryObj<ArtifactsCanvasArgs> = {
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

    const SAMPLE_REACT_CODE = `import React from 'react';
import { Card, Title, Text, Stack } from 'wimui';

export default function WelcomeCard() {
  return (
    <Card variant="glass" padding="xl">
      <Stack gap="md">
        <Title tag="h2" size="lg">${t("docs_stories_recipes:artifacts.hello_title")}</Title>
        <Text>${t("docs_stories_recipes:artifacts.hello_desc")}</Text>
      </Stack>
    </Card>
  );
}`;

    return (
      <div className={isMobile ? "artifacts-screen is-mobile" : "artifacts-screen"}>
        <style>{`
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
        `}</style>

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
};
