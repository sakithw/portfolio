# Obsidian cinematic review

18 December 2026 · Baseline `0b9d4d7` · Implementation `5516860`

Reviewed the six chapters, both case studies, the [storyboard and motion architecture](MOTION_ARCHITECTURE.md), [Round 05 evidence](../audit/evidence/round05/) and [stored Figma measurements](FIGMA_IMPLEMENTATION_HANDOFF.md). Live Figma access was unavailable. The production browser review used the existing desktop Three.js scene and the lighter touch layout.

## Findings in priority order

| Priority and location | Observed problem and impact | Correction |
| --- | --- | --- |
| P0 · Work and project returns | After Work at 1440 × 900, a click inside Seek at (375, 640) hit the hidden laptop lid. Returning to #projects could stop in the opening during scroll refresh. | Exclude the decorative stage from hit testing. Restore known hash targets after refresh. Click both cards and return through their real links in the test suite. |
| P1 · Camera and Projects | The camera overshot the heading. The outdated screen capture, repeated navigation and live text competed during the dissolve. Comparing two HTML boxes missed this. | Recapture the cards without fixed navigation. Align the camera with the display at 92% and compensate for remaining scroll in the live wrapper. Shade the reflowing grid below 1436 px. Test visible title edges. |
| P1 · Opening and workspace | Loading text overlapped the hero. The steep screen angle and recessed keyboard made the laptop hard to read. Mobile showed a design-reference label. | Use an opaque loader exit with a timeout, adjust the pose and lighting, raise the instanced keys and transition from the identity to the two tools. Give the CSS laptop portfolio copy. |
| P1 · Navigation | Tab escaped the mobile menu and rotation could leave scrolling locked. Enter on the palette Close button could open Seek. | Make the background inert while open, contain focus, release the menu on breakpoint change and handle search shortcuts in the input. Expose Journey in compact navigation. |
| P1 · Project previews | Seek rows overlapped the disclosure and the extension icon was cropped. At 320 px Auto Downloader overflowed by 1 px and the selector stranded the last letter. | Give previews and captions separate space and stack narrow selectors. Check both detail pages at 320 px. |
| P2 · Lab, Journey and finale | The long lab could leave its introduction behind. Journey progress crossed the header instead of following the milestones. | Keep the introduction in view where space allows, anchor progress to the milestone rail and respond to motion preference changes through Contact. |

## Verification

- Lint finished with four existing unused-variable warnings in Modernize tooling. TypeScript and the optimized build passed.
- Playwright against the production server passed 69 tests with 19 configuration-specific skips and no failures across desktop Chrome, emulated mobile Chromium, Firefox and WebKit. Coverage includes both project routes, keyboard and touch navigation, rapid reverse scrolling, resize, reduced motion, unavailable WebGL and context loss.
- The six-case Chromium visual sweep passed. At 92%, 95%, 98% and 100% scroll progress, visible title edges differed from the live endpoint by at most 1 CSS px at 1280 × 800 DPR 2 and 0 at 1440 × 900 DPR 1 and 1600 × 900 DPR 1.5. The threshold is 2 CSS px. [Measurements](../audit/evidence/cinematic-review/title-bounds.json) use coordinates relative to the screenshot crop. This checks the title only at sampled positions. Tablet and phone checks covered 834 × 1112, 390 × 844 and 320 × 740.
- [Desktop sequence and routes](../audit/evidence/cinematic-review/1440.png) · [Phone](../audit/evidence/cinematic-review/390.png) · [Narrow phone](../audit/evidence/cinematic-review/320.png). The contact sheets show selected scroll positions. Reproduce the sweep with `npm run test:visual` against a production server on port 3000 or set `PORTFOLIO_CAPTURE_URL`.

## Remaining review

Chrome mounted one canvas on the wide desktop and none on the phone layout. Slow loading, frame pacing and GPU use on lower-powered devices still need measurement. Browser emulation leaves physical touch, Safari and screen-reader behavior unverified. Seek still uses a labeled concept preview. A real screenshot and public release link would need verified sources.
