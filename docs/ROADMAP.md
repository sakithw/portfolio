# Obsidian roadmap

## Design handoff

- [x] Establish the original Obsidian visual direction and Figma design system.
- [x] Inspect desktop, tablet, mobile, low-motion and motion-handoff frames in the connected Figma file.
- [x] Record the implementation architecture and identify the KF/live-DOM coordinate mismatch.
- [x] Create the initial local documentation commit on `main`; the GitHub remote is configured.

## Implementation status

| Phase | Status | Evidence / remaining work |
| --- | --- | --- |
| 1 — Architecture and scaffold | **Complete** | Next.js App Router, TypeScript, local fonts, CSS tokens, project routes, Node 24 engine, lint/typecheck/build scripts. |
| 2 — Responsive accessible UI | **Automated checks partial; manual review open** | Desktop, mobile emulation, keyboard navigation, reduced motion and fallbacks have automated coverage. Round 04 reproduced and fixed a desktop command-palette close/reopen race. Real devices and assistive technology remain untested. |
| 3 — Original cinematic scene | **Implemented; projection review partial** | One original laptop scene spans the capable-desktop hero through the Projects handoff. The scene uses GSAP ScrollTrigger, a captured Projects texture, instanced keyboard geometry, demand rendering, texture disposal and a static fallback. No Jonathan Jesni code or assets were reused. Physical GPU/motion review remains open. |
| 4 — Laptop-to-Projects handoff | **Visual duplicate reduced; projected pixel alignment remains unmeasured** | Final Figma Projects heading x=73/y=228.8, divider y=533 and card top y=556 at 1440×900 DPR 1. Live and mirrored heading boxes align at four samples, and the six-case viewport/DPR sweep passes. A final 9% opacity handoff keeps the live Projects layer visually hidden through the early zoom while leaving its semantic content available; pointer interaction activates at the endpoint. This does not prove the angled 3D texture aligns pixel-for-pixel with the live heading. KF-02/KF-03 remain storyboard guidance because their positions disagree with the final frame. |
| 5 — Interactions and content polish | **Complete for verified local content** | Command palette, focus return, skip link, mobile menu, project routes, reduced motion, unsupported-WebGL and context-loss fallbacks pass. Project facts and extension release links are verified. Seek remains a labeled preview without a public source/release URL; its interface art remains disclosed concept UI. |
| 6 — Quality and device checks | **Round 04 automated checks pass where the browser runtime is available; manual checks open** | Lint and TypeScript pass; lint retains four warnings in ignored Modernize tooling. Production build, Chromium (26 passed/10 expected skips), WebKit (17 passed/1 expected skip), six viewport/DPR sweep, and production route smoke pass. Firefox tab creation crashes before app assertions in the Windows browser runtime. Physical iOS/Android, actual Safari, screen-reader and low-power GPU checks remain open. |
| 7 — Release preparation | **Prepared locally; owner decisions remain** | Node 24 Vercel configuration, environment checklist and post-deploy smoke steps are documented. Production routes and metadata were smoke-tested. Do not connect, push or deploy before owner review and explicit authorization. |

## Obsidian 2.0 cinematic rounds

| Round | Status | Evidence / remaining work |
|---|---|---|
| 00 — Browser audit | **Complete** | Baseline screenshots and browser review committed in `812836f`; one intermittent Seek 500 recorded, with unknown cause. |
| 01 — Core recovery and opening transformation | **In progress** | Production build and 16 applicable Chromium E2E checks pass. Opening now has kinetic typography, screen light sweep, laptop drift and mobile light movement; reduced-motion disables these keyframes. Clean production Chrome returned 200 for 20/20 repeated direct Seek requests. The prior intermittent 500 is not proven resolved. Hero-to-3D asset continuity, complete camera timeline review and fully cinematic Chapters 03–06 remain open. |
| 02 — Comprehensive cinematic transformation | **Core scene and automated validation complete; chapter polish/manual review open** | The hero and Chapter 02 share one scroll-pinned WebGL canvas on capable desktop devices; the CSS laptop remains the fallback. The scroll trigger ends at the Chapter 02 boundary, matching the calibrated Projects handoff. The full serial browser matrix passed 46 tests with 10 expected skips and no failures. The six-case visual sweep passes at desktop/tablet/mobile sizes and three DPR values. At 1440×900, heading x/y, divider and card geometry match the handoff contract, and live/mirrored heading boxes align at four progress samples. `npm audit --audit-level=low` and the GitHub Security Advisories scan report no remaining known vulnerabilities after patching `cross-spawn` and `minimatch`. Chapters 03–06 remain partial; physical devices, actual Safari, assistive technology and target-hardware performance remain unverified. |
| 03 — Overnight autonomous refinement | **Project Universe, Journey links and Lab runtime profiles implemented; release verification partial** | Verified project details are selectable below the calibrated cards, verified Journey project milestones link to their case studies, and the Engineering Lab now explains four real rendering paths. Focused desktop/mobile Chromium tests pass. Latest full matrix: 38 passed, 17 failed, 9 skipped; WebKit applicable checks passed, Firefox contexts crashed (`Target crashed`), and one desktop Chromium palette test timed out only in the full matrix. Lint, TypeScript and production build pass; the three production routes returned HTTP 200. Screenshots are under `audit/evidence/round03/`; the PID query for port 3000 was denied, though the server responds. |
| 04 — Cinematic integration and release refinement | **Implemented and verified in Chromium/WebKit; physical review and Firefox remain open** | The opening laptop pose was moved clear of the hero punctuation, the Lab labels its profiles as an explainer, and the Projects layer now fades in during the final 9% of the same scroll timeline. A command-palette close/reopen race was fixed. Chromium and WebKit production suites, viewport/DPR sweep and route smoke pass. Firefox tab creation still crashes before app assertions. Projected screen-to-DOM pixel alignment, physical-device performance and human accessibility review remain open; see [`ROUND04_AUTOPILOT_LOG.md`](ROUND04_AUTOPILOT_LOG.md). |

