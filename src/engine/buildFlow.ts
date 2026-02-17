import { ExecutionFlow, FlowNode } from '../analysis/flowSchema';

export interface FlowEdge {
  id: string;
  source: string;
  target: string;
  label?: string;
  animated?: boolean;
}

export interface ExecutionStep {
  title: string;
  description: string;
  codeLines: number[];
}

/**
 * Flow Composer - Builds execution flow with proper connections
 * Ensures ALL nodes are connected in execution order
 */
export function buildFlow(detectedActions: string[], code: string): ExecutionFlow {
  const nodes: FlowNode[] = [];
  const edges: FlowEdge[] = [];
  const steps: ExecutionStep[] = [];

  // Calculate positions for nodes in a realistic execution flow
  // Create a logical sequence that represents actual runtime execution
  const startY = 200;
  const nodeSpacing = 180; // Horizontal spacing between nodes

  // Transform the linear flow into a graph-based execution flow
  // Group low-level steps into meaningful runtime concepts

  // Create nodes with semantic concepts
  const semanticNodes: string[] = ['browser'];

  // Server Layer - Collapse low-level operations into meaningful concepts
  if (detectedActions.some(action => ['import', 'state', 'lifecycle', 'conditional', 'loop', 'async', 'function'].includes(action))) {
    semanticNodes.push('serverComponent'); // Represents server component execution
  }

  // Add data fetching if present
  if (detectedActions.some(action => ['fetch', 'api', 'database'].includes(action))) {
    semanticNodes.push('dataFetch'); // Represents data fetching
  }

  // Static HTML generation
  semanticNodes.push('htmlContent');

  // Client Layer - Add client concepts
  if (detectedActions.includes('client')) {
    semanticNodes.push('clientComponent'); // Represents client component
  }

  if (detectedActions.includes('state')) {
    semanticNodes.push('clientState'); // Represents client state management
  }

  // Hydration step
  if (detectedActions.includes('client')) {
    semanticNodes.push('hydration');
  }

  // Final interactive UI
  semanticNodes.push('interactiveUI');

  // Create execution order based on semantic concepts
  const executionOrder = semanticNodes;

  // Create nodes in execution order with horizontal positioning
  // This represents the actual execution flow of code
  executionOrder.forEach((action, index) => {
    // Position nodes horizontally in execution order
    const x = index * nodeSpacing;
    const y = startY;

    // Create node with semantic type
    let nodeType: "browser" | "server" | "action" | "function" | "api" | "database" | "client" | "data";
    let nodeLabel: string;
    let nodeSublabel: string | undefined;

    switch (action) {
      case 'browser':
        nodeType = 'browser';
        nodeLabel = 'Browser';
        nodeSublabel = 'Client Environment';
        break;
      case 'serverComponent':
        nodeType = 'server';
        nodeLabel = 'Server Component';
        nodeSublabel = 'Execution';
        break;
      case 'dataFetch':
        nodeType = 'api';
        nodeLabel = 'Data Fetch';
        nodeSublabel = 'API/DB Access';
        break;
      case 'htmlContent':
        nodeType = 'action';
        nodeLabel = 'HTML';
        nodeSublabel = 'Static Content';
        break;
      case 'clientComponent':
        nodeType = 'client';
        nodeLabel = 'Client Component';
        nodeSublabel = 'use client';
        break;
      case 'clientState':
        nodeType = 'function';
        nodeLabel = 'Client State';
        nodeSublabel = 'useState';
        break;
      case 'hydration':
        nodeType = 'action';
        nodeLabel = 'Hydration';
        nodeSublabel = 'JS Activation';
        break;
      case 'interactiveUI':
        nodeType = 'action';
        nodeLabel = 'Interactive UI';
        nodeSublabel = 'Ready';
        break;
      default:
        nodeType = 'action';
        nodeLabel = action.charAt(0).toUpperCase() + action.slice(1);
        nodeSublabel = 'Operation';
    }

    const node = {
      id: `node-${action}-${x}-${y}`,
      type: nodeType,
      position: { x, y },
      data: {
        label: nodeLabel,
        sublabel: nodeSublabel
      }
    };

    nodes.push(node);

    // Add step description for each node
    steps.push(createStepDescription(action, code));
  });

  // Create edges connecting all nodes in sequence
  for (let i = 0; i < nodes.length - 1; i++) {
    const sourceNode = nodes[i];
    const targetNode = nodes[i + 1];

    edges.push({
      id: `edge-${i}`,
      source: sourceNode.id,
      target: targetNode.id,
      label: getEdgeLabel(sourceNode.data.label, targetNode.data.label)
    });
  }

  // Create stepNodeMap to map each step to its corresponding node
  const stepNodeMap: Record<number, string[]> = {};
  steps.forEach((_, index) => {
    if (nodes[index]) {
      stepNodeMap[index] = [nodes[index].id];
    }
  });

  // Create stepEdgeMap to map each step to its corresponding edge
  const stepEdgeMap: Record<number, string[]> = {};
  for (let i = 0; i < edges.length; i++) {
    stepEdgeMap[i] = [edges[i].id];
  }

  return {
    nodes,
    edges,
    steps,
    stepNodeMap,
    stepEdgeMap,
    code
  };
}

