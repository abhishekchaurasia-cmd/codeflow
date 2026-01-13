import { motion } from "framer-motion";
import type { FlowStep } from "@/data/scenarios";

interface StepDescriptionProps {
  step: FlowStep;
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
      className="bg-card border rounded-lg p-4 shadow-lg"
    >
      <div className="flex items-center gap-2 mb-2">
        <span className="text-xs bg-primary text-primary-foreground px-2 py-0.5 rounded-full">
          {currentStep + 1}/{totalSteps}
        </span>
        <h3 className="font-semibold text-foreground">{step.title}</h3>
      </div>
      <p className="text-sm text-muted-foreground">{step.description}</p>
    </motion.div>
  );
}
