---
name: portfolio-frontend
description: Project conventions for modifying or reviewing this React portfolio frontend, including local feature ownership, reusable layouts, scoped CSS, and validation of interactive behavior.
---

# Portfolio Frontend

The frontend lives in `web_site/`. Source paths and npm commands below are relative to that directory.

## Core Patterns

- Keep ownership local. Pages compose their sections, section-specific interaction stays inside the section, and layout wrappers remain presentational. Share the page shell while keeping each portfolio case's composition local.
- Add UI in colocated component folders with the project pattern: `Component.tsx`, component CSS, and `index.ts`.
- Treat layout work as desktop-first by default: design and stabilize the large-screen composition first, then add explicit breakpoint overrides for smaller viewports.
- Use semantic elements: `button` for actions, `a` for navigation, and headings/lists/paragraphs according to content. Set text size through CSS rather than choosing a heading tag for its appearance.
- For full-screen layers such as modals, lightboxes, or overlays, render through `createPortal(..., document.body)` and keep close/focus/scroll-lock logic local. Keep background blocking and focus containment active through closing animations; restore focus after releasing the background.
- Prefer simple local state and component-level effects over shared hooks or global abstractions until repetition is real.
- When project titles, paths, or dates are shared across views, use one pure data source. Keep React components and timeline geometry outside that metadata.
- Reuse existing tokens under `src/assets/styles/` for shared design roles. Keep case-specific branding and geometry local, and selectors component-scoped because the project uses plain global CSS.

## Important Project Constraints

- Before changing JSX in grid-heavy sections, inspect CSS for `nth-child`, direct-child ordering, and layout coupling. Preserve child order unless you refactor the selectors first.
- Check global base styles before relying on inheritance; legacy universal rules may override descendant color and text defaults. Keep new typography inheritable and interactive resets explicit.
- Full-screen overlays must define their own stacking level and be checked against existing fixed UI such as the scroll-to-top button.
- The shared horizontal section must own its geometry and track offset. Keep focus visibility consistent with that mechanism; consumers must not add independent transforms or competing scroll offsets.

## Anti-Patterns

- Do not move section-specific behavior into `App`, `HomePage`, or layout wrappers unless the behavior is truly page-wide.
- Do not build generic modal, hook, or UI frameworks for one-off interactions.
- Do not rely on default browser styling for `button` or overlay-like elements.
- Do not add wrappers or reorder nodes inside layout-sensitive blocks without auditing the CSS.
- Do not impose typography or colors on arbitrary descendants of shared layouts. Prefer inheritance and explicit content roles over blanket resets and compensating descendant selectors.
- Do not use dev-server-only asset paths. Use static imports or CSS URLs resolved relative to the owning stylesheet.

## Refactoring

- Confirm suspected defects and weigh benefit against regression risk. Separate mechanical moves from behavior and design changes; leave speculative abstractions and cosmetic migrations for a concrete need.
- Keep task checklists and proposed migrations in `specs/`. Verify them against current code; a plan does not describe already implemented architecture.

## Validation

- Run `npm run lint`.
- Run `npm run build`.
- For affected interactions, verify desktop/mobile behavior with real keyboard and wheel input, including visible focus, scroll boundaries, overlay cleanup, stacking, and reduced motion.
- For asset changes, verify a fresh production preview. A successful build or HTTP 200 alone does not prove an image exists: an HTML fallback can mask a missing asset.
