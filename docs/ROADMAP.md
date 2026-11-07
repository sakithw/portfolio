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
| 2 — Responsive accessible UI | **Complete for local Chromium** | Desktop, tablet and mobile layouts; semantic sections; functional navigation and command palette. The responsive sweep covers 320–1600px and 6 viewport/DPR cases; Lighthouse accessibility is 100 on desktop and mobile. Assistive technology and physical devices still need human review. |
| 3 — Original cinematic scene | **Implemented and locally calibrated** | Original geometry laptop, GSAP ScrollTrigger, measured DOM texture, instanced keyboard, resource disposal and context-loss fallback. Sampled transitions and endpoint pass in Chromium; low-power and cross-browser feel need device review. No Jonathan Jesni code or assets were reused. |
| 4 — Laptop-to-Projects handoff | **Complete for tested Chromium sizes** | Capture hash and geometry are current. Figma final Projects geometry matches within the visual test tolerances; mirrored heading alignment stays within 0.75 CSS pixels at four transition samples. KF-02/KF-03 remain storyboard guidance because their positions disagree with the final frame. |
| 5 — Interactions and polish | **Complete for local implementation** | Command palette, keyboard focus return, skip link, mobile menu, project routes, reduced-motion, unsupported-WebGL and context-loss fallbacks pass E2E checks. Project previews remain disclosed concept art; unverified claims were removed. |
| 6 — Quality and device checks | **Automated local checks complete** | Lint, TypeScript, production build, 14 Playwright checks, 6 viewport-specific skips, visual/DPR sweep, npm audit and local Lighthouse pass. Physical iOS/Android, Safari/Firefox and screen-reader review remain open. |
| 7 — Release preparation | **Prepared locally; publication gated** | Vercel Node 24 configuration and deployment guide are ready. Production routes return HTTP 200. Do not connect, push or deploy until product evidence, public profile/contact content and owner approval are confirmed. |

## Content and publication gates

- [ ] Confirm Seek and extension features, technology stacks, source repositories and release links.
- [x] Keep conceptual previews explicitly labeled and remove unverified product status/platform claims.
- [ ] Verify Seek and extension features, technology stacks, source repositories, release URLs and real screenshots.
- [ ] Confirm final public biography, contact method and résumé destination.
- [x] Check reduced motion, unsupported WebGL, WebGL context loss, keyboard navigation and contrast in local Chromium.
- [x] Calibrate the laptop screen-to-DOM heading and final Projects layout against the tested Figma frame.
- [ ] Review with assistive technology and on real mobile/low-power devices and Safari/Firefox.
- [x] Prepare Vercel settings documentation and declare the Node 24 runtime; no project/account has been connected.
- [ ] Obtain final release approval before connecting, pushing or deploying.

See [`PROGRESS.md`](PROGRESS.md) for the checks run and [`FIGMA_IMPLEMENTATION_HANDOFF.md`](FIGMA_IMPLEMENTATION_HANDOFF.md) for the design contract.
