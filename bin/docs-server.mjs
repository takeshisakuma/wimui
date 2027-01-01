/**
 * T385: 入っている版の wimui の文書を、エージェントが 1 回の呼び出しでまとめて引けるようにする MCP サーバー。
 *
 * 文書は新しく作らない。同じパッケージの `dist/llms.txt` と `dist/llms/<Component>.md` を読むだけなので、
 * 入れた版と必ず揃う。依存も足さない（標準入出力で 1 行 1 メッセージの JSON-RPC）。
 *
 * 2027-01-01 の測定: 同じファイルを Read で開かせるより、往復が 45%・時間が 3 割減った。効くのは
 * 「必要な部品の文書を 1 回で返す」ことなので、`get_components` は複数の名前を受ける。
 *
 * 規格は 2025-11-25 まで（initialize の手順）。2026-07-28 以降の利用側は、`server/discover` に
 * 「その method は無い」と返すと initialize に戻る。
 */
import fs from "node:fs";
import path from "node:path";
import readline from "node:readline";
import { fileURLToPath } from "node:url";

const PACKAGE_ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const PROTOCOL_VERSIONS = ["2025-11-25", "2025-06-18", "2025-03-26", "2024-11-05"];
const MAX_RESULTS = 12;

export const TOOLS = [
  {
    name: "get_setup_and_rules",
    description:
      "Required setup, import paths and the composition rules for building screens with wimui. Call this once before writing any UI.",
    inputSchema: { type: "object", properties: {}, additionalProperties: false },
    annotations: { readOnlyHint: true },
  },
  {
    name: "search_components",
    description:
      'Find wimui components by what they do (for example "pick a date" or "confirm before deleting"). Returns names with a one-line summary.',
    inputSchema: {
      type: "object",
      properties: { query: { type: "string", description: "What the component should do, in English." } },
      required: ["query"],
      additionalProperties: false,
    },
    annotations: { readOnlyHint: true },
  },
  {
    name: "get_components",
    description:
      "Import path, props with their allowed values and defaults, and design tokens for one or more wimui components of the installed version. Pass every component you need in one call.",
    inputSchema: {
      type: "object",
      properties: {
        names: { type: "array", items: { type: "string" }, minItems: 1, description: 'For example ["Button", "Dialog"].' },
      },
      required: ["names"],
      additionalProperties: false,
    },
    annotations: { readOnlyHint: true },
  },
];

const readText = (file) => fs.readFileSync(file, "utf8").replace(/\r\n/g, "\n");

