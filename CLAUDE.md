@AGENTS.md

## Project rules

- This is my personal portfolio, migrated from Webflow
  (https://sandhu-kulwant.webflow.io) to Astro.
- Pages for now: `/`, `/site-speed`, `/seo`, `/process`, `/hire-me`.
  Keep exactly the same slugs as Webflow.
- Design system follows my Webflow MAST setup: font IBM Plex Mono
  (self-hosted with @fontsource), lime accent `#e9fb4b`, square corners,
  section modes `.u-mode-dark` and `.u-bg-lightgray`.
- Use MAST-style class names (`section`, `container`, `button`, `eyebrow`,
  `u-` utilities). Use CSS variables from `src/styles/global.css`,
  never hard-coded colors.
- One component per section in `src/components`. Scoped styles in
  components, shared styles in `global.css`.
- Animations: GSAP (already installed), always wrapped in
  `gsap.matchMedia` with `prefers-reduced-motion`.
- I am learning Astro: after each change, explain briefly what you
  changed and why. Never commit or push to Git; I do that myself.
