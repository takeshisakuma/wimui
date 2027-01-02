/**
 * キーで値を変えたとき、変え終わりを 1 回だけ知らせる（スライダーの `onAfterChange`）。押しっぱなしの
 * あいだは黙っていて、キーを離したとき、または離す前にフォーカスが外れたときに送る。
 */
export declare const useKeyCommit: <T>(onCommit: ((value: T) => void) | undefined) => {
    noteKeyChange: (value: T) => void;
    commitProps: {
        onKeyUp: () => void;
        onBlur: () => void;
    };
};
