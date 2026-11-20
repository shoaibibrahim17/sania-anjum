---
name: figma-to-astro
description: Inspect Figma frames via MCP and implement responsive Astro + Tailwind sections with pixel fidelity, parallax animations, and browser verification.
---

# Figma-to-Astro Section Implementation Workflow

Follow this exact sequence whenever implementing or refining a portfolio section:

## Step 1: Inspect Both Viewports in Figma via MCP
1. Fetch the target section's Desktop (`1440px`) and Mobile (`393px`) frames from the connected Figma MCP server.
2. Record exact layout geometry, padding, font sizes, line heights, border radii, and colors.
3. Verify layer hierarchy—specifically noting blend masks (`Portrait / Blend-Overlays`, `Genomic / Blend-Overlays`) so image edges fade cleanly into `#F6F7F9` or `#0D1219`.

## Step 2: Centralize Content in `src/data/profile.ts`
- Move all text copy, tags, and `[Add ...]` placeholders into typed exports in `src/data/profile.ts`.
- Never fabricate missing academic details, instruments, findings, or completed certifications.

## Step 3: Build the Astro Component
- Create/update the section component in `src/components/`.
- Use semantic landmarks (`<header>`, `<main>`, `<section id="...">`, `<footer>`) and proper heading hierarchy (`h1` only in Hero, `h2` per section).
- Match Figma spacing and responsive side-by-side mobile grids accurately.
- Wire local assets from `/assets/hero/` and `/assets/3d/`.

## Step 4: Wire Parallax & Motion (`src/scripts/animations.ts`)
- Apply GSAP ScrollTrigger animations scoped cleanly to the section:
  - Subtle `1px` hairline reveal (`scaleX(0 -> 1)`).
  - Masked baseline headline reveal.
  - GPU-composited scroll parallax on 3D renders (`3d-metal-complex.webp`: gentle float + ±5deg scroll rotation; `3d-genomic-wave.webp`: subtle y-parallax + 1.0→1.06 scale).
- Gate all animations behind `window.matchMedia('(prefers-reduced-motion: reduce)').matches === false`.

## Step 5: Visual Verification Checklist
Before finishing a section, start or inspect the dev server (`npm run dev`) and verify at **both `1440×900` and `393×844`**:
- Zero horizontal overflow (`scrollWidth <= clientWidth`).
- Portrait and 3D renders blend cleanly with no hard rectangular edges.
- Text contrast passes WCAG AA on both `#F6F7F9` and `#0D1219`.
- All links (`mailto:saniaa1230@gmail.com`, LinkedIn, anchor jumps) are keyboard-focusable and functional.