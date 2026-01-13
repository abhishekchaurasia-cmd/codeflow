import { useState, useCallback } from "react";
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
import { ArrowLeft, Code2, X } from "lucide-react";
import { Link } from "react-router-dom";

const Visualizer = () => {
  const [selectedScenario, setSelectedScenario] = useState<ScenarioKey>("apiFlow");
  const [showCode, setShowCode] = useState(true);
  
  const scenario = scenarios[selectedScenario];
  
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
    totalSteps: scenario.steps.length,
    stepNodeMap: scenario.stepNodeMap,
    stepEdgeMap: scenario.stepEdgeMap,
  });

  const handleScenarioChange = useCallback((key: ScenarioKey) => {
    setSelectedScenario(key);
    reset();
  }, [reset]);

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
        {/* Sidebar - Scenario Selector */}
        <aside className="w-64 flex-shrink-0 border-r bg-card p-4 hidden md:block">
          <ScenarioSelector
            selectedScenario={selectedScenario}
            onSelect={handleScenarioChange}
          />
        </aside>

        {/* Main Content */}
        <main className="flex flex-1 flex-col overflow-hidden">
          {/* Mobile Scenario Selector */}
          <div className="border-b p-2 md:hidden">
            <ScenarioSelector
              selectedScenario={selectedScenario}
              onSelect={handleScenarioChange}
              compact
            />
          </div>

          <div className="flex flex-1 overflow-hidden">
            {/* Flow Canvas */}
            <div className="flex-1 relative">
              <ReactFlowProvider>
                <FlowCanvas
                  nodes={scenario.nodes}
                  edges={scenario.edges}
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
                  step={scenario.steps[currentStep]}
                  currentStep={currentStep}
                  totalSteps={scenario.steps.length}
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
                    code={scenario.code}
                    highlightedLines={scenario.steps[currentStep]?.codeLines || []}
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
            totalSteps={scenario.steps.length}
          />
        </main>
      </div>
    </div>
  );
};

export default Visualizer;
