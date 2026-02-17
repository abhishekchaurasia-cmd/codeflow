import { useState, useEffect } from 'react';
import { analyzeCode } from '../analysis/analyzeCode';
import { ExecutionFlow } from '../analysis/flowSchema';

interface CodeEditorProps {
  onAnalysisComplete: (flow: ExecutionFlow) => void;
  onAnalysisStatusChange: (status: string) => void;
}

const CodeEditor = ({ onAnalysisComplete, onAnalysisStatusChange }: CodeEditorProps) => {
  const [code, setCode] = useState<string>('// Paste your code here\nfunction example() {\n  const response = await fetch(\'/api/data\');\n  const data = await response.json();\n  return data;\n}');
  const [isLoading, setIsLoading] = useState<boolean>(false);

  const handleAnalyze = async () => {
    if (!code.trim()) {
      onAnalysisStatusChange('Please enter some code first');
      return;
    }

    setIsLoading(true);
    onAnalysisStatusChange('Analyzing code with Phi-3...');
    
    try {
      const result = await analyzeCode(code);
      
      if (result.nodes.length === 0 && result.steps.length === 0) {
        onAnalysisStatusChange('No patterns detected in the code. Try adding fetch(), import, or use client statements.');
      } else {
        onAnalysisStatusChange(`Analysis complete: ${result.nodes.length} nodes, ${result.steps.length} steps`);
      }
      
      onAnalysisComplete(result);
    } catch (error) {
      console.error('Analysis error:', error);
      onAnalysisStatusChange('Error analyzing code. Please check the syntax or ensure Phi-3 is running on localhost:11434');
    } finally {
      setIsLoading(false);
    }
  };

  const handleClear = () => {
    setCode('');
    onAnalysisStatusChange('Code cleared');
  };

  return (
    <div className="flex flex-col h-full">
      <div className="flex items-center justify-between mb-2">
        <h3 className="text-lg font-medium text-foreground">Your Code</h3>
        <div className="flex space-x-2">
          <button
            onClick={handleAnalyze}
            disabled={isLoading}
            className="px-4 py-2 bg-primary text-primary-foreground rounded-md hover:bg-primary/90 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {isLoading ? 'Analyzing...' : 'Visualize Code'}
          </button>
          <button
            onClick={handleClear}
            className="px-4 py-2 bg-secondary text-secondary-foreground rounded-md hover:bg-secondary/80"
          >
            Clear
          </button>
        </div>
      </div>
      <textarea
        value={code}
        onChange={(e) => setCode(e.target.value)}
        className="flex-1 w-full p-4 border rounded-md font-mono text-sm resize-none bg-background text-foreground"
        placeholder="Paste your JavaScript/React code here..."
        spellCheck="false"
      />
      <div className="mt-2 text-xs text-muted-foreground">
        Supported patterns: fetch(), import/export, use client, database operations
      </div>
    </div>
  );
};

export default CodeEditor;