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
export declare function useCopyFeedback(message: string): {
    copied: boolean;
    copy: (text: string) => Promise<void>;
    region: import('../../../node_modules/react').JSX.Element;
};
