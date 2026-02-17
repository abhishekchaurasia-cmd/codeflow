/**
 * Animation Controller - Manages step-by-step execution
 * Handles timing and synchronization of animations
 */
export class StepRunner {
  private currentStep: number = 0;
  private totalSteps: number = 0;
  private isPlaying: boolean = false;
  private intervalId: NodeJS.Timeout | null = null;
  private speed: number = 1; // 1x speed by default
  private stepCallback: (step: number) => void;
  private completionCallback: () => void;
  
  constructor(totalSteps: number, stepCallback: (step: number) => void, completionCallback: () => void) {
    this.totalSteps = totalSteps;
    this.stepCallback = stepCallback;
    this.completionCallback = completionCallback;
  }
  
  public play(): void {
    if (this.isPlaying) return;
    
    this.isPlaying = true;
    this.startInterval();
  }
  
  public pause(): void {
    this.isPlaying = false;
    this.stopInterval();
  }
  
  public stop(): void {
    this.isPlaying = false;
    this.stopInterval();
    this.currentStep = 0;
    this.stepCallback(this.currentStep);
  }
  
  public stepForward(): void {
    if (this.currentStep < this.totalSteps - 1) {
      this.currentStep++;
      this.stepCallback(this.currentStep);
    } else {
      this.isPlaying = false;
      this.stopInterval();
      this.completionCallback();
    }
  }
  
  public stepBackward(): void {
    if (this.currentStep > 0) {
      this.currentStep--;
      this.stepCallback(this.currentStep);
    }
  }
  
  public setStep(step: number): void {
    if (step >= 0 && step < this.totalSteps) {
      this.currentStep = step;
      this.stepCallback(this.currentStep);
    }
  }
  
  public setSpeed(speed: number): void {
    this.speed = speed;
    if (this.isPlaying) {
      this.stopInterval();
      this.startInterval();
    }
  }
  
  private startInterval(): void {
    if (this.intervalId) {
      clearInterval(this.intervalId);
    }
    
    const baseInterval = 1500; // 1.5 seconds per step at 1x speed
    const interval = baseInterval / this.speed;
    
    this.intervalId = setInterval(() => {
      this.stepForward();
    }, interval);
  }
  
  private stopInterval(): void {
    if (this.intervalId) {
      clearInterval(this.intervalId);
      this.intervalId = null;
    }
  }
  
  public getCurrentStep(): number {
    return this.currentStep;
  }
  
  public getTotalSteps(): number {
    return this.totalSteps;
  }
  
  public getIsPlaying(): boolean {
    return this.isPlaying;
  }
  
  public getSpeed(): number {
    return this.speed;
  }
  
  public reset(): void {
    this.pause();
    this.currentStep = 0;
    this.stepCallback(this.currentStep);
  }
}