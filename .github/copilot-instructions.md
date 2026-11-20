# Sania Anjum Portfolio — Engineering & Design Instructions

## 1. Core Mandate (Anti-"AI Slop")
Implement the Figma design with strict visual fidelity across Desktop (`1440px`) and Mobile (`393px`).
NEVER redesign sections into generic SaaS templates, purple/blue gradient cards, excessive glassmorphism, skill progress bars, or tall stacked mobile cards.

## 2. Stack & Performance
- Framework: Astro (static output) + Tailwind CSS + Semantic HTML + minimal client JS.
- Animations: Lenis (smooth scroll) + GSAP ScrollTrigger.
- Animate ONLY GPU-composited properties (`transform`, `opacity`).
- Wrap all parallax and floating motion in `@media (prefers-reduced-motion: no-preference)`.
- Keep mobile parallax minimal or disabled below `768px` to avoid scroll jank.
- Use `loading="lazy"` and `decoding="async"` on all images below the hero.

## 3. Exact Design Tokens
- Canvas: `#F6F7F9`
- Elevated Surface: `#FFFFFF`
- Obsidian Contrast Surface: `#0D1219` (inner cards `#131B26`, borders `#1E293B` / `#243247`)
- Primary Ink: `#0F141B`
- Secondary Ink: `#52606D` / `#475569`
- Hairline Border: `#DCE3EC` / `#E2E8F0`
- Chemistry Signal (Verified): `#0F766E` (tint `#E6F4F1`, dark-mode accent `#2DD4BF` / `#5EEAD4`)
- AI & Data Signal (Developing): `#2E47C2` (tint `#EBF0FF`, dark-mode accent `#60A5FA` / `#93C5FD`)

## 4. Typography
- Display / Headings: `Inter Tight` (500, 600)
- Selective Editorial Accent Words: `Instrument Serif` (Italic 400 — used only on accent phrases in headings)
- Body & UI: `IBM Plex Sans` (400, 500)
- Metadata, Indices & Status Pills: `IBM Plex Mono` (400, 500)

## 5. Strict Factual Integrity Rules
- NEVER invent certifications, credential IDs, completion dates, university names, project instruments, or fake findings.
- Certifications are NOT completed yet. Cisco Networking Academy, IBM SkillsBuild, Microsoft Learn, NPTEL, and HubSpot Academy MUST only be labeled as planned / in-progress learning tracks—never completed certifications.
- Keep bracketed `[Add ...]` placeholders cleanly stored in `src/data/profile.ts` until real facts are provided.
- Verified Contact Links:
  - Email: `mailto:saniaa1230@gmail.com` (also support subtle click-to-copy feedback)
  - LinkedIn: `https://www.linkedin.com/in/sania-anjum` (`target="_blank" rel="noopener noreferrer"`)

## 6. Responsive Layout Rules
- Mobile (`393px`) Hero MUST keep the side-by-side split hierarchy (text left, seamlessly blended portrait right) rather than stacking into a tall vertical block.
- Hero portrait (`public/assets/hero/hero-portrait.png`) MUST blend seamlessly into `#F6F7F9` using CSS gradient edge masks—no card border or box around the portrait.
- Keep all mobile sections compact; avoid oversized vertical cards.