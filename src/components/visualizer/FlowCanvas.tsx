import { useCallback, useMemo } from "react";
import ReactFlow, {
  Node,
  Edge,
  Background,
  Controls,
  useNodesState,
  useEdgesState,
} from "reactflow";
import "reactflow/dist/style.css";
import { BrowserNode, ServerNode, ClientNode, ApiNode, DatabaseNode, ActionNode, DataNode, FunctionNode } from "./NodeTypes";

const nodeTypes = {
  browserNode: BrowserNode,
  serverNode: ServerNode,
  clientNode: ClientNode,
  apiNode: ApiNode,
  databaseNode: DatabaseNode,
  actionNode: ActionNode,
  dataNode: DataNode,
  functionNode: FunctionNode,
};

function mapNodeType(internalType: string): string {
  switch (internalType) {
    case 'browser': return 'browserNode';
    case 'server': return 'serverNode';
    case 'client': return 'clientNode';
    case 'api': return 'apiNode';
    case 'database': return 'databaseNode';
    case 'function': return 'functionNode';
    case 'action': return 'actionNode';
    case 'data': return 'dataNode';
    default: return 'actionNode';
  }
}

interface FlowCanvasProps {
  nodes: Node[];
  edges: Edge[];
  activeNodeIds: string[];
  activeEdgeIds: string[];
}

export default function FlowCanvas({ nodes: initialNodes, edges: initialEdges, activeNodeIds, activeEdgeIds }: FlowCanvasProps) {
  const styledNodes = useMemo(() =>
    initialNodes.map(node => ({
      ...node,
      type: mapNodeType(node.type),
      data: { ...node.data, isActive: activeNodeIds.includes(node.id) },
    })), [initialNodes, activeNodeIds]);

  const styledEdges = useMemo(() =>
    initialEdges.map(edge => ({
      ...edge,
      type: 'default', // Using Bezier as default
      animated: activeEdgeIds.includes(edge.id),
      style: {
        stroke: activeEdgeIds.includes(edge.id) ? "hsl(var(--primary))" : "hsl(var(--border))",
        strokeWidth: activeEdgeIds.includes(edge.id) ? 3 : 2,
        opacity: activeEdgeIds.includes(edge.id) ? 1 : 0.4,
      },
      labelStyle: { fill: "hsl(var(--muted-foreground))", fontSize: 11, fontWeight: 500 },
    })), [initialEdges, activeEdgeIds]);

  return (
    <ReactFlow
      nodes={styledNodes}
      edges={styledEdges}
      nodeTypes={nodeTypes}
      fitView
      fitViewOptions={{ padding: 0.2 }}
      proOptions={{ hideAttribution: true }}
      className="bg-background"
    >
      <Background color="hsl(var(--primary) / 0.05)" gap={20} size={1} />
      <Controls className="bg-card border-2 shadow-xl rounded-xl" />
    </ReactFlow>
  );
}
