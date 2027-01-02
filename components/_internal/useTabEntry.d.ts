import { RefObject } from '../../../node_modules/react';
/**
 * 選択中のタブが無い（または無効の）ときに、最初の有効なタブへ Tab で届くようにする（T498）。
 * 項目は選択中のものだけが `tabIndex={0}` なので、選択が無いと Tab で入る所が無くなる。
 * 以前は枠（tablist）にもフォーカスが当たっていて、選択があるときも名前の無い停止点が 1 つ余計にあった。
 */
export declare function useTabEntry(listRef: RefObject<HTMLElement | null>): void;
