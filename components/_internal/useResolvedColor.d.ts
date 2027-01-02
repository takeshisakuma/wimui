import { RefObject } from '../../../node_modules/react';
/** canvas は CSS 変数を読めず、渡すと黒で塗る。描く前に実際の色へ直し、テーマが替わったら直し直す。決まるまでは null。 */
export declare const useResolvedColor: (rootRef: RefObject<HTMLElement | null>, color: string, enabled?: boolean) => string | null;
