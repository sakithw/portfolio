import Image from "next/image";
import { ActionLink } from "@/components/ui/ActionLink";

function LaptopIllustration() {
  return (
    <div aria-hidden="true" className="hero-art">
      <Image alt="" className="hero-art__bloom" height={600} priority src="/assets/emerald-bloom.svg" width={650} />
      <Image alt="" className="hero-art__center" height={336} src="/assets/bloom-center.svg" width={377} />
      <Image alt="" className="hero-art__laptop-bloom" height={345} src="/assets/laptop-bloom.svg" width={454} />
      <Image alt="" className="hero-art__laptop-center" height={194} src="/assets/laptop-bloom-center.svg" width={263} />
      <div className="laptop-fallback">
        <div className="laptop-fallback__screen-frame">
          <div className="laptop-fallback__screen">
            <div className="laptop-fallback__rail"><i /><i /><i /><i /></div>
            <div className="laptop-fallback__screen-copy">
              <strong>S A K I T H</strong>
              <b>BUILD. BREAK. BETTER.</b>
              <span>Developer workspace / ver. 03</span>
            </div>
            <span className="laptop-fallback__camera" />
          </div>
        </div>
        <div className="laptop-fallback__base" />
        <div className="laptop-fallback__lip" />
      </div>
    </div>
  );
}

export function HeroSection() {
  return (
    <section aria-labelledby="hero-title" className="hero-section" id="home">
      <div className="hero-copy">
        <p className="hero-eyebrow"><span /> HELLO, I’M SAKITH WIJESINGHE</p>
        <h1 id="hero-title">Building<br />things that <em>feel alive.</em></h1>
        <p className="hero-description">
          Developer, maker, and a little obsessed with the details.<br className="desktop-break" />
          I transform ideas into software worth exploring.
        </p>
        <div className="hero-actions">
          <ActionLink href="#projects">Explore projects</ActionLink>
          <ActionLink external href="https://github.com/sakithw" variant="secondary">Visit GitHub</ActionLink>
        </div>
      </div>
      <LaptopIllustration />
      <div className="hero-meta">
        <span>SCROLL TO OPEN THE EXPERIENCE <b aria-hidden="true">↓</b></span>
        <span>BASED IN SRI LANKA</span>
      </div>
      <span className="hero-index">001 / INTRO</span>
    </section>
  );
}
