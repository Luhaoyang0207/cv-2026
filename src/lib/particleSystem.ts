export type ParticleQuality = 'off' | 'mobile' | 'desktop';

export interface ParticleConfig {
  quality: ParticleQuality;
  particles: number;
  lines: number;
  bloom: boolean;
}

const OFF_CONFIG: ParticleConfig = { quality: 'off', particles: 0, lines: 0, bloom: false };

export function getParticleConfig(
  width: number,
  reducedMotion: boolean,
  webglAvailable: boolean,
): ParticleConfig {
  if (reducedMotion || !webglAvailable) {
    return OFF_CONFIG;
  }

  if (width < 768) {
    return { quality: 'mobile', particles: 3500, lines: 120, bloom: false };
  }

  return { quality: 'desktop', particles: 15000, lines: 530, bloom: true };
}

export function shouldRecreateParticleSystem(previous: ParticleConfig, next: ParticleConfig) {
  return previous.quality !== next.quality
    || previous.particles !== next.particles
    || previous.lines !== next.lines
    || previous.bloom !== next.bloom;
}
