import { ExecutionFlow } from '../analysis/flowSchema';

/* -------------------- Types -------------------- */

interface Phi3AnalysisResult {
  meta: {
    model: string;
    analysis_type: string;
    scope: string;
  };
  steps: {
    step: number;
    action: string;
    location: string;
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

export async function analyzeCodeWithPhi3(
  code: string
): Promise<ExecutionFlow> {
  try {
    const codeKind = detectCodeKind(code);
    const prompt = buildPrompt(code, codeKind);

    const response = await fetch('http://localhost:11434/api/generate', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        model: 'phi3',
        stream: false,
        prompt,
      }),
    });

    if (!response.ok) {
      throw new Error(`Phi-3 HTTP error: ${response.status}`);
    }

    const result = await response.json();
    const rawText: string = result.response;

    console.log('[Phi-3 RAW OUTPUT]', rawText);

    const extracted = extractFirstJson(rawText);

    if (!isExecutionFlow(extracted)) {
      console.warn('[Phi-3] Non-execution output received, falling back');
      const { analyzeCode } = await import('../analysis/analyzeCode');
      return analyzeCode(code);
    }

    validatePhi3Result(extracted, code);

    return convertPhi3ToExecutionFlow(extracted);
  } catch (error) {
    console.error('[Phi-3 ERROR]', error);
    const { analyzeCode } = await import('../analysis/analyzeCode');
    return analyzeCode(code);
  }
}

/* -------------------- Prompt Builder -------------------- */

function buildPrompt(code: string, kind: CodeKind): string {
  return `
You are a STRICT execution flow extractor.

CRITICAL:
- Output MUST match the schema exactly.
- If unsure, return steps as an empty array.
- Do NOT return hook analysis, state summaries, or explanations.
- JSON ONLY. No markdown.

SCHEMA:
{
  "meta": {
    "model": "phi-3",
    "analysis_type": "execution_flow",
    "scope": "server-only"
  },
  "steps": [
    { "step": 1, "action": "execution step", "location": "code reference" }
  ]
}

RULES:
- Each await = one step
- fetch() creates a boundary (do not inline API logic)
- db.query is NOT fetch
- No browser or framework lifecycle

CODE:
${code}
`;
}

/* -------------------- JSON Extraction -------------------- */

function extractFirstJson(text: string): any {
  const cleaned = text.replace(/```json|```/g, '').trim();

  try {
    return JSON.parse(cleaned);
  } catch {}

  let depth = 0;
  let start = -1;

  for (let i = 0; i < cleaned.length; i++) {
    const c = cleaned[i];

    if ((c === '{' || c === '[') && depth === 0) {
      start = i;
      depth = 1;
      continue;
    }

    if (depth > 0) {
      if (c === '{' || c === '[') depth++;
      if (c === '}' || c === ']') depth--;

      if (depth === 0) {
        return JSON.parse(cleaned.slice(start, i + 1));
      }
    }
  }

  throw new Error('No valid JSON found in Phi-3 output');
}

/* -------------------- Validation -------------------- */

function isExecutionFlow(obj: any): obj is Phi3AnalysisResult {
  return (
    obj &&
    typeof obj === 'object' &&
    Array.isArray(obj.steps)
  );
}

function validatePhi3Result(
  result: Phi3AnalysisResult,
  code: string
): void {
  result.steps.forEach(step => {
    const action = step.action?.toLowerCase?.() ?? '';

    if (action.includes('fetch') && !code.includes('fetch(')) {
      throw new Error(`Invalid fetch inference: ${step.action}`);
    }

    if (action.includes('json') && !code.includes('response.json')) {
      throw new Error(`Invalid JSON inference: ${step.action}`);
    }
  });
}

/* -------------------- Conversion -------------------- */

function convertPhi3ToExecutionFlow(
  phi3Result: Phi3AnalysisResult
): ExecutionFlow {
  const GAP = 120;

  const nodes = phi3Result.steps.map((step, i) => ({
    id: `node-${i}`,
    type: inferNodeType(step.location),
    position: { x: 300, y: i * GAP },
    data: {
      label: getNodeLabel(step),
      sublabel: step.location,
    },
  }));

  const edges = nodes.slice(0, -1).map((n, i) => ({
    id: `edge-${i}`,
    source: n.id,
    target: nodes[i + 1].id,
  }));

  const stepNodeMap: Record<number, string[]> = {};
  phi3Result.steps.forEach((s, i) => {
    stepNodeMap[s.step - 1] = [nodes[i].id];
  });

  return {
    nodes,
    edges,
    steps: phi3Result.steps.map(s => ({
      title: s.action,
      description: s.location,
      codeLines: [],
    })),
    stepNodeMap,
    stepEdgeMap: {},
    code: '',
  };
}

/* -------------------- Helpers -------------------- */

function inferNodeType(
  location: string
): ExecutionFlow['nodes'][0]['type'] {
  if (location.includes('db.query')) return 'database';
  if (location.startsWith('fetch(')) return 'api';
  if (location === 'response.json()') return 'data';
  if (/^[A-Z]/.test(location)) return 'function';
  return 'action';
}

function getNodeLabel(step: { action: string; location: string }): string {
  if (step.location.includes('db.query')) return 'Await DB Query';
  if (step.location.startsWith('fetch(')) return 'Await Fetch';
  if (step.location === 'response.json()') return 'Parse JSON';
  if (step.action.toLowerCase().includes('return')) return 'Return';
  if (step.action.toLowerCase().includes('function')) return 'Start Function';
  return step.action;
}
