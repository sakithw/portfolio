# Cinematic redesign plan

This is a proposal, not an implementation authorization. Keep changes on `main`, grouped by milestone. No application code was changed in the audit.

## P0 — Stabilize and observe

1. Diagnose intermittent `/projects/seek` 500. **Acceptance:** 20 direct/card/back/refresh navigations per supported browser produce zero 5xx, uncaught exceptions, or hydration errors; root cause and regression check recorded.
2. Add a repeatable browser capture protocol for real viewport scrolling and timeline checkpoints. **Acceptance:** captures at hero, laptop entrance, lid midpoint, screen approach, blend, and post-handoff at 1440×900 and 390×844; logs scroll progress, section bounds, console errors, and reduced-motion state.

## P1 — Extend the core cinematic narrative

1. Storyboard the full sequence against inspected Figma and owner-approved creative direction before editing motion. Chapters: intro/arrival, lid and camera reveal, real DOM handoff, work/profile chapter markers, contact resolution. **Acceptance:** each transition has explicit start/end scroll ranges, duration/easing, DOM alignment tolerance, keyboard/fallback state, and no layout shift; user can reverse-scroll without jumps.
2. Improve hero-to-scene continuity. **Acceptance:** hero illustration and 3D object share silhouette/material/light; first scroll visibly transforms or intentionally bridges the two; no abrupt scene replacement at 5 speed profiles.
3. Preserve progressive enhancement. **Acceptance:** no canvas for reduced motion, touch/low-power fallback remains attractive; all text and routes remain available without WebGL; context loss exits scene cleanly.

## P2 — Evidence-led projects and visual storytelling

1. Request owner-approved current Seek screenshots and extension popup/browser captures. **Acceptance:** every image is from the real build, labeled with capture context, optimized, and has alt text; conceptual art is removed or remains explicitly conceptual.
2. Upgrade case studies with problem, verified process, decisions, real interface evidence, limitations, and links. **Acceptance:** every technical claim traces to repository/source; no unsupported metrics.
3. Add lightweight project demonstrations only where they work locally and offline. **Acceptance:** demos are keyboard accessible, have fallback media, and do not require external user credentials.

## P3 — Original interaction and chapter motifs

1. Develop one Obsidian-specific visual motif (light seam, mineral reveal, etched grid) that carries between chapters. **Acceptance:** motion has a content purpose and uses the existing palette/type system.
2. Add restrained pointer parallax/hover response to selected project media, with touch and reduced-motion alternatives. **Acceptance:** hover is not required to discover links; pointer motion is capped and does not cause scroll/layout drift.
3. Animate typography only at chapter boundaries. **Acceptance:** text remains readable with motion disabled and does not cause cumulative layout shift.

## P4 — Device and release polish

1. Profile frame time and GPU memory on target desktop and low/mid-range mobile devices. **Acceptance:** record device/browser, average and 95th percentile frame time, memory behavior, context-loss recovery; agree a performance budget before raising visual complexity.
2. Run real iOS Safari/Android Chrome and screen-reader review. **Acceptance:** document findings with device/OS/browser/AT versions; navigation and meaningful content remain understandable.
3. Validate social metadata, canonical domain and owner-approved contact/resume links before release. **Acceptance:** preview smoke test passes; no publication without approval.

## Dependencies and sequencing

P0 route stability precedes new animation work. Figma/design review and an approved storyboard precede P1. P1 handoff remains aligned to measured Projects DOM; screen capture must be regenerated after any approved Projects typography/layout change. P2 depends on real product media from the owner. P3 follows a stable story structure. P4 can begin with P0 and must repeat after motion/content milestones. Do not copy Jonathan Jesni implementation or assets; reproduce techniques independently with original work.
