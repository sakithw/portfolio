# Obsidian 2.0 — six-chapter storyboard

This storyboard extends the checked-in Obsidian handoff. The Figma prototype is a set of linked visual frames, not an animation specification. Exact transitions below are implementation proposals and must be tuned against the measured desktop Projects frame. Reference code and assets are not used.

## Shared visual grammar

Deep graphite acts as a continuous stage; lime is reserved for active signals and the visitor's path. Mineral green light moves across real surfaces instead of adding ambient particles. IBM Plex Mono labels mark chapters; DM Sans carries expressive copy. Scroll remains native and reversible. One R3F canvas is used only for the desktop laptop chapter; other chapters use semantic HTML and lightweight CSS/SVG. No chapter makes content depend on canvas, pointer hover, or motion preference.

| Chapter | Composition and purpose | Motion / spatial progression | Visitor interaction | Mobile / reduced motion | Implementation status |
|---|---|---|---|---|---|
| **01 — The Awakening** | Editorial identity meets a single Obsidian laptop object; communicate the maker and invite exploration immediately. | Headline resolves line by line; on capable desktop, the same WebGL laptop begins in a compact hero pose and scroll carries it into Chapter 02 rather than fading to black. | Explore Work and GitHub remain direct, visible actions. Pointer parallax is optional and capped. | Tablet/mobile retain the CSS laptop and screen sweep; reduced motion renders the static composition and content without WebGL. | CSS title reveal and screen sweep remain. On capable desktop the CSS laptop yields to the original R3F model after it is ready, and one canvas spans the hero-to-Projects sequence. Other capability paths retain the CSS composition. |
| **02 — Enter My World** | Laptop occupies a dark spatial stage; content on the display is the actual Projects DOM. | The shared scene continues from the hero pose; scroll opens the lid, advances camera and zooms into the screen. Measured heading alignment resolves into live HTML. Reverse scroll follows the same path. | Scrolling is the primary control; links remain in DOM. | Desktop scene remains capability-gated. Tablet/mobile and reduced motion use CSS/static alternatives without forced GPU work. | Original Three.js/R3F scene and GSAP ScrollTrigger now share one timeline and canvas with Chapter 01. Production Chromium, Firefox and WebKit automation passed continuity, reverse scroll and capability-change checks. |
| **03 — Project Universe** | Two verified projects presented as separate evidence worlds, with concept imagery clearly labeled. | The factual cards lead to case-study routes; a compact selector below the measured card grid exposes verified facts, stack and availability. | Project selector buttons update an announced panel; case-study workflow buttons remain explanatory, not product simulations. | Cards and selector reflow; all destinations remain ordinary links and reduced-motion does not hide content. | Partially implemented with project selector, verified facts and route links. The calibrated card geometry remains unchanged. No live project demo or product captures are available. |
| **04 — Engineering Lab** | An interactive map of this portfolio's actual layers: semantic interface, motion control, 3D rendering, and verified project content. This explains engineering choices, not personal proficiency ratings. | Selecting a layer or runtime profile reveals how actual capability conditions change the page's rendering path. | Four system buttons and four rendering-profile buttons are keyboard operable; active details use polite live announcements. | Diagram and profile controls reflow vertically without canvas or drag. Reduced motion changes selection immediately. | Interactive architecture map plus explanatory desktop/touch/reduced-motion/WebGL-unavailable profiles. It is not a physics simulation or device detector. |
| **05 — Developer Journey** | Verified degree and named projects remain the story; no inferred dates or fabricated career milestones. | A horizontal desktop path or vertical mobile path links three content nodes. ScrollTrigger reveals cards in sequence and draws a progress marker. | Native scrolling; verified project milestones link to their case-study pages. | Path reflows vertically; progress uses the vertical axis and reduced motion leaves all cards in document flow. | Partially implemented with verified copy, responsive path, scroll progress and project links. It does not use a continuous camera journey or invented dates. |
| **06 — The Finale** | Large closing question sits in a circular aperture of light; a single clear GitHub action resolves the page. | A CSS ring uses scrubbed scale and rotation as the contact section enters. | GitHub remains a normal link and motion does not intercept input. | CSS-only ring and ordinary link, no WebGL. Reduced motion shows the final composition. | Scroll-reactive aperture and responsive 112vw mobile ring are implemented. No camera move or owner-approved email/resume action exists. |

## Motion ownership and measurable goals

