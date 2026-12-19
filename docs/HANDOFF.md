# Handoff

## Current goal

Concept C is implemented on main. Continue adding real bilingual project notes.

## Changes and decisions

- Hero.tsx and index.css animate binary rows, API packets and web/mobile visualizations automatically. Click or use the keyboard to pause. Reduced motion shows a static diagram. Covered in Hero.test.tsx.

- Keep both hero biographies in src/data/portfolio.ts focused on frontend/backend experience and solving practical problems with code. Keep specific examples in projects.ts. Added bilingual project descriptions from sibling spark-bot and acc-rental (assumed AVD Rental), without private links. Updated Hero and ProjectSection tests.

- Hero.tsx and index.css replace the legend star with inline Claude, Gemini and ChatGPT marks in that order.

- Merged the committed React baseline. Left the separate worktree and modified CV untouched.
- Updated index.html, src/App.tsx, Header, Hero, index.css and portfolio data. The SVG replaces the particle hero. Portrait moved to contact.
- Updated ProjectSection, types and tests. src/data/projects.ts holds the portfolio case study. ProjectSection now links to standalone #projects/<id> reports via App.tsx. Edit sections in src/data/projects.ts with bilingual heading and body fields (see src/types/portfolio.ts). ProjectSection.test.tsx covers routing and language. Styling in src/index.css. Report drafts await review and deployment.
- Repaired package-lock.json and scoped Vitest to src in vite.config.ts to avoid duplicate worktree suites.

## Updating projects

Copy an object in `src/data/projects.ts` with a unique id. Supply title and description in no/en, technologies, optional href and media URL, and updates (empty array allowed). Append entries with date YYYY-MM-DD and text in no/en. Entries sort newest first. Rebuild and redeploy to publish.

Run `npm ci`, `npm run dev`, `npm run test:run`, `npm run build`. Local Chrome preview checked at 320, 390 and 1280 pixels.

## Next step

Append verified updates to Spark Bot and AVD Rental when available. GitHub Pages now serves gh-pages at https://luhaoyang0207.github.io/cv-2026/ (release 2f10b65 from local 81bb7ba). Remote main was not updated. For future releases build with npm run build -- --base=/cv-2026/ and publish only the output plus .nojekyll on the existing gh-pages history. Verify the new JS filename on the live site. The latest user-supplied OneDrive CV (SHA-256 prefix 325BAD3A) replaces the earlier local copy. Updated src/data/portfolio.ts and portfolio.test.ts in both languages. Keep single month/year labels as supplied. The prior uncommitted CV is backed up locally in tmp/pdfs/CV-B710DD07.pdf.

## Historical notes

## Task 7 final polish update

- Added final integration coverage for one semantic `main`, one `h1`, the Projects/Experience/Skills anchors, exactly three project articles, localized portrait alternative text, built PDF links, locale-aware document/Open Graph metadata, and accessible names for all controls.
- Completed responsive polish for the 320, 390, 768, 1024, and 1440 targets: mobile header actions remain exposed, the mobile hero reserves a separate portrait region, the desktop hero constrains copy away from the visible portrait, cards stack below desktop, long contact content wraps, and horizontal overflow is clipped at the document boundary.
- Added the required acid-lime focus outline, anchor scroll margins, reduced-motion smooth-scroll/logo/marquee handling, and a semantic localized drawer-backdrop button while retaining the approved drawer/canvas/header z-index layers.
- Added base Open Graph title, description, type, portrait image, and image alternative metadata. Vite transforms the portrait reference to a hashed build asset; runtime locale changes update the Open Graph title, description, image, and image alternative.
- Verified the production build contains HTML, CSS, JavaScript, the 145,556-byte portrait, and the 277,865-byte latest PDF asset. The user-owned source PDF remained modified and unstaged throughout.
- Confirmed there were no runtime references to `style.css`, `script.js`, `Jett.png`, or `Omen.png`, then deleted exactly those four legacy files.
- Final commands: `npm.cmd run test:run` (35/35 tests), `npm.cmd run typecheck` (no diagnostics), `npm.cmd run build` (success with the existing large-chunk informational warning), and `git diff --check`.
- Browser QA: the Python Playwright package is unavailable and the in-app browser runtime reports no available browser backend. Direct headless Edge rendered production screenshots at 1440x900, 768x1024, and narrow mobile output sizes; the first mobile render exposed the header action layout and drove a second-row mobile control fix. Exact interactive mobile viewport/console automation could not be completed in this environment and remains the release-check limitation.

