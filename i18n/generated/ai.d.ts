import { WimNamespace } from '../instance';
export type AiKey = "ai_label.name" | "ai_label.text" | "chat_input.placeholder" | "chat_message_list.label" | "chat_tool_call.cancelled" | "code_block.label" | "code_diff_viewer.added" | "code_diff_viewer.after" | "code_diff_viewer.before" | "code_diff_viewer.removed" | "code_diff_viewer.unified" | "terminal.label" | "thought_process.title" | "usage_meter.label" | "usage_meter.unit" | "usage_meter.used_of_max";
export declare const aiNs: WimNamespace<"ai", AiKey>;
