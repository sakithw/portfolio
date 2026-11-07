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
              <strong className="hero-screen-name hero-screen-name--desktop">S A K I T H</strong>
              <strong className="hero-screen-name hero-screen-name--tablet">SAKITH</strong>
              <strong className="hero-screen-name hero-screen-name--mobile">SAKITH / DEV</strong>
              <b className="hero-screen-tagline">BUILD. BREAK. BETTER.</b>
              <span className="hero-screen-caption hero-screen-caption--desktop">Developer workspace / ver. 03</span>
              <span className="hero-screen-caption hero-screen-caption--tablet">PORTFOLIO / EXPERIENCE</span>
              <span className="hero-screen-caption hero-screen-caption--mobile">REFERENCE: CINEMATIC 3D SCENE</span>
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
        <p className="hero-eyebrow">
          <span aria-hidden="true" />
          <span className="hero-eyebrow__text hero-eyebrow__text--desktop">HELLO, I&apos;M SAKITH WIJESINGHE</span>
          <span className="hero-eyebrow__text hero-eyebrow__text--tablet">01 / A DEVELOPER&apos;S EXPERIMENTAL SPACE</span>
          <span className="hero-eyebrow__text hero-eyebrow__text--mobile">01  /  INTRODUCTION</span>
        </p>
        <h1 id="hero-title">
          <span className="hero-title__line">Building</span><br />
          <span className="hero-title__line">things that</span><br />
          <em className="hero-title__line">feel alive.</em>
        </h1>
        <p className="hero-description hero-description--desktop">
          Developer, maker, and a little obsessed with the details.<br className="desktop-break" />
          I transform ideas into software worth exploring.
        </p>
        <p className="hero-description hero-description--tablet">
          Thoughtful software. Experimental interactions.<br />Personal projects that are built to be used.
        </p>
        <p className="hero-description hero-description--mobile">
          Developer. Maker. Curious by default.<br />Turning ambitious ideas into working<br />software.
        </p>
        <div className="hero-actions">
          <ActionLink href="#projects">Explore projects</ActionLink>
          <ActionLink external href="https://github.com/sakithw" variant="secondary">Visit GitHub</ActionLink>
        </div>
      </div>
      <LaptopIllustration />
      <div className="hero-meta">
        <span className="hero-meta__desktop">SCROLL TO OPEN THE EXPERIENCE  <b aria-hidden="true">↓</b></span>
        <span className="hero-meta__tablet">SCROLL TO EXPLORE  <b aria-hidden="true">↓</b></span>
        <span className="hero-meta__mobile">SWIPE TO DISCOVER  <b aria-hidden="true">↓</b></span>
        <span className="hero-meta__location">BASED IN SRI LANKA</span>
      </div>
      <span className="hero-index">001 / INTRO</span>
    </section>
  );
}
