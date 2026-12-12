# Obsidian 2.0 — six-chapter storyboard

This storyboard extends the checked-in Obsidian handoff. The Figma prototype is a set of linked visual frames, not an animation specification. Exact transitions below are implementation proposals and must be tuned against the measured desktop Projects frame. Reference code and assets are not used.

## Shared visual grammar

Deep graphite acts as a continuous stage; lime is reserved for active signals and the visitor's path. Mineral green light moves across real surfaces instead of adding ambient particles. IBM Plex Mono labels mark chapters; DM Sans carries expressive copy. Scroll remains native and reversible. One R3F canvas is used only for the desktop laptop chapter; other chapters use semantic HTML and lightweight CSS/SVG. No chapter makes content depend on canvas, pointer hover, or motion preference.

| Chapter | Composition and purpose | Motion / spatial progression | Visitor interaction | Mobile / reduced motion | Implementation status |
|---|---|---|---|---|---|
| **01 — The Awakening** | Editorial identity meets a single Obsidian laptop object; communicate the maker and invite exploration immediately. | Headline resolves line by line; the laptop floats in a slow light field. Planned exit carries the laptop's position and silhouette into Chapter 02 rather than fading to black. | Explore Work and GitHub remain direct, visible actions. Pointer parallax is optional and capped. | Same CSS composition and screen sweep; no WebGL on touch. Reduced motion renders final still composition and content. | Round 01 added headline reveal, laptop drift and screen sweep. Continuous handoff not implemented. |
| **02 — Enter My World** | Laptop occupies a dark spatial stage; content on the display is the actual Projects DOM. | Scroll opens the lid, advances camera and zooms into the screen; measured heading alignment resolves into live HTML. Reverse scroll follows the same path. | Scrolling is the primary control; links remain in DOM. | Desktop scene remains capability-gated. A touch-first illustrated laptop/story panel is proposed; no forced GPU work. Reduced motion bypasses the scene. | Existing original Three.js/R3F scene and GSAP ScrollTrigger are calibrated. Browser audit did not record full motion. |
| **03 — Project Universe** | Two verified projects presented as separate evidence worlds, with concept imagery clearly labeled. | At section entry, a narrow lime signal scans the project pair; focused detail view expands evidence without inventing software UI. | Project cards navigate to accessible case-study routes; details provide real source/release links when available. | Cards stack with a lightweight scan line; touch opens ordinary routes. Reduced motion keeps static cards and all detail links. | Existing two cards and facts are functional. Real Seek/app and extension popup screenshots are unavailable. |
| **04 — Engineering Lab** | An interactive map of this portfolio's actual layers: semantic interface, motion control, 3D rendering, and verified project content. This explains engineering choices, not personal proficiency ratings. | Selecting a layer illuminates its real data path; a connector traces UI → GSAP progress → R3F scene → DOM/content. | Keyboard-operable layer controls reveal concise architecture facts and source-component names. | Diagram reflows into a vertical sequence; no drag or canvas is needed. Reduced motion changes state immediately without transitions. | Proposed for Round 02. Current section only names portfolio tools. |
| **05 — Developer Journey** | Verified degree and named projects remain the story; no inferred dates or fabricated career milestones. | A vertical mineral seam links three content nodes; scroll reveals each node in reading order with a progress marker. | Normal scroll; each project node links to its detail route. | Vertical path is native layout at all sizes. Reduced motion removes only transitions; text remains in document flow. | Existing degree and three static cards. Chronology beyond the displayed grouping is not asserted. |
| **06 — The Finale** | Large closing question sits in a circular aperture of light; a single clear GitHub action resolves the page. | The aperture opens gradually as the contact block enters view; its light contracts to a precise accent at the footer. | Clear GitHub action and back-to-top control; animation never intercepts input. | Lightweight CSS ring and stacked type, no WebGL; reduced motion shows final composition. | Existing editorial contact block and GitHub link. Spatial close proposed, contact choices remain owner-controlled. |

## Motion ownership and measurable goals

- Chapter 01 CSS owns only its hero title/laptop/sweep properties.
- Chapter 02 GSAP ScrollTrigger owns a single progress value; R3F reads it in `useFrame`. Do not mount another Canvas for another chapter.
- Proposed chapter transitions outside Chapter 02 may use GSAP ScrollTriggers only if they do not control the same DOM property or scroll position as the laptop timeline.
- Target desktop handoff: keep previously recorded screen-to-DOM heading mismatch below 1 CSS px at tested checkpoints; retain the existing Figma Projects geometry.
- Reverse and rapid scrolling must be deterministic and must not create additional canvas instances. Resize triggers a refresh, not a progress reset.
- Reduced-motion alternative: show the final content state, skip scrubbed movement, maintain navigation and project information.
- Initial acceptance viewport set: 1920×1080, 1440×900, 1366×768, 768×1024, 390×844. Profile frame pacing on target hardware before increasing scene complexity.

## Round 02 sequencing

1. Keep the Chapter 02 screen-to-DOM handoff stable; establish browser scroll checkpoints and error logging.
2. Implement the Engineering Lab interaction as a factual, keyboard-operable architecture diagram.
3. Give Project Universe an evidence-led explanation without simulated screenshots; do not claim owner-provided assets.
4. Add a unified path motif to Journey and a responsive Finale composition.
5. Only after browser captures, assess whether the hero/laptop can share a continuously transformed object without introducing a second expensive scene or hiding a discontinuity with opacity.

The storyboard is a direction, not a claim that all six chapters are implemented.
