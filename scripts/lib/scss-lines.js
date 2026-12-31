/**
 * SCSS を行ごとに読むガードのための下ごしらえ。
 *
 * 行ごとに `prop: value;` を探す作りは、値が複数行の宣言を黙って見落とす（`transition:` の改行書き・
 * `box-shadow:` の並び）。ここで 1 行目へ畳んでから渡す。行の数は変えない（報告の行番号が動かない）。
 */

/**
 * 複数行の宣言を 1 行目へ畳む。続きの行は空にする。
 * @param {string[]} lines コメントを空白に置き換えた行
 * @returns {{ lines: string[], ends: number[] }} `ends[i]` は、i 行目の宣言が元のファイルで終わる行
 */
export function foldDeclarations(lines) {
  const out = [...lines];
  const ends = lines.map((_, i) => i);
  for (let i = 0; i < lines.length; i += 1) {
    if (!/^\s*[a-zA-Z-][\w-]*\s*:/.test(lines[i]) || closes(lines[i])) continue;
    let text = lines[i];
    let j = i;
    while (j + 1 < lines.length && !closes(text)) {
      j += 1;
      text += ` ${lines[j].trim()}`;
    }
    // `a:hover,⏎b {` はセレクタ。`;` より先に波括弧が来たら宣言ではない
    if (!/^[^{}]*;/.test(withoutInterpolation(text))) continue;
    out[i] = text;
    for (let k = i + 1; k <= j; k += 1) out[k] = '';
    ends[i] = j;
    i = j;
  }
  return { lines: out, ends };
}

const withoutInterpolation = (s) => s.replace(/#\{[^}]*\}/g, '');
const closes = (s) => /[;{}]/.test(withoutInterpolation(s));
