# Obsidian architecture and implementation record

> Historical: this describes the design before V7. See [V7_CINEMATIC.md](V7_CINEMATIC.md) for the current one.

**Status:** Responsive implementation and the desktop cinematic handoff are calibrated against the inspected Figma frames and verified in local Chromium production builds. Production build and Lighthouse checks pass. Public release remains gated on verified product evidence and owner approval. This record replaces the pre-build proposal below.

The [folio redesign](FOLIO_REVIEW.md) replaces the original laptop model, opening and project layouts described here. See [motion architecture](MOTION_ARCHITECTURE.md) for current behavior.

## Design evidence

The connected Figma source was inspected directly: design system `3:48`; desktop hero and final Projects frames `5:3` and `5:85`; related screen/content frames `6:35`, `6:92`, `6:135`; mobile `11:3`, `11:26`, `11:51`; tablet and reduced-motion `13:9`, `13:121`; and motion handoff `7:31`, `7:42`, `7:55`. The approved direction is graphite surfaces, off-white type, restrained lime accents, DM Sans and IBM Plex Mono, with 1440×900 desktop, 834×1112 tablet and 390×844 mobile references.

The Figma navigation is a prototype and does not demonstrate WebGL or GSAP animation. Motion-context inspection of the storyboard frames returned no timed animation tracks, so the local scroll timeline is an original implementation guided by the storyboard. App illustrations are disclosed as concepts, not screenshots of released Seek or Auto Downloader products.

## Application structure

- **Next.js App Router, React and TypeScript:** sections and case pages render as static HTML wherever possible, so the portfolio content stays useful before or without WebGL.
- **CSS custom properties and handwritten responsive styles:** preserve the Figma palette and typography without layering a utility CSS system over the design.
- **Shared components:** `SiteHeader` owns responsive navigation and mobile menu; `CommandPalette` is a native dialog with keyboard filtering and focus handling; section and project components share repeated layout.
- **Static project routes:** `/projects/seek` and `/projects/auto-downloader` are generated from typed local data. Conceptual previews and missing product evidence are labeled in the UI.
- **Progressive cinematic layer:** `CinematicExperience` owns GSAP ScrollTrigger and capability checks. `LaptopScene` renders an original Three.js laptop from geometry, not a downloaded model. The scene is loaded only for supported large-pointer, non-reduced-motion use; tablet, touch, reduced-motion, no-WebGL and WebGL-context-loss paths preserve the semantic page and its content.

No Jonathan Jesni source, shader, model, image or font is included. Decorative SVGs were downloaded from the owner-provided Obsidian Figma file. DM Sans and IBM Plex Mono are locally bundled from Fontsource packages under OFL-1.1. Direct dependencies are pinned in `package.json`; the small scoped `minimatch` override keeps the current npm audit clean.

## Preserving the cinematic handoff

Scroll progress drives the laptop lid and camera as one timeline. As the camera approaches, the laptop screen switches to a browser capture of the real Projects DOM, and the stage fades while the actual Projects section enters the same scroll position. This keeps project text, links and semantics in HTML instead of making a texture the only source of content. The capture command records the screenshot, viewport, heading box and image hash; regenerate it after changing the Projects heading or its layout:

1. Start the site with `npm run dev`.
2. Run `npm run capture:header` in a second terminal.
3. Review the resulting `public/assets/projects-header.png` and measurements in `public/assets/projects-header.json`.

The final 1440×900 capture measures the Projects heading at x=73, y=228.8, width=950px, height=232.9px; Figma places the heading origin at x=73, y=229. The local capture has hash `818bd59261cd6523ced8040654544ccf1168e8754f0054d437c55c913416101f` and is stored with its complete geometry in `public/assets/projects-header.json`.

