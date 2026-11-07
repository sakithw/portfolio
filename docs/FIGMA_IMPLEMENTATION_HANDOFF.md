# Obsidian — Cinematic Portfolio
## Figma → Implementation Handoff v1.0

**Prepared:** 6 November 2026<br>
**Status:** The responsive local implementation and initial motion system are in place. Product evidence, exact motion alignment, full accessibility/device QA, and release content remain open.<br>
**Figma source of truth:** https://www.figma.com/design/8hd7sFkwoZfQvpt1t2QhOO<br>
**Motion technique reference:** https://github.com/Jonathan-Jesni/portfolio-ver-2

> The prototype links below describe Figma navigation and visual states; they do not demonstrate GSAP or WebGL animation. An original WebGL scene now exists in the local app, but its exact Figma alignment and target-device performance still need review. Actual product screenshots and final public profile details must be supplied or independently verified before release.

## 1. Completed Figma work

| Page | Figma link | Contents |
| --- | --- | --- |
| 01 — Creative Directions | [Open](https://www.figma.com/design/8hd7sFkwoZfQvpt1t2QhOO?node-id=0-1) | Three original concept explorations; Concept A — Obsidian selected |
| 02 — Motion & Experience Storyboard | [Open](https://www.figma.com/design/8hd7sFkwoZfQvpt1t2QhOO?node-id=2-97) | Experience chapters and animation preservation flags |
| 03 — Obsidian Design System | [Open](https://www.figma.com/design/8hd7sFkwoZfQvpt1t2QhOO?node-id=3-2) | Semantic colors, typography, spacing, buttons, navigation and project cards |
| 04 — Desktop Portfolio Screens | [Open](https://www.figma.com/design/8hd7sFkwoZfQvpt1t2QhOO?node-id=5-2) | Hero, laptop scene, Projects, Seek case study, About, Contact, extension case study, command palette |
| 05 — Laptop Transition Handoff | [Open](https://www.figma.com/design/8hd7sFkwoZfQvpt1t2QhOO?node-id=7-2) | Four key visual states and motion integration contract |
| 06 — Mobile UX & Prototype | [Open](https://www.figma.com/design/8hd7sFkwoZfQvpt1t2QhOO?node-id=11-2) | Seven touch-first layouts and navigation prototype |
| 07 — Tablet & Adaptive Motion | [Open](https://www.figma.com/design/8hd7sFkwoZfQvpt1t2QhOO?node-id=13-2) | Six tablet layouts, tablet prototype and reduced-motion concept |
| 08 — Responsive Handoff & QA | [Open](https://www.figma.com/design/8hd7sFkwoZfQvpt1t2QhOO?node-id=16-3) | Breakpoint reference dimensions, accessibility and QA requirements |
| 09 — Final Design Review & Dev Handoff | [Open](https://www.figma.com/design/8hd7sFkwoZfQvpt1t2QhOO?node-id=28-3) | Component map, implementation order, rights and content gates |

**Presentable prototype start frames**

- [Desktop prototype](https://www.figma.com/proto/8hd7sFkwoZfQvpt1t2QhOO?node-id=5-3&scaling=scale-down)
- [Mobile prototype](https://www.figma.com/proto/8hd7sFkwoZfQvpt1t2QhOO?node-id=11-3&scaling=scale-down)
- [Tablet prototype](https://www.figma.com/proto/8hd7sFkwoZfQvpt1t2QhOO?node-id=13-9&scaling=scale-down)

The desktop prototype includes a command-palette design frame. These screen-to-screen prototype interactions do not reproduce scroll-driven WebGL motion.

## 2. Locked visual direction

**Concept A — Obsidian:** dark graphite editorial layout, large crisp headings, muted mineral surfaces, restrained lime accents, technical mono annotations, and selective 3D scenes. The user-selected direction is fixed unless later revised.

### Semantic color tokens

| Token | Value | Usage |
| --- | --- | --- |
| `color/bg/canvas` | `#080D0E` | Deep site background |
| `color/bg/hero` | `#0A1011` | Hero and chapter canvases |
| `color/bg/panel` | `#121A1B` | Project cards and surfaces |
| `color/bg/raised` | `#1B2728` | Elevated elements and fields |
| `color/bg/hover` | `#253436` | Selected/hover UI |
| `color/text/primary` | `#F4F6F0` | Primary heading and labels |
| `color/text/secondary` | `#A6B5B0` | Reading text |
| `color/text/subdued` | `#72827D` | Hints and annotations (test contrast) |
| `color/accent/lime` | `#D4F29A` | Key CTA and focus accent |
| `color/accent/mint` | `#9FD2BA` | Secondary active/positive accents |
| `color/accent/warm` | `#E9AA8A` | Rare warm highlight |
| `color/border/subtle` | `#293738` | Quiet separators |
| `color/border/strong` | `#4E625E` | Interactive boundaries |

Use the **Figma variables** as the source of truth; the values above are handoff snapshots, not a substitute for exported tokens. The connected tool returned bindings for inspected nodes, but a complete variable and text-style export still belongs to the implementation milestone.

**Typography:** DM Sans for display, headings and body; IBM Plex Mono for technical metadata and command/navigation labels. The design system includes eleven text styles. Use `next/font` or another equivalent locally optimized loading strategy. Don't bundle or distribute font files separately without confirming the font license.

**Spacing scale:** `4, 8, 12, 16, 24, 32, 48, 64, 96px`. **Radii:** `8, 14, 24px`, plus pill radius. Use CSS variables generated from Figma values.

**Design references:** 1440px desktop, 834px tablet, 390px mobile. These are target artboard widths—not rigid browser breakpoints. Choose CSS breakpoints after testing intermediate widths (320, 360, 768, 1024, 1280px).

## 3. Content architecture

1. **Hero / Introduction:** identity, creative positioning and 3D laptop stage.
2. **Cinematic transition:** scroll-controlled laptop lid and camera movement, then transition to real Projects DOM.
3. **Selected Work:** featured Seek and Chrome extension cards with interactive navigation.
4. **Case Study — Seek:** problem, approach, experience and real product evidence after validation.
5. **Case Study — Auto Downloader:** UI/UX and browser automation story, with links and actual media after validation.
6. **About / Skills / Journey:** verified public biography, capabilities and developer journey.
7. **Contact:** approved social/contact actions and a visually strong closing section.
8. **Ctrl+K Command Palette:** lightweight quick navigation; searchable projects/actions, arrow navigation, Enter to open, Escape to close. The visible button must also work for touch/pointer users.

### Current content status

**Confirmed from the existing project discussion:** portfolio owner identity, student status at University of Moratuwa, GitHub handle `sakithw`, projects named **Seek** and **FitGirl-FuckingFast Auto Downloader**, Windows search context, and extension purpose. The exact production feature sets, screenshots, release URLs, and technology choices still require source verification against the actual repositories/builds.

**Do not publish conceptual assets as real screenshots.** Figma currently contains editable illustrations of app UIs, not verified captures. Obtain screenshots from built versions and replace the project preview slots before publication. Avoid invented performance metrics, download counts, repository stars or testimonials.

**Contact/resume decisions:** the current Figma UI uses `https://github.com/sakithw` as a working public destination. A résumé URL or an additional public email/contact form can be introduced after the user approves them. Do not publish a personal/university email by inference.

## 4. Interaction contract

### Common

- Desktop Work/About/Journey/Contact navigation; `Journey` can initially route to the About/Journey section.
- Project cards open the corresponding case studies; case studies provide a prominent route back.
- Working GitHub link; avoid dead buttons.
- Visible focus indication, keyboard focus order, semantic anchor links and good hit targets.
- Desktop command palette: `Ctrl+K` (Windows/Linux), `Cmd+K` (macOS), Escape, arrows, Enter, focus management, correct ARIA dialog roles, no focus trapped after closing.
- Mobile menu: close returns to previous context, not always the homepage. Show menu/close state visibly.
- Reduced motion cannot hide substantive content or navigation.

### Motion preservation (highest priority)

The Jonathan Jesni repository is a behavior and technique reference only. This implementation uses original Three.js geometry and GSAP ScrollTrigger; it does not include the reference's code, laptop model, shaders, textures, images or fonts. Lenis and Matter.js are not part of the current app because they are not required for the approved screens. The local `npm run capture:header` workflow is implemented independently and captures this app's own Projects DOM.

The new design must retain the intended visual progression:

1. Preload/intro appropriate to device and capabilities.
2. Laptop entrance and original-style lid opening as scroll advances.
3. Camera push to laptop screen and cover-fit transition.
4. Screen texture blends into the real Projects content without layout jump.
5. Continue into projects, skills and contact with deliberate motion and fallbacks.

**Important:** The reference repository's public visibility is not itself a license to reuse its code, models or assets. Obtain applicable permissions/license clarity **before** copying its implementation or assets. Otherwise independently implement equivalent techniques, and do not claim the source work is your own.

### Motion acceptance tests

- Baseline footage recorded from a permitted reference/source build.
- No jump between 3D laptop screen and HTML Projects heading at target viewport sizes.
- Once a local capture workflow exists, regenerate the captured texture after every approved Projects-heading typography/layout change.
- Camera, scroll, preloader and shader effects do not leak or interrupt navigation.
- `prefers-reduced-motion` offers a coherent no-canvas/non-animated alternative.
- WebGL unavailable/lost and low-power devices still show meaningful content and navigation.
- Performance evaluated on actual target hardware rather than estimated from desktop-only Figma previews.

## 5. Implementation mapping

Suggested target structure **if building a fresh app** (adapt to the existing architecture instead of forcing a rewrite if legally using the reference project):

```text
app/
  layout.tsx
  page.tsx
  projects/[slug]/page.tsx
components/
  layout/{DesktopNav,MobileNav,TabletNav}.tsx
  sections/{HeroSection,ProjectsSection,AboutSection,ContactSection}.tsx
  projects/{ProjectCard,ProjectCaseStudy}.tsx
  ui/{ActionButton,CommandPalette,TechnologyTag}.tsx
  three/{InteractiveLaptop,LaptopStage,SkillsPhysicsScene}.tsx
lib/
  projects.ts
  motion.ts
styles/
  tokens.css
public/
  assets/{project-images,models,textures}/
tests/e2e/
```

**Recommended stack:** Next.js + React + TypeScript; GSAP + ScrollTrigger; Three.js + React Three Fiber; Lenis only where justified; Playwright for end-to-end tests. Reuse any already-working tooling only after its permissions, compatibility and baseline are confirmed. The source repository uses handwritten `app/globals.css` rather than Tailwind utilities; avoid layering conflicting styling systems without reason.

The [architecture record](ARCHITECTURE_PROPOSAL.md) describes the app as built, its progressive motion tiers and current alignment measurements. Figma-generated design-context snippets are inspection material, not production source or a reason to add Tailwind.

## 6. Build milestones and exit criteria

| Milestone | Work | Exit criterion |
| --- | --- | --- |
| M0 — Rights & baseline | Verify reusable assets/code rights, inventory original motion timelines, capture baseline | Rights/plan documented and baseline available |
| M1 — Tokens and scaffolding | Export Figma tokens, create component architecture, link navigation | Development server runs; basic routing and tests pass |
| M2 — Static Obsidian UI | Rebuild 1440/834/390 layouts and working case-study routes | Consistent screenshots and no content clipping |
| M3 — Real project content | Replace conceptual mockups with verified screenshots/links/copy | Every claim/link checked against source or approved content |
| M4 — Cinematic integration | Integrate preloader, laptop, screen/DOM handoff and deliberate motion | No visible transition jump; keyboard/reduced-motion fallbacks work |
| M5 — Original enhancements | Command palette, subtle project interactions, timeline, polish | Useful interaction, accessible behavior and performance within budget |
| M6 — Quality and launch | Device/browser testing, SEO, metadata, accessibility, production deploy | E2E tests pass, final human approval recorded, production checked |

### Review checklist

- [ ] Confirm original code/model/asset reuse rights or choose independent reimplementation.
- [ ] Confirm exact Seek stack and current implemented features.
- [ ] Confirm extension repository/release and public positioning.
- [ ] Replace all conceptual app previews with real captures or explicitly label simulations.
- [ ] Approve final contact method and résumé link (if used).
- [ ] Review desktop, tablet, mobile Figma screens and text at realistic content lengths.
- [ ] Test visible interactions and keyboard navigation in a running application.
- [ ] Verify color contrast, accessible motion, focus management and no mobile clipping.
- [ ] Compare working WebGL laptop and DOM screenshot alignment before publishing.
- [ ] Approve final site and launch.

## 7. Next action

**Next:** verify actual product details and replace or retain the clearly labeled concept previews, then calibrate the screen/DOM transition against live browser captures. Finish real-device, accessibility and performance reviews before choosing deployment settings. The coordinate values currently visible in KF-02 and KF-03 do not align with each other or the live Projects design frame; use the live DOM as the measured source of truth and preserve the mismatch as an open visual-review item.
