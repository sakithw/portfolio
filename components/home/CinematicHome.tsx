"use client";

import { useEffect, useRef, useState } from "react";
import { SiteHeader } from "@/components/site/SiteHeader";
import { createCinematicEngine, STILL_QUERY, type CinematicEngine, type SectionId } from "@/lib/cinematic/engine";
import { AboutScene } from "./AboutScene";
import { ContactScene } from "./ContactScene";
import { ProjectDialog } from "./ProjectDialog";
import { StudioScene } from "./StudioScene";
import { WorkScene } from "./WorkScene";

export function CinematicHome() {
  const rootRef = useRef<HTMLDivElement>(null);
  const engineRef = useRef<CinematicEngine | null>(null);
  const pausedRef = useRef(false);
  const openerRef = useRef<HTMLElement | null>(null);
  const [section, setSection] = useState<SectionId>("home");
  const [selected, setSelected] = useState(0);
  const [detail, setDetail] = useState<number | null>(null);

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;
    const still = window.matchMedia(STILL_QUERY);
    const start = () => {
      engineRef.current?.destroy();
      engineRef.current = createCinematicEngine(root, {
        onProject: setSelected,
        onSection: setSection,
        isPaused: () => pausedRef.current,
      });
    };
    start();
    // The pinned film and the still reading mode have different layouts, so rebuild between them.
    still.addEventListener("change", start);
    return () => {
      still.removeEventListener("change", start);
      engineRef.current?.destroy();
      engineRef.current = null;
    };
  }, []);

  function open(index: number, opener: HTMLElement) {
    openerRef.current = opener;
    pausedRef.current = true;
    setDetail(index);
  }
  function close() {
    pausedRef.current = false;
    setDetail(null);
    // Safari does not focus a clicked button, so the browser alone would lose the place.
    openerRef.current?.focus({ preventScroll: true });
    engineRef.current?.wake();
  }

  return (
    <div ref={rootRef}>
      <a className="skip" href="#projects">Skip to projects</a>
      <SiteHeader home section={section} />
      <main>
        <StudioScene />
        <AboutScene />
        <div className="reel">
          <div className="stage exhibit">
            <WorkScene onChoose={(index) => engineRef.current?.choose(index)} onOpen={open} selected={selected} />
            <div aria-hidden="true" id="bridge"><span>Seek</span></div>
            <ContactScene />
            <canvas aria-hidden="true" className="layer" id="outro" />
          </div>
        </div>
      </main>
      <ProjectDialog index={detail} onClose={close} />
    </div>
  );
}
