import { RefObject } from '../../../node_modules/react';
/**
 * スクロールする器を、**はみ出しているときだけ** Tab の停止点にする（T461）。
 *
 * スクロールできる領域はキーボードでも辿れなければならない（WCAG 2.1.1・axe の
 * `scrollable-region-focusable`）。一方、収まっている器で止めると、押すものもスクロールする先も
 * 無い箱を Tab が通る。返り値を `tabIndex` に渡す（収まっているあいだは undefined）。
 *
 * 描画のたびに測る（中身の文字が変わっても器の寸法は変わらないので、ResizeObserver だけでは拾えない）。
 * 書体が届いたときも同じ理由で測り直す ── 文字の幅だけが変わり、器も行も寸法は変わらない。
 * `watchChildren` は、中身が利用者の部品で、器の再描画なしに大きさが変わりうるときに渡す。
 */
export declare function useScrollTabStop(ref: RefObject<HTMLElement | null>, { watchChildren }?: {
    watchChildren?: boolean;
}): 0 | undefined;
