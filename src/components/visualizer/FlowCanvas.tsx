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
import { BrowserNode, ServerNode, ClientNode, ApiNode, DatabaseNode, ActionNode, DataNode } from "./NodeTypes";

const nodeTypes = {
  browserNode: BrowserNode,
  serverNode: ServerNode,
  clientNode: ClientNode,
  apiNode: ApiNode,
  databaseNode: DatabaseNode,
  actionNode: ActionNode,
  dataNode: DataNode,
  functionNode: ActionNode, // Reuse ActionNode for function nodes
};

function mapNodeType(internalType: string): string {
  switch (internalType) {
    case 'browser':
      return 'browserNode';
    case 'server':
      return 'serverNode';
    case 'client':
      return 'clientNode';
    case 'api':
      return 'apiNode';
    case 'database':
      return 'databaseNode';
    case 'function':
      return 'actionNode'; // Using actionNode for function nodes
    case 'action':
      return 'actionNode';
    case 'data':
      return 'dataNode';
    // Handle new semantic node types
    case 'serverComponent':
      return 'serverNode';
    case 'dataFetch':
      return 'apiNode';
    case 'htmlContent':
      return 'actionNode';
    case 'clientComponent':
      return 'clientNode';
    case 'clientState':
      return 'functionNode';
    case 'hydration':
      return 'actionNode';
    case 'interactiveUI':
      return 'actionNode';
    default:
      return 'actionNode'; // Default fallback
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
      // Map internal node types to React Flow component types
      type: mapNodeType(node.type),
      data: { ...node.data, isActive: activeNodeIds.includes(node.id) },
    })), [initialNodes, activeNodeIds]);

  const styledEdges = useMemo(() =>
    initialEdges.map(edge => ({
      ...edge,
      animated: activeEdgeIds.includes(edge.id),
      style: {
        stroke: activeEdgeIds.includes(edge.id) ? "hsl(221, 83%, 53%)" : "hsl(215, 16%, 75%)",
        strokeWidth: activeEdgeIds.includes(edge.id) ? 3 : 2,
        strokeDasharray: activeEdgeIds.includes(edge.id) ? "5,5" : undefined,
      },
      labelStyle: { fill: "hsl(215, 16%, 47%)", fontSize: 12 },
    })), [initialEdges, activeEdgeIds]);

  const [nodes] = useNodesState(styledNodes);
  const [edges] = useEdgesState(styledEdges);

  return (
    <ReactFlow
      nodes={styledNodes}
      edges={styledEdges}
      nodeTypes={nodeTypes}
      fitView
      fitViewOptions={{ padding: 0.2 }}
      proOptions={{ hideAttribution: true }}
      className="bg-muted/20"
    >
      <Background color="hsl(215, 16%, 85%)" gap={20} size={1} />
      <Controls className="bg-card border rounded-lg shadow-sm" />
    </ReactFlow>
  );
}