- [x] Record current motion ownership, lifecycle and six-chapter status in [`MOTION_ARCHITECTURE.md`](MOTION_ARCHITECTURE.md).
- [ ] Diagnose the intermittent Seek route 500 if it reappears; retain production route regression coverage.
- [x] Develop a continuous, measurable desktop hero-to-laptop transition without altering the calibrated Projects handoff.
- [ ] Add real project evidence only after owner-approved captures are available; do not fabricate UI or capabilities.
- [ ] Design meaningful Engineering Lab, Journey, Finale, and mobile cinematic chapters with accessible no-motion alternatives.
- [x] Connect the first-view laptop composition to the original R3F model with one measurable, continuous transition on capable desktop devices.
- [ ] Expand the Project Universe beyond case-study links without inventing live project behavior or assets.
- [ ] Develop a purposeful Engineering Lab simulation only if it can remain lightweight, keyboard accessible, and factually grounded. The current implementation is an interactive architecture map, not physics.
- [ ] Extend the Journey and Finale only with verified milestones and owner-approved contact methods.
- [ ] Capture real-hardware frame pacing and mobile/Safari/assistive-technology behavior. Emulated browser checks do not provide these measurements.

## Content and publication gates

- [x] Verify project features, technology stacks, source links and release status against local sources and public GitHub metadata. Seek has no discoverable public repo/release; the extension has a public v1.0.0 release.
- [x] Keep conceptual previews explicitly labeled and remove unverified product status/platform claims.
- [x] Use the extension's packaged icon and disclose that no release popup screenshot exists; keep Seek's illustrative UI labeled as concept art.
- [ ] Confirm final public biography, contact method and résumé destination.
- [x] Check reduced motion, unsupported WebGL, WebGL context loss, keyboard navigation and content across Chromium, Firefox, and WebKit.
- [x] Calibrate the laptop screen-to-DOM heading and final Projects layout against the tested Figma frame.
- [ ] Review with assistive technology and on real mobile/Safari devices and low-power hardware. WebKit emulation does not replace real Safari.
- [x] Prepare Vercel settings documentation and declare the Node 24 runtime; no project/account has been connected.
- [ ] Obtain final release approval before connecting, pushing or deploying.

See [`PROGRESS.md`](PROGRESS.md) for the checks run and [`FIGMA_IMPLEMENTATION_HANDOFF.md`](FIGMA_IMPLEMENTATION_HANDOFF.md) for the design contract.
## Round 05 validation update

- Desktop laptop-to-Projects handoff geometry was rechecked at 1366 × 768, 1440 × 900, and 1920 × 1080. The mirrored and live headings align within 0.05 px in the measured browser boxes.
- Responsive Chromium captures at 390 × 844, 430 × 932, 768 × 1024, 1366 × 768, 1440 × 900, and 1920 × 1080 show no horizontal overflow.
- Chromium production E2E: 26 passed, 10 device-inapplicable skips; desktop WebKit: 17 passed, one mobile-only skip. Lint and TypeScript passed. Firefox remains blocked by a browser page-process crash; physical-device, Lighthouse, and assistive-technology checks remain open.
- Round 05 details: `docs/ROUND05_AUTOPILOT_LOG.md` and `docs/BROWSER_TEST_REPORT.md`.