### Task 7 files changed and deleted

- `Jett.png` (deleted)
- `Omen.png` (deleted)
- `docs/HANDOFF.md` (modified)
- `index.html` (modified)
- `script.js` (deleted)
- `src/App.test.tsx` (modified)
- `src/App.tsx` (modified)
- `src/components/Header.tsx` (modified)
- `src/components/InfoDrawer.tsx` (modified)
- `src/index.css` (modified)
- `style.css` (deleted)

## Next recommended task

Replace the three intentional project placeholders with real titles, descriptions, technologies, links, and media, then run an interactive browser QA pass in an environment with Playwright or an available browser backend.

## Task 6 update

- Added a validated `mailto:` contact helper with stable field-level validation errors, covered by focused unit tests.
- Added the localized Framer Motion information drawer: spring entrance, backdrop/menu close controls, Escape, Tab/Shift+Tab focus trapping, trigger-focus restoration, and scoped body-scroll locking.
- Connected the header contact control to the drawer and added an acid-lime visible contact band using the CV's verified email, phone, and location.
- Added an animated footer marquee that becomes static for reduced-motion users.
- Verified focused and full test suites, typecheck, production build, and whitespace checks. The build retains Vite's existing large-chunk informational warning. The user-modified CV PDF was not changed or staged.
- Fix round 1: the footer animation is now attached to its rendered marquee element, including the reduced-motion CSS override; the drawer records whether the header control or acid contact CTA opened it and restores focus to that exact control.

## Next recommended task

Perform a visual QA pass at desktop and mobile widths, especially the drawer's panel sizing and the contact/footer transitions, before release.

## Task 4 update

- Extracted and visually checked the 308×461 RGB portrait from the user-owned CV into `src/assets/haoyang-lu-portrait.png`; the PDF was not changed.
- Added `ScrambleText` with a four-second PURPOSE/IMPACT/INTENT rotation, an always-settled polite live-region label, and cleanup for its rotation and frame timers.
- Added the layered Hero with a fading grayscale portrait, initials fallback on image errors, motion-safe character stagger, localized CV and projects actions, and a reduced-motion-safe transparent-stroke marquee.
- Replaced the placeholder hero in `App` and added the responsive high-contrast styling.
- Verified focused/full tests, typecheck, production build, and whitespace checks. The in-app browser was unavailable and local Chromium/Edge both failed to initialize their GPU process, so the requested 1440×900 rendered screenshot could not be captured in this environment.
- Fix round 1: The Hero projects CTA now comes from the localized hero content, portrait hover is hit-testable while content remains above it, and image/fallback alternative text consistently uses the localized name and role. Focused Hero tests cover both locales, the fallback, and the reduced-motion branch.
- Fix round 2: The full-width z-20 Hero content wrapper and marquee now pass pointer hits through to the z-10 portrait; only the bounded content card explicitly opts back in, preserving its actions while making the portrait hover reliable.

## Next recommended task

Implement the projects section, retaining the Hero’s `#projects` target and the existing localized content model.

## Task 3 update

