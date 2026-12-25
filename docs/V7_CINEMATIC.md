# V7 cinematic design

This is the current design of the portfolio. It replaced the Obsidian laptop and folio concepts in December 2026. The last commit of the old design is on the `backup/obsidian-pre-v7` branch.

The visual target was the owner's film `Sakith-Cinematic-v7.mp4`. The owner's V7 HTML source supplied the images, the fonts and the first version of the animation logic. Neither the film nor the source archive is stored in this repository.

## Scenes

1. **Studio:** plays by itself for about four seconds. The name appears, the robots look around, and a paper plane lands on "Let's talk".
2. **Software Developer:** shutters close, the light rises and the portrait slides across.
3. **About:** pinned while the biography fills in and the signature is drawn.
4. **Selected work:** pinned; CodexSwitch, Auto Downloader and Seek follow each other.
5. **Contact:** Seek's lens becomes the moon behind the portrait, and the plane lands on the email address.

## Where things are

| Path | Purpose |
| --- | --- |
| `lib/cinematic/engine.ts` | Turns scroll position into scene progress. Owns every per-frame value. |
| `lib/cinematic/flight.ts` | Draws the paper plane and dust on canvas. |
| `components/home/` | Markup for each scene and the project dialogs. |
| `components/site/` | Header, icons and external links. |
| `styles/` | `home.css` for the film, `case.css` for case studies, `previews.css` for project artwork. |
| `lib/projects.ts`, `lib/site.ts` | Project facts and contact links. |

## How the animation works

The engine eases one scroll coordinate and writes CSS custom properties such as `--move`. CSS turns those into positions and opacity. Because each value depends only on the scroll position, scrolling back plays the film in reverse. The plane's opening flight, robots, dust and download demo also use the clock.

React renders the markup and tracks the current section and project. It does not render on every frame. `destroy()` removes the listeners and the inline values.

GSAP and Three.js were removed. The V7 logic reproduced the film more closely, and the site no longer needs a 3D scene.

## Fallbacks

- **Reduced motion and very small screens** get a normal scrolling page. The condition is `STILL_QUERY` in the engine, repeated as a media query in the CSS. Change both together.
- **No JavaScript** gets the same normal page through `@media (scripting: none)`.
- **Hidden scenes** are `inert`, so keyboard focus cannot enter them.

## Checks

`npm run test:e2e` covers scenes, reverse scrolling, dialogs, navigation and fallbacks. `npm run test:visual` captures 29 scroll positions at four sizes and fails if any is nearly empty.

Playwright's WebKit on Windows renders in software at a few frames per second. It verifies behavior, not Safari's speed. Test on a real iPhone or Mac before release.
