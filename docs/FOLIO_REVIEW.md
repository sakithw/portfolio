# Obsidian project folio

> Historical: this describes the design before V7. See [V7_CINEMATIC.md](V7_CINEMATIC.md) for the current one.

18 December 2026 · Baseline `dc2f454` · Redesign `8df2a97`

[Desktop opening](../audit/evidence/folio/home1440.png) · [Phone opening](../audit/evidence/folio/home390.png) · [Desktop sequence and case studies](../audit/evidence/folio/1440.png) · [Phone sections and case studies](../audit/evidence/folio/390.png)

## What the recording showed

I sampled 15 frames from the local screen recording dated 20:10:05 and compared them with the [earlier review](CINEMATIC_REVIEW.md) and a fresh walkthrough of both layouts. I checked the connected Figma component and frame metadata on pages 03–07 and 09 and the desktop hero variable bindings. The file records the earlier visual direction. Its prototype links describe navigation. The scroll animation lives in this repository.

The old hero devoted its largest type to a general promise. The green light and unsupported laptop made a small object look like a toy. Opening it repeated the introduction before showing two tiny previews. Repeated boxes gave controls, claims and real projects similar weight. The closing rings had no relationship to the tools or to Sakith.

## One physical index

Both projects give the user a decision about files. Seek indexes content in chosen folders. Auto Downloader can attempt a single click after the user enables it and opens a supported page. Those limits give the inside cover something specific to say.

1. Sakith’s name leads, followed by what he builds. The immediately available cover replaces the timed preloader. The existing sans and mono faces share the page with a system serif for the signature and headings.
2. A graphite folio opens along a spine. The inner cover introduces the two decisions. The opposite page carries the captured project index. A camera move and measured dissolve lead into normal links. See [motion ownership](MOTION_ARCHITECTURE.md).
3. Ruled entries leave room for readable previews, status and case-study links. Technical notes, workflow steps and rendering profiles retain keyboard-operable selectors. Seek remains a labeled concept. Auto Downloader uses the existing packaged icon and a short diagram.
4. The light paper spread gives the biography its own space. The Engineering Lab explains the actual rendering paths. Journey connects study to the projects. The closing linework repeats the cover motif beside the GitHub destination.
5. Phones use a portrait layout with actions before the still, stacked project illustrations and a vertical Journey rule. Reduced motion, touch and unavailable WebGL skip the pinned sequence.

## Asset record

The board, pages, tabs, fasteners, seeded paper grain and foil curves are original code in `FolioScene.tsx`. The contact drawing is inline SVG. The still is a transparent Chrome render of the opening canvas at 1440 × 900 and DPR 1.5, trimmed and fitted into a 1050 × 900 WebP with the existing Sharp installation. Re-export it after cover changes. Run `npm run capture:header` against the running site after index changes to update the PNG and geometry JSON together. No external artwork, new fonts or new packages were added.

## Production review

- `npm run build` and `npm run typecheck` passed. `npm run lint` exited successfully with four existing unused-variable warnings in the Modernize hook.
- `npm run test:browser-matrix -- --workers=2 --output=test-results/folio-matrix` ran against the local production server. Desktop Chromium, mobile Chromium emulation, Firefox and WebKit produced 72 passes, 20 configuration-specific skips and no failures. Coverage includes project returns, focus and keyboard controls, mobile navigation, resize, reduced motion, unsupported WebGL and context loss.
- `npm run test:visual` passed all six Chromium configurations. At 1440 × 900 the heading starts at (77, 160) and entries start at y=269 and 521. The title’s visible edges matched the endpoint at 92%, 95% and 98% at 1280 × 800 DPR 2, 1440 × 900 DPR 1 and 1600 × 900 DPR 1.5. The sweep also checked 834, 390 and 320 CSS pixel widths.
- Reviewing actual Chrome screenshots through Contact and both routes caught a scrolling background seam, metadata crossing the cover and a sticky background obscuring About and the Lab. The caption now clears early. The backdrop fades with the canvas and stays clipped to the sequence. The revised desktop sheet shows both sections, and the suite checks that the backdrop clears them.

These are sampled positions on Windows. Serif metrics can differ on other systems. Physical phones, Safari, screen readers, continuous frame pacing and low-power GPUs remain unverified. Seek needs an owner-approved capture for a real product screenshot. Public biography, contact and release decisions remain with the owner.
