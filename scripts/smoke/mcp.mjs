/**
 * 公開する tarball を入れただけの場所で、`wimui-mcp` を実際に起動して話す（T385）。
 *
 * 見るのは、単体テスト（scripts/mcp-server.test.js）では分からないこと:
 *   - `bin` が入り、パッケージマネージャが作る入口（node_modules/.bin）から起動できる
 *   - 公開物に入っている文書を読める（files の書き漏れ・置き場のずれ）
 *   - 標準出力に、規格のメッセージ以外が混ざらない
 *
 * Usage（run.mjs から）: await checkMcp(consumer) → boolean
 */
import { spawn } from "node:child_process";
import { readFileSync } from "node:fs";
import { join } from "node:path";

const TIMEOUT_MS = 20_000;

export async function checkMcp(consumer) {
  console.log("\n[smoke] === wimui-mcp ===");
  const version = JSON.parse(readFileSync(join(consumer, "node_modules", "wimui", "package.json"), "utf8")).version;
  const windows = process.platform === "win32";
  const bin = join(consumer, "node_modules", ".bin", windows ? "wimui-mcp.cmd" : "wimui-mcp");
  // .cmd は shell 経由でしか起動できない（Windows）
  const child = spawn(windows ? `"${bin}"` : bin, { cwd: consumer, shell: windows, stdio: ["pipe", "pipe", "pipe"] });
  let stdout = "";
  let stderr = "";
  child.stdout.on("data", (d) => (stdout += d));
  child.stderr.on("data", (d) => (stderr += d));

  const messages = [
    { id: 1, method: "initialize", params: { protocolVersion: "2025-11-25", capabilities: {}, clientInfo: { name: "smoke", version: "0" } } },
    { method: "notifications/initialized" },
    { id: 2, method: "tools/list" },
    { id: 3, method: "tools/call", params: { name: "get_setup_and_rules", arguments: {} } },
    { id: 4, method: "tools/call", params: { name: "search_components", arguments: { query: "pick a date" } } },
    { id: 5, method: "tools/call", params: { name: "get_components", arguments: { names: ["Button", "Dialog"] } } },
  ];
  const closed = new Promise((resolve) => {
    const timer = setTimeout(() => child.kill(), TIMEOUT_MS);
    child.on("error", (e) => (stderr += e.message));
    child.on("close", (code) => {
      clearTimeout(timer);
      resolve(code);
    });
  });
  child.stdin.on("error", () => {});
  child.stdin.end(messages.map((m) => `${JSON.stringify({ jsonrpc: "2.0", ...m })}\n`).join(""));
  // 入力が閉じたら自分で終わること（終わらなければ時間切れで殺され、code が 0 にならない）
  const code = await closed;

  const failures = [];
  const expect = (label, ok) => {
    console.log(`  ${ok ? "PASS" : "FAIL"} ${label}`);
    if (!ok) failures.push(label);
  };
  let replies = [];
  try {
    replies = stdout.split("\n").filter(Boolean).map((l) => JSON.parse(l));
  } catch {
    /* 下の「規格のメッセージだけ」が落ちる */
  }
  const text = (id) => replies.find((r) => r.id === id)?.result?.content?.[0]?.text ?? "";
  expect("入力が閉じたら正常に終わる", code === 0);
  expect("標準出力は規格のメッセージだけ（通知には答えない）", replies.length === 5);
  expect("入れた版を名乗る", replies.find((r) => r.id === 1)?.result?.serverInfo?.version === version);
  expect("道具が 3 つ", replies.find((r) => r.id === 2)?.result?.tools?.length === 3);
  expect("規則に CSS の約束と組み立ての規則が入る", /wimui\/styles\.css/.test(text(3)) && /## Composition rules/.test(text(3)));
  expect("部品を探せる", /DatePicker/.test(text(4)));
  expect("部品の文書をまとめて返す", /^# Button — wimui/m.test(text(5)) && /^# Dialog — wimui/m.test(text(5)));
  if (failures.length > 0) console.log(`  stderr: ${stderr.slice(0, 500)}\n  stdout: ${stdout.slice(0, 300)}`);
  return failures.length === 0;
}
