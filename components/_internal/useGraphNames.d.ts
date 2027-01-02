import { RefObject } from '../../../node_modules/react';
import { Edge, Node } from '@xyflow/react';
/**
 * ノードと線に、読み上げ用の名前と、訳した種類の名前を付ける（T496）。
 * React Flow は、ノードに名前を付けず、線は「Edge from 1 to 2」と id で呼び、種類は英語の node / edge のまま。
 * `nodes` / `edges` に `ariaLabel` を足して渡せば済みそうに見えるが、利用者が `toObject()` で保存した
 * グラフに混ざり、古い名前が残る。DOM のほうに付ける。利用者が自分で渡した名前には触らない。
 */
export declare function useGraphNames(root: RefObject<HTMLElement | null>, nodes: Node[], edges: Edge[]): void;
