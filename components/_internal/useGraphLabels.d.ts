import { ReactFlowProps } from '@xyflow/react';
/** 省略できない形にする。React Flow が文言を足したら tsc が落ち、英語のまま残らない。 */
type GraphLabels = Required<NonNullable<ReactFlowProps["ariaLabelConfig"]>>;
/** キーボードで実際にできること。できない操作は案内しない（T492）。 */
type GraphKeyboard = {
    canSelect: boolean;
    canMove: boolean;
    canDelete: boolean;
};
/**
 * React Flow が自分で描く文言（拡大・縮小などのボタン、キー操作の説明、移動の読み上げ）を、表示言語に合わせる。
 * 渡さないと英語のまま残る（T489）。
 */
export declare function useGraphLabels({ canSelect, canMove, canDelete }: GraphKeyboard): GraphLabels;
export {};
