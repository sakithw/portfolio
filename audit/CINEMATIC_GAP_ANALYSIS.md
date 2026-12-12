# Cinematic gap analysis

## Vision versus implementation

The original intent combines a strong editorial portfolio with a memorable continuous 3D introduction. The implementation has the foundations of that idea: original laptop geometry, a pinned scroll chapter, a camera/lid timeline, screen capture to real Projects DOM handoff, and semantic HTML that survives WebGL failure. The measured endpoint alignment documented in the handoff is a concrete strength.

The browser experience is less expansive than the prompt's “immersive, interactive” ambition. The 3D chapter is brief relative to the full page. Projects, About, journey and contact do not continue a spatial narrative; they read as separate conventional sections. The laptop screen contains the portfolio header and then hands to an editorial project grid, but the projects themselves do not invite exploration beyond opening fact pages. No interactive project demo, project-specific motion sequence, physics skills scene, or distinct contact finale was observed. Several were ideas in the brief, not necessarily approved Figma requirements; they should be selected intentionally rather than added as a checklist.

## Why it can feel static

1. Motion is concentrated in one canvas and one scroll interval. Once the user passes it, much of the site is still.
2. The hero illustration and Three.js laptop are separate visual treatments, so the entry may feel like a static cover followed by a separate 3D chapter rather than one continuous opening.
3. The scroll story mostly moves a laptop/camera; surrounding HTML sections do not provide matching chapter transitions or visual callbacks.
4. Projects are carefully factual but use a concept UI and packaged icon rather than real product captures or runnable interactions. Disclosure protects accuracy, but lowers the feeling of product immersion.
5. The canvas is intentionally removed on touch/narrow/reduced-motion paths. That is an accessibility/performance choice, not a desktop bug. A distinct mobile story is not currently substituted.
6. The visual language is cohesive but intentionally restrained; large quiet spaces and limited color variation can read as unfinished when motion and content do not fill the pause with purpose.

## Preserve

- Semantic DOM as the source of truth; keyboard-accessible links, palette, and navigation.
- Obsidian palette, display/mono type pairing, generous editorial hierarchy, verified project descriptions.
- Original, independently authored laptop scene and scroll mapping.
- Captured DOM-to-screen alignment and static fallback; reduced-motion and WebGL context-loss support.
- Clear labels on concept art and missing screenshots; no borrowed reference assets or code.

## Improve or replace selectively

- Replace the separate static hero laptop illustration with an art-directed sequence that visually anticipates the 3D asset, or deliberately make the distinction part of the story.
- Expand the single transition into 3–4 purposeful chapters: arrival, opening/approach, screen-to-work reveal, and exit into profile/contact. Keep scroll position predictable and avoid scroll hijacking.
- Turn project detail into evidence-led case studies with owner-approved real captures, short screen recordings or self-contained demos when available. Do not fake screenshots or features.
- Create a mobile/touch motion treatment that has deliberate depth and transitions without forcing the desktop WebGL load.
- Give the final contact section a memorable but restrained visual resolution; keep contact methods owner-approved.
- Avoid random cursor effects, physics, shader overlays and Lenis. Each motion must explain an action, reveal information, or reinforce the chapter transition.

## Technical architecture assessment

The current Next.js App Router, React, TypeScript, R3F/Three.js, and GSAP ScrollTrigger architecture can support a richer experience. A rewrite is not justified by this audit. Keep the canvas isolated and capability-gated, keep content/routes in HTML, and move scene choreography into a declarative timeline/config layer only if additional chapters make the current component difficult to reason about. Add route failure observability and deterministic production-route checks before expanding motion. No evidence justifies adding Lenis, Matter.js, or another rendering framework now.
