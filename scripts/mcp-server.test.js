/** `bin/docs-server.mjs`（T385）。公開物での起動は scripts/smoke/mcp.mjs が見る。 */
import { afterAll, beforeAll, describe, expect, it } from "vitest";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { callTool, handleMessage, loadDocs, TOOLS } from "../bin/docs-server.mjs";

let root;
let docs;

beforeAll(() => {
  // dist は生成物で、クリーンな checkout には無い。小さな写しで見る
  root = fs.mkdtempSync(path.join(os.tmpdir(), "wimui-mcp-"));
  fs.mkdirSync(path.join(root, "dist", "llms"), { recursive: true });
  fs.writeFileSync(path.join(root, "package.json"), JSON.stringify({ version: "9.9.9" }));
  fs.writeFileSync(
    path.join(root, "dist", "llms.txt"),
    [
      "# WIM UI",
      "",
      "## Install & required setup",
      "install text",
      "## Import paths",
      "import text",
      "## Composition rules — build screens",
      "rules text",
      "## Components",
      "- `Popconfirm` — asks before an action",
      "- `Avatar` — picture",
      "## Hooks",
      "- `useToast`",
      "## Not in scope — deliberately not provided",
      "scope text",
    ].join("\r\n"),
  );
  const write = (name, summary, body = "") =>
    fs.writeFileSync(path.join(root, "dist", "llms", `${name}.md`), `# ${name} — wimui\n\n> ${summary}\n\n## Props\n${body}\n`);
  write("Popconfirm", "Confirmation overlay", "- `onConfirm` — called when the person agrees to delete");
  write("Avatar", "Profile pictures");
  write("FileUpload", "File selection");
  write("Table", "Rows and columns", "### Table.Row");
  docs = loadDocs(root);
});

afterAll(() => fs.rmSync(root, { recursive: true, force: true }));

const request = (method, params, id = 1) => handleMessage(docs, { jsonrpc: "2.0", id, method, params });

describe("wimui-mcp", () => {
  it("規則の道具は、設定・import・組み立て・hooks の節だけを返す", () => {
    const text = callTool(docs, "get_setup_and_rules");
    for (const part of ["install text", "import text", "rules text", "useToast"]) expect(text).toContain(part);
    expect(text).not.toContain("scope text");
    expect(text).not.toContain("asks before an action");
  });

  it("部品の文書を、頼まれた順にまとめて返す。大文字小文字と子部品の名前を受ける", () => {
    const text = callTool(docs, "get_components", { names: ["table.row", "Avatar", "Table"] });
    expect(text.match(/^# .+$/gm)).toEqual(["# Table — wimui", "# Avatar — wimui"]);
  });

  it("無い名前は、無いと答える。hook の名前には hooks の節を返す", () => {
    const text = callTool(docs, "get_components", { names: ["Nope", "useToast"] });
    expect(text).toContain("wimui has no component with this name");
    expect(text).toContain("## Hooks");
  });

  it("何をする部品かで探す。語の途中には当てない", () => {
    expect(callTool(docs, "search_components", { query: "confirm before deleting" })).toMatch(/^- Popconfirm — /);
    const files = callTool(docs, "search_components", { query: "upload files" });
    expect(files).toMatch(/^- FileUpload — /);
    expect(files).not.toContain("Avatar");
    expect(callTool(docs, "search_components", { query: "日付" })).toContain("No component matches");
  });

  it("initialize は、知っている版ならそのまま、知らない版なら自分の最新を返す", () => {
    expect(request("initialize", { protocolVersion: "2025-06-18" }).result).toMatchObject({
      protocolVersion: "2025-06-18",
      serverInfo: { name: "wimui", version: "9.9.9" },
    });
    expect(request("initialize", { protocolVersion: "2099-01-01" }).result.protocolVersion).toBe("2025-11-25");
  });

  it("道具の一覧の名前は、すべて実際に動く", () => {
    const args = { search_components: { query: "avatar" }, get_components: { names: ["Avatar"] } };
    expect(request("tools/list").result.tools).toBe(TOOLS);
    for (const { name } of TOOLS) {
      const { result } = request("tools/call", { name, arguments: args[name] });
      expect(result.isError, name).toBeUndefined();
      expect(result.content[0].text, name).not.toBe("");
    }
  });

  it("引数の誤りと知らない道具は、道具の失敗として返す（サーバーは落ちない）", () => {
    for (const params of [
      { name: "get_components", arguments: { names: "Button" } },
      { name: "get_components", arguments: { names: [] } },
      { name: "search_components" },
      { name: "nope" },
      undefined,
    ]) {
      expect(request("tools/call", params).result.isError).toBe(true);
    }
  });

  it("通知には答えない。知らない method は -32601（新しい規格の利用側が initialize に戻る合図）", () => {
    expect(handleMessage(docs, { jsonrpc: "2.0", method: "notifications/initialized" })).toBeNull();
    expect(request("server/discover").error.code).toBe(-32601);
    expect(handleMessage(docs, [])).toMatchObject({ error: { code: -32600 } });
    expect(handleMessage(docs, { jsonrpc: "2.0", id: 3, result: {} })).toBeNull();
  });
});