- Chapter 01 CSS owns only its hero title/laptop/sweep properties.
- Chapter 02 GSAP ScrollTrigger owns a single progress value; R3F reads it in `useFrame`. Do not mount another Canvas for another chapter.
- Proposed chapter transitions outside Chapter 02 may use GSAP ScrollTriggers only if they do not control the same DOM property or scroll position as the laptop timeline.
- Target desktop handoff: keep previously recorded screen-to-DOM heading mismatch below 1 CSS px at tested checkpoints; retain the existing Figma Projects geometry.
- Reverse and rapid scrolling must be deterministic and must not create additional canvas instances. Resize triggers a refresh, not a progress reset.
- Reduced-motion alternative: show the final content state, skip scrubbed movement, maintain navigation and project information.
- Initial acceptance viewport set: 1920×1080, 1440×900, 1366×768, 768×1024, 390×844. Profile frame pacing on target hardware before increasing scene complexity.

## Round 02 sequencing

1. Preserve the calibrated Chapter 02 handoff. The screenshot evidence checks forward and reverse scroll points, but does not verify physical-device frame pacing.
2. Completed in Round 02: an interactive, keyboard-operable architecture map, evidence-led project workflow explainers, a Journey path/progress marker, and a scroll-reactive CSS contact aperture.
3. The homepage project pair remains a conventional pair of navigable cards, and the project workflow is an explanation rather than a live simulation.
4. The mobile layout deliberately omits WebGL and retains semantic content. Its hero uses CSS motion, while Chapter 02 camera choreography is unavailable on mobile.
5. On capable desktop devices, the hero-to-laptop transformation now uses the same scene and canvas through the Projects handoff. The CSS laptop remains a fallback on mobile, reduced-motion, unsupported-WebGL and context-loss paths. The emulated browser matrix passed; real-device performance and motion review remains open.

The storyboard is a direction, not a claim that all six chapters are implemented.

## Round 03 refinement

- Added the `ProjectExplorer` evidence selector below the calibrated card grid, with verified status, one verified fact, technology labels, availability and direct detail links. It uses existing `lib/projects` data and does not change the measured laptop-to-Projects geometry.
- The Journey's Seek and Auto Downloader milestones now link to their respective detail pages. Degree wording remains undated and unchanged.
- The Engineering Lab now compares four runtime paths (capable desktop, touch/tablet, reduced motion and unavailable WebGL) using the same capability rules as the existing rendering architecture. It is explicitly an explanatory model and does not inspect or alter the visitor's actual device.
- Mobile already uses CSS visuals, native scroll, a vertical Journey progress line and a CSS finale aperture. This round added responsive evidence controls but did not add a unique mobile camera sequence. Physical-device review remains open.
- Eight desktop/mobile screenshots are saved under `audit/evidence/round03/`; Playwright against installed Chrome reported no page errors during capture. Browser tests for the Project Universe, Journey links and Lab profiles passed on desktop/mobile Chromium and WebKit. The latest full matrix had 17 failures from Firefox context crashes and one Chromium palette timeout; see `ROUND03_AUTOPILOT_LOG.md` and `PROGRESS.md`.

## Round 04 integration review

- The existing desktop implementation already uses one R3F canvas from the hero through the motion chapter and Projects endpoint; Round 04 retained that architecture rather than adding another laptop scene.
- The initial laptop pose moved right by 0.15 world units to leave a clear gap after the hero punctuation. The later camera and Projects endpoint formulas are unchanged.
- The Projects DOM now fades in over the final 9% of the same scroll timeline; pointer interactions switch on at the endpoint. The semantic content remains in the accessibility tree before it becomes visible. This reduces the duplicate heading during the screen zoom. The handoff mirror matches the live heading's DOM box and the WebGL layer fades out by progress 1, but the perspective-rendered texture was not proven to align to the live DOM at subpixel precision.
- The timeline still uses one reversible scroll progress value. Mobile/tablet and reduced-motion modes continue to use semantic DOM, native scrolling and CSS rather than a separate mobile 3D camera sequence.
- The Round 04 evidence uses instant scroll positions to avoid CSS `scroll-behavior: smooth` skewing the progress labels. See `audit/evidence/round04/` and `docs/ROUND04_AUTOPILOT_LOG.md`.
## Round 05 visual validation

The checked-in storyboard remains the animation guide; final Projects hierarchy and geometry remain governed by the approved implementation handoff. Browser captures across three desktop aspect sizes show the mirrored heading aligned with the live DOM through the laptop dissolve. Intermediate double exposure is intentional; the final settled Projects frame contains only the live heading. See `audit/evidence/round05/handoff-samples.json` and `docs/ROUND05_AUTOPILOT_LOG.md`.
