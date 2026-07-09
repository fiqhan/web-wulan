declare module "canvas-confetti" {
  export interface ConfettiConfig {
    particleCount?: number;
    spread?: number;
    startVelocity?: number;
    scalar?: number;
    origin?: { x?: number; y?: number };
    colors?: string[];
    ticks?: number;
  }

  export default function confetti(config?: ConfettiConfig): void;
}
