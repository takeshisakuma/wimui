/**
 * 訳の代わりに、キーの名前が入っている値を見つける（T458）。
 *
 * 2026-12-19、pt の説明に「Bp Access Desc」（`dropdown_bp_access_desc`）のような仮の文字が
 * 約 300 件残っていた。キーは揃っているので `i18n:check` は緑、en とは違うので
 * 「en と完全一致」の警告にも掛からず、画面にそのまま出ていた。
 *
 * 見る形は 3 つ:
 *   - `key`   キーそのもの（`doc.foo_bar` に「foo_bar」）
 *   - `words` キーの末尾を単語に分けただけ（`dropdown_bp_access` に「Bp Access」）
 *   - `tail`  部品名だけ訳して、残りがキーのまま（`container_feature_1` に「Contêiner Feature 1」）
 *
 * en と同じ文字は鳴らさない（「Checkbox」「Slider」のように、訳さないのが正しい語がある。
 * 訳し漏れは「en と完全一致」の検査が見る）。
 */
const PLAIN = /^[A-Za-z0-9]+$/;
const squash = (s) => String(s).toLowerCase().replace(/[^a-z0-9]/g, "");

/** @returns {"key" | "words" | "tail" | null} */
export function findKeyEcho(key, value, en) {
  if (typeof value !== "string" || !value.trim()) return null;
  const text = value.trim();
  const leaf = key.split(".").pop();
  const parts = leaf.split("_").map((p) => p.toLowerCase());

  if (leaf.includes("_") && (text === leaf || text === key)) return "key";
  if (typeof en !== "string" || squash(text) === squash(en)) return null;

  const words = text.split(/\s+/);
  const endsLikeKey = (n) =>
    n > 0 &&
    n <= parts.length &&
    words.slice(-n).every((w) => PLAIN.test(w)) &&
    words.slice(-n).join("").toLowerCase() === parts.slice(-n).join("");

  // 1 つの単語がキーの 1 区切り（`Multiselect`）でも、複数の区切りが 1 語に繋がっていても拾う
  if (words.every((w) => PLAIN.test(w))) {
    const joined = words.join("").toLowerCase();
    if (parts.some((_, i) => parts.slice(i).join("") === joined)) return "words";
  }

  // 1 語だけの一致（「Suporte a Avatar」）は正しい訳でも起きるので、2 語以上だけを見る
  for (let n = Math.min(parts.length, words.length - 1); n >= 2; n--) {
    if (endsLikeKey(n) && !squash(en).endsWith(words.slice(-n).join("").toLowerCase())) return "tail";
  }
  return null;
}
