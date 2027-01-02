import { default as React } from '../../../node_modules/react';
type AnyRef<T> = React.Ref<T> | React.MutableRefObject<T> | undefined | null;
type Cleanup = (() => void) | undefined;
/**
 * 1 つの ref へ要素を渡し、ref の関数が後始末を返したらそれを返す（React 19）。
 * 後始末を返した ref には、外れるときに null を渡さず、後始末を呼ぶ（React と同じ）。
 */
export declare function assignRef<T>(ref: AnyRef<T>, value: T | null, cleanup?: Cleanup): Cleanup;
/**
 * 複数のrefを1つに統合します。
 * 内部でrefを使用しつつ、外部からのrefも受け入れる必要がある場合に便利です。
 */
export declare function mergeRefs<T = any>(...refs: AnyRef<T>[]): React.RefCallback<T>;
export {};
