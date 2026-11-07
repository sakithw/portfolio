# Obsidian architecture and implementation record

**Status:** Local implementation is in place through the responsive UI and first cinematic transition. Release content and cross-device motion acceptance remain open. This record replaces the pre-build proposal below.

## Design evidence

The connected Figma source was inspected directly: design system `3:48`; desktop hero and screen frames `5:3`, `5:85`, `6:35`, `6:92`, `6:135`; mobile `11:3`, `11:26`, `11:51`; tablet `13:9` and reduced-motion `13:121`; and motion handoff `7:31`, `7:42`, `7:55`. The approved direction is graphite surfaces, off-white type, restrained lime accents, DM Sans and IBM Plex Mono, with distinct 1440×900 desktop, 834px tablet and 390px mobile references.

The Figma navigation is a prototype and does not demonstrate WebGL or GSAP animation. The app illustrations are labeled as concepts; they are not screenshots of released Seek or Auto Downloader products.

## Application structure

- **Next.js App Router, React and TypeScript:** sections and case pages render as static HTML wherever possible, so the portfolio content stays useful before or without WebGL.
- **CSS custom properties and handwritten responsive styles:** preserve the Figma palette and typography without layering a utility CSS system over the design.
- **Shared components:** `SiteHeader` owns responsive navigation and mobile menu; `CommandPalette` is a native dialog with keyboard filtering and focus handling; section and project components share repeated layout.
- **Static project routes:** `/projects/seek` and `/projects/auto-downloader` are generated from typed local data. Conceptual previews and missing product evidence are labeled in the UI.
- **Progressive cinematic layer:** `CinematicExperience` owns GSAP ScrollTrigger and capability checks. `LaptopScene` renders an original Three.js laptop from geometry, not a downloaded model. The scene is loaded only for supported large-pointer, non-reduced-motion use; tablet, touch, reduced-motion and no-WebGL paths preserve normal document flow and the same content.

No Jonathan Jesni source, shader, model, image or font is included. Decorative SVGs were downloaded from the owner-provided Obsidian Figma file. DM Sans and IBM Plex Mono are locally bundled from Fontsource packages under OFL-1.1. Direct dependencies are pinned in `package.json`; the small scoped `minimatch` override keeps the current npm audit clean.

## Preserving the cinematic handoff

Scroll progress drives the laptop lid and camera as one timeline. As the camera approaches, the laptop screen switches to a browser capture of the real Projects DOM, and the stage fades while the actual Projects section enters the same scroll position. This keeps project text, links and semantics in HTML instead of making a texture the only source of content. The capture command records the screenshot, viewport, heading box and image hash; regenerate it after changing the Projects heading or its layout:

1. Start the site with `npm run dev`.
2. Run `npm run capture:header` in a second terminal.
3. Review the resulting `public/assets/projects-header.png` and measurements in `public/assets/projects-header.json`.

The current 1440×900 capture measures the Projects heading at x=77, y=231, width≈424px, height≈192px. The inspected live Figma Projects frame places it at x=73, y=229. The difference is currently 4px horizontally and 2px vertically and should be calibrated before calling the reveal pixel-aligned.

There is also an inconsistency inside the Figma motion handoff: KF-02 shows the heading at x=105, y=333, while KF-03 shows x=73, y=278; the actual Projects design frame shows y=229. Those keyframes are visual targets, not a self-consistent coordinate contract. The implementation therefore measures the final live DOM and treats the actual Projects section as the source of truth. Scroll duration, camera projection, screen UV bounds and crossfade need review together in browser screenshots before motion sign-off.

## Motion and capability choices

- GSAP ScrollTrigger handles the pinned desktop chapter and ties animation to document scroll.
- React Three Fiber is demand-rendered, uses capped device pixel ratio and a low-power GPU hint.
- Reduced motion, touch and narrower layouts omit the canvas and use the regular static page path.
- WebGL failure leaves the semantic site available; no Lenis smooth-scroll or Matter.js physics layer was added because neither is needed for the current approved frames.
- The brief intro preloader is skipped for reduced-motion users and after its first session.

This architecture preserves the designed laptop opening and camera-to-Projects reveal while keeping the DOM authoritative. Exact timing and visual continuity are acceptance work, not claims made by the Figma prototype.

## Verification completed

- `npm run lint` — passed.
- `npm run typecheck` — passed.
- `npm run build` — passed; the home page and two project routes are prerendered.
- `npm run test:e2e` — 8 passed, 2 expected viewport-specific skips, in desktop and mobile Chromium projects. Coverage includes page content, the command palette, project disclosure labels, mobile navigation, and no horizontal overflow at 320, 360, 390, 768, 834, 1024, 1280 and 1440px.
- `npm run capture:header` — passed at 1440×900 using the installed Chrome browser.
- `npm audit` and production dependency audit were clean after the dependency override. Playwright's bundled Chromium download timed out, so local tests use the installed Chrome executable.

These checks do not replace physical-device, Safari/Firefox, WebGL context-loss, screen-reader, color-contrast or low-power performance testing. A Three.js dependency emits a `THREE.Clock` deprecation warning in browser tests; it comes from the rendering dependency path and does not fail the suite.

## Remaining release gates

Verify actual Seek and extension behavior, source repositories, technology choices, release links, screenshots and any claims against the products. Confirm the final public biography and contact destinations. Keep simulations clearly labeled until real captures are supplied. Review keyboard and screen-reader behavior, contrast, touch targets, reduced-motion presentation, actual WebGL alignment and performance on target hardware. No deployment, domain change, or publication has been performed.
