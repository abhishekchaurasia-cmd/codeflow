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
  const nodes: FlowNode[] = [];
  const edges: FlowEdge[] = [];
  const steps: ExecutionStep[] = [];

  const nodeMap: Record<string, string> = {};
  let nodeIdCounter = 0;

  const apiMatches = [...code.matchAll(/['"`]\/api\/[^'"`]*['"`]/g)];
  const hasUseClient = code.includes('use client');
  const importMatches = [...code.matchAll(/import\s+.*?\s+from\s+['"`].*?['"`]/g)];
  const exportMatches = [...code.matchAll(/export\s+(default\s+)?\w+/g)];
  const fetchMatches = [...code.matchAll(/fetch\s*\(/g)];
  const dbMatches = [...code.matchAll(/\w+\.(find|query|get|select|insert|update|delete)\s*\(/g)];

  // 1. Client Directive
  if (hasUseClient) {
    const id = `node-${nodeIdCounter++}`;
    nodes.push({
      id,
      type: 'client',
      position: { x: 300, y: nodes.length * 120 },
      data: { label: 'Client Component', sublabel: 'use client' }
    });
    steps.push({
      title: 'Client Directive',
      description: 'Marked as a client-side component',
      codeLines: getLineNumbers(code, ['use client'])
    });
  }

  // 2. Imports
  if (importMatches.length > 0) {
    const id = `node-${nodeIdCounter++}`;
    nodes.push({
      id,
      type: 'action',
      position: { x: 300, y: nodes.length * 120 },
      data: { label: 'Imports', sublabel: `${importMatches.length} modules` }
    });
    steps.push({
      title: 'Dependencies',
      description: 'Loading required modules and components',
      codeLines: getLineNumbers(code, ['import'])
    });
  }

  // 3. Logic/Data
  if (fetchMatches.length > 0 || dbMatches.length > 0) {
    const id = `node-${nodeIdCounter++}`;
    nodes.push({
      id,
      type: fetchMatches.length > 0 ? 'api' : 'database',
      position: { x: 300, y: nodes.length * 120 },
      data: { label: 'Data Action', sublabel: 'Fetching or Querying' }
    });
    steps.push({
      title: 'Data Operation',
      description: 'Performing remote data operation',
      codeLines: getLineNumbers(code, ['fetch(', '.query(', '.find('])
    });
  }

  // 4. Component Exports
  if (exportMatches.length > 0) {
    const id = `node-${nodeIdCounter++}`;
    nodes.push({
      id,
      type: 'server',
      position: { x: 300, y: nodes.length * 120 },
      data: { label: 'Component Export', sublabel: 'Ready for use' }
    });
    steps.push({
      title: 'Export',
      description: 'Exporting component for the application',
      codeLines: getLineNumbers(code, ['export'])
    });
  }

  // Fallback if nothing found
  if (nodes.length === 0) {
    nodes.push({
      id: 'node-default',
      type: 'action',
      position: { x: 300, y: 0 },
      data: { label: 'Code Detected', sublabel: 'Generic Logic' }
    });
    steps.push({
      title: 'Code Analysis',
      description: 'Analyzing code structure',
      codeLines: [1]
    });
  }

  // Connect all nodes linearly
  for (let i = 0; i < nodes.length - 1; i++) {
    edges.push({
      id: `edge-${i}`,
      source: nodes[i].id,
      target: nodes[i + 1].id
    });
  }

  const stepNodeMap: Record<number, string[]> = {};
  steps.forEach((_, i) => {
    if (nodes[i]) stepNodeMap[i] = [nodes[i].id];
  });

  return {
    nodes,
    edges,
    steps,
    stepNodeMap,
    stepEdgeMap: {},
    code: code
  };
}