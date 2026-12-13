"use client";

import dynamic from "next/dynamic";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useCallback, useEffect, useRef, useState, type ReactNode } from "react";
import Image from "next/image";
import { ProjectsIntro } from "@/components/sections/ProjectsSection";

const LaptopScene = dynamic(() => import("@/components/cinematic/LaptopScene"), { ssr: false });

type MotionState = { value: number };

function supportsWebGL() {
  try {
    const canvas = document.createElement("canvas");
    const context = canvas.getContext("webgl2", { failIfMajorPerformanceCaveat: true }) ??
      canvas.getContext("webgl", { failIfMajorPerformanceCaveat: true });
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
  const backdropRef = useRef<HTMLDivElement>(null);
  const glowRef = useRef<HTMLDivElement>(null);
  const sceneRef = useRef<HTMLDivElement>(null);
  const fallbackRef = useRef<HTMLDivElement>(null);
  const lidRef = useRef<HTMLDivElement>(null);
  const storyCopyRef = useRef<HTMLDivElement>(null);
  const handoffRef = useRef<HTMLDivElement>(null);
  const motionRef = useRef<MotionState>({ value: 0 });
  const invalidateSceneRef = useRef<(() => void) | null>(null);
  const [webglReady, setWebglReady] = useState(false);
  const [webglAvailable, setWebglAvailable] = useState(false);
  const handleSceneReady = useCallback((invalidate: () => void) => {
    invalidateSceneRef.current = invalidate;
    setWebglReady(true);
  }, []);
  const handleSceneFailure = useCallback(() => {
    invalidateSceneRef.current = null;
    setWebglReady(false);
    setWebglAvailable(false);
  }, []);

  useEffect(() => {
    const preferred = window.matchMedia("(min-width: 1200px) and (pointer: fine) and (prefers-reduced-motion: no-preference)");
    gsap.registerPlugin(ScrollTrigger);
    const sequence = sequenceRef.current;
    const sticky = stickyRef.current;
    const stage = stageRef.current;
    if (!sequence || !sticky || !stage) return;

    let revertMotion: () => void = () => undefined;
    const setHandoffOrigin = () => {
      const projects = sequence.querySelector<HTMLElement>("#projects");
      if (projects) sticky.style.setProperty("--handoff-origin-y", `${projects.getBoundingClientRect().top}px`);
    };

    const attachMotion = (hasWebGL: boolean) => {
      const context = gsap.context(() => {
        const timeline = gsap.timeline({
          defaults: { ease: "none" },
          onUpdate: () => {
            invalidateSceneRef.current?.();
            if (hasWebGL && projectsRef.current) {
              projectsRef.current.style.pointerEvents = motionRef.current.value >= 1 ? "auto" : "none";
            }
          },
          scrollTrigger: {
            trigger: hasWebGL ? sequence : stage,
            endTrigger: hasWebGL ? stage : undefined,
            start: "top top",
            end: "bottom bottom",
            scrub: 0.65,
            invalidateOnRefresh: true,
            onUpdate: setHandoffOrigin,
            onRefresh: setHandoffOrigin,
          },
        });

        if (hasWebGL) {
          timeline.fromTo(motionRef.current, { value: 0 }, { value: 1, duration: 1 }, 0);
          if (projectsRef.current) projectsRef.current.style.pointerEvents = "none";
          if (storyCopyRef.current) {
            timeline.fromTo(storyCopyRef.current, { autoAlpha: 0, y: 24 }, { autoAlpha: 1, y: 0, duration: 0.08 }, 0.43);
            timeline.to(storyCopyRef.current, { autoAlpha: 0, y: -24, duration: 0.14 }, 0.7);
          }
          if (handoffRef.current) timeline.fromTo(handoffRef.current, { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.08 }, 0.91);
          if (projectsRef.current) {
            timeline.fromTo(projectsRef.current, { opacity: 0 }, { opacity: 1, duration: 0.09 }, 0.91);
          }
          if (backdropRef.current) timeline.to(backdropRef.current, { autoAlpha: 0, duration: 0.05 }, 0.95);
          if (glowRef.current) timeline.to(glowRef.current, { autoAlpha: 0, duration: 0.05 }, 0.95);
          if (sceneRef.current) timeline.to(sceneRef.current, { autoAlpha: 0, duration: 0.05 }, 0.96);
        } else {
          if (fallbackRef.current) {
            timeline.fromTo(lidRef.current, { rotationX: 50 }, { rotationX: 0, duration: 0.36 }, 0.05);
            timeline.to(fallbackRef.current, { scale: 2.9, y: "-9vh", duration: 0.54 }, 0.37);
            timeline.to(fallbackRef.current, { autoAlpha: 0, duration: 0.08 }, 0.92);
          }
          if (storyCopyRef.current) timeline.to(storyCopyRef.current, { autoAlpha: 0, y: -24, duration: 0.2 }, 0.32);
          if (handoffRef.current) timeline.fromTo(handoffRef.current, { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.16 }, 0.82);
          if (backdropRef.current) timeline.to(backdropRef.current, { autoAlpha: 0, duration: 0.1 }, 0.9);
          if (glowRef.current) timeline.to(glowRef.current, { autoAlpha: 0, duration: 0.1 }, 0.9);
          if (sceneRef.current) timeline.to(sceneRef.current, { autoAlpha: 0, duration: 0.1 }, 0.91);
        }
        setHandoffOrigin();
      }, sequence);

      const onResize = () => ScrollTrigger.refresh();
      window.addEventListener("resize", onResize);
      return () => {
        window.removeEventListener("resize", onResize);
        context.revert();
      };
    };

    const updateCapability = () => {
      revertMotion();
      revertMotion = () => undefined;
      if (projectsRef.current) projectsRef.current.style.pointerEvents = "auto";
      setWebglAvailable(false);
      setWebglReady(false);
      if (!preferred.matches) {
        ScrollTrigger.refresh();
        return;
      }
      const hasWebGL = supportsWebGL();
      setWebglAvailable(hasWebGL);
      revertMotion = attachMotion(hasWebGL);
      ScrollTrigger.refresh();
    };

    preferred.addEventListener("change", updateCapability);
    updateCapability();
    return () => {
      preferred.removeEventListener("change", updateCapability);
      revertMotion();
    };
  }, []);

  return (
    <div className={`experience-sequence${webglReady ? " experience-sequence--scene-ready" : ""}`} ref={sequenceRef}>
      <div className="experience-canvas-host" aria-hidden="true">
        <div className="experience-canvas" ref={sceneRef}>
          {webglAvailable && <LaptopScene motion={motionRef} onContextLost={handleSceneFailure} onReady={handleSceneReady} />}
        </div>
      </div>
      {intro}
      <section aria-labelledby="experience-title" className="experience-stage" ref={stageRef}>
        <div className={`experience-stage__sticky${webglReady ? " is-scene-ready" : ""}`} ref={stickyRef}>
          <div className="experience-stage__backdrop" ref={backdropRef} />
          <div aria-hidden="true" className="experience-stage__glow" ref={glowRef}>
            <Image alt="" height={345} src="/assets/laptop-bloom.svg" width={454} />
            <Image alt="" height={194} src="/assets/laptop-bloom-center.svg" width={263} />
          </div>
          <div aria-hidden="true" className="experience-fallback" ref={fallbackRef}>
            <div className="experience-laptop__lid" ref={lidRef}>
              <div className="experience-laptop__screen">
                <div className="experience-laptop__sidebar"><i /><i /><i /><i /></div>
                <div className="experience-laptop__screen-copy">
                  <strong>SAKITH / PORTFOLIO</strong>
                  <span>INTERACTIVE EXPERIENCE</span>
                </div>
              </div>
            </div>
            <div className="experience-laptop__base"><span /></div>
          </div>
          <div className="experience-stage__copy" ref={storyCopyRef}>
            <p className="eyebrow">02 / MOTION CHAPTER</p>
            <h2 id="experience-title">The experience<br />starts here.</h2>
            <p>Scroll is not decoration.<br />It moves the story.</p>
            <div className="webgl-status"><span /> ORIGINAL 3D SCENE / SCROLL CONTROLLED</div>
          </div>
          <div aria-hidden="true" className="handoff-mirror" ref={handoffRef}>
            <section className="projects-section projects-section--mirror">
              <div className="projects-section__inner">
                <ProjectsIntro headingId="handoff-heading" />
              </div>
            </section>
          </div>
          <div className="experience-stage__hint">SCROLL TO MOVE THROUGH THE STORY <span aria-hidden="true">↓</span></div>
        </div>
      </section>
      <div className="experience-projects" ref={projectsRef}>{children}</div>
    </div>
  );
}
