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
