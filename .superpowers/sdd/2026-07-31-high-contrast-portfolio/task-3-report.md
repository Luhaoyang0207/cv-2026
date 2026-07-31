# Task 3 report: adaptive Three.js particle background

## Outcome

Implemented the Task 3 particle system on `codex/high-contrast-portfolio`.

## Changed files

- `src/lib/particleSystem.ts` — public `ParticleQuality`/configuration API with exact desktop, mobile, and off budgets.
- `src/lib/particleSystem.test.ts` — focused public contract test.
- `src/hooks/useReducedMotionPreference.ts` — listener-backed reduced-motion preference hook with cleanup.
- `src/components/ParticleBackground.tsx` — fixed decorative Three.js layer, mobile/desktop setup, CSS fallback, interaction animation, resize handling, and resource cleanup.
- `src/App.tsx` — mounts the background with the live motion preference.
- `src/index.css` — non-interactive fixed canvas styling and reduced-motion-safe CSS energy fallback.
- `docs/HANDOFF.md` — shared task handoff.

## Implementation notes

- Desktop uses 15,000 navy additive-blended points and 530 low-opacity dashed `Line2` energy lines. It uses `EffectComposer`, `RenderPass`, and `UnrealBloomPass` with threshold `1.0`, strength `0.8`, and radius `0.1`.
- Mobile uses 3,500 points and 120 lines without bloom. Reduced motion or unavailable WebGL uses no canvas and keeps only the CSS fallback.
- Pointer position is projected into scene space. Nearby particles receive a maximum 0.04 repulsion step and color mix toward `#CCFF00` capped at 0.4, then spring back to their original buffer positions.
- The installed Three.js 0.185.1 supports the requested postprocessing and line APIs through the official `three/addons/...` import paths. No API incompatibility occurred.
- Unmount cleanup cancels animation, removes pointer/resize listeners, disposes particle and line geometry/materials, disposes postprocessing passes/composer and renderer, forces context loss, and removes the canvas.

## TDD evidence

1. Added the focused config-contract test before the production module.
2. RED: `npm.cmd run test:run -- src/lib/particleSystem.test.ts` failed because `./particleSystem` did not exist.
3. GREEN: the same focused test passed after implementing the public API.

## Verification

- `npm.cmd run test:run -- src/lib/particleSystem.test.ts` — PASS (1 test).
- `npm.cmd run test:run` — PASS (4 files, 10 tests).
- `npm.cmd run typecheck` — PASS.
- `npm.cmd run build` — PASS.
- `git diff --check` — PASS.

## Concern

Vite reports the generated JavaScript chunk is about 763 kB minified (205 kB gzip), primarily because this task adds Three.js. This is a performance follow-up opportunity (for example, loading the visual layer dynamically), but does not block the requested behavior.

## PDF safety

`Haoyang Lu (CV).pdf` remains user-modified and was not changed or staged.

## Fix round 1 (review findings)

- Changed `PointsMaterial.color` from navy to white, so the existing per-particle navy-to-acid-lime buffer color interpolation is not multiplied down by a dark material tint.
- Added `shouldRecreateParticleSystem` and used it from the resize handler. A resize across the 768px mobile/desktop boundary disposes the previous scene and creates the correct particle count, line count, and bloom configuration; same-quality resizes only resize the active scene.
- Moved every created Three.js resource, the animation frame, pointer listener, and canvas reference behind one idempotent `dispose` function. Both the scene-creation `catch` and the effect cleanup use this teardown route; the outer effect additionally removes its resize listener.

### Fix-round TDD evidence

1. Added the quality-boundary behavior test first.
2. RED: `npm.cmd run test:run -- src/lib/particleSystem.test.ts` failed with `shouldRecreateParticleSystem is not a function`.
3. GREEN: focused test passed with 2/2 tests after the helper and resize lifecycle were added.
4. Final verification: `npm.cmd run test:run` passed (4 files, 11 tests); `npm.cmd run typecheck`, `npm.cmd run build`, and `git diff --check` passed.

## Fix round 2 (line-resource ownership)

- Added `createDisposalRegistry`, an idempotent reverse-order disposal registry used by the particle-scene setup.
- The renderer, particle geometry/material, every `LineGeometry`, every `LineMaterial`, composer, and postprocessing passes are registered immediately after allocation. Each line geometry/material is therefore registered before `Line2` construction, `computeLineDistances`, or `scene.add` can throw.
- The scene's shared cleanup invokes the registry for both construction exceptions and React unmount; the renderer context loss and canvas removal remain part of that same cleanup path.

### Fix-round TDD evidence

1. RED: added `src/lib/disposableRegistry.test.ts`; `npm.cmd run test:run -- src/lib/disposableRegistry.test.ts` failed because the registry module did not exist.
2. GREEN: focused registry plus particle-quality tests passed (3/3).
3. Final verification: `npm.cmd run test:run` passed (5 files, 12 tests); `npm.cmd run typecheck`, `npm.cmd run build`, and `git diff --check` passed.
