# Agent instructions — Sakith Wijesinghe Portfolio

## Objective
Build an original, refined and accessible personal developer portfolio for Sakith Wijesinghe. Visual identity: "V7", a monochrome, cinematic studio film driven by scroll.

## Source of truth and mandatory discovery
- Read `docs/V7_CINEMATIC.md` first. It describes the approved design, which replaced the Obsidian/Figma design.
- The approved visual target is the owner's V7 film. It is not in this repository; do not add it or its source archive.
- Other design documents in `docs/` and `audit/` are historical.
- Do not alter, regenerate or rotate the owner's portrait.

## Strict rights boundary
- Jonathan Jesni's project `Jonathan-Jesni/portfolio-ver-2` is a **behavior and technique reference**, not a licensed codebase for this repository.
- Do not clone, paste, import, bundle, download or redistribute reference shaders, GLB/models, images, fonts or source code unless their license/permissions explicitly allow it. Verify every dependency and asset.
- If permission is unclear, implement the relevant effects independently using original assets. Keep attribution where needed.

## Engineering priorities
1. Preserve the approved V7 composition in responsive HTML/CSS with reusable components, tokens and real semantic structure.
2. Keep navigation keyboard-first, with an accessible menu, functional links, dialogs that return focus, and visible focus states.
3. Keep scenes driven by scroll position so they play identically forwards and backwards.
4. Keep per-frame work in `lib/cinematic`, outside React renders.
5. Provide a complete still page for `prefers-reduced-motion`, very small screens and browsers without JavaScript.
6. Optimize asset sizes, startup loading and hydration while maintaining a responsive experience.
7. Never publish invented achievements, fake download metrics or placeholder contact info; confirm content before release.

## Workflow for every task
- Explain what will be changed, why, how it works, and how to verify it in beginner-friendly language.
- Present a short plan, implement only the agreed milestone, test and self-review with screenshots where useful.
- Keep changes reviewable; commit each completed logical task on the current `main` branch. Do not create feature branches or pull requests unless requested.
- Do **not** push to remote unless the user explicitly asks. Never silently deploy or change repository visibility.
- Do not rewrite or delete approved UI/motion behavior casually; flag tradeoffs and seek approval for major visual deviations.
- Keep dependencies minimal, document rationale, and add meaningful tests as systems are added.

## Current phase
**The V7 cinematic design is in place locally.** Continue with owner content review and real-device review before any release work. Do not publish invented claims, deploy, or change repository visibility without explicit user approval. Keep work reviewable and commit completed logical tasks on `main`; do not push unless the user explicitly requests it.

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->
