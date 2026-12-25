import { contactPath, createParticles, drawDust, drawFlight, studioPath } from "./flight";
import { clamp, lerp, smooth } from "./math";

/**
 * Scroll-driven timeline for the home page.
 *
 * One eased scroll coordinate drives every scene through CSS custom properties,
 * so the film plays identically forwards and backwards. The studio flight, the
 * robots, the dust and the download demo also run on the clock. React owns the
 * markup and the selected project; this module owns the per-frame values.
 */

export type SectionId = "home" | "about" | "projects" | "contact";
type AnchorId = SectionId | "profile";

export const STILL_QUERY =
  "(prefers-reduced-motion: reduce), (max-height: 330px), (max-width: 350px) and (max-height: 610px)";

const ANCHORS: readonly string[] = ["home", "profile", "about", "projects", "contact"];
/** Resting points of each project inside the pinned reel. */
const PROJECT_STOPS = [0.035, 0.302, 0.58];
const PROJECT_COUNT = PROJECT_STOPS.length;
const INTRO_MS = 3950;
const ROBOT_FRAMES = 30;

type EngineOptions = {
  onProject: (index: number) => void;
  onSection: (id: SectionId) => void;
  isPaused: () => boolean;
};

export type CinematicEngine = {
  /** Brings a project to its resting point in the reel. */
  choose: (index: number) => void;
  /** Resumes the loop after a pause, for example when a dialog closes. */
  wake: () => void;
  destroy: () => void;
};

type Metrics = {
  w: number;
  h: number;
  hero: number;
  about: number;
  aboutPin: number;
  reel: number;
  reelSpan: number;
};

const isAnchor = (id: string): id is AnchorId => ANCHORS.includes(id);

