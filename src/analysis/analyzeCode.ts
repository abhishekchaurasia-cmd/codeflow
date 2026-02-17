import { ExecutionFlow } from './flowSchema';
import { analyzeCodeWithPhi3 } from '../services/phi3Service';

/**
 * Main entry point for code analysis
 * 
 * Uses Phi-3 for intelligent code analysis when available,
 * falls back to local analysis otherwise
 */
export async function analyzeCode(code: string): Promise<ExecutionFlow> {
  // Use Phi-3 for intelligent analysis
  return await analyzeCodeWithPhi3(code);
}