"use client";

import { useState } from "react";

const systems = [
  { id: "input", label: "01 / CONTENT", title: "Semantic interface", detail: "Next.js renders the page and project routes as readable HTML. Links, headings and project facts work independently of WebGL." },
  { id: "motion", label: "02 / CONTROL", title: "Native scroll + GSAP", detail: "On capable desktop devices, ScrollTrigger maps document scroll to one shared progress value. The page does not replace native scrolling with a second scroll controller." },
  { id: "scene", label: "03 / RENDER", title: "React Three Fiber", detail: "One demand-rendered canvas reads the shared progress to move the original laptop lid and camera. A CSS fallback remains available when WebGL is unavailable or lost." },
  { id: "handoff", label: "04 / HANDOFF", title: "Measured DOM content", detail: "The laptop screen mirrors the Projects heading during the transition, then the actual accessible Projects section becomes the visible source of truth." },
];

const deviceProfiles = [
  {
    id: "desktop",
    label: "Capable desktop",
    conditions: "At least 1200px, fine pointer, motion allowed, and WebGL available.",
    scene: "One shared R3F laptop canvas spans the opening and Projects handoff.",
    motion: "GSAP maps native scroll to the laptop pose, camera, and screen alignment.",
  },
  {
    id: "touch",
    label: "Touch or tablet",
    conditions: "A coarse pointer or a viewport narrower than 1200px.",
    scene: "The CSS laptop illustration carries the opening. The desktop 3D stage stays unmounted.",
    motion: "Native scrolling leads directly to readable project cards and links.",
  },
  {
    id: "reduced",
    label: "Reduced motion",
    conditions: "The visitor requests reduced motion at any viewport size.",
    scene: "The CSS laptop stays visible and the WebGL canvas is not mounted.",
    motion: "Scroll choreography and decorative keyframes are skipped while all sections remain available.",
  },
  {
    id: "unsupported",
    label: "WebGL unavailable",
    conditions: "A capable desktop viewport where the browser cannot create a usable WebGL context.",
    scene: "The DOM laptop fallback replaces the canvas.",
    motion: "A lightweight 2D lid and zoom sequence hands off to the same live Projects content.",
  },
];

export function ArchitectureLab() {
  const [active, setActive] = useState(0);
  const [activeProfile, setActiveProfile] = useState(0);
  const selected = systems[active];
  const profile = deviceProfiles[activeProfile];
  return (
    <section aria-labelledby="lab-heading" className="architecture-lab">
      <p className="eyebrow">04 / ENGINEERING LAB</p>
      <h3 id="lab-heading">One story.<br /><span>Four systems.</span></h3>
      <p className="architecture-lab__intro">Explore how this portfolio turns page content and scroll input into the laptop-to-projects handoff.</p>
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
          <span className="eyebrow">RUNTIME PATH / INTERACTIVE EXPLAINER</span>
          <h4 id="profile-heading">Explore rendering paths</h4>
          <p>Choose a capability profile to see how the portfolio is designed to respond.</p>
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
      <p className="architecture-lab__note">A map of this website&apos;s implementation, not a rating of personal skill.</p>
    </section>
  );
}
