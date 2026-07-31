# High-Contrast Developer Portfolio Design

Date: 2026-07-31
Status: Approved in visual review

## Goal

Replace the current static CV page with a polished, bilingual developer portfolio based on the supplied "High-Contrast Creative Director Portfolio" blueprint. The site must use the latest `Haoyang Lu (CV).pdf` as the source of factual resume content, preserve that PDF as the downloadable CV, and provide three intentionally generic project slots that can be replaced later without redesigning the page.

## Personalization of the Blueprint

The blueprint remains the visual and technical foundation. Its fictional identity and content are replaced as follows:

- `EATHAN` becomes `HAOYANG` / `Haoyang Lu`.
- The remote character artwork is replaced by the portrait extracted from the latest CV.
- Creative-director language becomes Fullstack Developer language grounded in the CV.
- Navigation becomes Projects, Experience, Skills, Resume, and Let's Work.
- The single-screen concept is extended into the approved vertical portfolio layout so recruiters can scan projects and resume details without opening a drawer.
- Norwegian and English are both first-class content languages.

## Visual System

- Background: deep space blue `#030014`.
- Drawer: neutral dark gray `#333333`.
- Accent: electric acid lime `#CCFF00`.
- Primary text: white; secondary text: white at approximately 50-70% opacity.
- Energy lines: `#88AAFF` at low opacity.
- Display type: Anton with Impact and Arial Black fallbacks.
- Sans type: Space Grotesk with Inter and system fallbacks.
- Mono type: IBM Plex Mono with system monospace fallbacks.
- Text selection: acid lime background with black text.
- Portrait treatment: grayscale, elevated contrast, soft fade into the background, and a restrained drop shadow.

## Information Architecture

The approved page order is:

1. Sticky header and immersive hero.
2. Selected Projects with three replaceable project cards.
3. Work Experience based on the latest CV.
4. Skills, Education, and Languages.
5. High-contrast contact call to action and footer.
6. A right-side information drawer available from the header for navigation, resume access, and contact.

The hero presents the strongest visual identity. The sections below it use an editorial layout optimized for recruiter scanning rather than repeating the full-screen composition.

## Content

### Hero

- Name: Haoyang Lu.
- Role: Fullstack Developer / Fullstack-utvikler.
- Location: Oslo/Langesund, Norway, with relocation availability reflected in supporting copy.
- Core stack: C#, .NET, Python, TypeScript, React Native, Elixir, SQL, and cloud/integration work.
- Download button links to the existing latest `Haoyang Lu (CV).pdf`.
- The hero statement uses `CODE WITH` above a rotating `PURPOSE`, `IMPACT`, and `INTENT` keyword.

### Projects

The initial version contains exactly three intentional placeholders. Each uses the same replaceable data shape:

- Project number.
- Localized title.
- Localized one-sentence description.
- Category and technology tags.
- Media slot for a future image or video.
- Optional external or case-study URL.

Until real project data is supplied, cards are visibly labelled as upcoming work and their action reads `COMING SOON` / `KOMMER SNART`. Cards without a URL must not render as dead links.

### Experience and Background

The site uses the dates, employers, roles, and responsibilities from the latest PDF, including:

- Systems Developer at Liberty Now, March 2025 to October 2025.
- Internship at Liberty Now, August 2024 to December 2024.
- Shift Leader (on call) at Peking House Langesund, August 2020 to December 2025.
- Bachelor in IT and Information Systems from USN, 2021 to 2024.
- Norwegian, Chinese (native), and English.

English copy will be a faithful professional translation of the Norwegian source rather than an independent rewrite that could introduce new claims.

## Component Architecture

The application is a Vite and React TypeScript project styled with Tailwind CSS. The main units are:

- `App`: page composition, language state, and drawer state.
- `ParticleBackground`: owns the Three.js scene, animation loop, pointer interaction, resizing, and cleanup.
- `Header`: logo, section navigation, language control, resume link, and drawer trigger.
- `Hero`: portrait, animated headline, localized biography, and primary actions.
- `ScrambleText`: deterministic word-transition animation with a reduced-motion fallback.
- `ProjectSection` and `ProjectCard`: render the three data-driven project entries.
- `ExperienceSection`: localized editorial timeline.
- `SkillsSection`: skill groups, education, and languages.
- `InfoDrawer`: accessible slide-over navigation and contact form.
- `FooterMarquee`: decorative repeated identity statement.