function createStepDescription(action: string, code: string): ExecutionStep {
  let title: string;
  let description: string;

  switch (action) {
    case 'browser':
      title = 'Browser Request';
      description = 'The browser sends a request to load the page. The server starts processing.';
      break;
    case 'serverComponent':
      title = 'Server Component Execution';
      description = 'The server component starts executing. It resolves imports and performs server-side operations.';
      break;
    case 'dataFetch':
      title = 'Data Fetching';
      description = 'The server component fetches data from external sources like databases or APIs.';
      break;
    case 'htmlContent':
      title = 'HTML Generation';
      description = 'The server renders the component to static HTML for initial display.';
      break;
    case 'clientComponent':
      title = 'Client Component';
      description = 'Client-side code is bundled and sent to the browser for interactivity.';
      break;
    case 'clientState':
      title = 'Client State Initialization';
      description = 'Client-side state is initialized using hooks like useState.';
      break;
    case 'hydration':
      title = 'Hydration';
      description = 'Client-side JavaScript attaches event listeners and makes the static HTML interactive.';
      break;
    case 'interactiveUI':
      title = 'Interactive UI Ready';
      description = 'The UI is now fully interactive and responsive to user actions.';
      break;
    default:
      title = `${action.charAt(0).toUpperCase() + action.slice(1)} Operation`;
      description = `The ${action} operation is executed as part of the component lifecycle.`;
  }

  // Find relevant line numbers in the code
  const lines = code.split('\n');
  const codeLines: number[] = [];

  // Simple approach: find lines that contain the action keyword
  lines.forEach((line, index) => {
    if (line.toLowerCase().includes(action)) {
      codeLines.push(index + 1); // Line numbers are 1-indexed
    }
  });

  // If no specific lines found, default to first line
  if (codeLines.length === 0) {
    codeLines.push(1);
  }

  return {
    title,
    description,
    codeLines
  };
}

function getEdgeLabel(sourceLabel: string, targetLabel: string): string | undefined {
  // Create meaningful edge labels based on the connection
  if (sourceLabel === 'Browser' && targetLabel === 'Server Component') {
    return 'request';
  } else if (sourceLabel === 'Server Component' && targetLabel === 'Data Fetch') {
    return 'fetch';
  } else if (sourceLabel === 'Data Fetch' && targetLabel === 'HTML') {
    return 'render';
  } else if (sourceLabel === 'HTML' && targetLabel === 'Client Component') {
    return 'includes';
  } else if (sourceLabel === 'Client Component' && targetLabel === 'Hydration') {
    return 'hydrate';
  } else if (sourceLabel === 'Hydration' && targetLabel === 'Interactive UI') {
    return 'activate';
  }

  return undefined;
}