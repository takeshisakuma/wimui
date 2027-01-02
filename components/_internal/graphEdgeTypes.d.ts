import { EdgeTypes } from '@xyflow/react';
/** React Flow が持つ 5 種類の線だけを替える。利用者の `edgeTypes` が優先で、そちらには触らない。 */
export declare function useGraphEdgeTypes(edgeTypes?: EdgeTypes): EdgeTypes;
