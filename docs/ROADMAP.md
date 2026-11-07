# Obsidian roadmap

## Design handoff

- [x] Establish the original Obsidian visual direction and Figma design system.
- [x] Inspect desktop, tablet, mobile, low-motion and motion-handoff frames in the connected Figma file.
- [x] Record the implementation architecture and identify the KF/live-DOM coordinate mismatch.
- [x] Create the initial local documentation commit on `main`; the GitHub remote is configured.

## Implementation status

| Phase | Status | Evidence / remaining work |
| --- | --- | --- |
| 1 — Architecture and scaffold | **Complete** | Next.js App Router, TypeScript, local fonts, CSS tokens, routes, lint/typecheck/build scripts. |
| 2 — Responsive accessible UI | **Complete for the local baseline** | Desktop, tablet and mobile layouts; semantic sections; functional desktop/tablet/mobile navigation, project routes and command palette. E2E width sweep passes at 320, 360, 390, 768, 834, 1024, 1280 and 1440px. A full assistive-technology and contrast audit remains. |
| 3 — Original cinematic scene | **Implemented; acceptance pending** | Custom geometry laptop and GSAP ScrollTrigger progression. No Jonathan Jesni code, model, shader or art was reused. Review visual timing and performance on target hardware. |
| 4 — Laptop-to-Projects handoff | **Capture workflow complete; alignment pending** | `npm run capture:header` generates a screenshot and measurement/hash JSON. Current DOM capture is 4px right and 2px down from the live Figma Projects heading. Figma KF-02/KF-03 coordinates are themselves inconsistent; see the architecture record. |
| 5 — Interactions and polish | **Partial** | Command palette, links and case-study routes work. Project UI art remains labeled conceptual; real product demos, verified evidence and any separate skills scene await source content and review. |
| 6 — Quality and device checks | **Partial** | Lint, TypeScript, production build and 8 Playwright checks pass; 2 conditional checks skip in the opposite viewport project. Still needed: real iOS/Android, Safari/Firefox, screen-reader, contrast, WebGL context-loss and low-power performance reviews. |
| 7 — Release | **Not started** | Final product content, public contact details, human visual/motion approval, domain and deployment destination must be confirmed. Nothing has been deployed. |

## Content and publication gates

- [ ] Confirm Seek and extension features, technology stacks, source repositories and release links.
- [ ] Replace conceptual previews with approved real captures, or keep the conceptual disclosure prominent.
- [ ] Confirm public biography, contact method and résumé destination.
- [ ] Review accessibility, reduced-motion behavior and real-device performance.
- [ ] Calibrate and approve the laptop screen-to-DOM reveal at target sizes.
- [ ] Obtain final release approval and configure a deployment destination before publication.

See [`PROGRESS.md`](PROGRESS.md) for the checks run and [`FIGMA_IMPLEMENTATION_HANDOFF.md`](FIGMA_IMPLEMENTATION_HANDOFF.md) for the design contract.
