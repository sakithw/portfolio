"use client";

import { useState } from "react";

const systems = [
  { id: "input", label: "01 / CONTENT", title: "Semantic interface", detail: "Next.js renders the page and project routes as readable HTML. Links, headings and project facts work independently of WebGL." },
  { id: "motion", label: "02 / CONTROL", title: "Native scroll + GSAP", detail: "On capable desktop devices, ScrollTrigger maps document scroll to one shared progress value. The page does not replace native scrolling with a second scroll controller." },
  { id: "scene", label: "03 / RENDER", title: "React Three Fiber", detail: "One demand-rendered canvas reads the shared progress to move the original laptop lid and camera. A CSS fallback remains available when WebGL is unavailable or lost." },
  { id: "handoff", label: "04 / HANDOFF", title: "Measured DOM content", detail: "The laptop screen mirrors the Projects heading during the transition, then the actual accessible Projects section becomes the visible source of truth." },
];

export function ArchitectureLab() {
  const [active, setActive] = useState(0);
  const selected = systems[active];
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
      <p className="architecture-lab__note">A map of this website&apos;s implementation, not a rating of personal skill.</p>
    </section>
  );
}
