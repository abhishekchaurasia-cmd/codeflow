/**
 * Code Analyzer - Detects actions in the user's code
 * Returns semantic actions without creating nodes
 */
export function analyzeCode(code: string): string[] {
  const actions: string[] = [];
  
  // Check for client directives
  if (code.includes('use client')) {
    actions.push('client');
  }
  
  // Check for imports
  if (code.includes('import')) {
    actions.push('import');
  }
  
  // Check for fetch calls
  if (code.includes('fetch(')) {
    actions.push('fetch');
  }
  
  // Check for API routes
  if (code.includes('/api/')) {
    actions.push('api');
  }
  
  // Check for database operations
  const dbOps = [...code.matchAll(/\.(find|query|get|select|insert|update|delete)\s*\(/g)];
  if (dbOps.length > 0) {
    actions.push('database');
  }
  
  // Check for exports
  if (code.includes('export')) {
    actions.push('export');
  }
  
  // Check for useEffect or lifecycle methods
  if (code.includes('useEffect') || code.includes('componentDidMount')) {
    actions.push('lifecycle');
  }
  
  // Check for state management
  if (code.includes('useState') || code.includes('useReducer') || code.includes('setState')) {
    actions.push('state');
  }
  
  // Check for conditional statements
  if (code.includes('if ') || code.includes('else ') || code.includes('switch ') || code.includes('?') || code.includes('&&')) {
    actions.push('conditional');
  }
  
  // Check for loops
  if (code.includes('for ') || code.includes('while ') || code.includes('.map(') || code.includes('.forEach(') || code.includes('.filter(') || code.includes('.reduce(')) {
    actions.push('loop');
  }
  
  // Check for async/await
  if (code.includes('async ') || code.includes('await ')) {
    actions.push('async');
  }
  
  // Check for try/catch
  if (code.includes('try ') || code.includes('catch ') || code.includes('throw ')) {
    actions.push('error');
  }
  
  // Check for function calls - only add generic 'function' if multiple calls exist
  if (code.includes('(') && code.includes(')')) {
    const functionCalls = [...code.matchAll(/([a-zA-Z_][a-zA-Z0-9_]*)\s*\(/g)];
    if (functionCalls.length > 0) {
      actions.push('function');
    }
  }
  
  return actions;
}