import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { afterEach, beforeEach, describe, expect, it } from 'vitest';
import { collect, pngProblem } from './collect-vrt-snapshots.js';

const PNG = Buffer.from(
  'iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mNk+M9QDwADhgGAWjR9awAAAABJRU5ErkJggg==',
  'base64',
);
const NAME = path.join('vrt', 'vrt.spec.ts-snapshots', 'light-a.png');

describe('collect-vrt-snapshots', () => {
  let root;
  const put = (shard, bytes, name = NAME) => {
    const file = path.join(root, 'in', shard, name);
    fs.mkdirSync(path.dirname(file), { recursive: true });
    fs.writeFileSync(file, bytes);
  };
  const run = () => collect(path.join(root, 'in'), path.join(root, 'out'));

  beforeEach(() => {
    root = fs.mkdtempSync(path.join(os.tmpdir(), 'vrt-collect-'));
  });
  afterEach(() => fs.rmSync(root, { recursive: true, force: true }));

  it('同じ絵が 2 つのシャードから出ても、読める PNG が 1 枚残る', () => {
    put('snapshot-updates-3', PNG);
    put('snapshot-updates-4', PNG);
    put('snapshot-updates-4', PNG, path.join('vrt', 'vrt.spec.ts-snapshots', 'dark-a.png'));
    expect(run()).toEqual({ copied: 2, repeated: [NAME] });
    expect(pngProblem(fs.readFileSync(path.join(root, 'out', NAME)))).toBeNull();
  });

  it('壊れた PNG があれば、1 枚も写さずに落ちる', () => {
    const mixed = Buffer.from(PNG);
    mixed[45] ^= 0xff;
    put('snapshot-updates-1', PNG, 'ok.png');
    put('snapshot-updates-2', mixed);
    expect(run).toThrow(/IDAT の CRC が合わない/);
    expect(fs.existsSync(path.join(root, 'out'))).toBe(false);
  });

  it('成果物が 1 つだけで、シャード名の階層が無くても、同じ場所へ写す', () => {
    put('.', PNG);
    expect(run()).toEqual({ copied: 1, repeated: [] });
    expect(fs.existsSync(path.join(root, 'out', NAME))).toBe(true);
  });

  it('更新が 0 枚（成果物が無い）なら、何もしない', () => {
    expect(run()).toEqual({ copied: 0, repeated: [] });
  });

  it.each([
    ['署名', Buffer.from('not a png')],
    ['切れている', PNG.subarray(0, 50)],
    ['IEND', PNG.subarray(0, -12)],
    ['余分', Buffer.concat([PNG, Buffer.from('x')])],
  ])('PNG の壊れ方を言い分ける: %s', (reason, bytes) => {
    expect(pngProblem(bytes)).toContain(reason);
  });
});