- Added an adaptive Three.js decorative background with the exact desktop budget (15,000 particles, 530 energy lines, bloom) and mobile budget (3,500 particles, 120 lines, no bloom).
- Added reduced-motion and unavailable-WebGL handling that renders only the CSS energy fallback.
- The canvas is fixed, pointer-event transparent, and aria-hidden. Its lifecycle cancels frames, unregisters listeners, disposes Three.js geometry/material/composer/renderer resources, and removes the canvas on unmount.
- Added a `prefers-reduced-motion` hook that subscribes and cleans up its media-query listener.
- Added the focused quality-contract test and verified the complete test suite, typecheck, and production build on 2026-07-31.
- Fix round 1: particle buffer colors now render without material tinting, quality-boundary resizes rebuild the appropriate renderer/bloom tier, and one centralized idempotent disposal path covers both setup failures and React unmount.
- Fix round 2: every disposable Three.js allocation is registered before its next setup operation, including each energy-line geometry/material before `Line2` construction or scene attachment. The central registry disposes in reverse ownership order exactly once.

## Next recommended task

Implement the visual hero and project section content, preserving the particle background as a decorative layer only.

## Task 2 update

- Added a persistent Norwegian/English locale hook using the `haoyang-locale` localStorage key.
- Invalid or missing stored locale values safely default to Norwegian; each locale change updates the document language and title.
- Added the sticky high-contrast header with bilingual navigation anchors, language switch, resume link, and contact trigger.
- Composed the app shell with semantic hero, projects, experience, and skills boundaries; detailed section content remains intentionally out of scope for this task.
- Imported the user-owned PDF URL in `src/App.tsx` and passed it to `Header`; the PDF itself was not modified or staged.
- Added focused hook/app integration tests and verified typecheck, full test suite, and production build on 2026-07-31.
- Fix round 1 localized the remaining header accessibility labels and synchronizes the localized description meta tag alongside the document language and title.

## Next recommended task

Implement the visual hero and project section content while reusing `useLanguage`, `Header`, and the semantic section boundaries added in Task 2.

## Task 1 foundation update

- Added the Vite, React, TypeScript, Tailwind, and Vitest project foundation.
- Added a typed bilingual portfolio data model with the verified CV contact details, work history, education, languages, and exactly three upcoming project placeholders.
- Kept project placeholders neutral: their category and technology arrays are empty until real project material is supplied.
- Added document-head loading for Anton, Space Grotesk, and IBM Plex Mono while preserving the theme fallback stacks.
- The initial app mounts a semantic main element with the Norwegian portfolio name; later tasks will compose the page sections and interactions.
- Verified with `npm.cmd run test:run`, `npm.cmd run typecheck`, and `npm.cmd run build` on 2026-07-31.
- The user-owned `Haoyang Lu (CV).pdf` remains modified but unstaged and was not changed.

## What changed

- Reviewed the latest one-page Norwegian CV and extracted its portrait for temporary visual exploration.
- Reviewed the existing static HTML/CSS/JavaScript site and the supplied portfolio blueprint.
- Confirmed website-only scope; the latest PDF remains the downloadable CV.
- Confirmed bilingual Norwegian/English content and use of the personal portrait.
- Compared three visual directions and selected direction B: immersive hero plus vertical portfolio sections.
- Confirmed the page structure, interaction model, performance fallbacks, and verification expectations.
- Added the approved design specification and recorded architecture/product decisions.

## Files changed

- `.gitignore`
- `docs/superpowers/specs/2026-07-31-high-contrast-portfolio-design.md`
- `docs/DECISIONS.md`
- `docs/HANDOFF.md`

The user-modified `Haoyang Lu (CV).pdf` was inspected but not changed by this task.

## Important decisions

- React/Vite/TypeScript/Tailwind/Framer Motion/Three.js stack.
- Deep-space-blue and acid-lime design from the supplied blueprint.
- Personal portrait instead of the blueprint's remote character art.
- Data-driven bilingual content and three intentional project placeholders.
- Contact submission opens a prefilled email; no form backend is in scope.
- Reduced-motion and WebGL fallbacks are required.

## Problems or blockers

- No implementation blocker is known.
- Real project titles, media, descriptions, and URLs have not been supplied; the approved first release uses explicit upcoming-work placeholders.

## Next recommended task

Execute `docs/superpowers/plans/2026-07-31-high-contrast-portfolio.md` task by task. Keep the user-modified PDF unstaged, run the focused test cycle in every task, and use either the subagent-driven or inline execution workflow selected by the user.

