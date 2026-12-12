# Obsidian 2.0 — Round 03 execution plan

## Scope

The overnight autopilot brief refers to a complete Round 03 specification, but no separate Round 03 specification was present in the repository or supplied attachment. This plan follows the brief's ordered priorities and the existing Figma handoff, cinematic storyboard, and motion architecture. Existing calibrated Projects geometry remains the visual contract.

## Starting point

- Branch `main`, starting commit `93b9fc9`, clean working tree.
- One R3F laptop scene spans the desktop hero through the Projects handoff.
- Chapters 03–06 have factual project pages, an architecture map, a scroll-linked Journey, and a GitHub finale, but remain less developed than Chapters 01–02.
- Mobile keeps semantic content and the CSS laptop fallback without a dedicated scroll scene.
- Prior verification records a 46-pass/10-skip four-browser matrix and a six-case visual sweep. Physical devices, actual Safari, assistive technology, frame pacing, and GPU memory remain unverified.

## Milestones

### 1. Project Universe and Journey continuity

- **Implemented and locally verified:** add a factual project selector using the existing verified project data, keep case-study links direct, and connect verified Journey milestones to their case studies.
- The selector is below the calibrated Projects cards so it does not change the measured laptop-to-Projects heading/card geometry.
- Desktop/mobile Playwright checks pass; browser screenshots are under `audit/evidence/round03/`.

### 2. Engineering Lab interaction

- **Implemented:** add a keyboard-operable runtime-profile explainer for capable desktop, touch/tablet, reduced-motion and unsupported-WebGL paths.
- Its copy explicitly says it is a selectable model, not a device detector; the four profile details mirror the actual runtime paths.
- Desktop/mobile Chromium and WebKit checks pass. Eight full-viewport desktop/mobile captures are in `audit/evidence/round03/`; they were taken with installed Chrome after the intro overlay detached and recorded zero page errors.

### 3. Mobile story and Finale

- Existing mobile work already uses a CSS laptop, native scroll, vertical Journey progress and a CSS aperture; new content keeps that path free of WebGL.
- **Partially complete:** verified Journey nodes now navigate to their case studies. No additional finale contact method was added because no owner-approved email/resume destination is available.
- Further chapter-specific mobile motion and visual review on physical devices remain open.

### 4. Release-quality verification

- `npm run lint` and `npm run typecheck` pass (lint retains four pre-existing warnings in `.github/modernize/.runtime/agent-hooks/guardModernizeDelegation.mjs`).
- `npm run build` passes on Next.js 16.4.5; `/`, `/projects/seek`, and `/projects/auto-downloader` returned HTTP 200 from the production preview at `127.0.0.1:3000`.
- Focused desktop/mobile Chromium tests pass for Project Universe, Journey links, responsive Lab controls and command-palette keyboard flow.
- Full browser matrix: 38 passed, 17 failed, 9 skipped. WebKit passed its applicable checks; Firefox contexts crashed. One desktop Chromium palette run timed out in the full matrix after passing in focused runs. Details are in the Round 03 progress log.
- Eight desktop/mobile chapter screenshots are saved under `audit/evidence/round03/` with no page errors during capture.
- Latest production build and route smoke pass; the existing production preview responds on `127.0.0.1:3000`. Commits: `f931cf7` (implementation and initial evidence), `72c5651` (keyboard checks and final viewport screenshots). No push or deploy.

## Acceptance checks

- No invented project facts, dates, metrics, links, or screenshots.
- Projects handoff geometry remains within the existing visual assertions.
- All new interactions work by keyboard and on touch layouts.
- Reduced motion keeps content and links usable.
- No additional WebGL canvas is introduced.
- Existing Projects geometry remains within the visual assertions; the new selector sits below those cards.
- All automated claims are tied to a command result or captured browser evidence.
