import { ExecutionFlow, FlowNode, FlowEdge, ExecutionStep } from './flowSchema';

// Helper function to extract line numbers for code highlighting
function getLineNumbers(code: string, matchStrings: string[]): number[] {
  const lines = code.split('\n');
  const lineNumbers: number[] = [];

  matchStrings.forEach(match => {
    lines.forEach((line, index) => {
      if (line.includes(match) && !lineNumbers.includes(index + 1)) {
        lineNumbers.push(index + 1);
      }
    });
  });

  return lineNumbers;
}

export function analyzeRuleBased(code: string): ExecutionFlow {
  const lines = code.split('\n');
  const nodes: FlowNode[] = [];
  const edges: FlowEdge[] = [];
  const steps: ExecutionStep[] = [];
  
  // Create maps to track nodes by their purpose
  const nodeMap: Record<string, string> = {};
  
  let nodeIdCounter = 0;
  let edgeIdCounter = 0;
  
  // Declare variables at the beginning
  const apiMatches = [...code.matchAll(/['"`]\/api\/[^'"`]*['"`]/g)];

  // Check for "use client" directive
  const hasUseClient = code.includes('use client');
  if (hasUseClient) {
    const nodeId = `node-${nodeIdCounter++}`;
    nodes.push({
      id: nodeId,
      type: 'client' as const,
      position: { x: 50, y: 200 },
      data: {
        label: 'Client Component',
        sublabel: 'use client'
      }
    });
    nodeMap['client'] = nodeId;
  }

  // Check for fetch calls
  const fetchMatches = [...code.matchAll(/fetch\s*\(/g)];
  if (fetchMatches.length > 0) {
    const fetchNodeId = `node-${nodeIdCounter++}`;
    const fetchNode = {
      id: fetchNodeId,
      type: 'function' as const,
      position: { x: hasUseClient ? 250 : 50, y: 200 },
      data: {
        label: 'fetch()',
        sublabel: 'HTTP Request'
      }
    };
    nodes.push(fetchNode);
    nodeMap['fetch'] = fetchNodeId;

    if (apiMatches.length > 0) {
      const apiNodeId = `node-${nodeIdCounter++}`;
      const apiNode = {
        id: apiNodeId,
        type: 'api' as const,
        position: { x: hasUseClient ? 450 : 250, y: 200 },
        data: {
          label: 'API Route',
          sublabel: apiMatches[0][0].replace(/['"`]/g, '')
        }
      };
      nodes.push(apiNode);
      nodeMap['api'] = apiNodeId;

      // Create edge from fetch to API
      edges.push({
        id: `edge-${edgeIdCounter++}`,
        source: fetchNode.id,
        target: apiNode.id,
        label: 'request'
      });
    }
  }

  // Check for import statements
  const importMatches = [...code.matchAll(/import\s+.*?\s+from\s+['"`].*?['"`]/g)];
  if (importMatches.length > 0) {
    const importNodeId = `node-${nodeIdCounter++}`;
    const importNode = {
      id: importNodeId,
      type: 'action' as const,
      position: { x: 50, y: 100 },
      data: {
        label: 'Import',
        sublabel: 'Module dependency'
      }
    };
    nodes.push(importNode);
    nodeMap['import'] = importNodeId;
  }

  // Check for export statements
  const exportMatches = [...code.matchAll(/export\s+(default\s+)?\w+/g)];
  if (exportMatches.length > 0) {
    const exportNodeId = `node-${nodeIdCounter++}`;
    const exportNode = {
      id: exportNodeId,
      type: 'action' as const,
      position: { x: 50, y: 300 },
      data: {
        label: 'Export',
        sublabel: 'Module export'
      }
    };
    nodes.push(exportNode);
    nodeMap['export'] = exportNodeId;
  }

  // Check for database-like operations (simulated)
  const dbMatches = [...code.matchAll(/\w+\.(find|query|get|select|insert|update|delete)\s*\(/g)];
  if (dbMatches.length > 0) {
    const dbNodeId = `node-${nodeIdCounter++}`;
    const dbNode = {
      id: dbNodeId,
      type: 'database' as const,
      position: { x: hasUseClient ? 650 : 450, y: 200 },
      data: {
        label: 'Database',
        sublabel: 'Query'
      }
    };
    nodes.push(dbNode);
    nodeMap['database'] = dbNodeId;
  }

  // Generate steps based on detected patterns
  if (hasUseClient) {
    steps.push({
      title: 'Client Component Detected',
      description: 'This is a client component marked with "use client" directive',
      highlightMatch: ['use client'],
      codeLines: getLineNumbers(code, ['use client'])
    });
  }

  if (importMatches.length > 0) {
    steps.push({
      title: 'Import Statement',
      description: 'Module dependencies are being imported',
      highlightMatch: ['import'],
      codeLines: getLineNumbers(code, ['import'])
    });
  }

  if (fetchMatches.length > 0) {
    steps.push({
      title: 'Fetch Request',
      description: 'Making an HTTP request to fetch data',
      highlightMatch: ['fetch('],
      codeLines: getLineNumbers(code, ['fetch('])
    });
  }

  if (apiMatches.length > 0) {
    steps.push({
      title: 'API Route',
      description: 'Request sent to API endpoint',
      highlightMatch: ['/api/'],
      codeLines: getLineNumbers(code, ['/api/'])
    });
  }

  if (dbMatches.length > 0) {
    steps.push({
      title: 'Database Operation',
      description: 'Database query or operation executed',
      highlightMatch: ['.find(', '.query(', '.get(', '.select(', '.insert(', '.update(', '.delete('],
      codeLines: getLineNumbers(code, ['.find(', '.query(', '.get(', '.select(', '.insert(', '.update(', '.delete('])
    });
  }

  if (exportMatches.length > 0) {
    steps.push({
      title: 'Export Statement',
      description: 'Component or function is being exported',
      highlightMatch: ['export'],
      codeLines: getLineNumbers(code, ['export'])
    });
  }

  // If no patterns were detected, create a simple default flow
  if (steps.length === 0) {
    const defaultNodeId = `node-${nodeIdCounter++}`;
    nodes.push({
      id: defaultNodeId,
      type: 'action' as const,
      position: { x: 200, y: 200 },
      data: {
        label: 'Code',
        sublabel: 'Generic code'
      }
    });
    nodeMap['default'] = defaultNodeId;

    steps.push({
      title: 'Code Detected',
      description: 'Generic code pattern detected',
      highlightMatch: [],
      codeLines: [1]
    });
  }

  // Create stepNodeMap based on the detected patterns
  const generatedStepNodeMap: Record<number, string[]> = {};
  
  steps.forEach((step, index) => {
    // Create a more intelligent mapping based on step content
    if (step.title.includes('Client')) {
      if (nodeMap['client']) {
        generatedStepNodeMap[index] = [nodeMap['client']];
      }
    } else if (step.title.includes('Import')) {
      if (nodeMap['import']) {
        generatedStepNodeMap[index] = [nodeMap['import']];
      }
    } else if (step.title.includes('Fetch')) {
      if (nodeMap['fetch']) {
        generatedStepNodeMap[index] = [nodeMap['fetch']];
      }
    } else if (step.title.includes('API')) {
      if (nodeMap['api']) {
        generatedStepNodeMap[index] = [nodeMap['api']];
      }
    } else if (step.title.includes('Database')) {
      if (nodeMap['database']) {
        generatedStepNodeMap[index] = [nodeMap['database']];
      }
    } else if (step.title.includes('Export')) {
      if (nodeMap['export']) {
        generatedStepNodeMap[index] = [nodeMap['export']];
      }
    } else {
      // For default/fallback steps
      if (nodeMap['default']) {
        generatedStepNodeMap[index] = [nodeMap['default']];
      } else if (nodes.length > index) {
        generatedStepNodeMap[index] = [nodes[index].id];
      }
    }
  });
  
  return {
    nodes,
    edges,
    steps,
    stepNodeMap: generatedStepNodeMap,
    stepEdgeMap: {} // Initialize with empty edge map
  };
}