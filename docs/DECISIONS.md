# Decisions

## 2026-07-31 - Rebuild the CV site as a high-contrast React portfolio

- Use the supplied High-Contrast Creative Director Portfolio blueprint as the visual and technical foundation.
- Personalize the fictional identity into Haoyang Lu's Fullstack Developer portfolio.
- Use React, Vite, TypeScript, Tailwind CSS, Framer Motion, Lucide React, and Three.js.
- Use the approved B layout: an immersive hero followed by recruiter-friendly vertical sections.
- Treat `Haoyang Lu (CV).pdf` as the factual resume source and keep it as a downloadable artifact; do not edit the PDF in this task.
- Use the portrait embedded in the PDF as the hero image.
- Keep complete Norwegian and English content with a persistent language switch.
- Ship exactly three clearly labelled, data-driven project placeholders until real project material is provided.
- Make the static contact form open a prefilled email because the project has no server-side form service.
- Provide reduced-motion and non-WebGL fallbacks so the visual system does not block access to resume content.

## 2026-12-18 - Keep concept C

The user found A and B too generic. Continue with C's deep blue, warm orange and device-to-cloud illustration for the homepage. This replaces the earlier visual direction. The live site remains unchanged during exploration.

## 2026-12-18 - Maintain project histories as versioned data

Concept C uses an inline responsive SVG with reduced-motion handling. Replace the three placeholder slots with an unrestricted list of real projects. Share project metadata and update dates between translations in src/data/projects.ts. Start with this portfolio. Publishing changes requires a build and deployment. No CMS or database is required.

## 2026-12-18 - GitHub Pages production source

Serve compiled Vite assets from the root of gh-pages, replacing the legacy main-root static site. Use /cv-2026/ as the production base. Keep the default local build at / for preview. Pushing main alone does not release the site.

## Project reports

Use #projects/<id> for report links so GitHub Pages can serve a direct visit or reload without rewrite rules. Keep bilingual report sections separate from the dated log.
