# Obsidian 2.0 — Round 04 execution log

**Date:** 13 December 2026
**Branch:** `main`
**Scope:** Cinematic integration, release refinement and browser QA. Local work only; no push or deployment.

**Implementation commit:** `9955f6a` — `feat: refine cinematic Projects handoff`.

## Starting point and architecture

Round 04 began from the existing Round 03 implementation on `main`. The prompt's premise that the CSS hero laptop and 3D laptop were separate was stale: `CinematicExperience` already owns one sticky R3F canvas and one GSAP ScrollTrigger progress value across the desktop hero and Chapter 02, with Projects as the endpoint. This round preserved that single-scene model.

The source tree and existing motion code were reviewed, including the hero/project components, `LaptopScene`, `CinematicExperience`, `CinematicNarrative`, the architecture map, project explorer, CSS fallback, E2E coverage, visual measurement script, and the Round 02/03 evidence. The local Next.js 16 server/client component guidance was read before source edits. No new dependency or reference-site code/asset was added.

The connected Figma integration was not available in this session, and the browser tool could not open the Figma design URL. Round 04 therefore uses checked-in Figma handoff measurements only; it does not claim fresh Figma inspection. The approved final Projects geometry remains heading x=73/y=228.8, divider y=533 and card top y=556 at 1440×900 DPR 1.

## Changes

- Shifted only the opening laptop pose right by 0.15 world units. Browser comparison at the opening showed the laptop edge crowding the hero's final punctuation; the new pose leaves a visible gap. The later Chapter 02/Projects endpoint formula is unchanged.
- Clarified the Engineering Lab profile picker as an explanatory model. It does not detect or reconfigure the visitor's live rendering mode.
- Fixed a real command-palette close/reopen race. A delayed native dialog `close` handler could set React state back to closed after Ctrl+K reopened it. Explicit cancel/close interactions still close the dialog; the close event now only restores focus.
- Added a final 9% opacity crossfade for live Projects. It stays in the accessibility tree but has pointer events disabled until the endpoint, which prevents the live heading from appearing beneath the matching heading on the laptop texture early in the zoom.
- Added regression checks that rapid forward/reverse scroll attempts keep one desktop canvas connected and that Projects content transitions from opacity 0 to 1 at the handoff.
- Captured corrected production browser screenshots at the normalized ScrollTrigger positions 0, .25, .50, .75, .82, .91, .98 and 1. The capture disables CSS smooth scrolling before changing position. Responsive opening captures cover 1200, 1280, 1440 and 1600 desktop widths, 768 tablet, and 390/430 mobile widths.

## Visual findings and limits

- The opening pose clears the hero punctuation in the installed Chrome capture.
- The live Projects layer remains at zero opacity through progress .82, begins its crossfade at .91, reaches about .89 at .98, and reaches 1 as the canvas opacity reaches 0 at progress 1. Corrected screenshots show the screen image carries the heading before the live DOM appears. The HTML handoff mirror and live heading boxes align, but existing checks do not project the texture heading from 3D coordinates or prove pixel-level alignment.
- The visual sweep's geometry assertions cover the live and mirrored DOM boxes at .82, .91, .98 and 1. They do not measure projected WebGL pixels.
- No real device, assistive technology, GPU memory or frame-rate measurement occurred. Desktop, tablet and phone images are browser emulation.
- No new Lighthouse or Core Web Vitals run was made in Round 04; earlier Lighthouse scores are historical lab results, not measurements of the final handoff change.
- Figma was not freshly read. No changes to the approved final Projects measurements were made.

## Browser and verification results

- Production visual sweep: passed the six checked-in viewport/DPR cases (desktop 1440 DPR 1, 1280 DPR 2, 1600 DPR 1.5; tablet 834 DPR 2; mobile 390 DPR 3 and 320 DPR 2). Figma static Projects geometry checks passed.
- Final production Chromium suite: 26 passed, 10 expected viewport-specific skips. It includes the live Projects crossfade, single canvas, reverse/rapid scroll, resize/capability changes, WebGL/context-loss fallbacks, reduced motion, menu, keyboard, content and route checks.
- Final serial desktop WebKit suite: 17 passed, 1 expected mobile-specific skip. An earlier concurrent run produced `ENOENT` trace artifacts because two Playwright processes wrote into the shared temporary artifact folder; serial verification passed after that collision.
- Firefox 159 direct browser probe failed before app assertions: launch/context succeeded, but Firefox could not create the tab/content process (`Failed to launch tab subprocess @SB::LA::SpawnTarget`, `RenderCompositorSWGL failed mapping default framebuffer`, followed by `browserContext.newPage: Target crashed`). The browser version matches the installed Playwright manifest. Do not disable its sandbox as a workaround.
- Final lint, TypeScript and production build passed. Lint reported four pre-existing warnings in ignored `.github/modernize/.runtime/agent-hooks/guardModernizeDelegation.mjs`.
- Production route smoke: `/`, `/projects/seek`, `/projects/auto-downloader`, `/icon.svg` and `/assets/projects-header.png` returned HTTP 200. Installed versions: Node v24.14.1 and npm 11.11.0.
- The prior progress log references `node tests/run.mjs` for extension tests, but that path is absent in this checkout (`MODULE_NOT_FOUND`) and `package.json` defines no extension test script. No extension source suite was available to rerun here.
- The first screenshot batch sampled smooth-scroll intermediate positions and was discarded. Corrected captures use explicit instant scrolling and the same scroll boundaries as `scripts/verify-visual.mjs`.

## Server and local review

Port 3000 returned `EADDRINUSE`. `netstat` showed listener PID 32108, but `Get-CimInstance` and `tasklist` both returned `Access denied`, so its owner could not be verified and it was left untouched. The optimized preview is running on `127.0.0.1:3001` for manual review.

## Remaining Round 04 work

1. Keep the Firefox tab-process failure classified as infrastructure-limited; real Safari, physical devices, assistive technology and target-hardware performance review remain open.
2. Continue camera-to-DOM projected alignment refinement only with measured browser evidence and preserve the approved 3D transition.
3. Identify the process occupying port 3000 if that exact URL is required. It was not stopped because Windows denied process identity access.
4. Commit this QA/roadmap record locally after verifying the implementation commit and final working tree; do not push or deploy.

## Evidence

Screenshots of all six chapters, mobile views, project routes, palette and corrected progress states: [`../audit/evidence/round04/`](../audit/evidence/round04/). `chapter-capture-results.json` and `handoff-measurements.json` record viewport/scroll values and zero console/page errors or failed requests in the captures.
Visual sweep output: `../audit/evidence/round03/visual-sweep.json` (updated by `npm run test:visual`).
Architecture record: [`MOTION_ARCHITECTURE.md`](MOTION_ARCHITECTURE.md).
Roadmap: [`ROADMAP.md`](ROADMAP.md).
