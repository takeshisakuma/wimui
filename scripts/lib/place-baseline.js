/**
 * 「増やさない」検査の土台。件数ではなく、**場所の一覧**を凍結して比べる。
 *
 * 総数だけを定数と比べると、1 か所直して別の 1 か所を足した変更が緑のまま通る。直した分の余りも、
 * 誰かが定数を下げるまで残る（2026-12-31 まで、intent-text-color・choice-matrix・i18n-ignore がこの形だった）。
 *
 * 場所の名前には行番号を入れない（上の行を足しただけで鳴る）。同じ名前が 2 つ以上あれば `#2` を付けて数える。
 */
import fs from "node:fs";

/** 同じ名前の 2 つ目からに `#2` を付ける。 */
export function numberKeys(places) {
  const seen = new Map();
  return places.map((p) => {
    const n = (seen.get(p.key) ?? 0) + 1;
    seen.set(p.key, n);
    return n === 1 ? p : { ...p, key: `${p.key} #${n}` };
  });
}

/**
 * 見つけた場所を凍結した一覧と比べ、結果を出力する。`--update` なら一覧を書き直す。
 *
 * @param {object} o
 * @param {{ key: string, where?: string }[]} o.places 見つけた場所（`where` は報告に出す位置）
 * @param {string} o.baseline 一覧の JSON
 * @param {string} o.updateCommand 一覧を書き直すコマンド
 * @param {string} o.advice 新しい場所があったときの直し方
 * @returns {boolean} 一覧どおりなら true
 */
export function comparePlaces({ places, baseline, updateCommand, advice }) {
  const found = numberKeys(places);
  const saved = JSON.parse(fs.readFileSync(baseline, "utf8"));
  if (process.argv.includes("--update")) {
    const known = found.map((p) => p.key).sort();
    fs.writeFileSync(baseline, JSON.stringify({ ...saved, known }, null, 2) + "\n");
    console.log(`一覧を書いた: ${known.length} 件（${baseline}）`);
    return true;
  }

  const known = new Set(saved.known);
  const keys = new Set(found.map((p) => p.key));
  const added = found.filter((p) => !known.has(p.key));
  const gone = saved.known.filter((k) => !keys.has(k));

  if (added.length) {
    console.error(`\n✗ 一覧に無い場所が ${added.length} 件ある:`);
    for (const p of added) console.error(`  + ${p.key}${p.where ? `（${p.where}）` : ""}`);
    console.error(`\n${advice}`);
  }
  if (gone.length) {
    console.error(`\n✗ 一覧にあるのに、もう当てはまらない場所が ${gone.length} 件ある:`);
    for (const k of gone) console.error(`  - ${k}`);
  }
  if (added.length || gone.length) {
    console.error(
      `\n  直して減った・名前や中身が変わっただけなら、\`${updateCommand}\` で ${baseline} を書き直してコミットする。`,
    );
    return false;
  }
  console.log(`✓ 一覧どおり（${known.size} 件）。`);
  return true;
}
