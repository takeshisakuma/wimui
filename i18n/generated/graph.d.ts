import { WimNamespace } from '../instance';
export type GraphKey = "graph.controls" | "graph.edge" | "graph.edge_help" | "graph.edge_help_select_only" | "graph.edge_name" | "graph.edge_name_labeled" | "graph.fit_view" | "graph.handle" | "graph.minimap" | "graph.moved_down" | "graph.moved_left" | "graph.moved_right" | "graph.moved_up" | "graph.node" | "graph.node_help" | "graph.node_help_no_delete" | "graph.node_help_no_move" | "graph.node_help_select_only" | "graph.toggle_interactivity" | "graph.zoom_in" | "graph.zoom_out";
export declare const graphNs: WimNamespace<"graph", GraphKey>;
