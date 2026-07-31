import { describe, expect, it } from 'vitest';
import { getParticleConfig } from './particleSystem';

describe('getParticleConfig', () => {
  it('selects the exact visual budget or disables particles for unavailable motion and WebGL', () => {
    expect(getParticleConfig(1440, false, true)).toEqual({
      quality: 'desktop',
      particles: 15000,
      lines: 530,
      bloom: true,
    });
    expect(getParticleConfig(390, false, true)).toEqual({
      quality: 'mobile',
      particles: 3500,
      lines: 120,
      bloom: false,
    });
    expect(getParticleConfig(1440, true, true)).toEqual({
      quality: 'off',
      particles: 0,
      lines: 0,
      bloom: false,
    });
    expect(getParticleConfig(1440, false, false)).toEqual({
      quality: 'off',
      particles: 0,
      lines: 0,
      bloom: false,
    });
  });
});
