# Browser test report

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
