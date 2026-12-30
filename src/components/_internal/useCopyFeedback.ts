import { useCallback, useEffect, useState } from "react";
import { isDev } from "@/utilities/dev-utils";
import { useAnnounce } from "./useAnnounce";

// 「コピーしました」を見せておく時間
const FEEDBACK_MS = 2000;

/**
 * コピーのボタンが、結果を伝えるための共通の形（T483）。5 つの部品が別々に書いていて、
 * 1 つは何も出さず、3 つは続けて押すと表示が早く戻っていた。
 *
 * - `copied` は、最後にコピーできてから 2 秒のあいだ true。もう一度押したら、そこから数え直す
 * - 書き込めなかったとき（権限が無い・https でない）は、`copied` にしない。告げもしない
 * - ボタンの名前は替えない。フォーカスは押したボタンに残るので、2 秒後に名前を戻すと、何もしていないのに
 *   「クリップボードにコピー ボタン」と読まれる（ナレーター + Chrome の実機・2026-12-30）。声で伝えるのは `region` だけ
 * - `region` は、ボタンを描いているあいだ、いつも置いておく（`useAnnounce` の決まり）
 */
export function useCopyFeedback(message: string) {
  const { announce, clear, region } = useAnnounce();
  // コピーできた回数。0 は「表示していない」。回数で持つのは、続けて押したときに effect を動かし直すため
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (count === 0) return;
    const timer = setTimeout(() => {
      setCount(0);
      clear();
    }, FEEDBACK_MS);
    return () => clearTimeout(timer);
  }, [count, clear]);

  const copy = useCallback(
    async (text: string) => {
      try {
        await navigator.clipboard.writeText(text);
      } catch (err) {
        if (isDev) console.error("Failed to copy: ", err);
        return;
      }
      setCount((n) => n + 1);
      announce(message);
    },
    [announce, message],
  );

  return { copied: count > 0, copy, region };
}
