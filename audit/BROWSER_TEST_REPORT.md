# Browser test report

## Round 04 follow-up (13 December 2026)

- Installed Google Chrome under Playwright captured the optimized localhost build at 1440×900, plus 1200/1280/1600 desktop, 768 tablet and 390/430 mobile opening viewports. Scroll-progress captures use instant scrolling and sample the same 0–1 range as the production visual script. No browser console errors or failed requests were observed during the corrected desktop progress capture.
- The opening laptop now clears the hero punctuation in the screenshot. During the late 3D zoom, the captured Projects texture and live Projects HTML are both visible for part of the sequence. The existing alignment test compares the live heading to a hidden HTML mirror; it does not measure projected WebGL pixels. The final canvas opacity is zero at progress 1. This is not a verified pixel-perfect screen-to-DOM transition.
- Desktop/mobile Chromium command-palette regression after the state-race fix: 2/2 passed. The preceding full Chromium run had 24 passed, 1 failed palette close/reopen case, and 9 expected skips; full post-fix Chromium results are recorded in the Round 04 execution log.
- Firefox 159 failed before application assertions when its tab/content process crashed (`Failed to launch tab subprocess @SB::LA::SpawnTarget`, then `browserContext.newPage: Target crashed`). Version matched the installed Playwright browser manifest. This is an environment-limited result, not a passing Firefox test.
- A WebKit run was started concurrently with another Playwright command. Two tests reached `browserContext.close: ENOENT` while the shared `test-results/.playwright-artifacts-*` trace files were missing. These are concurrent test artifact collisions, so that run does not provide a reliable complete WebKit result; serial verification is recorded separately.
- Viewport captures are browser emulation. No real Safari, physical device, assistive technology, GPU memory or frame-rate test was performed. Figma was unavailable through the connected tool; checked-in measurements were used.
- Corrected captures: `evidence/round04/`. Detailed test status: [`../docs/ROUND04_AUTOPILOT_LOG.md`](../docs/ROUND04_AUTOPILOT_LOG.md).

### Final Round 04 verification

- Chromium production E2E on `127.0.0.1:3001`: 26 passed, 10 expected device-specific skips.
- Playwright WebKit production E2E, serial: 17 passed, 1 expected mobile skip.
- Production visual sweep: all six configured viewport/DPR cases and static Projects geometry assertions passed.
- Production route smoke: homepage, both case-study routes, `/icon.svg` and `/assets/projects-header.png` returned HTTP 200.
- Browser captures for six desktop chapters, selected mobile chapters, both case studies, command palette and scroll progress recorded zero console/page errors and failed requests. Firefox remains unverified because the browser runtime crashes before creating a tab.
- Port 3000 was occupied by PID 32108, but Windows denied process identity queries. That process was left running; this project's optimized server was started on port 3001.

**Run:** 12 December 2026, local optimized production build, branch `main` at `e08a348`.

## Connection and method

- The CUA/connected Chrome tool failed to initialize twice (`windows sandbox failed: helper_unknown_error: setup refresh had errors`). No connected desktop browser session was available.
- Fallback: installed Google Chrome controlled by the repository's installed Playwright package. This is real Chromium rendering, but headless automation is not the user's interactive Chrome window.
- Local server: `next start`, `127.0.0.1:3000`; homepage and project routes inspected.
- Reference: `https://www.jonathanjesni.com/` opened in the same browser, HTTP 200, title “Jonathan Jesni: AI & Systems Developer”. The browser exposed a renderer initialization log and WebGL canvas. Its lazy/canvas full-page screenshot was incomplete; no full-motion quality conclusion is claimed.

## Viewports and results

| Target | Browser setup | Result |
|---|---|---|
| Desktop | 1440×900, DPR 1, Chrome/Playwright | Home 200; canvas count 1; all homepage sections and project links enumerated; full-page and hero captures saved. |
| Mobile | 390×844, DPR 1, mobile/touch emulation | No horizontal overflow; canvas count 0; menu opened with `aria-expanded=true`; screenshot saved. |
| Reduced motion | Mobile page with `prefers-reduced-motion: reduce` emulated | Canvas count 0. |
| Seek detail | Direct route | First broad sweep recorded 500/page exception; fresh-page retry recorded 200 and full verified content. Intermittent; unresolved. |
| Auto Downloader detail | Direct route | HTTP 200; title, content and source/release links present. |
| Command palette | Desktop Ctrl+K then Escape | Dialog opened with destinations and closed on Escape. |
| Reference desktop | 1440×900 Chromium | HTTP 200; five sections and one canvas detected; full interaction/motion not validated. |

Automated browser event capture in the broad sweep: 0 console errors, 1 page exception (`Unexpected end of JSON input`), 0 failed requests. The exception coincided with the intermittent Seek route error. The retry's detail view was successful.

## Visual evidence

- `evidence/desktop-home.png` — full local homepage, including laptop scene and remaining sections.
- `evidence/desktop-hero.png` — local initial viewport.
- `evidence/mobile-home.png` — full local mobile page.
- `evidence/mobile-menu.png` — mobile menu open state.
- `evidence/seek.png` — project detail screenshot (successful direct retry).
- `evidence/auto-downloader.png` — extension detail screenshot.
- `evidence/reference-home.png` — reference full-page capture; incomplete for canvas/lazy content and not used to score motion.
- `evidence/browser-results.json` — machine-collected route, viewport, DOM, and browser error summary.

## Not tested / limitations

- Connected Chrome extension failed as above; no claims about user-profile browser state.
- No physical laptop/tablet/phone, real touch gesture, Safari, Firefox, assistive technology, or screen-reader test in this audit.
- No measured FPS, GPU memory, long-session leak, network throttling, or low-power device result.
- Desktop scroll was sampled at six document positions with pauses, not filmed or instrumented at a true continuous frame rate. Fast/reverse scroll smoothness therefore remains unverified.
- Reference keyboard, carousel, menu, project interactions, mobile layout, and full scroll choreography were not exhaustively tested. Full-page screenshot was visibly incomplete because WebGL/lazy content does not capture as a static full-page image.
- Figma was not available through the connected design tool in this session; visual comparison relies on checked-in handoff measurements, not fresh file inspection.
