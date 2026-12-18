"use client";

import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useEffect, useRef, type ReactNode } from "react";

export function CinematicNarrative({ children }: { children: ReactNode }) {
  const root = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const element = root.current;
    if (!element) return;
    gsap.registerPlugin(ScrollTrigger);
    const media = gsap.matchMedia(element);
    media.add({ wide: "(min-width: 700px)", narrow: "(max-width: 699px)", reduced: "(prefers-reduced-motion: reduce)" }, ({ conditions }) => {
      if (conditions?.reduced) return;
      const journey = element.querySelector<HTMLElement>("#journey");
      const steps = element.querySelectorAll<HTMLElement>(".journey-step");
      const progress = element.querySelector<HTMLElement>(".journey-progress");
      if (journey && steps.length) {
        gsap.fromTo(steps, { autoAlpha: 0.76 }, {
          autoAlpha: 1,
          stagger: 0.12,
          ease: "none",
          scrollTrigger: { trigger: journey, start: "top 82%", end: "top 24%", scrub: 0.65, invalidateOnRefresh: true },
        });
        if (progress) {
          const axis = conditions?.wide ? "scaleX" : "scaleY";
          gsap.fromTo(progress, { [axis]: 0 }, {
            [axis]: 1,
            ease: "none",
            scrollTrigger: { trigger: journey, start: "top 75%", end: "bottom 35%", scrub: true, invalidateOnRefresh: true },
          });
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
    });
    return () => media.revert();
  }, []);

  return <div className="cinematic-narrative" ref={root}>{children}</div>;
}
