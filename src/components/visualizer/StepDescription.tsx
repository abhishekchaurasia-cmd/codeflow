import { motion } from "framer-motion";
import { ExecutionStep } from "@/analysis/flowSchema";
import { Info } from "lucide-react";

interface StepDescriptionProps {
  step: ExecutionStep;
  currentStep: number;
  totalSteps: number;
}

export default function StepDescription({ step, currentStep, totalSteps }: StepDescriptionProps) {
  if (!step) return null;

  return (
    <motion.div
      key={currentStep}
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      className="bg-card border-2 rounded-xl p-5 shadow-xl glass-node relative overflow-hidden"
    >
      {/* Educational Background Accent */}
      <div className="absolute top-0 right-0 p-4 opacity-5 pointer-events-none">
        <Info className="w-12 h-12" />
      </div>

      <div className="flex items-center justify-between mb-4 border-b pb-3">
        <div className="flex items-center gap-3">
          <span className="flex items-center justify-center w-8 h-8 rounded-full bg-primary text-primary-foreground text-xs font-bold">
            {currentStep + 1}
          </span>
          <h3 className="font-bold text-lg text-foreground tracking-tight">{step.title}</h3>
        </div>
        <span className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground bg-muted px-2 py-1 rounded">
          Step {currentStep + 1} of {totalSteps}
        </span>
      </div>

      <div className="space-y-4">
        <div>
          <code className="text-[11px] font-mono bg-muted/50 text-primary px-2 py-1 rounded-md border border-primary/10 break-all">
            {step.description}
          </code>
        </div>

        {step.explanation && (
          <div className="bg-primary/5 border-l-4 border-primary p-3 rounded-r-lg">
            <div className="flex items-center gap-2 mb-1">
              <Info className="w-3 h-3 text-primary" />
              <span className="text-[10px] font-bold uppercase text-primary tracking-wider">Educational Insight</span>
            </div>
            <p className="text-sm leading-relaxed text-foreground font-medium italic">
              "{step.explanation}"
            </p>
          </div>
        )}
      </div>

      <div className="mt-4 pt-3 border-t flex justify-between items-center text-[10px] text-muted-foreground font-medium italic">
        <span>Powered by Qwen 2.5 Teacher Mode</span>
      </div>
    </motion.div>
  );
}