/** 同じパッケージの文書を読む。無ければ、何が無いかを言って落ちる。 */
export function loadDocs(packageRoot = PACKAGE_ROOT) {
  const dist = path.join(packageRoot, "dist");
  const guide = readText(path.join(dist, "llms.txt"));
  const sections = guide
    .split(/\n(?=## )/)
    .slice(1)
    .map((body) => ({ title: body.split("\n")[0].slice(3).trim(), body: body.trim() }));
  const dir = path.join(dist, "llms");
  const components = new Map(
    fs
      .readdirSync(dir)
      .filter((f) => f.endsWith(".md"))
      .map((f) => [f.slice(0, -3), readText(path.join(dir, f))]),
  );
  const { version } = JSON.parse(readText(path.join(packageRoot, "package.json")));
  return { version, sections, components };
}

const sectionsMatching = (docs, pattern) =>
  docs.sections
    .filter((s) => pattern.test(s.title))
    .map((s) => s.body)
    .join("\n\n");

const summaryOf = (doc) => doc.match(/^> (.+)$/m)?.[1] ?? "";

const STOP_WORDS = new Set(["the", "and", "for", "with", "from", "that", "this", "into", "after", "before", "when", "some", "one"]);

// 「deleting」「deletes」「delete」を同じ語として数える
const stem = (word) => word.replace(/(ing|es|s|e)$/, "");

function searchComponents(docs, query) {
  const words = (query.toLowerCase().match(/[a-z]{3,}/g) ?? [])
    .filter((w) => !STOP_WORDS.has(w))
    // 語の頭にだけ当てる（"file" が "profile" に当たらないように）。部品名は "DatePicker" のように続くので別に見る
    .map((w) => ({ part: stem(w), start: new RegExp(`\\b${stem(w)}`) }));
  const catalog = sectionsMatching(docs, /^Components$/).split("\n");
  const hits = [];
  for (const [name, doc] of docs.components) {
    const line = catalog.find((l) => l.startsWith("- ") && new RegExp(`\\b${name}\\b`).test(l)) ?? "";
    const head = `${line} ${summaryOf(doc)}`.toLowerCase();
    const body = doc.toLowerCase();
    let score = 0;
    for (const word of words) {
      if (name.toLowerCase().includes(word.part)) score += 5;
      if (word.start.test(head)) score += 3;
      else if (word.start.test(body)) score += 1;
    }
    if (score > 0) hits.push({ name, score, summary: summaryOf(doc) });
  }
  if (hits.length === 0) return "No component matches. Try other words, in English.";
  return hits
    .sort((a, b) => b.score - a.score || a.name.localeCompare(b.name))
    .slice(0, MAX_RESULTS)
    .map((h) => `- ${h.name} — ${h.summary}`)
    .join("\n");
}

function getComponents(docs, names) {
  const byLowerName = new Map([...docs.components.keys()].map((n) => [n.toLowerCase(), n]));
  const out = new Map();
  for (const requested of names) {
    // `Table.Row` は Table の文書に載っている
    const name = byLowerName.get(requested.trim().split(".")[0].toLowerCase());
    if (name) out.set(name, docs.components.get(name));
    else if (/^use[A-Z]/.test(requested)) out.set("Hooks", sectionsMatching(docs, /^Hooks$/));
    else out.set(requested, `# ${requested}\n\nwimui has no component with this name. Use search_components to find one.`);
  }
  return [...out.values()].join("\n\n---\n\n");
}

/** 道具を 1 つ動かして、文字を返す。引数の誤りは Error で投げる。 */
export function callTool(docs, name, args = {}) {
  if (name === "get_setup_and_rules") {
    return sectionsMatching(docs, /^(Install|Import paths|Composition rules|Recipes|Hooks)/);
  }
  if (name === "search_components") {
    if (typeof args.query !== "string" || args.query.trim() === "") throw new Error('"query" must be a non-empty string.');
    return searchComponents(docs, args.query);
  }
  if (name === "get_components") {
    const { names } = args;
    if (!Array.isArray(names) || names.length === 0 || names.some((n) => typeof n !== "string")) {
      throw new Error('"names" must be a non-empty array of strings.');
    }
    return getComponents(docs, names);
  }
  throw new Error(`Unknown tool: ${name}`);
}

/** JSON-RPC のメッセージ 1 つに答える。返事の要らないもの（通知）は null。 */
export function handleMessage(docs, message) {
  if (message === null || typeof message !== "object" || Array.isArray(message) || typeof message.method !== "string") {
    // 利用側からの返事（method が無い）には答えない。それ以外は形の誤り
    if (message && typeof message === "object" && ("result" in message || "error" in message)) return null;
    return { jsonrpc: "2.0", id: null, error: { code: -32600, message: "Invalid Request" } };
  }
  const { id, method, params } = message;
  if (id === undefined || id === null) return null;
  const ok = (result) => ({ jsonrpc: "2.0", id, result });
  switch (method) {
    case "initialize": {
      const requested = params?.protocolVersion;
      return ok({
        protocolVersion: PROTOCOL_VERSIONS.includes(requested) ? requested : PROTOCOL_VERSIONS[0],
        capabilities: { tools: {} },
        serverInfo: { name: "wimui", version: docs.version },
        instructions:
          "Documentation of the installed wimui version. Call get_setup_and_rules once before writing UI, then get_components with every component you use.",
      });
    }
    case "ping":
      return ok({});
    case "tools/list":
      return ok({ tools: TOOLS });
    case "tools/call":
      try {
        return ok({ content: [{ type: "text", text: callTool(docs, params?.name, params?.arguments ?? {}) }] });
      } catch (error) {
        return ok({ isError: true, content: [{ type: "text", text: error.message }] });
      }
    default:
      return { jsonrpc: "2.0", id, error: { code: -32601, message: `Method not found: ${method}` } };
  }
}

/** 標準入力を 1 行ずつ読んで答える。標準出力は規格の通り道なので、ほかの文字を書かない。 */
export function startStdioServer({ input = process.stdin, output = process.stdout } = {}) {
  let docs;
  try {
    docs = loadDocs();
  } catch (error) {
    console.error(`wimui-mcp: could not read the wimui documentation (${error.message})`);
    process.exitCode = 1;
    return;
  }
  readline.createInterface({ input }).on("line", (line) => {
    if (line.trim() === "") return;
    let reply;
    try {
      reply = handleMessage(docs, JSON.parse(line));
    } catch {
      reply = { jsonrpc: "2.0", id: null, error: { code: -32700, message: "Parse error" } };
    }
    if (reply) output.write(`${JSON.stringify(reply)}\n`);
  });
}
