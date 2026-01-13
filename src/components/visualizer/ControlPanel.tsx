import { Button } from "@/components/ui/button";
import { Slider } from "@/components/ui/slider";
import { Play, Pause, RotateCcw, SkipForward } from "lucide-react";

interface ControlPanelProps {
  isPlaying: boolean;
  onPlay: () => void;
  onPause: () => void;
  onReset: () => void;
  onStepForward: () => void;
  speed: number;
  onSpeedChange: (speed: number) => void;
  currentStep: number;
  totalSteps: number;
}

export default function ControlPanel({
  isPlaying, onPlay, onPause, onReset, onStepForward, speed, onSpeedChange, currentStep, totalSteps
}: ControlPanelProps) {
  return (
    <div className="border-t bg-card px-4 py-3 flex items-center justify-between gap-4 flex-wrap">
      <div className="flex items-center gap-2">
        <Button size="icon" variant="outline" onClick={onReset}><RotateCcw className="h-4 w-4" /></Button>
        <Button size="icon" onClick={isPlaying ? onPause : onPlay}>
          {isPlaying ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4" />}
        </Button>
        <Button size="icon" variant="outline" onClick={onStepForward} disabled={currentStep >= totalSteps - 1}>
          <SkipForward className="h-4 w-4" />
        </Button>
      </div>
      
      <div className="flex items-center gap-3">
        <span className="text-sm text-muted-foreground">Speed:</span>
        <div className="w-24">
          <Slider value={[speed]} onValueChange={([v]) => onSpeedChange(v)} min={0.5} max={2} step={0.5} />
        </div>
        <span className="text-sm font-medium w-8">{speed}x</span>
      </div>
      
      <div className="text-sm text-muted-foreground">
        Step <span className="font-semibold text-foreground">{currentStep + 1}</span> of {totalSteps}
      </div>
    </div>
  );
}
