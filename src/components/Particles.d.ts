// src/components/Particles.d.ts
import { FC } from "react";

export interface ParticlesProps {
  particleColors: string[];
  particleCount: number;
  particleSpread: number;
  speed: number;
  particleBaseSize: number;
  moveParticlesOnHover: boolean;
  alphaParticles: boolean;
  disableRotation: boolean;
}

declare const Particles: FC<ParticlesProps>;
export default Particles;
