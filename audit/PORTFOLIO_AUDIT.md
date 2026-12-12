# Obsidian browser and experience audit

**Date:** 12 December 2026
**Branch / starting commit:** `main` / `e08a348`
**Scope:** Read-only application review; no app code, animation, dependency, remote, or deployment changes.

## Executive summary

The repository and roadmap describe a real scroll-controlled laptop scene, and a desktop Chromium capture confirms a WebGL canvas and laptop model render on the homepage. The site is not merely a static landing page. However, the cinematic content is concentrated in one laptop-to-Projects chapter; the remaining project, About, journey, and contact areas are conventional editorial HTML sections with limited visible motion. That narrower experience does not yet match the broad ambition in the brief.

One project detail navigation returned HTTP 500 once during the full-page route sweep (`/projects/seek`), with a client exception reported as `Unexpected end of JSON input`. A direct retry rendered the same route successfully (200), so this is recorded as an intermittent failure with unknown root cause, not a proven deterministic defect. The other tested project route returned 200. No application change was made.

## What was inspected

- `AGENTS.md`, README, roadmap, progress, Figma handoff, architecture proposal, Vercel guide, current source tree, recent commits, and clean/dirty Git status.
- Production build in local Google Chrome controlled by installed Playwright; desktop 1440×900 DPR 1 and mobile 390×844 emulation. Captures include home, hero, both project detail pages, and mobile menu.
- Full homepage scroll positions at 0%, 15%, 35%, 55%, 75%, and end; route navigation; command palette via Ctrl+K/Escape; mobile menu; reduced-motion media; document overflow; browser console, page exceptions, failed requests.
- Reference website `https://www.jonathanjesni.com/` loaded in Chromium (HTTP 200). Its page exposed an initialization log, a WebGL canvas, five semantic sections, a featured-project carousel, skills/about/contact content. A full-page screenshot was saved, but the capture did not faithfully render the lazy-loaded/canvas experience; it is not evidence of the reference's complete motion quality.
- The reference's source repository was not cloned or copied. The connected Figma tool was unavailable in this environment; Figma observations below are from the repository's existing handoff and progress records, not a fresh Figma inspection.

## Current implementation, critically

- Home hero is clean and coherent: Obsidian colors, large display type, clear CTAs, and a custom illustrated laptop. The laptop is HTML/CSS artwork; it is not itself the subsequent Three.js asset.
- The dedicated motion chapter contains original Three.js/R3F laptop geometry, a captured Projects texture, and GSAP ScrollTrigger. On desktop, this is meaningful scroll-tied 3D, not only decorative CSS. Browser screenshots show the scene, but this audit did not record a frame-by-frame movie or quantitatively assess smoothness.
- At 390×844 emulation, no canvas is mounted, no horizontal overflow was measured, and the menu opens. This is the documented fallback, not an observed bug. Reduced-motion emulation also had no canvas.
- Projects cards are real links and accurately disclose concept UI / packaged icon. Project routes expose verified details and real extension links. The Seek route did recover to 200 on direct retry after one 500 response.
- About and journey are text/card sections. The “skills” shown are explicitly the technologies used to build this portfolio, not an interactive physics showcase. Contact currently offers GitHub only. The page has purposeful hierarchy but large dark intervals and limited motion beyond the central chapter.
- The command palette opens and closes with Ctrl+K/Escape. Mobile menu state reports `aria-expanded=true` when opened.

## Observed concerns

1. **Intermittent Seek route error:** one route sweep got 500 and `Unexpected end of JSON input`; direct retry succeeded. Repro evidence and limits in `BUG_REPORT.md`.
2. **Narrow cinematic footprint:** one primary 3D scene is surrounded by mostly static sections. This is a scope/vision gap, not a functional bug.
3. **Minimal project storytelling:** cards show concept art/icon; detail pages are fact lists and links rather than interactive demonstrations. This is accurately disclosed and partly constrained by missing real captures.
4. **Audit coverage limitations:** no real Chrome UI session (connected CUA failed), physical mobile, touch hardware, Safari, screen reader, low-power GPU, performance trace, memory profile, or complete reference animation recording.
5. **Reference comparison limitations:** the reference browser load succeeded, but its WebGL/canvas behavior could not be controlled and observed reliably in this run. Scores are explicitly directional and unverified dimensions are marked N/V.

## Comparative observation score (0–10)

Scores are audit judgments from the accessible browser evidence, not benchmark measurements. Reference scores are marked N/V when its behavior was not adequately observed.

| Category | Obsidian | Reference | Evidence / confidence |
|---|---:|---:|---|
| Cinematic quality | 5 | N/V | Obsidian has one 3D scroll chapter; no reliable continuous motion recording for either site. |
| 3D experience | 6 | N/V | Obsidian's Three.js laptop renders at desktop; reference canvas detected but scene behavior not verified. |
| Animation complexity | 4 | N/V | Existing GSAP/ScrollTrigger scene plus CSS; unseen timeline details not guessed. |
| Scroll storytelling | 5 | N/V | Story chapter is pinned/scroll-mapped per source/docs; rest of sections appear editorial. |
| Camera choreography | 5 | N/V | Architecture/docs confirm camera track; this browser run did not measure its motion. |
| Visual polish | 7 | N/V | Cohesive typography, spacing, cards; reference full-page capture was incomplete. |
| Interaction quality | 6 | N/V | Links, palette, menu work in tested paths; reference interactions not systematically controlled. |
| Project showcases | 4 | N/V | Honest concept disclosures and facts, but no real Seek capture or extension popup/demo. |
| Originality | 6 | N/V | Obsidian art direction and independently authored laptop; cannot assess relative originality from one view. |
| Performance | N/V | N/V | No current performance trace or comparable target hardware test. |
| Mobile experience | 6 | N/V | 390px emulation has no overflow; touch hardware and reference mobile not tested. |
| Accessibility | 6 | N/V | Basic keyboard controls and reduced-motion fallback exercised; no AT audit. |

## Source of truth and next step

Existing Figma documentation records the final Projects frame as layout authority and storyboard frames as motion guidance. The creative brief should now be translated into staged, measurable interaction work; retain the current semantic UI, project facts, original laptop and working fallbacks while improving transitions and adding distinctive project storytelling. See `CINEMATIC_GAP_ANALYSIS.md` and `CINEMATIC_REDESIGN_PLAN.md`.
