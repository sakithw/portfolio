# Obsidian motion architecture

## Current ownership boundaries

- **Semantic page and navigation:** Next.js App Router server-rendered sections and links remain the content source. The page is usable without WebGL.
- **Opening viewport:** `app/components.css` owns the small, decorative-but-scene-linked opening motion: headline clip reveal, laptop drift, screen light sweep, and a restrained mobile light shift. These effects operate on separate hero elements and do not write to GSAP-controlled transforms. `prefers-reduced-motion` disables them.
- **Laptop chapter:** `components/cinematic/CinematicExperience.tsx` owns desktop capability detection, one GSAP timeline, one ScrollTrigger, the chapter progress ref, handoff DOM geometry, and cleanup. The browser's native scroll position is authoritative; Lenis is intentionally absent.
- **3D rendering:** `components/cinematic/LaptopScene.tsx` owns the React Three Fiber canvas and laptop resources. `useFrame` reads the shared progress ref, updates lid/camera/texture, and uses demand rendering invalidated by GSAP updates. Scene cleanup disposes textures; context loss switches to the HTML fallback.
- **Continuous desktop opening** uses one canvas that follows native scroll. The lid opens from 36% to 67%, the screen changes from the identity to the captured work, and the camera approaches the screen from 67% to 92%. The display becomes parallel to the viewport. Camera distance follows the screen height, viewport height and vertical field of view. The texture uses the Projects gutter to anchor the left edge of the heading.
- **Project handoff** uses the live inner wrapper to offset the remaining scroll distance during the final 8%. Below 1436px the reflowing grid fades through graphite. The WebGL layer disappears by the endpoint. The stage ignores pointer events throughout. Only the CSS fallback uses the HTML mirror. Context loss rebuilds that fallback timeline.
- **Responsive and reduced motion:** desktop WebGL is restricted to a wide, fine-pointer, no-preference device. Tablet/mobile use a lightweight CSS composition and native scroll. Reduced motion removes the cinematic stage and opening keyframes while retaining headings, routes and links.

## Coordination rules

1. Keep one owner per animated property. CSS opening keyframes do not target GSAP timeline nodes; GSAP owns `motionRef.value` and the scene reads it without React state updates each frame.
2. Use document scroll for chapter progress. Do not introduce a smooth-scroll library until real-device profiling demonstrates a need and it can be integrated as the sole scroll source.
3. Keep DOM content authoritative. Canvas text is a visual mirror and never the only way to access content.
4. On unmount, revert the GSAP context, remove listeners, cancel scheduled work, and dispose GPU resources. On context loss, unmount the scene and expose fallback UI.
5. Test the visual handoff after any approved Projects layout change; regenerate `projects-header.png` and geometry JSON together.
6. Add new chapter motion only after defining its scroll range, responsive fallback, reduced-motion equivalent, and measurable acceptance checks.

## Six-chapter storyboard status

| Chapter | Current state | Next intended step |
|---|---|---|
| 01 — The Awakening | Staged title reveal, laptop illustration drift, screen sweep and mobile light movement. | Review the transition from the CSS fallback to the shared canvas under slow loading. |
| 02 — Enter My World | Original GSAP ScrollTrigger drives the R3F laptop lid, camera, screen texture and live Projects handoff on capable desktop devices. | Capture additional fast-scroll, resize and target-hardware frame pacing evidence. The current screenshots sample forward and reverse progress. |
| 03 — The Project Universe | Factual project cards and detail routes. Routes now include accessible interactive explainers of documented project behavior. | Build a richer homepage exploration only when it can preserve evidence integrity and Figma handoff geometry. |
| 04 — The Engineering Lab | A keyboard-operable four-layer architecture map replaces the portfolio technology badge list. | No physics scene exists. A meaningful simulation needs a separate purpose and a low-cost accessible alternative. |
| 05 — The Journey | Verified education and project nodes sit on a responsive path. ScrollTrigger reveals them and draws the progress marker. | Extend the story only with verified milestones. The cards currently have no fabricated dates or inferred chronology. |
| 06 — The Finale | ScrollTrigger scales and rotates a CSS aperture around the existing GitHub action. | A camera-based ending and additional owner-approved contact methods remain open. |

## Round 02 additions and verification

- The desktop hero and laptop chapter share a single sticky canvas host, avoiding a second scene or a cross-fade between separate laptop renderings. On a 0–1 scene progress range, 0–0.5 maps the hero pose to the established Chapter 02 pose, and 0.5–1 preserves the chapter choreography and Projects handoff.
- The desktop ScrollTrigger starts at the sequence's hero and ends at the Chapter 02 stage boundary (`endTrigger: stage`). This preserves a single progress mapping from the opening to the measured Projects endpoint without extending the animation across the live Projects section. The visual sweep computes its sample range from the same two DOM boundaries.
- WebGL is gated to wide, fine-pointer, no-preference devices. Media-query capability changes remove or rebuild the scene and GSAP motion; tablet/mobile, reduced-motion, unsupported-WebGL and context-loss states continue to use semantic HTML and the CSS laptop fallback.
- The production browser matrix passed 46 tests with 10 expected skips across desktop Chromium, mobile Chromium, Firefox and WebKit. It exercised the continuous single-canvas sequence, reverse scrolling, viewport capability changes, static fallbacks, reduced motion and Journey progress. The test run is automated emulation, not real-device or screen-reader evidence.
- The production visual sweep passes three desktop DPR cases and tablet/mobile captures. At 1440×900 DPR 1, Projects measures heading x=73/y=228.8, divider y=533, and cards y=556 with 251px height. The live and mirrored heading boxes match at samples 0.82, 0.91, 0.98 and 1.0. All three transition layers have computed opacity 0 at the handoff endpoint. Machine-readable results are under `audit/evidence/round03/visual-sweep.json`.

