import { useState, useCallback, useEffect } from "react";
import { ReactFlowProvider } from "reactflow";
import { motion, AnimatePresence } from "framer-motion";
import FlowCanvas from "@/components/visualizer/FlowCanvas";
import ControlPanel from "@/components/visualizer/ControlPanel";
import StepDescription from "@/components/visualizer/StepDescription";
import CodePanel from "@/components/visualizer/CodePanel";
import ScenarioSelector from "@/components/visualizer/ScenarioSelector";
import { useFlowAnimation } from "@/hooks/useFlowAnimation";
import { scenarios, type ScenarioKey } from "@/data/scenarios";
import { Button } from "@/components/ui/button";
import { ArrowLeft, Code2, X, Upload } from "lucide-react";
import { Link } from "react-router-dom";
import CodeEditor from "@/ui/CodeEditor";
import AnalyzerStatus from "@/ui/AnalyzerStatus";
import { ExecutionFlow } from "@/analysis/flowSchema";

const Visualizer = () => {
  const [selectedScenario, setSelectedScenario] = useState<ScenarioKey>("apiFlow");
  const [showCode, setShowCode] = useState(true);
  const [useUserCode, setUseUserCode] = useState(false);
  const [userFlow, setUserFlow] = useState<ExecutionFlow | null>(null);
  const [analysisStatus, setAnalysisStatus] = useState<string>('Ready to analyze code');
  
  // Determine which scenario/flow to use
  const currentFlow = useUserCode && userFlow ? userFlow : scenarios[selectedScenario];
  
  // Convert ExecutionFlow to Scenario-compatible format if needed
  const normalizedFlow = {
    nodes: currentFlow.nodes,
    edges: currentFlow.edges,
    steps: currentFlow.steps.map(step => ({
      title: step.title,
      description: step.description,
      codeLines: step.codeLines || []
    }))
  };
  
  // Adjust stepNodeMap and stepEdgeMap based on whether we're using user code
  const stepNodeMap = useUserCode && userFlow 
    ? userFlow.stepNodeMap || {} // Use the stepNodeMap from the userFlow if available
    : scenarios[selectedScenario].stepNodeMap;
  
  const stepEdgeMap = useUserCode && userFlow
    ? userFlow.stepEdgeMap || {} // Use the stepEdgeMap from the userFlow if available
    : scenarios[selectedScenario].stepEdgeMap;
  
  const {
    currentStep,
    isPlaying,
    speed,
    play,
    pause,
    reset,
    stepForward,
    setSpeed,
    activeNodeIds,
    activeEdgeIds,
  } = useFlowAnimation({
    totalSteps: normalizedFlow.steps.length,
    stepNodeMap,
    stepEdgeMap,
  });

  const handleScenarioChange = useCallback((key: ScenarioKey) => {
    setSelectedScenario(key);
    setUseUserCode(false); // Switch back to predefined scenarios
    reset();
  }, [reset]);
  
  const handleUserFlowAnalysis = (flow: ExecutionFlow) => {
    setUserFlow(flow);
    setUseUserCode(true);
    reset();
  };
  
  const handleAnalysisStatusChange = (status: string) => {
    setAnalysisStatus(status);
  };

  return (
    <div className="flex h-screen flex-col bg-background">
      {/* Header */}
      <header className="flex items-center justify-between border-b bg-card px-4 py-3">
        <div className="flex items-center gap-4">
          <Button variant="ghost" size="sm" asChild className="gap-2">
            <Link to="/">
              <ArrowLeft className="h-4 w-4" />
              <span className="hidden sm:inline">Back</span>
            </Link>
          </Button>
          <div className="h-6 w-px bg-border" />
          <h1 className="text-lg font-semibold text-foreground">Code Flow Visualizer</h1>
          <div className="flex items-center gap-2">
            <Button
              variant={!useUserCode ? "secondary" : "outline"}
              size="sm"
              onClick={() => {
                setUseUserCode(false);
                reset();
              }}
              className="gap-2"
            >
              <Upload className="h-4 w-4" />
              <span>Preset</span>
            </Button>
            <Button
              variant={useUserCode ? "secondary" : "outline"}
              size="sm"
              onClick={() => {
                setUseUserCode(true);
                reset();
              }}
              className="gap-2"
            >
              <Code2 className="h-4 w-4" />
              <span>My Code</span>
            </Button>
          </div>
        </div>
        
        <div className="flex items-center gap-2">
          <Button
            variant={showCode ? "secondary" : "ghost"}
            size="sm"
            onClick={() => setShowCode(!showCode)}
            className="gap-2"
          >
            <Code2 className="h-4 w-4" />
            <span className="hidden sm:inline">Code</span>
          </Button>
        </div>
      </header>

      <div className="flex flex-1 overflow-hidden">
        {/* Sidebar - Scenario Selector or Code Editor */}
        <aside className="w-80 flex-shrink-0 border-r bg-card p-4 hidden md:block">
          {useUserCode ? (
            <div className="h-full flex flex-col">
              <div className="mb-4">
                <AnalyzerStatus status={analysisStatus} />
              </div>
              <div className="flex-1 overflow-hidden">
                <CodeEditor 
                  onAnalysisComplete={handleUserFlowAnalysis}
                  onAnalysisStatusChange={handleAnalysisStatusChange}
                />
              </div>
            </div>
          ) : (
            <ScenarioSelector
              selectedScenario={selectedScenario}
              onSelect={handleScenarioChange}
            />
          )}
        </aside>

        {/* Main Content */}
        <main className="flex flex-1 flex-col overflow-hidden">
          {/* Mobile Selector */}
          <div className="border-b p-2 md:hidden flex flex-col gap-2">
            <div className="flex gap-2">
              <Button
                variant={!useUserCode ? "secondary" : "outline"}
                size="sm"
                onClick={() => {
                  setUseUserCode(false);
                  reset();
                }}
                className="flex-1 gap-2"
              >
                <Upload className="h-4 w-4" />
                <span>Preset</span>
              </Button>
              <Button
                variant={useUserCode ? "secondary" : "outline"}
                size="sm"
                onClick={() => {
                  setUseUserCode(true);
                  reset();
                }}
                className="flex-1 gap-2"
              >
                <Code2 className="h-4 w-4" />
                <span>My Code</span>
              </Button>
            </div>
            {useUserCode && (
              <div className="mt-2">
                <AnalyzerStatus status={analysisStatus} />
              </div>
            )}
            {!useUserCode && (
              <ScenarioSelector
                selectedScenario={selectedScenario}
                onSelect={handleScenarioChange}
                compact
              />
            )}
          </div>

          <div className="flex flex-1 overflow-hidden">
            {/* Flow Canvas */}
            <div className="flex-1 relative">
              <ReactFlowProvider>
                <FlowCanvas
                  nodes={normalizedFlow.nodes}
                  edges={normalizedFlow.edges}
                  activeNodeIds={activeNodeIds}
                  activeEdgeIds={activeEdgeIds}
                />
              </ReactFlowProvider>

              {/* Step Description Overlay */}
              <motion.div
                className="absolute bottom-24 left-4 right-4 md:bottom-28 md:left-6 md:right-auto md:w-96"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
              >
                <StepDescription
                  step={normalizedFlow.steps[currentStep]}
                  currentStep={currentStep}
                  totalSteps={normalizedFlow.steps.length}
                />
              </motion.div>
            </div>

            {/* Code Panel */}
            <AnimatePresence>
              {showCode && (
                <motion.aside
                  initial={{ width: 0, opacity: 0 }}
                  animate={{ width: 380, opacity: 1 }}
                  exit={{ width: 0, opacity: 0 }}
                  transition={{ duration: 0.2 }}
                  className="relative flex-shrink-0 border-l bg-card overflow-hidden hidden lg:block"
                >
                  <div className="absolute right-2 top-2 z-10">
                    <Button
                      variant="ghost"
                      size="icon"
                      className="h-8 w-8"
                      onClick={() => setShowCode(false)}
                    >
                      <X className="h-4 w-4" />
                    </Button>
                  </div>
                  <CodePanel
                    code={useUserCode && userFlow ? userFlow.code || '' : scenarios[selectedScenario].code}
                    highlightedLines={normalizedFlow.steps[currentStep]?.codeLines || []}
                  />
                </motion.aside>
              )}
            </AnimatePresence>
          </div>

          {/* Control Panel */}
          <ControlPanel
            isPlaying={isPlaying}
            onPlay={play}
            onPause={pause}
            onReset={reset}
            onStepForward={stepForward}
            speed={speed}
            onSpeedChange={setSpeed}
            currentStep={currentStep}
            totalSteps={normalizedFlow.steps.length}
          />
        </main>
      </div>
    </div>
  );
};

export default Visualizer;