The inspected final Projects frame (`5:85`) places the eyebrow marker at (80,155), accent bar at (75,167), eyebrow at (75,188), heading at (73,229), description at (79,476), case-study count at (1089,430), divider at y=533 and cards at y=556. The live browser now matches these positions within the screenshot-sweep tolerances; card origins and heights also match. Desktop hero, tablet and mobile coordinates and the tested DPR cases are recorded in `docs/FIGMA_IMPLEMENTATION_HANDOFF.md`.

There is also an inconsistency inside the Figma motion handoff: KF-02 (`7:31`) shows the heading at x=105, y=333, while KF-03 (`7:42`) shows x=73, y=278; the final Projects design frame places it at x=73, y=229. The keyframes are animation guidance, not a final-layout coordinate contract. The implementation therefore measures the real Projects DOM and uses it as the handoff target. At scroll samples 0.82, 0.91, 0.98 and 1.0, the mirrored heading matches the live heading within 0.75 CSS pixels at the tested desktop sizes. The laptop, backdrop and decorative bloom fade together at the endpoint so only the live page remains.

## Motion and capability choices

- GSAP ScrollTrigger handles the pinned desktop chapter and ties animation to document scroll.
- React Three Fiber is demand-rendered, uses capped device pixel ratio and a low-power GPU hint.
- Reduced motion, touch and narrower layouts omit the canvas and use the regular static page path.
- WebGL initialization failure or context loss unmounts the canvas and reveals the CSS laptop fallback; no Lenis smooth-scroll or Matter.js physics layer was added because neither is needed for the current approved frames.
- The brief intro preloader is skipped for reduced-motion users and after its first session.

This architecture preserves the designed laptop opening and camera-to-Projects reveal while keeping the DOM authoritative. Chromium screenshots show no sampled heading alignment jump; continuous scrolling and low-power-device feel still need human review on target hardware. Figma itself does not supply a timed motion curve.

## Verification completed

- `npm run lint` — passed.
- `npm run typecheck` — passed.
- `npm run build` — passed; the home page and two project routes are prerendered.
- `npm run test:e2e -- --workers=4` — 14 passed, 6 expected viewport-specific skips, against the production server in desktop and mobile Chromium. Coverage includes page content, keyboard focus restoration, skip link, reduced motion, unsupported WebGL, WebGL context loss, mobile navigation, project disclosure labels and responsive layout.
- `npm run test:visual` — passed against the production build at desktop 1440×900 DPR 1, 1280×800 DPR 2 and 1600×900 DPR 1.5; tablet 834×1112 DPR 2; mobile 390×844 DPR 3 and 320×740 DPR 2. It checks no horizontal overflow, final Figma geometry, live/mirror heading alignment and full scene-layer fade at the handoff endpoint.
- `npm run capture:header` — passed at 1440×900 using the installed Chrome browser.
- `npm audit --audit-level=moderate` — zero known vulnerabilities.
- Production route smoke check — `/`, `/projects/seek`, `/projects/auto-downloader` and `/icon.svg` return HTTP 200 with the expected content.
- Lighthouse on local production build — desktop scores are 100 in all four categories; mobile scores are 99 performance and 100 accessibility, best practices and SEO. Desktop FCP/LCP 0.2s, TBT 40ms / CLS 0.016; mobile FCP/LCP 0.8s, TBT 90ms / CLS 0.002. These are local lab measurements, not field Core Web Vitals.

Playwright and Lighthouse use the installed Chrome browser; the Lighthouse CLI was invoked temporarily through `npx` and was not added as a project dependency. Visual and test screenshots/reports remain in ignored `test-results/`.

These checks do not replace physical-device, Safari/Firefox, screen-reader, or low-power performance testing. A Three.js dependency may emit a `THREE.Clock` deprecation warning during browser tests; it comes from the rendering dependency path and does not fail the suite.

## Remaining release gates

Verify actual Seek and extension behavior, source repositories, technology choices, release links, screenshots and any product-status claims against the products. Confirm final public biography, contact and résumé destinations. Keep simulations clearly labeled until real captures are supplied. Review with assistive technology and real devices, and collect field performance after an approved deployment. No deployment, domain change, or publication has been performed.
