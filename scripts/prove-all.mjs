#!/usr/bin/env node
/**
 * prove:all — `scripts/prove-*.mjs` を全部、1 本ずつ順に流す（CI の Guard Proofs と、手元の全量）。
 *
 * 実証は故意の違反を実ファイルへ差し込んで戻すので、同じ作業ツリーでは並べて流せない。CI は
 * `--shard=1/3` で別々のチェックアウトに分ける。一覧はファイル名で集めるので、足したときの登録は要らない。
 * 1 本ごとに、差し込みが戻っているか（作業ツリーが流す前と同じか）も見る。
 *
 * Usage: npm run prove:all [-- --shard=1/3]
 */
import fs from "node:fs";
import path from "node:path";
import { execFileSync, spawnSync } from "node:child_process";
import { fileURLToPath } from "node:url";

const root = path.join(path.dirname(fileURLToPath(import.meta.url)), "..");
const self = path.basename(fileURLToPath(import.meta.url));
const shardArg = process.argv.slice(2).find((a) => a.startsWith("--shard="));
const [index, total] = shardArg ? shardArg.slice("--shard=".length).split("/").map(Number) : [1, 1];
if (!(Number.isInteger(index) && Number.isInteger(total) && index >= 1 && index <= total)) {
  console.error(`[FAIL] --shard の値が読めません: ${shardArg}`);
  process.exit(1);
}

const all = fs
  .readdirSync(path.join(root, "scripts"))
  .filter((f) => /^prove-.*\.mjs$/.test(f) && f !== self)
  .sort();
const mine = all.filter((_, i) => i % total === index - 1);
if (mine.length === 0) {
  console.error(`[FAIL] 流す実証が 0 本です（全 ${all.length} 本・shard ${index}/${total}）。`);
  process.exit(1);
}

const treeState = () => execFileSync("git", ["status", "--porcelain"], { cwd: root, encoding: "utf8" })
  + execFileSync("git", ["diff"], { cwd: root, encoding: "utf8", maxBuffer: 1 << 28 });

console.log(`prove:all — 全 ${all.length} 本のうち ${mine.length} 本（shard ${index}/${total}）`);
const failed = [];
for (const file of mine) {
  const before = treeState();
  const started = Date.now();
  const r = spawnSync(process.execPath, [`scripts/${file}`], { cwd: root, encoding: "utf8", maxBuffer: 1 << 28 });
  const seconds = Math.round((Date.now() - started) / 1000);
  const leftover = treeState() !== before;
  const ok = r.status === 0 && !leftover;
  console.log(`${ok ? "✓" : "✗"} ${file}（${seconds} 秒）${leftover ? " 差し込みが戻っていない" : ""}`);
  if (ok) continue;
  failed.push(file);
  console.log(`${r.stdout ?? ""}${r.stderr ?? ""}${r.error ?? ""}`);
}
if (failed.length > 0) {
  console.error(`\n✗ ${failed.length} 本が落ちました: ${failed.join(", ")}`);
  process.exit(1);
}
console.log("\n✓ 全部期待どおり。");