- `components/cinematic/CinematicNarrative.tsx` owns Journey and Finale scroll effects inside a scoped GSAP context. It returns immediately for `prefers-reduced-motion`, uses responsive transforms for the Journey marker, and reverts the context and media handlers on unmount.
- `components/sections/ArchitectureLab.tsx` maps the actual page, GSAP progress, R3F canvas and Projects DOM. It is interactive HTML, not a physics simulation. Its selected detail is announced through `aria-live`.
- The Engineering Lab also offers four selectable render profiles: capable desktop, touch/tablet, reduced motion, and unavailable WebGL. These descriptions follow the site's breakpoint, pointer, motion preference, canvas gate and fallback behavior. The controls are a factual explainer; they neither detect nor reconfigure the current device.
- `components/projects/ProjectExplorer.tsx` reads only the established verified project records and selects a case study in accessible HTML. It sits after the calibrated project cards; it adds no canvas, scroll control or new motion owner.
- `components/cinematic/CinematicNarrative.tsx` continues to apply a horizontal Journey marker above 700px and a vertical marker below 700px, and the contact aperture scales to 112vw on narrow layouts. Mobile uses CSS and native scrolling; it has no dedicated 3D camera sequence.
- `components/projects/ProjectWorkflow.tsx` describes verified Seek and Auto Downloader stages. It is disclosed as an explanation, not a running simulation.
- Round 02 Playwright evidence sampled laptop progress at 0.25, 0.50, 0.75, then reversed through 0.50 and 0.25. Chromium showed no page errors or failed network requests in that capture. Five viewport measurements showed no horizontal overflow. Desktop widths mounted one canvas; tablet and mobile mounted none.
- On the supported desktop path, the hero illustration is replaced by the same R3F laptop scene before the scroll sequence begins, and that scene remains through the Projects handoff. The CSS laptop remains a separately rendered fallback on unsupported or reduced-motion paths.
- Round 02 screenshot captures are under `audit/evidence/round02/`. Chromium emulation does not measure real GPU memory, stable FPS, physical mobile behavior, actual Safari or assistive technology.

The storyboard and implementation remain intentionally distinct. Chapters 03–06 now have interactive or scroll-reactive elements, but those elements do not make every chapter a complete cinematic experience.

## Round 03 verification note

- Focused Project Universe, Journey, Lab and keyboard palette E2E checks passed on desktop/mobile Chromium. Applicable Playwright WebKit tests passed in the full matrix.
- The latest full browser matrix reported 38 passed, 17 failed, and 9 skipped. All 17 failures were Firefox browser-context crashes (`browserContext.newPage: Target crashed`); a single desktop Chromium keyboard-palette test timed out in this full run but passed in focused runs. This is not evidence of a clean Firefox run.
- Lint and TypeScript passed. Lint reported four existing warnings in the ignored `.github/modernize/.runtime/agent-hooks/guardModernizeDelegation.mjs` tooling file.
- Screenshots are under `audit/evidence/round03/`. They are browser-emulated captures, not physical phone/tablet evidence.

## Round 04 handoff review

- The desktop opening pose shifts the laptop slightly right to clear the final punctuation of the hero heading. The scroll-controlled endpoint remains unchanged, so the Projects target geometry is preserved.
- During the final 9% of desktop scene progress, the live Projects section crossfades in while the canvas and handoff mirror fade out. Before that reveal, the section stays in the accessibility tree but has zero opacity and pointer events disabled; pointer events enable at progress 1. This keeps the textured heading visually singular through the early zoom without removing semantic content.
- The mirror and live heading DOM rectangles are measured against one another; that check does **not** measure the perspective-projected text inside the WebGL laptop. Corrected Round 04 screenshots show the live Projects heading emerging as the texture has zoomed past it. The final canvas opacity reaches zero at the endpoint; exact screen-to-DOM pixel registration remains unmeasured.
- The screenshot sweep disables CSS smooth scrolling before setting normalized ScrollTrigger positions. Without that, `scrollTo()` samples can land between requested points and produce misleading screenshots.
- `audit/evidence/round04/` contains corrected progress captures at 0, .25, .50, .75, .82, .91, .98 and 1, plus desktop/tablet/mobile opening captures. Browser screenshots are emulated and do not measure frame pacing, physical device rendering, or GPU memory.
- The desktop command palette had a close/reopen race: the delayed native dialog `close` event could reset React's `open` state after Ctrl+K reopened it. Only the explicit close and cancel paths update that state now; the `close` event still restores focus. The focused desktop and mobile tests pass after the fix.
- Firefox 159 launches but its first tab/content process crashes in this Windows environment (`Failed to launch tab subprocess @SB::LA::SpawnTarget`, then `browserContext.newPage: Target crashed`). Do not treat this as an application assertion result or disable browser isolation to bypass it.
## Round 05 handoff validation

The existing single canvas and unified scroll timeline were retained. Captures at desktop progress 0.80, 0.85, 0.90, 0.91, 0.95, 0.98, and 1.00 (plus selected points at 1366 × 768 and 1920 × 1080) confirm the mirrored and live Projects heading boxes align within 0.05 px. Projects stays non-interactive before timeline completion and becomes interactive at 1.00. The canvas fades after the DOM crossfade begins. This validates DOM bounds and interaction timing, not pixel-level registration of the perspective texture. Intermediate double exposure remains an intentional dissolve. Firefox could not be browser-validated because its Playwright page process crashes; see `docs/BROWSER_TEST_REPORT.md`.
