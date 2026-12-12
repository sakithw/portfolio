# Obsidian motion architecture

## Current ownership boundaries

- **Semantic page and navigation:** Next.js App Router server-rendered sections and links remain the content source. The page is usable without WebGL.
- **Opening viewport:** `app/components.css` owns the small, decorative-but-scene-linked opening motion: headline clip reveal, laptop drift, screen light sweep, and a restrained mobile light shift. These effects operate on separate hero elements and do not write to GSAP-controlled transforms. `prefers-reduced-motion` disables them.
- **Laptop chapter:** `components/cinematic/CinematicExperience.tsx` owns desktop capability detection, one GSAP timeline, one ScrollTrigger, the chapter progress ref, handoff DOM geometry, and cleanup. The browser's native scroll position is authoritative; Lenis is intentionally absent.
- **3D rendering:** `components/cinematic/LaptopScene.tsx` owns the React Three Fiber canvas and laptop resources. `useFrame` reads the shared progress ref, updates lid/camera/texture, and uses demand rendering invalidated by GSAP updates. Scene cleanup disposes textures; context loss switches to the HTML fallback.
- **Project handoff:** the actual Projects DOM is kept semantic and visible. A measured screenshot texture and mirror provide the visual screen blend; sampled geometry is documented in `FIGMA_IMPLEMENTATION_HANDOFF.md`.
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
| 01 — The Awakening | Editorial hero now has staged kinetic type, a floating laptop illustration, screen sweep, and mobile light movement. | Make the opening object transform continuously into the 3D scene; measure the transition rather than hiding the switch. |
| 02 — Enter My World | Existing original GSAP/Three.js scroll chapter, camera/lid motion and Projects handoff remain intact. | Record and inspect the full timeline at slow, fast, reverse and resize scroll speeds on target hardware. |
| 03 — The Project Universe | Factual project cards and detail routes; preview assets clearly disclose concept art/icon. | Add owner-approved product captures and evidence-led demos. |
| 04 — The Engineering Lab | Current skills panel is a list of portfolio technologies. No physics scene exists. | Design an original interactive engineering demo only after defining its purpose and accessible fallback. |
| 05 — The Journey | Three static journey cards. | Plan a scroll-linked timeline that preserves readable linear content. |
| 06 — The Finale | Editorial contact section with GitHub action. | Resolve owner-approved contact details, then design a chapter-ending visual resolution. |

This is an incremental architecture, not a claim that all six chapters are implemented. The Round 01 opening effects are a first step; the experience still needs continuous hero-to-3D choreography and broader chapter storytelling.
