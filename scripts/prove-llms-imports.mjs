#!/usr/bin/env node
/**
 * prove:llms-imports — `generate-llms.js` が、import できない部品を AI 向けの案内に載せようとしたときに
 * 落ちることを、故意の変更で実証する。差し込みは必ず元に戻す。
 *
 * Usage: npm run prove:llms-imports
 */
import fs from 'node:fs';
import { execFileSync } from 'node:child_process';

const CATALOG = 'src/data/components.json';
const BARREL = 'src/data-display-core.ts';
const BADGE = 'export * from "./components/data-display/Badge/Badge";';

const run = () => {
  try {
    return { code: 0, out: execFileSync('node', ['scripts/generate-llms.js', '--check'], { encoding: 'utf8', stdio: 'pipe' }) };
  } catch (e) {
    return { code: e.status ?? 1, out: (e.stdout ?? '') + (e.stderr ?? '') };
  }
};

const CASES = [
  { name: 'P1. 何も触らなければ鳴らない', edit: null, expect: false },
  {
    name: 'P2. 入口から export を外した部品がカタログに残ると鳴る',
    edit: { file: BARREL, from: BADGE, to: '' },
    expect: true,
    match: /Badge: カタログに在るのに、どの公開の入口からも import できません/,
  },
  {
    name: 'P3. 実体の無い名前をカタログに足すと鳴る',
    edit: { file: CATALOG, from: '"name": "Badge"', to: '"name": "ProveTemp"' },
    expect: true,
    match: /ProveTemp: カタログに在るのに、どの公開の入口からも import できません/,
  },
];

const originals = new Map([CATALOG, BARREL].map((f) => [f, fs.readFileSync(f, 'utf8')]));
let allOk = true;
try {
  for (const c of CASES) {
    if (c.edit) {
      const before = originals.get(c.edit.file);
      if (!before.includes(c.edit.from)) {
        console.error(`✗ ${c.name}: ${c.edit.file} に目印 "${c.edit.from}" がありません`);
        allOk = false;
        continue;
      }
      fs.writeFileSync(c.edit.file, before.replace(c.edit.from, c.edit.to));
    }
    const { code, out } = run();
    if (c.edit) fs.writeFileSync(c.edit.file, originals.get(c.edit.file));
    const ok = (code !== 0) === c.expect && (!c.match || c.match.test(out));
    if (!ok) allOk = false;
    console.log(`${ok ? '✓' : '✗'} ${c.name}（exit ${code}）`);
    if (!ok) console.log(out.split('\n').slice(-12).join('\n'));
  }
} finally {
  for (const [f, text] of originals) fs.writeFileSync(f, text);
}
process.exit(allOk ? 0 : 1);
