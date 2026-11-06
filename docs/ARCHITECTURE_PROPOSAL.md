# Obsidian architecture proposal

**Status:** Design handoff only. No application or dependency has been installed.

## Figma evidence inspected

- Page 03 (`3:2`): semantic colors, DM Sans and IBM Plex Mono, and reusable actions, tags, navigation, project cards and command trigger. The handoff contains a token snapshot; export and verify the complete variables and text styles before coding.
- Page 04 (`5:2`): eight 1440 × 900 desktop frames covering hero, laptop, Projects, both case studies, About/Journey, Contact and command palette. The laptop is marked as a WebGL handoff slot.
- Page 05 (`7:2`): KF-00 entry, KF-01 lid/camera, KF-02 screen cover-fit/crossfade and KF-03 real Projects DOM. Frame `7:55` states acceptance rules. These are visual states, not a running animation or exact scroll timing.
- Page 06 (`11:2`): seven 390px mobile frames, including a separate menu and stacked project and case-study layouts.
- Page 07 (`13:2`): six 834px tablet frames, plus `13:121`, a separate 390px low-motion alternative. Tablet navigation shows Work/About/Contact; desktop also shows Journey and a command trigger.
- Pages 08 (`16:3`) and 09 (`28:2`, handoff frame `28:3`): responsive and motion acceptance, component mapping and rights gates. The 1440/834/390px widths are reference artboards, not fixed CSS breakpoints.

## Proposed build sequence

1. **Static baseline:** Next.js App Router, React, TypeScript and CSS custom properties. Server-render the semantic sections and case-study routes so essential content works before scene loading. Use typed project data after real copy, media and links are confirmed.
2. **Reusable UI:** share navigation data across desktop, tablet and mobile presentations; build reusable actions, project cards and case-study layout. Use small client components for the command dialog and mobile menu, with keyboard controls and focus restoration.
3. **Progressive motion:** independently create the laptop model and use Three.js/React Three Fiber only after the static site works. Map ordinary document scroll progress to lid pose, camera pose, screen cover and crossfade. GSAP/ScrollTrigger is a candidate timeline controller. Lenis and physics need a demonstrated purpose. Projects stays real HTML in normal document flow.
4. **Measured handoff:** define viewport, device pixel ratio, font metrics, heading box, camera projection, screen UV bounds and crossfade window. Calibrate a texture against the live Projects DOM and compare screenshots at reference and intermediate widths. Add a local capture command when the scene is implemented; regenerate after approved heading changes. The reference project's `capture:header` command does not exist here.
5. **Capability tiers:** run the full scene only where motion preference and device capability support it; use a lighter tablet treatment if testing supports it; keep a coherent static or brief-motion path for touch, reduced motion, missing WebGL and context loss. Every tier retains the same content and navigation.

This preserves the intended laptop opening and camera-to-Projects reveal by tying the scene to explicit visual states and measuring it against real DOM geometry. Exact animation timing must be tuned in a running build; the Figma prototype cannot establish it.

## Risks and decisions

- **Rights:** Jonathan Jesni's repository is a behavior and technique reference only. Make original model, shaders, textures and animation code unless specific licenses or permission are verified. Check licenses for fonts, dependencies and all new media.
- **Content:** Figma product previews are illustrations. Confirm Seek and extension features, stacks, screenshots, repository/release links, biography, contact destination and résumé before publishing claims or actions.
- **Accessibility:** verify subdued-label contrast, focus order, command dialog behavior, mobile menu return focus, touch targets and content visibility with reduced motion.
- **Responsive fit:** test 320, 360, 390, 768, 834, 1024, 1280 and 1440px widths. Choose breakpoints from content and intermediate screenshots. Long project names and case-study copy are overflow risks.
- **Motion and performance:** test startup, WebGL context loss, texture sharpness and alignment, scroll continuity and low-power devices. Figma's cover-fit frame is an illustration; pixel alignment is an acceptance criterion for the running site.

## Next milestone exit check

Once implementation is authorized: confirm content and asset rights, export/verify Figma tokens, scaffold the static app, and demonstrate navigation and the three reference layouts before adding WebGL. Deployment is outside that milestone.
