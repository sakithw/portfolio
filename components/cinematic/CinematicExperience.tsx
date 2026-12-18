"use client";

import dynamic from "next/dynamic";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useCallback, useEffect, useRef, useState, type ReactNode } from "react";

const FolioScene = dynamic(() => import("@/components/cinematic/FolioScene"), { ssr: false });

type MotionState = { value: number };

function supportsWebGL() {
  try {
    const canvas = document.createElement("canvas");
    const context = canvas.getContext("webgl2", { failIfMajorPerformanceCaveat: true });
    if (context) context.getExtension("WEBGL_lose_context")?.loseContext();
    return Boolean(context);
  } catch {
    return false;
  }
}

export function CinematicExperience({ children, intro }: { children: ReactNode; intro: ReactNode }) {
  const sequenceRef = useRef<HTMLDivElement>(null);
  const projectsRef = useRef<HTMLDivElement>(null);
  const stageRef = useRef<HTMLElement>(null);
  const stickyRef = useRef<HTMLDivElement>(null);
  const sceneRef = useRef<HTMLDivElement>(null);
  const storyCopyRef = useRef<HTMLDivElement>(null);
  const motionRef = useRef<MotionState>({ value: 0 });
  const invalidateSceneRef = useRef<(() => void) | null>(null);
  const [webglReady, setWebglReady] = useState(false);
  const [webglAvailable, setWebglAvailable] = useState(false);
  const handleSceneReady = useCallback((invalidate: () => void) => {
    invalidateSceneRef.current = invalidate;
    setWebglReady(true);
  }, []);
  const failureRef = useRef<() => void>(() => {});
  const handleSceneFailure = useCallback(() => {
    invalidateSceneRef.current = null;
    failureRef.current();
  }, []);

  useEffect(() => {
    const preferred = window.matchMedia("(min-width: 1200px) and (pointer: fine) and (prefers-reduced-motion: no-preference)");
    gsap.registerPlugin(ScrollTrigger);
    const sequence = sequenceRef.current;
    const sticky = stickyRef.current;
    const stage = stageRef.current;
    if (!sequence || !sticky || !stage) return;

    let revertMotion: () => void = () => undefined;
    const projects = projectsRef.current;
    if (!projects) return;
    const attachMotion = () => {
      const context = gsap.context(() => {
        const timeline = gsap.timeline({
          defaults: { ease: "none" },
          onUpdate: () => {
            invalidateSceneRef.current?.();
            projects.style.pointerEvents = motionRef.current.value >= 1 ? "auto" : "none";
          },
          scrollTrigger: {
            trigger: sequence,
            endTrigger: stage,
            start: "top top",
            end: "bottom bottom",
            scrub: true,
            invalidateOnRefresh: true,
          },
        });

        timeline.fromTo(motionRef.current, { value: 0 }, { value: 1, duration: 1 }, 0);
        projects.style.pointerEvents = "none";
        timeline.to(".hero-meta", { autoAlpha: 0, duration: .08 }, 0);
        timeline.fromTo(storyCopyRef.current, { autoAlpha: 0, y: 20 }, { autoAlpha: 1, y: 0, duration: .065 }, .485);
        timeline.to(storyCopyRef.current, { autoAlpha: 0, duration: .07 }, .65);
        // Cancel the remaining scroll while the projected and live pages overlap.
        timeline.fromTo(projects.querySelector(".projects-section__inner"), {
          y: () => -(stage.getBoundingClientRect().bottom - sequence.getBoundingClientRect().top - innerHeight) * .08,
        }, { y: 0, duration: .08 }, .92);
        timeline.fromTo(projects, { opacity: 0 }, { opacity: 1, duration: .08, ease: "power1.out" }, .92);
        timeline.to(sceneRef.current, { autoAlpha: 0, duration: .04 }, .96);
        timeline.fromTo(sceneRef.current, { "--grid-shade": 0 }, { "--grid-shade": 1, duration: .08 }, .84);
      }, sequence);

      return () => {
        context.revert();
      };
    };

    const updateCapability = (failed = false) => {
      revertMotion();
      revertMotion = () => undefined;
      projects.style.pointerEvents = "auto";
      invalidateSceneRef.current = null;
      const available = preferred.matches && !failed && supportsWebGL();
      setWebglAvailable(available);
      setWebglReady(false);
      sequence.classList.toggle("has-folio", available);
      if (available) revertMotion = attachMotion();
      ScrollTrigger.refresh();
    };

    const onChange = () => updateCapability();
    failureRef.current = () => updateCapability(true);
    preferred.addEventListener("change", onChange);
    updateCapability();
    // ScrollTrigger refresh can interrupt the browser's initial hash scroll.
    const frame = requestAnimationFrame(() => {
      const id = window.location.hash.slice(1);
      if (["home", "projects", "about", "journey", "contact"].includes(id)) {
        document.getElementById(id)?.scrollIntoView({ behavior: "instant" });
      }
    });
    return () => {
      cancelAnimationFrame(frame);
      preferred.removeEventListener("change", onChange);
      revertMotion();
    };
  }, []);

  return (
    <div className={`experience-sequence${webglAvailable ? " has-folio" : ""}${webglReady ? " experience-sequence--scene-ready" : ""}`} ref={sequenceRef}>
      <div className="experience-canvas-host" aria-hidden="true">
        <div className="experience-canvas" ref={sceneRef}>
          {webglAvailable && <FolioScene motion={motionRef} onContextLost={handleSceneFailure} onReady={handleSceneReady} />}
        </div>
      </div>
      {intro}
      <section aria-labelledby="experience-title" className="experience-stage" ref={stageRef}>
        <div className={`experience-stage__sticky${webglReady ? " is-scene-ready" : ""}`} ref={stickyRef}>
          <div className="experience-stage__copy" ref={storyCopyRef}>
            <p className="eyebrow">02 / Field notes</p>
            <h2 id="experience-title">Where to stop</h2>
            <p>You pick the folders Seek can index. You open the file page. Auto Downloader can try one click, then it stops.</p>
          </div>
        </div>
      </section>
      <div className="experience-projects" ref={projectsRef}
        onFocusCapture={() => {
          if (webglAvailable && motionRef.current.value < 1) {
            document.getElementById("projects")?.scrollIntoView({ behavior: "instant" });
          }
        }}>{children}</div>
    </div>
  );
}
