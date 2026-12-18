import { describe, expect, it } from 'vitest';
import { createDisposalRegistry } from './disposableRegistry';

describe('createDisposalRegistry', () => {
  it('disposes resources registered before a later setup failure exactly once', () => {
    let geometryDisposals = 0;
    let materialDisposals = 0;
    const registry = createDisposalRegistry();

    registry.track({ dispose: () => { geometryDisposals += 1; } });
    registry.track({ dispose: () => { materialDisposals += 1; } });
    registry.dispose();
    registry.dispose();

    expect(geometryDisposals).toBe(1);
    expect(materialDisposals).toBe(1);
  });
});
