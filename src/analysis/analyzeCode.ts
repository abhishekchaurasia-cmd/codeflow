import { ExecutionFlow } from './flowSchema';
import { analyzeCodeWithOllama } from '../services/ollamaService';
import { analyzeRuleBased } from './ruleBasedAnalyzer';

/**
 * Main entry point for code analysis
 */
export async function analyzeCode(code: string): Promise<ExecutionFlow> {
  try {
    // Attempt intelligent analysis with Ollama (Qwen 2.5:7b)
    const aiResult = await analyzeCodeWithOllama(code);

    // If AI found no steps but code has content, try rule-based as fallback
    if (aiResult.steps.length === 0 && code.trim().length > 10) {
      console.warn('[Analysis] AI found 0 steps for code of length', code.trim().length, '- falling back to rule-based');
      return analyzeRuleBased(code);
    }

    return aiResult;
  } catch (error) {
    console.error('[Analysis] AI analysis failed. Full error:', error);
    // Fallback to local rule-based analysis
    return analyzeRuleBased(code);
  }
}