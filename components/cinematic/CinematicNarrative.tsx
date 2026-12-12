"use client";

import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useEffect, useRef, type ReactNode } from "react";

export function CinematicNarrative({ children }: { children: ReactNode }) {
  const root = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const element = root.current;
    if (!element || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    gsap.registerPlugin(ScrollTrigger);
    const media = gsap.matchMedia(element);
    const context = gsap.context(() => {
      const journey = element.querySelector<HTMLElement>("#journey");
      const steps = element.querySelectorAll<HTMLElement>(".journey-step");
      const progress = element.querySelector<HTMLElement>(".journey-progress");
      if (journey && steps.length) {
        gsap.fromTo(steps, { y: 30, rotateX: 2, autoAlpha: 0.62 }, {
          y: 0,
          rotateX: 0,
          autoAlpha: 1,
          stagger: 0.12,
          ease: "none",
          scrollTrigger: { trigger: journey, start: "top 82%", end: "top 24%", scrub: 0.65, invalidateOnRefresh: true },
        });
        if (progress) {
          media.add("(min-width: 700px)", () => gsap.fromTo(progress, { scaleX: 0 }, {
            scaleX: 1,
            ease: "none",
            scrollTrigger: { trigger: journey, start: "top 75%", end: "bottom 35%", scrub: true, invalidateOnRefresh: true },
          }));
          media.add("(max-width: 699px)", () => gsap.fromTo(progress, { scaleY: 0 }, {
            scaleY: 1,
            ease: "none",
            scrollTrigger: { trigger: journey, start: "top 75%", end: "bottom 35%", scrub: true, invalidateOnRefresh: true },
          }));
        }
      }
      const finale = element.querySelector<HTMLElement>(".contact-aperture");
      const contact = element.querySelector<HTMLElement>("#contact");
      if (finale && contact) {
        gsap.fromTo(finale, { scale: 0.78, rotation: -12 }, {
          scale: 1,
          rotation: 0,
          ease: "none",
          scrollTrigger: { trigger: contact, start: "top bottom", end: "center center", scrub: 0.7, invalidateOnRefresh: true },
        });
      }
    }, element);
    return () => {
      context.revert();
      media.revert();
    };
  }, []);

  return <div className="cinematic-narrative" ref={root}>{children}</div>;
}