export function createCinematicEngine(root: HTMLElement, options: EngineOptions): CinematicEngine {
  const one = <T extends HTMLElement = HTMLElement>(selector: string) => {
    const element = root.querySelector<T>(selector);
    if (!element) throw new Error(`Cinematic scene is missing ${selector}`);
    return element;
  };
  const all = (selector: string) => [...root.querySelectorAll<HTMLElement>(selector)];

  const header = one(".site-header");
  const talk = one(".talk");
  const home = one("#home");
  const hero = one(".hero");
  const opening = one(".opening");
  const scrollCue = one(".scroll-cue");
  const profile = one("#profile");
  const shutters = all(".shutters i");
  const robots = all(".bot");
  const about = one("#about");
  const aboutStage = one(".about-stage");
  const words = all(".bio-word");
  const chips = all(".tech li");
  const reel = one(".reel");
  const exhibit = one(".exhibit");
  const gallery = one("#projects");
  const lens = one(".lens");
  const downloads = one(".downloads");
  const downloadLabel = one("[data-download-label]");
  const bridge = one("#bridge");
  const contact = one("#contact");
  const moon = one(".moon");
  const email = one(".email");
  const socials = all(".social a");
  const studioCanvas = one<HTMLCanvasElement>("#flight");
  const contactCanvas = one<HTMLCanvasElement>("#outro");

  const still = window.matchMedia(STILL_QUERY);
  const particles = createParticles();
  const introStart = performance.now();
  const listeners = new AbortController();
  const { signal } = listeners;

  let metrics: Metrics = { w: 1, h: 1, hero: 1, about: 1, aboutPin: 1, reel: 1, reelSpan: 1 };
  let wordRanges: { line: number; start: number; end: number }[] = [];
  let project = -1;
  let projectStart = 0;
  let section: SectionId | "" = "";
  let heroProgress = 0;
  let reelProgress = 0;
  let easedY = window.scrollY;
  let paintedY = -1;
  let time = 0;
  let previousFrame = 0;
  let frameId = 0;
  let destroyed = false;
  let pendingFocus: AnchorId | "" = "";

  // ---------------------------------------------------------------- writes
  // Skips unchanged values and remembers what to undo when motion is turned off.
  const written = new Map<HTMLElement, Map<string, string>>();
  function set(element: HTMLElement, property: string, value: string | number) {
    let values = written.get(element);
    if (!values) written.set(element, (values = new Map()));
    const next = typeof value === "number" ? String(Math.round(value * 1e4) / 1e4) : value;
    if (values.get(property) === next) return;
    values.set(property, next);
    element.style.setProperty(property, next);
  }
  function flag(element: HTMLElement, name: string, on: boolean) {
    if (element.hasAttribute(name) !== on) element.toggleAttribute(name, on);
  }
  function setInert(element: HTMLElement, on: boolean) {
    if (element.inert !== on) element.inert = on;
  }

  // ---------------------------------------------------------------- layout
  function measure() {
    if (destroyed) return;
    const w = hero.clientWidth;
    const h = hero.offsetHeight;
    // A biography taller than the screen sticks at its lower edge instead of its top.
    set(aboutStage, "top", `${Math.min(0, window.innerHeight - aboutStage.offsetHeight)}px`);
    metrics = {
      w,
      h,
      hero: Math.max(1, home.offsetHeight - h),
      about: about.offsetTop,
      aboutPin: Math.max(1, about.offsetHeight - aboutStage.offsetHeight),
      reel: reel.offsetTop,
      reelSpan: Math.max(1, reel.offsetHeight - exhibit.offsetHeight),
    };
    for (const canvas of [studioCanvas, contactCanvas]) {
      const scale = Math.min(window.devicePixelRatio || 1, 1.5, 2060 / Math.max(w, h));
      canvas.width = Math.round(w * scale);
      canvas.height = Math.round(h * scale);
    }
    measureWords();
    paintedY = -1;
    easedY = window.scrollY;
    paint(easedY);
    wake();
  }

  /** Groups the biography into rendered lines, so each line rises as one. */
  function measureWords() {
    let line = -1;
    let top = -Infinity;
    let count = 0;
    wordRanges = words.map((word) => {
      if (word.offsetTop > top + 4) {
        line++;
        top = word.offsetTop;
      }
      const start = count;
      count += word.textContent?.length ?? 0;
      return { line, start, end: count };
    });
    for (const range of wordRanges) {
      range.start /= count || 1;
      range.end /= count || 1;
    }
  }

  function positionOf(id: AnchorId) {
    if (still.matches) return document.getElementById(id)!.getBoundingClientRect().top + window.scrollY;
    return {
      home: 0,
      profile: metrics.hero * 0.98,
      about: metrics.about + metrics.aboutPin * 0.86,
      projects: metrics.reel,
      contact: metrics.reel + metrics.reelSpan,
    }[id];
  }

  // ---------------------------------------------------------------- state
  function selectProject(index: number) {
    if (project === index) return;
    project = index;
    projectStart = performance.now();
    options.onProject(index);
    if (still.matches) set(reel, "--progress", (index + 1) / PROJECT_COUNT);
  }
  function highlight(id: SectionId) {
    if (section === id) return;
    section = id;
    options.onSection(id);
  }

  // ---------------------------------------------------------------- scroll
  function paint(y: number) {
    if (still.matches) return paintStill(y);
    const { h } = metrics;
    paintHero(clamp(y / metrics.hero));
    paintAbout(y);
    paintReel(clamp((y - metrics.reel) / metrics.reelSpan) * 3.5);
    highlight(
      reelProgress > 2.46
        ? "contact"
        : y > metrics.reel - h * 0.48
          ? "projects"
          : y > metrics.about - h * 0.45
            ? "about"
            : "home",
    );
  }

  function paintStill(y: number) {
    for (const element of [opening, scrollCue, profile, gallery, contact]) setInert(element, false);
    if (project === -1) selectProject(0);
    const passed = (id: SectionId, offset: number) => y >= positionOf(id) - window.innerHeight * offset;
    highlight(passed("contact", 0.4) ? "contact" : passed("projects", 0.4) ? "projects" : passed("about", 0.35) ? "about" : "home");
  }

  /** Studio to "Software Developer": shutters close, the light rises, the portrait slides across. */
  function paintHero(p: number) {
    heroProgress = p;
    const out = 1 - smooth(0.06, 0.34, p);
    const actions = smooth(0.8, 0.94, p);
    const chrome = smooth(0.62, 0.77, p);
    set(home, "--move", smooth(0.08, 0.8, p));
    set(home, "--open", out);
    set(home, "--lift", `${100 - 100 * smooth(0.16, 0.75, p)}%`);
    set(home, "--sweep", `${-53 + 115 * smooth(0.54, 1, p)}%`);
    set(home, "--label", smooth(0.5, 0.64, p));
    set(home, "--line-one", 1 - smooth(0.4, 0.66, p));
    set(home, "--line-two", 1 - smooth(0.47, 0.75, p));
    set(home, "--typed", `${100 - 100 * clamp((p - 0.66) / 0.24)}%`);
    set(home, "--summary", smooth(0.66, 0.86, p));
    set(home, "--actions", actions);
    set(header, "--chrome", Math.max(out, chrome));
    set(header, "--nav", chrome);
    flag(profile, "data-lit", p > 0.95);
    shutters.forEach((shutter, j) => {
      set(shutter, "transform", `scaleY(${smooth(0.085 + j * 0.019, 0.5 + j * 0.019, p).toFixed(4)})`);
    });
    setInert(profile, actions < 0.3);
    setInert(opening, out < 0.42);
    setInert(scrollCue, out < 0.42);
  }

  /** `s` is 0 as the biography enters, 1 when it pins and 2 when it releases. */
  function paintAbout(y: number) {
    const { h } = metrics;
    const entry = clamp((y - metrics.about + h) / h);
    const s = entry < 1 ? entry : 1 + clamp((y - metrics.about) / metrics.aboutPin);
    set(about, "--float", `${(1 - smooth(0.2, 1.02, s)) * 45}px`);
    set(about, "--label", smooth(0.55, 0.85, s));
    set(about, "--ink", `${100 - 100 * smooth(0.95, 1.36, s)}%`);
    const read = clamp((s - 0.78) / 0.9);
    words.forEach((word, i) => {
      const { line, start, end } = wordRanges[i];
      set(word, "--rise", 1 - smooth(0.58 + line * 0.075, 0.9 + line * 0.075, s));
      set(word, "--fill", `${100 * clamp((read - start) / (end - start))}%`);
    });
    chips.forEach((chip, i) => set(chip, "--chip", smooth(1.14 + i * 0.085, 1.36 + i * 0.085, s)));
  }

  /** The last stretch of the gallery carries Seek's lens across to become the contact moon. */
  function paintReel(k: number) {
    reelProgress = k;
    selectProject(Math.min(PROJECT_COUNT - 1, Math.floor(k + 0.5)));
    const face = smooth(2.55, 3.02, k);
    set(reel, "--progress", clamp((k + 0.14) / 2.38));
    set(reel, "--out", 1 - smooth(2.24, 2.56, k));
    set(reel, "--end", smooth(2.32, 2.94, k));
    set(reel, "--face", face);
    set(reel, "--rise", `${(1 - face) * 52}px`);
    set(reel, "--signed", `${100 - 100 * smooth(2.98, 3.43, k)}%`);
    set(reel, "--settled", smooth(2.72, 2.93, k));
    set(contact, "--label", smooth(2.62, 2.84, k));
    set(contact, "--line-one", 1 - smooth(2.64, 2.92, k));
    set(contact, "--line-two", 1 - smooth(2.71, 3, k));
    set(contact, "--email", smooth(2.86, 3.04, k));
    socials.forEach((link, i) => set(link, "--link", smooth(2.94 + i * 0.05, 3.08 + i * 0.05, k)));
    flag(email, "data-landed", k > 3.24);
    setInert(gallery, k > 2.45);
    setInert(contact, k < 2.9);
    paintBridge(k);
  }

  function paintBridge(k: number) {
    if (k <= 2.21 || k >= 2.98) return set(bridge, "opacity", 0);
    const shift = smooth(2.22, 2.91, k);
    const from = lens.getBoundingClientRect();
    const to = moon.getBoundingClientRect();
    const origin = exhibit.getBoundingClientRect();
    const size = lerp(from.width, to.width, shift);
    const x = lerp(from.left, to.left, shift) - origin.left;
    const y = lerp(from.top, to.top, shift) - origin.top - Math.sin(Math.PI * shift) * metrics.h * 0.065;
    set(bridge, "width", `${size}px`);
    set(bridge, "font-size", `${size * 0.41}px`);
    set(bridge, "transform", `translate(${x}px, ${y}px)`);
    set(bridge, "opacity", smooth(2.21, 2.32, k) * (1 - smooth(2.62, 2.96, k)));
    set(bridge, "--title", 1 - smooth(2.27, 2.51, k));
  }

  // ---------------------------------------------------------------- clock
  function clear(canvas: HTMLCanvasElement) {
    const c = canvas.getContext("2d");
    if (!c) return null;
    c.setTransform(1, 0, 0, 1, 0, 0);
    c.clearRect(0, 0, canvas.width, canvas.height);
    c.scale(canvas.width / metrics.w, canvas.height / metrics.h);
    return c;
  }

  function animate(now: number) {
    if (window.scrollY < metrics.about) animateStudio(now);
    else flag(talk, "data-arrived", false);
    if (section === "projects" && project === 1) animateDownload(now);
    if (section === "contact") animateContact();
  }

  function animateStudio(now: number) {
    const { w, h } = metrics;
    const portrait = w / h <= 1.2;
    const gone = smooth(0, 0.68, heroProgress);
    // Scrolling early fast-forwards the opening so it never overlaps the next scene.
    const phase = clamp(Math.max((now - introStart) / INTRO_MS, heroProgress * 2.8));
    const flight = phase * 0.48 + 0.52 * smooth(0, 1, phase);
    set(home, "--intro", phase);
    flag(talk, "data-arrived", flight > 0.976 && heroProgress < 0.34);
    if (gone < 1) animateRobots(phase, flight);
    const c = clear(studioCanvas);
    if (!c) return;
    drawDust(c, particles, { width: w, height: h, time, alpha: 1 });
    if (flight >= 1 || gone >= 1) return;
    const button = talk.getBoundingClientRect();
    const target = { x: button.left + 24, y: button.top + button.height / 2 };
    drawFlight(c, studioPath(w, h, target, portrait), {
      progress: flight,
      scale:
        Math.min(w / 1350, 0.98) * (0.54 + 0.16 * Math.sin(7 * flight)) * (1 - 0.6 * smooth(0.84, 1, flight)) +
        (portrait ? 0.11 : 0),
      alpha: smooth(0, 0.12, flight) * (1 - gone),
      time,
      fullTrail: false,
    });
  }

  function animateRobots(phase: number, flight: number) {
    const t = time * 0.9 + 0.6;
    // The second, third and fourth robots climb into frame while the plane passes.
    const hidden = [0, 34 * (1 - smooth(0.36, 0.64, phase)), 24 * (1 - smooth(0.28, 0.74, phase)), 100 * (1 - smooth(0.62, 0.86, phase)), 0];
    robots.forEach((robot, i) => {
      const turn = clamp(
        0.34 +
          0.2 * Math.sin(i * 2 + t * 1.55) +
          0.31 * smooth(0.09, 0.44, flight) -
          0.33 * smooth(0.56, 0.81, flight) +
          0.11 * Math.sin(t * 0.67 + i),
      );
      const frame = Math.round(ROBOT_FRAMES * turn);
      set(robot, "--head-x", `${((frame % 8) * 100) / 7}%`);
      set(robot, "--head-y", `${(Math.floor(frame / 8) * 100) / 3}%`);
      set(robot, "--tilt", `${(0.12 * Math.sin(t * 1.95 + i) + 0.2 * Math.sin(flight * 7 + i) * Math.sin(flight * Math.PI)).toFixed(4)}rad`);
      set(robot, "--nod", `${(3 * Math.sin(t * 2 + i * 1.3)).toFixed(3)}%`);
      set(robot, "--sunk", `${hidden[i].toFixed(2)}%`);
    });
  }

  function animateDownload(now: number) {
    const t = ((now - projectStart) / 1000) % 6.4;
    const done = smooth(0.95, 3.9, t);
    flag(downloads, "data-on", t > 0.42);
    set(downloads, "--file", smooth(0.6, 0.9, t) * (1 - smooth(6, 6.35, t)));
    set(downloads, "--download", done);
    const label = done === 1 ? "Complete" : `${Math.round(done * 100)}%`;
    if (downloadLabel.textContent !== label) downloadLabel.textContent = label;
  }

  function animateContact() {
    const { w, h } = metrics;
    const portrait = w / h <= 1.2;
    const c = clear(contactCanvas);
    if (!c) return;
    drawDust(c, particles, { width: w, height: h, time, alpha: 0.72 });
    const flight = smooth(2.77, 3.32, reelProgress);
    if (flight <= 0 || flight >= 1) return;
    const button = email.getBoundingClientRect();
    const target = { x: button.left + button.height * 0.55, y: button.top + button.height / 2 };
    drawFlight(c, contactPath(w, h, target, portrait), {
      progress: flight,
      scale: Math.min(w / 1600, 1) * (0.33 + 0.55 * Math.sin(flight * Math.PI)) + (portrait ? 0.14 : 0),
      alpha: smooth(0, 0.07, flight) * (1 - smooth(0.91, 1, flight)),
      time,
      fullTrail: true,
    });
  }

  function frame(now: number) {
    frameId = 0;
    if (destroyed || document.hidden || options.isPaused()) return;
    const elapsed = Math.min(60, now - previousFrame || 16);
    previousFrame = now;
    time = now / 1000;
    const target = window.scrollY;
    const distance = Math.abs(target - easedY);
    // Follow the scrollbar closely, but take jumps longer than a screen at once.
    if (still.matches || distance > metrics.h || distance < 0.3) easedY = target;
    else easedY += (target - easedY) * (1 - Math.exp(-elapsed / 57));
    if (paintedY !== easedY) {
      paint(easedY);
      paintedY = easedY;
    }
    settleFocus();
    if (still.matches) return;
    animate(now);
    const ambient = target < metrics.about || section === "contact" || (section === "projects" && project === 1);
    if (easedY !== target || ambient) wake();
  }

  function wake() {
    if (!frameId && !destroyed) frameId = requestAnimationFrame(frame);
  }

  // ---------------------------------------------------------------- navigation
  function settleFocus() {
    if (!pendingFocus || Math.abs(window.scrollY - positionOf(pendingFocus)) > 2) return;
    const element = document.getElementById(pendingFocus)!;
    if (element.inert) return;
    element.tabIndex = -1;
    element.focus({ preventScroll: true });
    pendingFocus = "";
  }

  function go(id: AnchorId, { instant = false, keyboard = false } = {}) {
    pendingFocus = keyboard ? id : "";
    if (id === "projects") selectProject(0);
    window.scrollTo({ top: positionOf(id), behavior: instant || still.matches ? "instant" : "smooth" });
    wake();
  }

  function choose(index: number) {
    if (!still.matches) {
      const top = metrics.reel + metrics.reelSpan * PROJECT_STOPS[index];
      window.scrollTo({ top, behavior: "instant" });
      easedY = top;
    }
    selectProject(index);
    paint(easedY);
    wake();
  }

  function onClick(event: MouseEvent) {
    const link = (event.target as Element).closest<HTMLAnchorElement>('a[href^="#"]');
    if (!link || event.metaKey || event.ctrlKey || event.altKey || event.shiftKey) return;
    const id = link.hash.slice(1);
    if (!isAnchor(id)) return;
    event.preventDefault();
    // A link used before the first frame replaces the pending deep link.
    cancelAnimationFrame(deepLink);
    if (window.location.hash !== link.hash) window.history.pushState(null, "", link.hash);
    // Focus travels with keyboard users. Firefox reports detail 1 for an Enter key click, so check the focus ring too.
    go(id, { keyboard: event.detail === 0 || link.matches(":focus-visible") });
  }

  root.addEventListener("click", onClick, { signal });
  window.addEventListener("scroll", wake, { passive: true, signal });
  window.addEventListener("resize", measure, { signal });
  window.addEventListener("load", measure, { signal });
  document.addEventListener("visibilitychange", wake, { signal });

  measure();
  document.fonts.ready.then(measure);
  // Wait a frame so the router has settled its own scroll before a deep link is honoured.
  const deepLink = requestAnimationFrame(() => {
    const id = window.location.hash.slice(1);
    if (isAnchor(id)) go(id, { instant: true });
  });

  return {
    choose,
    wake,
    destroy() {
      destroyed = true;
      cancelAnimationFrame(frameId);
      cancelAnimationFrame(deepLink);
      listeners.abort();
      for (const [element, values] of written) for (const property of values.keys()) element.style.removeProperty(property);
      for (const element of [opening, scrollCue, profile, gallery, contact]) element.inert = false;
      for (const [element, name] of [[talk, "data-arrived"], [profile, "data-lit"], [email, "data-landed"]] as const)
        element.removeAttribute(name);
      downloads.setAttribute("data-on", "");
      downloadLabel.textContent = "Complete";
    },
  };
}
