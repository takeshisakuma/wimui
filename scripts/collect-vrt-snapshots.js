/**
 * VRT update の各シャードが出した PNG を、作業ツリーへ 1 枚ずつ写す（`vrt.yml` の commit-snapshots）。
 *
 * **同じ絵が 2 つのシャードから出る。** scoped の update は「全量を流して差のあった絵」と「PR が持つ
 * ストーリー」の 2 段で撮り、段ごとにシャードの割り方が変わるため。以前は `download-artifact` の
 * `merge-multiple: true` で全部を同じ場所へ同時に展開していたので、2 つの PNG が混ざり、壊れた
 * ベースラインがコミットされた（2027-01-01・#1560。compare は「unrecognised content at end of stream」
 * としか言わない）。ここでは順に写し、写す前に PNG として読めるかを確かめる。
 *
 * 使い方: node scripts/collect-vrt-snapshots.js <シャードごとのディレクトリが並ぶ場所> <写す先>
 */
import fs from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';
import { crc32, inflateSync } from 'node:zlib';

const SIGNATURE = Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]);

/** PNG として壊れていれば理由を、読めれば null を返す。 */
export function pngProblem(bytes) {
  if (!bytes.subarray(0, 8).equals(SIGNATURE)) return 'PNG の署名が無い';
  const data = [];
  let at = 8;
  while (at + 12 <= bytes.length) {
    const length = bytes.readUInt32BE(at);
    const type = bytes.toString('latin1', at + 4, at + 8);
    const end = at + 12 + length;
    if (end > bytes.length) return `${type} が途中で切れている`;
    if (crc32(bytes.subarray(at + 4, end - 4)) !== bytes.readUInt32BE(end - 4)) return `${type} の CRC が合わない`;
    if (type === 'IDAT') data.push(bytes.subarray(at + 8, end - 4));
    if (type === 'IEND') {
      if (end !== bytes.length) return `末尾に余分な ${bytes.length - end} バイトがある`;
      try {
        inflateSync(Buffer.concat(data));
        return null;
      } catch {
        return '画素のデータを展開できない';
      }
    }
    at = end;
  }
  return 'IEND が無い';
}

/** 写した枚数と、2 つ以上のシャードから出た絵を返す。壊れた PNG が 1 枚でもあれば、何も写さずに投げる。 */
export function collect(from, to) {
  // 成果物が 1 つだけのとき、download-artifact はシャード名の階層を作らずに直接展開する
  const single = fs.existsSync(path.join(from, 'vrt'));
  const shards = single ? ['.'] : fs.existsSync(from) ? fs.readdirSync(from).sort() : [];
  const files = shards.flatMap((shard) =>
    fs
      .readdirSync(path.join(from, shard), { recursive: true, withFileTypes: true })
      .filter((entry) => entry.isFile())
      .map((entry) => {
        const source = path.join(entry.parentPath, entry.name);
        return { source, name: path.relative(path.join(from, shard), source) };
      }),
  );
  const broken = files
    .filter(({ name }) => name.endsWith('.png'))
    .map(({ source }) => [source, pngProblem(fs.readFileSync(source))])
    .filter(([, problem]) => problem);
  if (broken.length > 0) {
    throw new Error(`壊れた PNG が ${broken.length} 枚ある:\n${broken.map(([f, p]) => `  ${f}: ${p}`).join('\n')}`);
  }
  const seen = new Set();
  const repeated = new Set();
  for (const { source, name } of files) {
    if (seen.has(name)) repeated.add(name);
    seen.add(name);
    fs.mkdirSync(path.dirname(path.join(to, name)), { recursive: true });
    fs.copyFileSync(source, path.join(to, name));
  }
  return { copied: seen.size, repeated: [...repeated] };
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  const [from, to] = process.argv.slice(2);
  const { copied, repeated } = collect(from, to);
  console.log(`写した絵: ${copied} 枚（2 つ以上のシャードから出た絵: ${repeated.length} 枚）`);
}