Resume content, translations, project entries, and navigation labels live in typed data modules rather than being duplicated across components. This keeps later project replacement and translation updates localized.

## Interaction and Motion

- Three.js renders up to 15,000 points and 530 energy lines on capable desktop devices using additive blending and bloom settings from the blueprint.
- Pointer movement repels nearby particles and blends affected particles toward acid lime; spring forces restore the original positions.
- The hero keyword scrambles between `PURPOSE`, `IMPACT`, and `INTENT` every four seconds.
- Hero biography characters enter with a staggered animation on a seven-second cycle.
- The portrait scales subtly on hover.
- The footer marquee loops continuously.
- Header links smoothly scroll to semantic page sections.
- The drawer opens from the right with spring motion, traps focus while open, closes with Escape or the backdrop, and restores focus to its trigger.
- The language choice is saved locally and applied to all visible page and accessibility text.
- The contact form converts entered values into a prefilled email addressed to `luhaoyang1@gmail.com`; phone and location remain directly visible.

## Responsive and Performance Behavior

- Desktop uses the complete portrait composition, full navigation, particle density, energy lines, and bloom.
- Tablet preserves the visual hierarchy while reducing type size and particle load.
- Mobile uses compact navigation, stacked project cards, a portrait crop that avoids covering copy, fewer particles and energy lines, and no horizontal overflow.
- `prefers-reduced-motion` disables recurring text, marquee, pointer, and portrait animations and presents stable final content.
- If WebGL is unavailable, the canvas is replaced by the deep-blue CSS background and low-opacity static energy pattern.
- Three.js geometries, materials, composer passes, event listeners, animation frames, and renderer resources are disposed when the component unmounts.

## Accessibility and SEO

- Semantic landmarks and heading order: header, nav, main, sections, footer, one page-level `h1`.
- Buttons and links have descriptive accessible names in the active language.
- The portrait has localized descriptive alt text; decorative visuals are hidden from assistive technology.
- Keyboard-visible focus uses the acid-lime accent.
- Drawer focus management follows dialog behavior.
- Color contrast remains readable against the deep-blue and gray surfaces.
- Title, description, Open Graph metadata, and structured page text identify Haoyang Lu as a Fullstack Developer in Norway.

## Failure and Fallback Behavior

- A missing portrait asset shows a styled initials fallback without breaking the hero layout.
- A project with no media shows a branded geometric placeholder.
- A project with no URL remains a non-interactive article and shows the localized upcoming label.
- A failed font request falls back to the declared local/system stack without layout collapse.
- A failed WebGL initialization falls back to CSS visuals and does not block resume content.
- Empty contact-form fields are validated in the browser; no personal message is transmitted to a server.

## Verification

- Production build and TypeScript checks must pass.
- Automated checks cover localized data, project-card link behavior, language persistence, and reduced-motion branches where practical.
- Browser verification covers desktop and mobile widths, language switching, section navigation, drawer focus and Escape behavior, email action, PDF download, and no horizontal overflow.
- Visual screenshots must confirm portrait crop, headline legibility, project hierarchy, section spacing, and drawer layout.
- Browser console must be free of uncaught errors and Three.js cleanup warnings.

## Out of Scope

- A contact-form backend, database, CMS, analytics, blog publishing system, or project-detail CMS.
- Inventing real project claims, screenshots, client names, or links.
- Editing the resume PDF itself.

## Acceptance Criteria

- The site visibly follows the supplied high-contrast blueprint and uses the approved vertical B layout.
- All factual resume content comes from the latest PDF and is available in Norwegian and English.
- The three project slots are polished, clearly marked as temporary, and simple to replace in one data file.
- The personal portrait, resume download, navigation, language switch, contact drawer, and responsive layouts work.
- The production build succeeds and the final browser inspection finds no material layout, accessibility, or console defects.
