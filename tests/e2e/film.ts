import type { Page } from "@playwright/test";

/**
 * Scene coordinates. `hero` runs 0 to 1. `about` runs 0 to 1 while entering and
 * to 2 while pinned. `reel` runs 0 to 3.5: three projects, then contact.
 */
export type Scene = readonly ["hero" | "about" | "reel", number];

export async function seek(page: Page, [scene, value]: Scene) {
  await page.evaluate(
    ([scene, value]) => {
      const box = (selector: string) => document.querySelector<HTMLElement>(selector)!;
      const height = box(".hero").offsetHeight;
      const about = box("#about");
      const reel = box(".reel");
      const top =
        scene === "hero"
          ? value * (box("#home").offsetHeight - height)
          : scene === "about"
            ? about.offsetTop + (value <= 1 ? (value - 1) * height : (value - 1) * (about.offsetHeight - box(".about-stage").offsetHeight))
            : reel.offsetTop + (value / 3.5) * (reel.offsetHeight - box(".exhibit").offsetHeight);
      window.scrollTo({ top: Math.round(top), behavior: "instant" });
    },
    [scene, value] as const,
  );
}

/** Waits until the eased scroll stops moving, counted in rendered frames so slow browsers get the time they need. */
export function settled(page: Page) {
  return page.evaluate(
    () =>
      new Promise<void>((resolve) => {
        const watched = [...document.querySelectorAll<HTMLElement>("#home, #about, .bio-word, .tech li, .reel, #contact")];
        let last = "";
        let quiet = 0;
        const check = () => {
          const now = watched.map((element) => (element.getAttribute("style") ?? "").replace(/--intro:[^;]*/, "")).join("|");
          quiet = now === last ? quiet + 1 : 0;
          last = now;
          if (quiet >= 15) resolve();
          else requestAnimationFrame(check);
        };
        requestAnimationFrame(check);
      }),
  );
}

/** Per-frame values written by scroll. Clock-driven values are left out. */
export function timelineState(page: Page) {
  return page.evaluate(() => {
    const clock = /--(intro|head-x|head-y|tilt|nod|sunk|file|download)\b/;
    const selectors = ["#home", ".site-header", ".shutters i", "#about", ".bio-word", ".tech li", ".reel", "#contact", ".social a"];
    return selectors.flatMap((selector) =>
      [...document.querySelectorAll<HTMLElement>(selector)].map((element) =>
        (element.getAttribute("style") ?? "").split(";").map((rule) => rule.trim()).filter((rule) => rule && !clock.test(rule)).sort().join(";"),
      ),
    );
  });
}
