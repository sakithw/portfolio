"use client";

import { useState } from "react";

const systems = [
  { id: "input", label: "01 / CONTENT", title: "Semantic interface", detail: "Next.js renders the page and project routes as readable HTML. Links, headings and project facts work independently of WebGL." },
  { id: "motion", label: "02 / CONTROL", title: "Native scroll + GSAP", detail: "On capable desktop devices, ScrollTrigger maps document scroll to one shared progress value. The page does not replace native scrolling with a second scroll controller." },
  { id: "scene", label: "03 / RENDER", title: "React Three Fiber", detail: "One demand-rendered canvas reads the shared progress to move the folio cover and camera. A still image remains available when WebGL is unavailable or lost." },
  { id: "handoff", label: "04 / HANDOFF", title: "Measured DOM content", detail: "The folio page mirrors the Projects heading during the transition, then the actual accessible Projects section becomes the visible source of truth." },
];

const deviceProfiles = [
  {
    id: "desktop",
    label: "Capable desktop",
    conditions: "At least 1200px, fine pointer, motion allowed, and WebGL available.",
    scene: "One shared 3D folio canvas spans the opening and Projects handoff.",
    motion: "GSAP maps native scroll to the cover angle, camera, and page alignment.",
  },
  {
    id: "touch",
    label: "Touch or tablet",
    conditions: "A coarse pointer or a viewport narrower than 1200px.",
    scene: "A still image shows the cover. The desktop 3D stage stays unmounted.",
    motion: "Native scrolling leads directly to readable project entries and links.",
  },
  {
    id: "reduced",
    label: "Reduced motion",
    conditions: "The visitor requests reduced motion at any viewport size.",
    scene: "The cover remains visible and the WebGL canvas is not mounted.",
    motion: "Scroll choreography and decorative keyframes are skipped while all sections remain available.",
  },
  {
    id: "unsupported",
    label: "WebGL unavailable",
    conditions: "A capable desktop viewport where the browser cannot create a usable WebGL context.",
    scene: "A still image replaces the canvas.",
    motion: "Native scrolling leads directly to the same project index.",
  },
];

export function ArchitectureLab() {
  const [active, setActive] = useState(0);
  const [activeProfile, setActiveProfile] = useState(0);
  const selected = systems[active];
  const profile = deviceProfiles[activeProfile];
  return (
    <section aria-labelledby="lab-heading" className="architecture-lab">
      <p className="eyebrow">04 / Behind this site</p>
      <h3 id="lab-heading">Engineering lab</h3>
      <p className="architecture-lab__intro">How does the printed index become a working web page? Select a stage to follow the transition.</p>
      <div aria-label="Portfolio rendering architecture" className="architecture-lab__flow">
        {systems.map((system, index) => (
          <button
            aria-controls="architecture-detail"
            aria-pressed={active === index}
            className={`architecture-lab__node${index <= active ? " is-lit" : ""}${active === index ? " is-active" : ""}`}
            key={system.id}
            onClick={() => setActive(index)}
            type="button"
          >
            <span>{system.label}</span>
            <strong>{system.title}</strong>
            {index < systems.length - 1 && <i aria-hidden="true">↓</i>}
          </button>
        ))}
      </div>
      <div aria-live="polite" className="architecture-lab__detail" id="architecture-detail">
        <span>{selected.label}</span>
        <p>{selected.detail}</p>
      </div>
      <div aria-labelledby="profile-heading" className="architecture-lab__profiles">
        <div>
          <h4 id="profile-heading">Explore rendering paths</h4>
          <p>Choose a device or preference to see what changes.</p>
        </div>
        <div aria-label="Choose a rendering profile" className="architecture-lab__profile-options">
          {deviceProfiles.map((item, index) => (
            <button
              aria-controls="architecture-profile-detail"
              aria-pressed={activeProfile === index}
              className={`architecture-lab__profile${activeProfile === index ? " is-active" : ""}`}
              key={item.id}
              onClick={() => setActiveProfile(index)}
              type="button"
            >
              {item.label}
            </button>
          ))}
        </div>
        <div aria-live="polite" className="architecture-lab__profile-detail" id="architecture-profile-detail">
          <span className="eyebrow">{profile.label.toUpperCase()}</span>
          <p>{profile.conditions}</p>
          <dl>
            <div><dt>Scene</dt><dd>{profile.scene}</dd></div>
            <div><dt>Motion</dt><dd>{profile.motion}</dd></div>
          </dl>
        </div>
        <p className="architecture-lab__note">These controls change this explainer only. They do not detect your device or switch the live page&apos;s rendering mode.</p>
      </div>
    </section>
  );
}
