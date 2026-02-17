import { ExecutionFlow, FlowNode, FlowEdge } from '../analysis/flowSchema';

/* -------------------- Types -------------------- */

interface OllamaAnalysisResult {
    meta: {
        model: string;
        analysis_type: string;
    };
    nodes: {
        id: string;
        type: string;
        label: string;
        sublabel?: string;
    }[];
    edges: {
        source: string;
        target: string;
        label?: string;
    }[];
    steps: {
        step: number;
        action: string;
        location: string;
        explanation: string;
        nodeId?: string; // Link step to graph node
    }[];
}

type CodeKind =
    | 'server-component'
    | 'client-component'
    | 'api-route'
    | 'utility';

/* -------------------- Code Detection -------------------- */

function detectCodeKind(code: string): CodeKind {
    if (code.includes('export async function GET')) return 'api-route';
    if (code.includes("'use client'")) return 'client-component';
    if (code.includes('export default async function') && code.includes('<'))
        return 'server-component';
    return 'utility';
}

/* -------------------- Main API -------------------- */

export async function analyzeCodeWithOllama(
    code: string
): Promise<ExecutionFlow> {
    try {
        const codeKind = detectCodeKind(code);
        const prompt = buildPrompt(code, codeKind);

        const response = await fetch('http://localhost:11434/api/generate', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
                model: 'qwen2.5:7b',
                stream: false,
                prompt,
                options: {
                    num_gpu: -1, // FORCE NVIDIA GPU UTILIZATION
                    temperature: 0,
                    num_thread: 8
                }
            }),
        });

        if (!response.ok) {
            throw new Error(`Ollama HTTP error: ${response.status}`);
        }

        const result = await response.json();
        const rawText: string = result.response;

        console.log('[Ollama RAW OUTPUT]', rawText);

        const extracted = extractFirstJson(rawText);

        if (!isExecutionFlow(extracted)) {
            throw new Error('[Ollama] Invalid graph output received');
        }

        return convertOllamaToExecutionFlow(extracted, code);
    } catch (error) {
        console.error('[Ollama ERROR]', error);
        throw error;
    }
}

/* -------------------- Prompt Builder -------------------- */

function buildPrompt(code: string, kind: CodeKind): string {
    return `
You are an expert software teacher and architect. 
Analyze the provided code and generate a structural composition diagram (graph) AND a step-by-step educational flow.

### OBJECTIVE
1. Create a non-linear graph (nodes and edges) showing how the code is structured.
2. Provide a step-by-step "Execution Flow" with simple, newbie-friendly explanations.

### CONSTRAINTS
- Return ONLY valid JSON.
- Identify the "Entry Point" and branch out.
- For each step, provide a clear "explanation" for beginners.
- Link steps to graph nodes using "nodeId".

### SCHEMA
{
  "meta": { "model": "qwen2.5", "analysis_type": "structural_graph" },
  "nodes": [
    { "id": "n1", "type": "server", "label": "page.tsx", "sublabel": "Entry Point" }
  ],
  "edges": [
    { "source": "n1", "target": "n2", "label": "renders" }
  ],
  "steps": [
    { 
      "step": 1, 
      "action": "Logic step", 
      "location": "Code reference", 
      "explanation": "Simple explanation",
      "nodeId": "n1" 
    }
  ]
}

### CODE TO ANALYZE:
Kind: ${kind}
\`\`\`
${code}
\`\`\`
`;
}

/* -------------------- JSON Extraction -------------------- */

function extractFirstJson(text: string): any {
    let cleaned = text.replace(/```json|```/g, '').trim();
    try { return JSON.parse(cleaned); } catch (e) { }

    let depth = 0; let start = -1;
    for (let i = 0; i < cleaned.length; i++) {
        const c = cleaned[i];
        if ((c === '{' || c === '[') && depth === 0) { start = i; depth = 1; continue; }
        if (depth > 0) {
            if (c === '{' || c === '[') depth++;
            if (c === '}' || c === ']') depth--;
            if (depth === 0) {
                const candidate = cleaned.slice(start, i + 1);
                try { return JSON.parse(candidate); } catch (inner) {
                    const fixed = candidate.replace(/: "(.*)"/g, (m, p) => ': ' + JSON.stringify(p));
                    try { return JSON.parse(fixed); } catch (e) { throw new Error('JSON failed'); }
                }
            }
        }
    }
    throw new Error('No JSON found');
}

/* -------------------- Validation -------------------- */

function isExecutionFlow(obj: any): obj is OllamaAnalysisResult {
    return obj && Array.isArray(obj.nodes) && Array.isArray(obj.edges) && Array.isArray(obj.steps);
}

/* -------------------- Conversion & Layout -------------------- */

function convertOllamaToExecutionFlow(
    ollamaResult: OllamaAnalysisResult,
    code: string
): ExecutionFlow {
    const lines = code.split('\n');

    // Simple Tiered Layout
    const levels: Record<string, number> = {};
    const adj: Record<string, string[]> = {};
    ollamaResult.edges.forEach(e => {
        if (!adj[e.source]) adj[e.source] = [];
        adj[e.source].push(e.target);
    });

    const findLevels = (nodeId: string, depth: number) => {
        levels[nodeId] = Math.max(levels[nodeId] || 0, depth);
        const children = adj[nodeId] || [];
        children.forEach(child => findLevels(child, depth + 1));
    };

    const targets = new Set(ollamaResult.edges.map(e => e.target));
    const roots = ollamaResult.nodes.filter(n => !targets.has(n.id));
    roots.forEach(r => findLevels(r.id, 0));
    ollamaResult.nodes.forEach(n => { if (levels[n.id] === undefined) levels[n.id] = 0; });

    const X_GAP = 280;
    const Y_GAP = 100;
    const levelCounts: Record<number, number> = {};

    const nodes: FlowNode[] = ollamaResult.nodes.map(n => {
        const lv = levels[n.id] || 0;
        const index = levelCounts[lv] || 0;
        levelCounts[lv] = index + 1;

        return {
            id: n.id,
            type: n.type as any,
            position: { x: lv * X_GAP, y: index * Y_GAP },
            data: { label: n.label, sublabel: n.sublabel }
        };
    });

    const edges: FlowEdge[] = ollamaResult.edges.map((e, i) => ({
        id: `edge-${i}`,
        source: e.source,
        target: e.target,
        label: e.label
    }));

    const stepNodeMap: Record<number, string[]> = {};
    ollamaResult.steps.forEach((s, i) => {
        if (s.nodeId) stepNodeMap[i] = [s.nodeId];
    });

    return {
        nodes,
        edges,
        steps: ollamaResult.steps.map(s => {
            const firstSnippetLine = (s.location || "").split('\\n')[0].trim();
            const lineIndex = lines.findIndex(line => line.includes(firstSnippetLine));
            return {
                title: s.action,
                description: s.location,
                explanation: s.explanation,
                codeLines: lineIndex !== -1 ? [lineIndex + 1] : []
            };
        }),
        stepNodeMap,
        stepEdgeMap: {},
        code: code,
    };
}
