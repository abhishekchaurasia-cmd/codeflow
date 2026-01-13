import { useState, useCallback, useEffect, useRef } from "react";

interface UseFlowAnimationProps {
  totalSteps: number;
  stepNodeMap: Record<number, string[]>;
  stepEdgeMap: Record<number, string[]>;
}

interface UseFlowAnimationReturn {
  currentStep: number;
  isPlaying: boolean;
  speed: number;
  play: () => void;
  pause: () => void;
  reset: () => void;
  stepForward: () => void;
  setSpeed: (speed: number) => void;
  activeNodeIds: string[];
  activeEdgeIds: string[];
}

export function useFlowAnimation({
  totalSteps,
  stepNodeMap,
  stepEdgeMap,
}: UseFlowAnimationProps): UseFlowAnimationReturn {
  const [currentStep, setCurrentStep] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [speed, setSpeed] = useState(1);
  const intervalRef = useRef<NodeJS.Timeout | null>(null);

  // Calculate active nodes and edges based on current step
  const activeNodeIds = stepNodeMap[currentStep] || [];
  const activeEdgeIds = stepEdgeMap[currentStep] || [];

  // Base interval duration (ms) - will be divided by speed
  const baseInterval = 1500;

  const clearAnimationInterval = useCallback(() => {
    if (intervalRef.current) {
      clearInterval(intervalRef.current);
      intervalRef.current = null;
    }
  }, []);

  const play = useCallback(() => {
    setIsPlaying(true);
  }, []);

  const pause = useCallback(() => {
    setIsPlaying(false);
    clearAnimationInterval();
  }, [clearAnimationInterval]);

  const reset = useCallback(() => {
    setIsPlaying(false);
    clearAnimationInterval();
    setCurrentStep(0);
  }, [clearAnimationInterval]);

  const stepForward = useCallback(() => {
    setCurrentStep((prev) => {
      if (prev >= totalSteps - 1) {
        setIsPlaying(false);
        return prev;
      }
      return prev + 1;
    });
  }, [totalSteps]);

  // Handle auto-play animation
  useEffect(() => {
    if (isPlaying) {
      const intervalDuration = baseInterval / speed;
      
      intervalRef.current = setInterval(() => {
        setCurrentStep((prev) => {
          if (prev >= totalSteps - 1) {
            setIsPlaying(false);
            clearAnimationInterval();
            return prev;
          }
          return prev + 1;
        });
      }, intervalDuration);
    }

    return () => {
      clearAnimationInterval();
    };
  }, [isPlaying, speed, totalSteps, clearAnimationInterval]);

  // Reset when total steps changes (scenario change)
  useEffect(() => {
    reset();
  }, [totalSteps]);

  return {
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
  };
}
