/**
 * 日本語などの変換中に押されたキーか。変換を確定する Enter や、取り消す Escape は IME のもので、
 * 部品の操作（送信・決定・閉じる）として扱ってはいけない。文字を打てる欄のキー処理は、最初にこれを見る。
 *
 * IME が処理しているキーの keydown は、どのブラウザでも `keyCode` が 229 になる（UI Events の仕様）。
 * `isComposing` は使わない。Safari は変換の終わり（compositionend）を keydown より先に送るので、
 * 確定の Enter ではもう false になっている。
 */
export const isComposingKey = (event: { keyCode: number }): boolean => event.keyCode === 229;
