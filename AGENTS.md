# Agent instructions — Obsidian Portfolio

## Objective
Build an original, refined and accessible personal developer portfolio for Sakith Wijesinghe. Visual identity: "Obsidian" — dark graphite, off-white typography, restrained lime accents, tasteful 3D, dramatic but intentional motion.

## Source of truth and mandatory discovery
- Figma: https://www.figma.com/design/8hd7sFkwoZfQvpt1t2QhOO
- Read `docs/FIGMA_IMPLEMENTATION_HANDOFF.md` and `docs/ROADMAP.md` first.
- Use the connected Figma tool to inspect actual frames, reusable components, styles and tokens. Do not infer uninspected details from a screenshot.
- Desktop: Figma page 04 (`5:2`); motion specification page 05 (`7:2`); mobile page 06 (`11:2`); tablet page 07 (`13:2`); handoff page 09 (`28:2`).
- Figma navigation is a prototype, not real WebGL/GSAP animation. Do not claim otherwise.

## Strict rights boundary
- Jonathan Jesni's project `Jonathan-Jesni/portfolio-ver-2` is a **behavior and technique reference**, not a licensed codebase for this repository.
- Do not clone, paste, import, bundle, download or redistribute reference shaders, GLB/models, images, fonts or source code unless their license/permissions explicitly allow it. Verify every dependency and asset.
- If permission is unclear, implement the relevant effects independently using original assets. Keep attribution where needed.

## Engineering priorities
1. Reproduce the approved Obsidian hierarchy in responsive HTML/CSS with reusable components, tokens and real semantic structure.
2. Implement keyboard-first navigation, a real command palette, accessible menu, functional links and focus states.
3. Add cinematic 3D only after the UI can function without WebGL, with predictable scroll semantics.
4. Match the approved laptop-to-Projects handoff. Define measurable scene and DOM coordinates; generate/update any needed matching texture after changes. Do not assume `capture:header` exists until this project implements it.
5. Provide smooth fallback for `prefers-reduced-motion`, touch devices and browsers without WebGL.
6. Optimize the WebGL scene, asset sizes, startup loading, and hydration while maintaining a responsive experience.
7. Never publish invented achievements, fake download metrics or placeholder contact info; confirm content before release.

## Workflow for every task
- Explain what will be changed, why, how it works, and how to verify it in beginner-friendly language.
- Present a short plan, implement only the agreed milestone, test and self-review with screenshots where useful.
- Keep changes reviewable; commit each completed logical task on the current `main` branch. Do not create feature branches or pull requests unless requested.
- Do **not** push to remote unless the user explicitly asks. Never silently deploy or change repository visibility.
- Do not rewrite or delete approved UI/motion behavior casually; flag tradeoffs and seek approval for major visual deviations.
- Keep dependencies minimal, document rationale, and add meaningful tests as systems are added.

## Current phase
**Local implementation baseline is in place.** Continue with verified project content, animation alignment, accessibility and real-device review before any release work. Do not publish invented claims, deploy, or change repository visibility without explicit user approval. Keep work reviewable and commit completed logical tasks on `main`; do not push unless the user explicitly requests it.

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->
