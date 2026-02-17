export type FlowNode = {
  id: string;
  type: "browser" | "server" | "client" | "api" | "database" | "function" | "action" | "data";
  position: { x: number; y: number };
  data: {
    label: string;
    sublabel?: string;
    [key: string]: unknown;
  };
};

export type FlowEdge = {
  id: string;
  source: string;
  target: string;
  label?: string;
};

export type ExecutionStep = {
  title: string;
  description: string;
  explanation?: string; // Newbie-friendly explanation
  codeLines: number[];
  highlightMatch?: string[];
};

export type ExecutionFlow = {
  nodes: FlowNode[];
  edges: FlowEdge[];
  steps: ExecutionStep[];
  code?: string;
  stepNodeMap?: Record<number, string[]>;
  stepEdgeMap?: Record<number, string[]>;
};