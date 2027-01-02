"use client";
import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{An as I,Bn as P,Ir as m,Un as ee,Vn as V,zn as j}from"./iframe-D8bTw1uu.js";import{n,t}from"./Box-BVsmZbhA.js";import{n as te,t as M}from"./Group-ClMzt99r.js";import{n as ne,t as N}from"./Stack-DvKwdXtM.js";import{n as re,t as u}from"./Input-DIneHezY.js";import{n as d,t as f}from"./PromptInput-BPz5SsII.js";import{n as p,r,t as h}from"./ThoughtProcess-rNN0z8VE.js";import{n as ie,t as g}from"./AIResponseFeedback-C1hTKujN.js";import{n as ae,r as _,t as v}from"./SourceCitation-CxCDf4AK.js";import{n as y,t as b}from"./AILabel-CzvEaYOb.js";import{n as x,t as S}from"./CodeBlock-DarzAGgx.js";import{n as oe,t as se}from"./Terminal-BnefK9J-.js";import{n as ce,t as C}from"./AgentStatus-DUCJuVR3.js";import{n as le,t as w}from"./VoiceVisualizer-DhgIcg9R.js";import{n as T,t as E}from"./ModelSelector-WU8V4WPg.js";import{n as D,t as O}from"./ThreadList-CIZJZ3Hp.js";import{n as k,t as A}from"./UsageMeter-CV4RLVKn.js";import{a,c,l,o,r as F,s}from"./ChatUI-CNuOHbp5.js";import{n as L,t as R}from"./StreamingText-BV57wEE_.js";import{n as z,t as B}from"./CodeDiffViewer-B1IKjFFO.js";import{i,n as H,r as U,t as ue}from"./AuditUtils-Ce0J9cEA.js";var W,G,K,q,J,Y,X,Z,Q;function $(){return($=e((()=>{m(),V(),P(),d(),r(),ie(),_(),y(),re(),te(),x(),oe(),ce(),le(),l(),T(),D(),k(),ne(),n(),L(),z(),i(),W=I(),G={title:`Audit/AIFamily`,parameters:{layout:`fullscreen`}},K=Array.from({length:360},(e,I)=>{let P=I/359;return .5+.45*(Math.sin(Math.PI*P)*(.55+.45*Math.sin(P*5*Math.PI)**2))*Math.sin(I*.28)}),q=`import { useState } from "react";

export function Counter() {
  const [count, setCount] = useState(0);
  return (
    <button onClick={() => setCount(c => c + 1)}>
      Count: {count}
    </button>
  );
}`,J=`function hello() {
  console.log("Hello, world!");
}`,Y=`function hello(name: string = "world") {
  console.log(\`Hello, \${name}!\`);
}

hello("Antigravity");`,X=[{type:`info`,content:`\x1B[90m[system] Initializing environment...\x1B[0m`},{type:`input`,content:`npm run build`},{type:`output`,content:`\x1B[32m[OK]\x1B[0m Checking types...`},{type:`output`,content:`\x1B[32m[OK]\x1B[0m Generating bundle...`},{type:`output`,content:`Build complete in \x1B[1m1.2s\x1B[0m`},{type:`error`,content:`\x1B[31m[warning] 12 chunks exceed 500kB.\x1B[0m`}],Z={render:()=>{let{t:e}=ee([...j,`audit`]),I=[{title:`React Documentation`,url:`https://react.dev/`,description:e(`audit:ai_source_react_desc`)},{title:`MDN Web Docs`,url:`https://developer.mozilla.org/`,description:e(`audit:ai_source_mdn_desc`)},{title:`TypeScript Handbook`,url:`https://www.typescriptlang.org/docs/`,description:e(`audit:ai_source_ts_desc`)}],P=[{label:e(`audit:ai_step_init_label`),content:e(`audit:ai_step_init_content`),status:`completed`},{label:e(`audit:ai_step_retrieve_label`),content:e(`audit:ai_step_retrieve_content`),status:`completed`},{label:e(`audit:ai_step_synth_label`),content:e(`audit:ai_step_synth_content`),status:`pending`}],m=[{id:`1`,role:`user`,content:e(`audit:ai_chat_user_msg`)},{id:`2`,role:`assistant`,content:e(`audit:ai_chat_assistant_msg`)}],V=[{id:`gpt-4o`,name:`GPT-4o`,description:`OpenAI`,contextLength:128e3,pricing:{input:2.5,output:10},badge:`New`},{id:`claude-sonnet`,name:`Claude Sonnet`,description:`Anthropic`,contextLength:2e5,pricing:{input:3,output:15}},{id:`llama-3`,name:`Llama 3 70B`,description:`Meta`,contextLength:8e3,pricing:{input:.6,output:.6}}],n=[{id:`1`,title:e(`audit:tl_thread_1`),preview:e(`audit:tl_thread_1_sub`),timestamp:`2m`},{id:`2`,title:e(`audit:tl_thread_2`),preview:e(`audit:tl_thread_2_sub`),timestamp:`1h`,unread:!0},{id:`3`,title:e(`audit:tl_thread_3`),preview:e(`audit:tl_thread_3_sub`),timestamp:`1d`}];return W.jsxs(ue,{title:e(`audit:ai_family_title`),children:[W.jsxs(H,{title:e(`audit:ai_streaming_visual_check`),children:[W.jsx(U,{label:`${e(`audit:label_streaming_text`)} — ${e(`audit:sfx_active`)}`,maxWidth:`var(--wim-width-md)`,children:W.jsx(t,{p:`md`,bg:`bg-surface`,radius:`sm`,style:{border:`1px solid var(--wim-color-border)`},children:W.jsx(R,{content:e(`audit:ai_streaming_sample`),isStreaming:!0})})}),W.jsx(U,{label:`${e(`audit:label_chat_ui`)} — ${e(`audit:sfx_overall_structure`)}`,align:`stretch`,children:W.jsxs(t,{style:{height:`450px`,border:`1px solid var(--wim-color-border)`,borderRadius:`var(--wim-radius-md)`,overflow:`hidden`,display:`flex`,flexDirection:`column`},children:[W.jsxs(o,{style:{flex:1,padding:`var(--wim-spacing-md)`},children:[m.map(e=>W.jsx(a,{position:e.role===`user`?`right`:`left`,variant:e.role===`user`?`sent`:`default`,children:e.content},e.id)),W.jsx(a,{isTyping:!0})]}),W.jsx(F,{placeholder:e(`audit:ai_chat_input_placeholder`),showAttach:!0})]})})]}),W.jsxs(H,{title:e(`audit:ai_chat_parts_check`),children:[[`waiting`,`running`,`done`,`error`,`cancelled`].map(I=>W.jsx(U,{label:`${e(`audit:label_chat_tool_call`)} — ${e(`audit:label_status`,{status:I})}`,align:`stretch`,maxWidth:`var(--wim-width-md)`,children:W.jsx(c,{name:`search_lots`,status:I,summary:I===`done`?e(`audit:ai_tool_summary`):void 0,input:`{ "origin": "ET" }`})},I)),[[`default`,e(`audit:ai_system_notice_default`)],[`warning`,e(`audit:ai_system_notice_warning`)],[`danger`,e(`audit:ai_system_notice_danger`)]].map(([I,P])=>W.jsx(U,{label:`${e(`audit:label_chat_system_message`)} — ${e(`audit:label_intent`,{intent:I})}`,align:`stretch`,maxWidth:`var(--wim-width-md)`,children:W.jsx(s,{intent:I,children:P})},I))]}),W.jsxs(H,{title:e(`audit:ai_thought_process_check`),children:[W.jsx(U,{label:`${e(`audit:label_thought_process`)} — ${e(`audit:sfx_expanded`)}`,maxWidth:`var(--wim-width-md)`,children:W.jsx(h,{title:e(`audit:ai_analysis_progress`),defaultExpanded:!0,children:P.map((e,I)=>W.jsx(p,{label:e.label,status:e.status,isLast:I===P.length-1,children:e.content},I))})}),W.jsx(U,{label:`${e(`audit:label_thought_process`)} — ${e(`audit:sfx_collapsed`)}`,maxWidth:`var(--wim-width-md)`,children:W.jsxs(h,{title:e(`audit:ai_step_reasoning`),defaultExpanded:!1,children:[W.jsx(p,{label:e(`action.search`),status:`completed`,children:e(`audit:ai_step_searching`)}),W.jsx(p,{label:e(`audit:ai_step_process`),status:`completed`,isLast:!0,children:e(`audit:ai_step_processing`)})]})}),W.jsx(U,{label:e(`audit:label_thought_step_error`),maxWidth:`var(--wim-width-md)`,children:W.jsxs(h,{title:e(`audit:ai_failed_reasoning`),defaultExpanded:!0,children:[W.jsx(p,{label:e(`action.search`),status:`completed`,children:e(`audit:ai_step_searching`)}),W.jsx(p,{label:e(`audit:ai_step_validate`),status:`error`,isLast:!0,children:e(`audit:ai_step_conn_timeout`)})]})})]}),W.jsxs(H,{title:e(`audit:ai_prompt_action_check`),children:[W.jsx(U,{label:`${e(`audit:label_prompt_input`)} — ${e(`audit:sfx_default`)}`,align:`stretch`,maxWidth:`var(--wim-width-md)`,children:W.jsx(f,{placeholder:e(`audit:ai_prompt_placeholder_meeting`),showAttach:!0,fullWidth:!0})}),W.jsx(U,{label:`${e(`audit:label_prompt_input`)} — ${e(`audit:sfx_loading_disabled`)}`,align:`stretch`,maxWidth:`var(--wim-width-md)`,children:W.jsxs(N,{gap:`md`,children:[W.jsx(f,{value:e(`audit:ai_prompt_generating`),loading:!0,disabled:!0,fullWidth:!0}),W.jsx(f,{placeholder:e(`audit:ai_prompt_placeholder_disabled`),disabled:!0,fullWidth:!0})]})}),W.jsx(U,{label:`${e(`audit:label_prompt_input`)} — ${e(`audit:sfx_with_label_error`)}`,align:`stretch`,maxWidth:`var(--wim-width-md)`,children:W.jsx(f,{label:e(`audit:ai_system_prompt`),error:e(`audit:ai_prompt_error`),defaultValue:`Explain the concept of quantum computing to a 5-year old.`,maxLength:100,fullWidth:!0})})]}),W.jsxs(H,{title:e(`audit:ai_response_feedback_check`),children:[W.jsx(U,{label:e(`audit:label_without_regenerate`),children:W.jsxs(N,{gap:`lg`,children:[W.jsx(g,{}),W.jsx(g,{defaultFeedback:`positive`}),W.jsx(g,{defaultFeedback:`negative`})]})}),W.jsx(U,{label:e(`audit:label_with_regenerate`),children:W.jsxs(N,{gap:`lg`,children:[W.jsx(g,{showRegenerate:!0}),W.jsx(g,{showRegenerate:!0,defaultFeedback:`positive`}),W.jsx(g,{showRegenerate:!0,disabled:!0})]})})]}),W.jsxs(H,{title:e(`audit:ai_source_citation_check`),children:[W.jsx(U,{label:e(`audit:label_source_citation`),maxWidth:`var(--wim-width-md)`,children:W.jsxs(N,{gap:`md`,children:[W.jsx(v,{title:`React Documentation`,url:`https://react.dev/`,index:1,description:e(`audit:ai_source_react_desc`)}),W.jsx(v,{title:`Internal Design Guide`,description:e(`audit:ai_source_no_url_desc`),index:2}),W.jsx(v,{title:`TypeScript Handbook`,url:`https://www.typescriptlang.org/docs/`})]})}),W.jsx(U,{label:e(`audit:label_source_citation_list`),align:`stretch`,children:W.jsx(ae,{sources:I})})]}),W.jsxs(H,{title:e(`audit:ai_label_check`),children:[W.jsx(U,{label:e(`audit:label_size`,{size:`sm / md / lg`}),children:W.jsxs(M,{gap:`md`,align:`center`,children:[W.jsx(b,{size:`sm`,children:e(`audit:ai_label_explanation`)}),W.jsx(b,{size:`md`,children:e(`audit:ai_label_explanation`)}),W.jsx(b,{size:`lg`,children:e(`audit:ai_label_explanation`)})]})}),W.jsx(U,{label:e(`audit:label_ai_label_in_field`),maxWidth:`var(--wim-width-md)`,children:W.jsx(u,{label:e(`audit:ai_label_field_label`),defaultValue:e(`audit:ai_label_field_value`),fullWidth:!0,suffix:W.jsx(b,{size:`sm`,children:e(`audit:ai_label_explanation`)})})})]}),W.jsxs(H,{title:e(`audit:ai_code_block_check`),children:[W.jsx(U,{label:e(`audit:label_code_block`),align:`stretch`,maxWidth:`var(--wim-width-md)`,children:W.jsx(S,{code:q,language:`tsx`})}),W.jsx(U,{label:e(`audit:label_with_filename`),align:`stretch`,maxWidth:`var(--wim-width-md)`,children:W.jsx(S,{code:q,filename:`Counter.tsx`,showLineNumbers:!0})}),W.jsx(U,{label:e(`audit:label_collapsible`),align:`stretch`,maxWidth:`var(--wim-width-md)`,children:W.jsx(S,{code:q,language:`tsx`,maxLines:4})})]}),W.jsxs(H,{title:e(`audit:ai_agent_voice_check`),children:[W.jsx(U,{label:e(`audit:label_agent_status`),children:W.jsxs(N,{gap:`md`,children:[W.jsx(C,{status:`thinking`}),W.jsx(C,{status:`running`,message:e(`audit:ai_status_processing`)}),W.jsx(C,{status:`done`}),W.jsx(C,{status:`error`,message:e(`audit:ai_status_connection_failed`)}),W.jsxs(N,{direction:`row`,gap:`lg`,align:`center`,children:[W.jsx(C,{status:`thinking`,size:`sm`}),W.jsx(C,{status:`thinking`,size:`md`}),W.jsx(C,{status:`thinking`,size:`lg`})]})]})}),W.jsx(U,{label:e(`audit:label_voice_visualizer`),align:`stretch`,children:W.jsxs(N,{gap:`xl`,children:[W.jsxs(t,{children:[W.jsx(C,{status:`running`,message:e(`audit:ai_status_listening`),style:{marginBottom:`var(--wim-spacing-xs)`}}),W.jsx(w,{mode:`bars`,height:40})]}),W.jsxs(t,{children:[W.jsx(C,{status:`done`,message:e(`audit:ai_status_voice_analyzed`),style:{marginBottom:`var(--wim-spacing-xs)`}}),W.jsx(w,{mode:`waveform`,height:60,isActive:!1,data:K})]})]})})]}),W.jsxs(H,{title:e(`audit:ai_terminal_diff_check`),children:[W.jsx(U,{label:e(`audit:label_terminal`),align:`stretch`,maxWidth:`var(--wim-width-md)`,children:W.jsx(se,{title:`deployment.log`,lines:X,height:200,onClear:()=>{}})}),W.jsx(U,{label:e(`audit:label_code_diff_viewer`),align:`stretch`,maxWidth:`var(--wim-width-md)`,children:W.jsx(B,{filename:`hello.ts`,before:J,after:Y,view:`unified`,onApply:()=>{},onReject:()=>{}})})]}),W.jsxs(H,{title:e(`audit:fluid_width_check`),children:[W.jsx(U,{label:e(`audit:label_truly_full_width`),align:`stretch`,children:W.jsxs(N,{gap:`lg`,children:[W.jsx(f,{label:e(`audit:label_fluid_prompt`),fullWidth:!0,placeholder:e(`audit:sample_prompt_ai`)}),W.jsx(t,{p:`md`,bg:`bg-surface`,radius:`sm`,style:{border:`1px solid var(--wim-color-border)`},children:W.jsx(R,{content:e(`audit:ai_streaming_full_width`),isStreaming:!0})})]})}),W.jsx(U,{label:e(`audit:label_readable_limit`),maxWidth:`60rem`,children:W.jsxs(N,{gap:`lg`,children:[W.jsx(f,{fullWidth:!0,placeholder:e(`audit:sample_prompt_ai`)}),W.jsx(t,{p:`md`,bg:`bg-surface`,radius:`sm`,style:{border:`1px solid var(--wim-color-border)`},children:W.jsx(R,{content:e(`audit:ai_streaming_capped`)})})]})})]}),W.jsxs(H,{title:e(`audit:ai_model_thread_usage_check`),children:[W.jsx(U,{label:e(`audit:label_model_selector`),align:`stretch`,maxWidth:`var(--wim-width-md)`,children:W.jsxs(N,{gap:`md`,children:[W.jsx(E,{models:V,defaultValue:`gpt-4o`,fullWidth:!0}),W.jsx(E,{models:V,defaultValue:`claude-sonnet`,showPricing:!1,showContext:!1,fullWidth:!0}),W.jsx(E,{models:V,defaultValue:`gpt-4o`,disabled:!0,fullWidth:!0})]})}),W.jsx(U,{label:e(`audit:label_thread_list`),align:`stretch`,maxWidth:`var(--wim-width-md)`,children:W.jsx(t,{style:{border:`1px solid var(--wim-color-border)`,borderRadius:`var(--wim-radius-md)`},children:W.jsx(O,{threads:n,activeId:`1`,onSelect:()=>{},onNewThread:()=>{},onDelete:()=>{}})})}),W.jsx(U,{label:e(`audit:label_usage_meter`),align:`stretch`,maxWidth:`var(--wim-width-md)`,children:W.jsxs(N,{gap:`lg`,children:[W.jsx(A,{used:2e3,max:8e3,labels:{label:e(`audit:um_context`)}}),W.jsx(A,{used:6400,max:8e3,labels:{label:e(`audit:um_context`)}}),W.jsx(A,{used:7600,max:8e3,labels:{label:e(`audit:um_context`)}}),W.jsx(A,{used:4200,labels:{label:e(`audit:um_context`)}})]})})]})]})}},Q=[`Overview`],Z.parameters={...Z.parameters,docs:{...Z.parameters?.docs,source:{originalSource:`{
  render: () => {
    const { t } = useTranslation([...ALL_NAMESPACES, "audit"]);

    // 引用元タイトルは実在ドキュメントの固有名詞のため英語のまま
    const sampleSources = [
      { title: "React Documentation", url: "https://react.dev/", description: t("audit:ai_source_react_desc") },
      { title: "MDN Web Docs", url: "https://developer.mozilla.org/", description: t("audit:ai_source_mdn_desc") },
      { title: "TypeScript Handbook", url: "https://www.typescriptlang.org/docs/", description: t("audit:ai_source_ts_desc") },
    ];

    const sampleSteps = [
      { label: t("audit:ai_step_init_label"), content: t("audit:ai_step_init_content"), status: "completed" as const },
      { label: t("audit:ai_step_retrieve_label"), content: t("audit:ai_step_retrieve_content"), status: "completed" as const },
      { label: t("audit:ai_step_synth_label"), content: t("audit:ai_step_synth_content"), status: "pending" as const },
    ];

    const sampleMessages = [
      { id: "1", role: "user" as const, content: t("audit:ai_chat_user_msg") },
      { id: "2", role: "assistant" as const, content: t("audit:ai_chat_assistant_msg") },
    ];

    // Model names are brand identifiers, kept verbatim.
    // i18n-ignore-start
    const sampleModels = [
      { id: "gpt-4o", name: "GPT-4o", description: "OpenAI", contextLength: 128000, pricing: { input: 2.5, output: 10 }, badge: "New" },
      { id: "claude-sonnet", name: "Claude Sonnet", description: "Anthropic", contextLength: 200000, pricing: { input: 3, output: 15 } },
      { id: "llama-3", name: "Llama 3 70B", description: "Meta", contextLength: 8000, pricing: { input: 0.6, output: 0.6 } },
    ];
    // i18n-ignore-end

    const sampleThreads = [
      { id: "1", title: t("audit:tl_thread_1"), preview: t("audit:tl_thread_1_sub"), timestamp: "2m" },
      { id: "2", title: t("audit:tl_thread_2"), preview: t("audit:tl_thread_2_sub"), timestamp: "1h", unread: true },
      { id: "3", title: t("audit:tl_thread_3"), preview: t("audit:tl_thread_3_sub"), timestamp: "1d" },
    ];

    return (
      <AuditPage title={t("audit:ai_family_title")}>

        {/* Streaming Visual Check */}
        <ComparisonGrid title={t("audit:ai_streaming_visual_check")}>
          <ComponentGroup
            label={\`\${t("audit:label_streaming_text")} — \${t("audit:sfx_active")}\`}
            maxWidth="var(--wim-width-md)"
          >
            <Box p="md" bg="bg-surface" radius="sm" style={{ border: "1px solid var(--wim-color-border)" }}>
              <StreamingText
                content={t("audit:ai_streaming_sample")}
                isStreaming
              />
            </Box>
          </ComponentGroup>
          <ComponentGroup label={\`\${t("audit:label_chat_ui")} — \${t("audit:sfx_overall_structure")}\`} align="stretch">
            <Box style={{ height: "450px", border: "1px solid var(--wim-color-border)", borderRadius: "var(--wim-radius-md)", overflow: "hidden", display: "flex", flexDirection: "column" }}>
              <ChatMessageList style={{ flex: 1, padding: "var(--wim-spacing-md)" }}>
                {sampleMessages.map((msg) => (
                  <ChatMessage
                    key={msg.id}
                    position={msg.role === "user" ? "right" : "left"}
                    variant={msg.role === "user" ? "sent" : "default"}
                  >
                    {msg.content}
                  </ChatMessage>
                ))}
                <ChatMessage isTyping />
              </ChatMessageList>
              <ChatInput placeholder={t("audit:ai_chat_input_placeholder")} showAttach />
            </Box>
          </ComponentGroup>
        </ComparisonGrid>

        {/* ChatToolCall / ChatSystemMessage Check（会話の中で、吹き出しでない部品） */}
        <ComparisonGrid title={t("audit:ai_chat_parts_check")}>
          {(["waiting", "running", "done", "error", "cancelled"] as const).map((status) => (
            <ComponentGroup
              key={status}
              label={\`\${t("audit:label_chat_tool_call")} — \${t("audit:label_status", { status })}\`}
              align="stretch"
              maxWidth="var(--wim-width-md)"
            >
              <ChatToolCall
                name="search_lots"
                status={status}
                summary={status === "done" ? t("audit:ai_tool_summary") : undefined}
                input={\`{ "origin": "ET" }\`}
              />
            </ComponentGroup>
          ))}
          {(
            [
              ["default", t("audit:ai_system_notice_default")],
              ["warning", t("audit:ai_system_notice_warning")],
              ["danger", t("audit:ai_system_notice_danger")],
            ] as const
          ).map(([intent, notice]) => (
            <ComponentGroup
              key={intent}
              label={\`\${t("audit:label_chat_system_message")} — \${t("audit:label_intent", { intent })}\`}
              align="stretch"
              maxWidth="var(--wim-width-md)"
            >
              <ChatSystemMessage intent={intent}>{notice}</ChatSystemMessage>
            </ComponentGroup>
          ))}
        </ComparisonGrid>

        {/* ThoughtProcess Check */}
        <ComparisonGrid title={t("audit:ai_thought_process_check")}>
          <ComponentGroup
            label={\`\${t("audit:label_thought_process")} — \${t("audit:sfx_expanded")}\`}
            maxWidth="var(--wim-width-md)"
          >
            <ThoughtProcess title={t("audit:ai_analysis_progress")} defaultExpanded>
              {sampleSteps.map((step, i) => (
                <ThoughtStep key={i} label={step.label} status={step.status} isLast={i === sampleSteps.length - 1}>
                  {step.content}
                </ThoughtStep>
              ))}
            </ThoughtProcess>
          </ComponentGroup>
          <ComponentGroup
            label={\`\${t("audit:label_thought_process")} — \${t("audit:sfx_collapsed")}\`}
            maxWidth="var(--wim-width-md)"
          >
            <ThoughtProcess title={t("audit:ai_step_reasoning")} defaultExpanded={false}>
              <ThoughtStep label={t("action.search")} status="completed">{t("audit:ai_step_searching")}</ThoughtStep>
              <ThoughtStep label={t("audit:ai_step_process")} status="completed" isLast>{t("audit:ai_step_processing")}</ThoughtStep>
            </ThoughtProcess>
          </ComponentGroup>
          <ComponentGroup
            label={t("audit:label_thought_step_error")}
            maxWidth="var(--wim-width-md)"
          >
            <ThoughtProcess title={t("audit:ai_failed_reasoning")} defaultExpanded>
              <ThoughtStep label={t("action.search")} status="completed">{t("audit:ai_step_searching")}</ThoughtStep>
              <ThoughtStep label={t("audit:ai_step_validate")} status="error" isLast>{t("audit:ai_step_conn_timeout")}</ThoughtStep>
            </ThoughtProcess>
          </ComponentGroup>
        </ComparisonGrid>

        {/* PromptInput Action Check */}
        <ComparisonGrid title={t("audit:ai_prompt_action_check")}>
          <ComponentGroup label={\`\${t("audit:label_prompt_input")} — \${t("audit:sfx_default")}\`} align="stretch" maxWidth="var(--wim-width-md)">
            <PromptInput placeholder={t("audit:ai_prompt_placeholder_meeting")} showAttach fullWidth />
          </ComponentGroup>
          <ComponentGroup label={\`\${t("audit:label_prompt_input")} — \${t("audit:sfx_loading_disabled")}\`} align="stretch" maxWidth="var(--wim-width-md)">
            <Stack gap="md">
              <PromptInput value={t("audit:ai_prompt_generating")} loading disabled fullWidth />
              <PromptInput placeholder={t("audit:ai_prompt_placeholder_disabled")} disabled fullWidth />
            </Stack>
          </ComponentGroup>
          <ComponentGroup label={\`\${t("audit:label_prompt_input")} — \${t("audit:sfx_with_label_error")}\`} align="stretch" maxWidth="var(--wim-width-md)">
            <PromptInput
              label={t("audit:ai_system_prompt")}
              error={t("audit:ai_prompt_error")}
              defaultValue="Explain the concept of quantum computing to a 5-year old."
              maxLength={100}
              fullWidth
            />
          </ComponentGroup>
        </ComparisonGrid>

        {/* AIResponseFeedback Check */}
        <ComparisonGrid title={t("audit:ai_response_feedback_check")}>
          <ComponentGroup label={t("audit:label_without_regenerate")}>
            <Stack gap="lg">
              <AIResponseFeedback />
              <AIResponseFeedback defaultFeedback="positive" />
              <AIResponseFeedback defaultFeedback="negative" />
            </Stack>
          </ComponentGroup>
          <ComponentGroup label={t("audit:label_with_regenerate")}>
            <Stack gap="lg">
              <AIResponseFeedback showRegenerate />
              <AIResponseFeedback showRegenerate defaultFeedback="positive" />
              <AIResponseFeedback showRegenerate disabled />
            </Stack>
          </ComponentGroup>
        </ComparisonGrid>

        {/* SourceCitation Check */}
        <ComparisonGrid title={t("audit:ai_source_citation_check")}>
          <ComponentGroup label={t("audit:label_source_citation")} maxWidth="var(--wim-width-md)">
            <Stack gap="md">
              {/* i18n-ignore-start — 引用元タイトルは実在ドキュメントの固有名詞のため英語のまま */}
              <SourceCitation title="React Documentation" url="https://react.dev/" index={1} description={t("audit:ai_source_react_desc")} />
              <SourceCitation title="Internal Design Guide" description={t("audit:ai_source_no_url_desc")} index={2} />
              <SourceCitation title="TypeScript Handbook" url="https://www.typescriptlang.org/docs/" />
              {/* i18n-ignore-end */}
            </Stack>
          </ComponentGroup>
          <ComponentGroup label={t("audit:label_source_citation_list")} align="stretch">
            <SourceCitationList sources={sampleSources} />
          </ComponentGroup>
        </ComparisonGrid>

        {/* AILabel Check */}
        <ComparisonGrid title={t("audit:ai_label_check")}>
          <ComponentGroup label={t("audit:label_size", { size: "sm / md / lg" })}>
            <Group gap="md" align="center">
              <AILabel size="sm">{t("audit:ai_label_explanation")}</AILabel>
              <AILabel size="md">{t("audit:ai_label_explanation")}</AILabel>
              <AILabel size="lg">{t("audit:ai_label_explanation")}</AILabel>
            </Group>
          </ComponentGroup>
          <ComponentGroup label={t("audit:label_ai_label_in_field")} maxWidth="var(--wim-width-md)">
            <Input
              label={t("audit:ai_label_field_label")}
              defaultValue={t("audit:ai_label_field_value")}
              fullWidth
              suffix={<AILabel size="sm">{t("audit:ai_label_explanation")}</AILabel>}
            />
          </ComponentGroup>
        </ComparisonGrid>

        {/* CodeBlock Check */}
        <ComparisonGrid title={t("audit:ai_code_block_check")}>
          <ComponentGroup label={t("audit:label_code_block")} align="stretch" maxWidth="var(--wim-width-md)">
            <CodeBlock code={SAMPLE_CODE} language="tsx" />
          </ComponentGroup>
          <ComponentGroup label={t("audit:label_with_filename")} align="stretch" maxWidth="var(--wim-width-md)">
            <CodeBlock code={SAMPLE_CODE} filename="Counter.tsx" showLineNumbers />
          </ComponentGroup>
          <ComponentGroup label={t("audit:label_collapsible")} align="stretch" maxWidth="var(--wim-width-md)">
            <CodeBlock code={SAMPLE_CODE} language="tsx" maxLines={4} />
          </ComponentGroup>
        </ComparisonGrid>

        {/* Agent & Voice Check */}
        <ComparisonGrid title={t("audit:ai_agent_voice_check")}>
          <ComponentGroup label={t("audit:label_agent_status")}>
            <Stack gap="md">
              <AgentStatus status="thinking" />
              <AgentStatus status="running" message={t("audit:ai_status_processing")} />
              <AgentStatus status="done" />
              <AgentStatus status="error" message={t("audit:ai_status_connection_failed")} />
              <Stack direction="row" gap="lg" align="center">
                <AgentStatus status="thinking" size="sm" />
                <AgentStatus status="thinking" size="md" />
                <AgentStatus status="thinking" size="lg" />
              </Stack>
            </Stack>
          </ComponentGroup>
          <ComponentGroup label={t("audit:label_voice_visualizer")} align="stretch">
            <Stack gap="xl">
              <Box>
                <AgentStatus status="running" message={t("audit:ai_status_listening")} style={{ marginBottom: "var(--wim-spacing-xs)" }} />
                <VoiceVisualizer mode="bars" height={40} />
              </Box>
              <Box>
                <AgentStatus status="done" message={t("audit:ai_status_voice_analyzed")} style={{ marginBottom: "var(--wim-spacing-xs)" }} />
                <VoiceVisualizer mode="waveform" height={60} isActive={false} data={ANALYZED_WAVE} />
              </Box>
            </Stack>
          </ComponentGroup>
        </ComparisonGrid>

        {/* Terminal & CodeDiffViewer Check */}
        <ComparisonGrid title={t("audit:ai_terminal_diff_check")}>
          <ComponentGroup label={t("audit:label_terminal")} align="stretch" maxWidth="var(--wim-width-md)">
            <Terminal
              /* i18n-ignore-next-line — title はファイル名のため英語のまま */
              title="deployment.log"
              lines={TERMINAL_LINES} 
              height={200} 
              onClear={() => {}}
            />
          </ComponentGroup>
          <ComponentGroup label={t("audit:label_code_diff_viewer")} align="stretch" maxWidth="var(--wim-width-md)">
            <CodeDiffViewer 
              filename="hello.ts"
              before={DIFF_BEFORE}
              after={DIFF_AFTER}
              view="unified"
              onApply={() => {}}
              onReject={() => {}}
            />
          </ComponentGroup>
        </ComparisonGrid>

        {/* Fluid Width Check (Readability Comparison) */}
        <ComparisonGrid title={t("audit:fluid_width_check")}>
          <ComponentGroup label={t("audit:label_truly_full_width")} align="stretch">
            <Stack gap="lg">
              <PromptInput label={t("audit:label_fluid_prompt")} fullWidth placeholder={t("audit:sample_prompt_ai")} />
              <Box p="md" bg="bg-surface" radius="sm" style={{ border: "1px solid var(--wim-color-border)" }}>
                <StreamingText
                  content={t("audit:ai_streaming_full_width")}
                  isStreaming
                />
              </Box>
            </Stack>
          </ComponentGroup>

          <ComponentGroup
            label={t("audit:label_readable_limit")}
            maxWidth="60rem"
          >
            <Stack gap="lg">
              <PromptInput fullWidth placeholder={t("audit:sample_prompt_ai")} />
              <Box p="md" bg="bg-surface" radius="sm" style={{ border: "1px solid var(--wim-color-border)" }}>
                <StreamingText
                  content={t("audit:ai_streaming_capped")}
                />
              </Box>
            </Stack>
          </ComponentGroup>
        </ComparisonGrid>

        {/* Model / Thread / Usage Check */}
        <ComparisonGrid title={t("audit:ai_model_thread_usage_check")}>
          <ComponentGroup label={t("audit:label_model_selector")} align="stretch" maxWidth="var(--wim-width-md)">
            <Stack gap="md">
              <ModelSelector models={sampleModels} defaultValue="gpt-4o" fullWidth />
              <ModelSelector models={sampleModels} defaultValue="claude-sonnet" showPricing={false} showContext={false} fullWidth />
              <ModelSelector models={sampleModels} defaultValue="gpt-4o" disabled fullWidth />
            </Stack>
          </ComponentGroup>
          <ComponentGroup label={t("audit:label_thread_list")} align="stretch" maxWidth="var(--wim-width-md)">
            <Box style={{ border: "1px solid var(--wim-color-border)", borderRadius: "var(--wim-radius-md)" }}>
              <ThreadList
                threads={sampleThreads}
                activeId="1"
                onSelect={() => {}}
                onNewThread={() => {}}
                onDelete={() => {}}
              />
            </Box>
          </ComponentGroup>
          <ComponentGroup label={t("audit:label_usage_meter")} align="stretch" maxWidth="var(--wim-width-md)">
            <Stack gap="lg">
              <UsageMeter used={2000} max={8000} labels={{ label: t("audit:um_context") }} />
              <UsageMeter used={6400} max={8000} labels={{ label: t("audit:um_context") }} />
              <UsageMeter used={7600} max={8000} labels={{ label: t("audit:um_context") }} />
              <UsageMeter used={4200} labels={{ label: t("audit:um_context") }} />
            </Stack>
          </ComponentGroup>
        </ComparisonGrid>
      </AuditPage>
    );
  },
}`,...Z.parameters?.docs?.source}}}})))()}$();export{Z as Overview,Q as __namedExportsOrder,G as default};